"use strict";
const TMDB_API_KEY = "439c478a771f35c05022f9feabcca01c";
const BASE_URL = "https://stream1.pencarimovie.com/eyJ2IjoxLCJjIjoxLCJlIjpbInBtX2ZpbGVzX3llYXIiLCJwbV9tb3ZpZXNfamFwYW4iLCJwbV9tb3ZpZXNfa29yZWFuIiwicG1fbW92aWVzX3BoaWxpcHBpbmVzIiwicG1fbW92aWVzX3RoYWkiLCJwbV9zZXJpZXNfamFwYW4iLCJwbV9zZXJpZXNfcGhpbGlwcGluZXMiLCJwbV9zZXJpZXNfdGhhaSIsInBtX3RyZW5kaW5nX2tleXdvcmRzIl0sInMiOnsibGFuZ3VhZ2VzIjp7ImFyYWJpYyI6ZmFsc2UsImJlbmdhbGkiOmZhbHNlLCJidXJtZXNlIjpmYWxzZSwiY2hpbmVzZSI6ZmFsc2UsImN6ZWNoIjpmYWxzZSwiZGFuaXNoIjpmYWxzZSwiZHV0Y2giOmZhbHNlLCJmaW5uaXNoIjpmYWxzZSwiZnJlbmNoIjpmYWxzZSwiZ2VybWFuIjpmYWxzZSwiZ3JlZWsiOmZhbHNlLCJoZWJyZXciOmZhbHNlLCJoaW5kaSI6ZmFsc2UsImh1bmdhcmlhbiI6ZmFsc2UsImluZG8iOmZhbHNlLCJpdGFsaWFuIjpmYWxzZSwia2htZXIiOmZhbHNlLCJrb3JlYW4iOmZhbHNlLCJsYW9zIjpmYWxzZSwibWFsYXkiOmZhbHNlLCJuZXBhbGkiOmZhbHNlLCJub3J3ZWdpYW4iOmZhbHNlLCJwZXJzaWFuIjpmYWxzZSwicG9saXNoIjpmYWxzZSwicG9ydHVndWVzZSI6ZmFsc2UsInJvbWFuaWFuIjpmYWxzZSwicnVzc2lhbiI6ZmFsc2UsInNpbmhhbGEiOmZhbHNlLCJzcGFuaXNoIjpmYWxzZSwic3dlZGlzaCI6ZmFsc2UsInRhZ2Fsb2ciOmZhbHNlLCJ0YW1pbCI6ZmFsc2UsInRoYWkiOmZhbHNlLCJ0dXJraXNoIjpmYWxzZSwidWtyYWluaWFuIjpmYWxzZSwidW5rbm93biI6ZmFsc2UsInVyZHUiOmZhbHNlLCJ2aWV0bmFtZXNlIjpmYWxzZSwiZW5nbGlzaCI6ZmFsc2UsImphcGFuZXNlIjpmYWxzZSwiZHViYmVkIjpmYWxzZX0sIm1heF9zaXplX2diIjoxNSwicXVhbGl0aWVzIjp7InJlbXV4IjpmYWxzZX19fQ";
const PROVIDER_NAME = "PencariMovie (15GB)";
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
