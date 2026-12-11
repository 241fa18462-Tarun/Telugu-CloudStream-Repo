"use strict";
const BASE_URL = "https://cncverse.dpdns.org/u/p_aqtldsy1hn6o";
const TMDB_API_KEY = "439c478a771f35c05022f9feabcca01c";
const PROVIDER_NAME = "CNCVerse";

async function resolveImdbId(tmdbId, isTv) {
  if (String(tmdbId).startsWith("tt")) return String(tmdbId);
  try {
    const url = "https://api.themoviedb.org/3/" + (isTv ? "tv" : "movie") + "/" + tmdbId + "?api_key=" + TMDB_API_KEY + "&append_to_response=external_ids";
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    return (data.external_ids && data.external_ids.imdb_id) || data.imdb_id || null;
  } catch (_) {
    return null;
  }
}

async function fetchStreamsForId(id, isTv, season, episode) {
  const path = isTv
    ? "/stream/series/" + id + ":" + (season || 1) + ":" + (episode || 1) + ".json"
    : "/stream/movie/" + id + ".json";
  try {
    const res = await fetch(BASE_URL + path, {
      headers: { "User-Agent": "Mozilla/5.0", "Accept": "application/json" }
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data && data.streams) ? data.streams : [];
  } catch (_) {
    return [];
  }
}

async function getStreams(tmdbId, mediaType = "movie", season = null, episode = null) {
  try {
    const isTv = mediaType === "tv" || mediaType === "series";
    const imdbId = await resolveImdbId(tmdbId, isTv);
    const ids = [];
    if (imdbId) ids.push(imdbId);
    if (!String(tmdbId).startsWith("tt")) ids.push("tmdb:" + tmdbId);

    const batches = await Promise.all(ids.map(id => fetchStreamsForId(id, isTv, season, episode)));
    const seen = new Set();
    const out = [];

    for (const list of batches) {
      for (const s of list) {
        if (!s || !s.url || seen.has(s.url)) continue;
        seen.add(s.url);
        const title = s.title || s.description || s.name || PROVIDER_NAME;
        const headers = s.behaviorHints && s.behaviorHints.proxyHeaders && s.behaviorHints.proxyHeaders.request
          ? s.behaviorHints.proxyHeaders.request
          : undefined;
        const item = { name: s.name || PROVIDER_NAME, title, description: title, url: s.url };
        if (headers) item.headers = headers;
        out.push(item);
      }
    }
    return out;
  } catch (e) {
    console.error("[CNCVerse]", e);
    return [];
  }
}

module.exports = { getStreams };
