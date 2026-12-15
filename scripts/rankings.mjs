#!/usr/bin/env node
// Google position check for the searches that matter ("npm run rankings").
//
// Once a day it asks Google, through SerpApi (serpapi.com), where
// drlucamottaran.it shows for each search in TARGETS, searching on a phone
// from a set place, and whether the practice shows in the Google Maps box.
// It writes monitoring/rankings.json, which `npm run health` (site-health.mjs)
// puts in the "Rankings" section of the Site Health dashboard. site-health.mjs
// also runs this check itself when today's result is missing, so the daily
// task needs no extra step.
//
// Needs a free SerpApi key (250 searches a month): the SERPAPI_KEY
// environment variable, or "serpapi" in monitoring/keys.json, which is
// gitignored and stays on this computer. Never put the key in the repository.
//
// Budget: one search per target per day (5 a day, about 155 a month). On
// Mondays the targets marked deep, when not on page 1, also get pages 2 and 3
// (at most 4 more searches a week). It runs once per day: a second run the
// same day reuses the morning's result unless you pass --force (--deep checks
// pages 2 and 3 today too). It stops
// when the account has fewer searches left than it needs.
import { readFile, writeFile, mkdir } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import path from "node:path"

export const DOMAIN = "drlucamottaran.it"

// SerpApi place names come from serpapi.com/locations.json. Portomaggiore is
// not in that list, so Gambulaga is checked from the Province of Ferrara.
export const TARGETS = [
  { query: "fisioterapista imola", location: "Imola,Emilia-Romagna,Italy", where: "Imola", deep: true },
  { query: "fisioterapista gambulaga", location: "Province of Ferrara,Emilia-Romagna,Italy", where: "Province of Ferrara", deep: false },
  { query: "motta", location: "Italy", where: "Italy", deep: false },
  { query: "mottaran", location: "Italy", where: "Italy", deep: true },
  { query: "lucamottaran", location: "Italy", where: "Italy", deep: false },
]

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const outDir = path.join(repoRoot, "monitoring")
const outPath = path.join(outDir, "rankings.json")
const API = "https://serpapi.com"

// A key from the environment or from monitoring/keys.json ({ "serpapi": "..." }).
export async function readKey(name, envVar) {
  if (process.env[envVar]) return process.env[envVar].trim()
  try {
    const keys = JSON.parse(await readFile(path.join(outDir, "keys.json"), "utf8"))
    return typeof keys[name] === "string" && keys[name].trim() ? keys[name].trim() : null
  } catch {
    return null
  }
}

const romeDay = (d = new Date()) => d.toLocaleDateString("sv-SE", { timeZone: "Europe/Rome" })
const isMonday = () => new Date().toLocaleDateString("en-GB", { timeZone: "Europe/Rome", weekday: "long" }) === "Monday"

async function serp(params, key) {
  const url = new URL(`${API}/search.json`)
  for (const [k, v] of Object.entries({ engine: "google", google_domain: "google.it", gl: "it", hl: "it", device: "mobile", ...params, api_key: key })) url.searchParams.set(k, String(v))
  const res = await fetch(url, { signal: AbortSignal.timeout(60000) })
  const json = await res.json().catch(() => ({}))
  if (!res.ok || json.error) throw new Error(json.error ?? `SerpApi answered ${res.status}`)
  return json
}

const ours = (link) => {
  try {
    const host = new URL(link).hostname.replace(/^www\./, "")
    return host === DOMAIN
  } catch {
    return false
  }
}

// Where the site is in one page of results, and the Maps box if the page has one.
function readPage(json, offset) {
  const organic = json.organic_results ?? []
  const hit = organic.find((r) => ours(r.link))
  const places = json.local_results?.places ?? (Array.isArray(json.local_results) ? json.local_results : null)
  let maps = null
  if (places) {
    const place = places.find((p) => /mottaran/i.test(p.title ?? "") || ours(p.links?.website ?? p.website ?? ""))
    maps = { shown: true, position: place ? place.position ?? places.indexOf(place) + 1 : null, places: places.length }
  }
  return {
    position: hit ? offset + (hit.position ?? organic.indexOf(hit) + 1) : null,
    url: hit?.link ?? null,
    first: organic[0]?.link ?? null,
    corrected: json.search_information?.spelling_fix ?? json.search_information?.showing_results_for ?? null,
    maps,
  }
}

async function checkTarget(target, key, deep) {
  const pages = deep ? 3 : 1
  let searches = 0
  let first = null
  for (let page = 0; page < pages; page++) {
    const json = await serp({ q: target.query, location: target.location, ...(page ? { start: page * 10 } : {}) }, key)
    searches++
    const r = readPage(json, page * 10)
    if (page === 0) first = r
    if (r.position) return { ...first, position: r.position, url: r.url, depth: (page + 1) * 10, searches }
    if (!(json.organic_results ?? []).length) break
  }
  return { ...first, position: null, url: null, depth: pages * 10, searches }
}

export async function runRankings({ force = false, deep = isMonday(), log = console.log } = {}) {
  const today = romeDay()
  let previous = null
  try {
    previous = JSON.parse(await readFile(outPath, "utf8"))
  } catch {}
  if (!force && previous?.day === today && !previous.error) {
    log(`rankings: already checked today (${previous.checkedAt}), reusing it. Pass --force to check again.`)
    return previous
  }

  const key = await readKey("serpapi", "SERPAPI_KEY")
  if (!key) {
    const out = { day: today, checkedAt: new Date().toISOString(), error: "no-key", results: [] }
    log("rankings: no SerpApi key (SERPAPI_KEY or monitoring/keys.json), skipped")
    return out
  }

  // The account call is free and tells how many searches are left this month.
  const deepToday = deep
  const needed = TARGETS.length + (deepToday ? TARGETS.filter((t) => t.deep).length * 2 : 0)
  let account = null
  try {
    const res = await fetch(`${API}/account.json?api_key=${encodeURIComponent(key)}`, { signal: AbortSignal.timeout(30000) })
    account = await res.json()
    if (account.error) throw new Error(account.error)
  } catch (err) {
    const out = { day: today, checkedAt: new Date().toISOString(), error: `SerpApi account: ${err.message}`, results: previous?.results ?? [] }
    await mkdir(outDir, { recursive: true })
    await writeFile(outPath, JSON.stringify(out, null, 2))
    return out
  }
  const left = account.total_searches_left ?? account.plan_searches_left ?? null
  if (left != null && left < needed) {
    const out = { day: today, checkedAt: new Date().toISOString(), error: `Only ${left} SerpApi searches left this month, ${needed} needed`, searchesLeft: left, results: previous?.results ?? [] }
    await mkdir(outDir, { recursive: true })
    await writeFile(outPath, JSON.stringify(out, null, 2))
    return out
  }

  const results = []
  let used = 0
  for (const target of TARGETS) {
    try {
      const r = await checkTarget(target, key, deepToday && target.deep)
      used += r.searches
      results.push({ query: target.query, where: target.where, device: "mobile", ...r, error: null })
    } catch (err) {
      results.push({ query: target.query, where: target.where, device: "mobile", position: null, url: null, depth: 10, maps: null, error: err.message })
    }
  }
  const out = {
    day: today,
    checkedAt: new Date().toISOString(),
    source: "SerpApi, Google Italy on a phone",
    searchesUsed: used,
    searchesLeft: left == null ? null : left - used,
    error: null,
    results,
  }
  await mkdir(outDir, { recursive: true })
  await writeFile(outPath, JSON.stringify(out, null, 2))
  log(`rankings: ${results.map((r) => `${r.query} ${r.position ?? `>${r.depth}`}`).join(", ")} (${used} searches)`)
  return out
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await runRankings({ force: process.argv.includes("--force"), ...(process.argv.includes("--deep") && { deep: true }) })
}
