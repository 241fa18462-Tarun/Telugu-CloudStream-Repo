"use strict";
const TMDB_API_KEY = "439c478a771f35c05022f9feabcca01c";
const BASE_URL = "https://addon.peerflix.mov/enc_BGT1t0Fb5tHYCzW7M-kk2VeDjHPv4H996QhCfvw-KcWpCELTCRcqGqAsTfC-vbRqsXGeX2HTRLvVE1asXzWEdVS-qfI1FKg9y_iBd6IljLi0Wy5ouIbqbzu4qZvvrnbk2_CbYM__TVHtC2mVgpOmIK71Aq1vOiSRcL_xJaFQV25EHrtdXK0hZ3FzaS7YMQjpxnf2eu6QxC9u-2EjMD5CSvEyIiG9";
const PROVIDER_NAME = "Peerflix";
const TRACKERS = [
  "udp://tracker.opentrackr.org:1337/announce",
  "udp://open.stealth.si:80/announce",
  "udp://tracker.torrent.eu.org:451/announce"
];

function buildMagnet(hash) {
  if (!hash) return "";
  return "magnet:?xt=urn:btih:" + hash + TRACKERS.map(t => "&tr=" + encodeURIComponent(t)).join("");
}

async function resolveImdbId(tmdbId, isTv) {
  if (String(tmdbId).startsWith("tt")) return String(tmdbId);
  const url = "https://api.themoviedb.org/3/" + (isTv ? "tv" : "movie") + "/" + tmdbId + "?api_key=" + TMDB_API_KEY + "&append_to_response=external_ids";
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = await res.json();
  return (data.external_ids && data.external_ids.imdb_id) || data.imdb_id || null;
}

async function getStreams(tmdbId, mediaType = "movie", season = null, episode = null) {
  try {
    const isTv = mediaType === "tv" || mediaType === "series";
    const imdbId = await resolveImdbId(tmdbId, isTv);
    const id = imdbId || ("tmdb:" + tmdbId);
    const streamPath = isTv
      ? "/stream/series/" + id + ":" + (season || 1) + ":" + (episode || 1) + ".json"
      : "/stream/movie/" + id + ".json";
    const res = await fetch(BASE_URL + streamPath, {
      headers: { "User-Agent": "Mozilla/5.0", "Accept": "application/json" }
    });
    if (!res.ok) return [];
    const data = await res.json();
    if (!data || !Array.isArray(data.streams)) return [];
    return data.streams.map(s => {
      const url = s.url || (s.infoHash ? buildMagnet(s.infoHash) : "") || s.externalUrl || "";
      if (!url) return null;
      const title = s.title || s.description || s.name || PROVIDER_NAME;
      const headers = s.behaviorHints && s.behaviorHints.proxyHeaders && s.behaviorHints.proxyHeaders.request
        ? s.behaviorHints.proxyHeaders.request
        : undefined;
      const out = { name: s.name || PROVIDER_NAME, title, description: title, url };
      if (headers) out.headers = headers;
      return out;
    }).filter(Boolean);
  } catch (e) {
    console.error("[" + PROVIDER_NAME + "]", e);
    return [];
  }
}

module.exports = { getStreams };
