#!/usr/bin/env node
// Numbers for the "Mottaran control center" artifact ("npm run control-center").
//
//   npm run control-center -- <current data.json>
//
// Run it after `npm run health`. It takes the control center's current
// data.json (downloaded from the artifact, so refreshes made elsewhere are kept)
// and merges in monitoring/site-health.json and monitoring/web-stats.json. The
// result goes to monitoring/control-center.json, which is uploaded to the
// artifact as data.json.
//
// On top of what scripts/site-health.mjs describes, web-stats.json may hold the
// day by day numbers for the line graph. Days already in data.json are updated,
// new ones are added:
//   umami.daily  [{ "date": "2026-12-27", "views": 11, "visitors": 2 }, ...]
//   google.daily [{ "date": "2026-12-25", "clicks": 1, "impressions": 6, "ctr": 16.7, "position": 5 }, ...]
//
// A source that could not be read keeps its last numbers, and "note" says so.

import { readFile, writeFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import path from "node:path"

const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "monitoring")
const currentPath = process.argv[2]
if (!currentPath) {
  console.error("Usage: npm run control-center -- <current data.json from the artifact>")
  process.exit(1)
}

const readJson = async (file) => JSON.parse(await readFile(file, "utf8"))
const data = await readJson(currentPath)
const health = await readJson(path.join(outDir, "site-health.json"))
const stats = await readJson(path.join(outDir, "web-stats.json")).catch(() => ({}))

const DAY = 864e5
const isDate = (d) => /^\d{4}-\d\d-\d\d$/.test(d)
const romeDay = (iso) => new Date(iso).toLocaleDateString("sv-SE", { timeZone: "Europe/Rome" })

// A series is a start date plus one array per number, one entry per day.
function mergeDaily(series, rows, keys) {
  const byDate = new Map()
  const start = Date.parse(series.start)
  series[keys[0]].forEach((_, i) => {
    byDate.set(new Date(start + i * DAY).toISOString().slice(0, 10), Object.fromEntries(keys.map((k) => [k, series[k][i]])))
  })
  for (const row of rows ?? []) {
    if (isDate(row.date)) byDate.set(row.date, Object.fromEntries(keys.map((k) => [k, row[k] ?? null])))
  }
  const dates = [...byDate.keys()].sort()
  const out = { start: dates[0], ...Object.fromEntries(keys.map((k) => [k, []])) }
  for (let t = Date.parse(dates[0]); t <= Date.parse(dates.at(-1)); t += DAY) {
    const values = byDate.get(new Date(t).toISOString().slice(0, 10))
    for (const k of keys) out[k].push(values?.[k] ?? null)
  }
  return out
}

// ---------- Visits and search ----------
const isNew = stats.collectedAt && Date.parse(stats.collectedAt) > Date.parse(data.numbersAt)
const google = isNew && stats.google && !stats.google.error ? stats.google : null
const umami = isNew && stats.umami && !stats.umami.error ? stats.umami : null

if (google) {
  const { clicks, impressions, ctr, position, indexed, notIndexed, sitemap } = google
  data.google = {
    ...data.google,
    clicks,
    impressions,
    ctr,
    position,
    indexed: indexed ?? data.google.indexed,
    notIndexed: notIndexed ?? data.google.notIndexed,
    sitemap: sitemap ?? data.google.sitemap,
    queries: google.queries?.map((q) => [q.query, q.impressions, q.clicks]) ?? data.google.queries,
    tracked: google.tracked?.map((q) => [q.query, q.position ?? null]) ?? data.google.tracked,
  }
  data.daily.google = mergeDaily(data.daily.google, google.daily, ["clicks", "impressions", "ctr", "position"])
  const day = romeDay(stats.collectedAt)
  data.hist = [...data.hist.filter(([d]) => d !== day), [day, impressions]]
}

if (umami) {
  const month = umami.periods?.find((p) => p.period === "Last 30 days")
  if (month) Object.assign(data.umami, { visitors30: month.visitors, views30: month.views, at: stats.collectedAt })
  if (Array.isArray(umami.events)) {
    // Switching language is not a contact.
    const contacts = umami.events.filter((e) => e.event !== "language")
    data.umami.events = contacts.reduce((sum, e) => sum + (e.last30 ?? 0), 0)
    data.umami.whatsapp = contacts.find((e) => e.event === "whatsapp")?.last30 ?? 0
  }
  data.daily.umami = mergeDaily(data.daily.umami, umami.daily, ["views", "visitors"])
}

if (google || umami) data.numbersAt = stats.collectedAt
const unread = [!google && "Google", !umami && "visit"].filter(Boolean)
data.note = unread.length ? `The ${unread.join(" and ")} numbers could not be read this time, so the last ones stay.` : ""

// ---------- Health checks ----------
// The checks the page always lists, with its shorter names. Any other check
// appears only while it needs attention.
const LISTED = {
  "All pages respond": "Site is up",
  "HTTPS certificate": "HTTPS certificate",
  "Domain registration": "Domain registration",
  "Live version": "Live version",
  "Last check on main (CI)": "Code checks (CI)",
  "Last release deploy": "Last release",
  "Update pull requests": "Update pull requests",
  "Pages in Google": "Google indexing",
  "Umami visits": "Visit numbers",
  "Dependency security (npm audit)": "Dependency security",
  "Bing Webmaster Tools": "Bing Webmaster Tools",
}
const checkedOn = romeDay(health.generatedAt)
const rows = health.health.rows
const checks = []
for (const [check, label] of Object.entries(LISTED)) {
  const row = rows.find((r) => r.check === check)
  const before = data.checks.find((c) => c[1] === label)
  // Not checked this time: keep the last result with its own date.
  if (!row || row.detail.startsWith("Could not check")) {
    if (before) checks.push(before)
  } else checks.push([row.status === "fail" ? "bad" : row.status, label, row.detail, checkedOn])
}
for (const row of rows) {
  if (LISTED[row.check] || row.status === "ok" || row.detail.startsWith("Could not check")) continue
  checks.push([row.status === "fail" ? "bad" : "warn", row.check, row.detail, checkedOn])
}
data.checks = checks

const detail = (check) => rows.find((r) => r.check === check)?.detail ?? ""
data.cert = detail("HTTPS certificate").match(/until (\d{4}-\d\d-\d\d)/)?.[1] ?? data.cert
data.domain = detail("Domain registration").match(/until (\d{4}-\d\d-\d\d)/)?.[1] ?? data.domain
data.live = detail("Live version").match(/v\d+\.\d+\.\d+/)?.[0] ?? data.live
data.checksAt = health.generatedAt
// The page's Refresh button waits for this to move.
data.refreshedAt = new Date().toISOString()

await writeFile(path.join(outDir, "control-center.json"), JSON.stringify(data))
console.log(`control-center: numbers of ${romeDay(data.numbersAt)}, checks of ${checkedOn} → monitoring/control-center.json`)
if (data.note) console.log(`  ${data.note}`)
