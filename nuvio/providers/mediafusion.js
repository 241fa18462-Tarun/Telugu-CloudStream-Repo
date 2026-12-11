"use strict";
const TMDB_API_KEY = "439c478a771f35c05022f9feabcca01c";
const BASE_URL = "https://mediafusion.elfhosted.com/D-1jTtxwsI665BaiY9-jdXefi8yOE_Ny7t4XJBft74CVSFxp1RYhwdeoBfePyrizoMQTfa_C-kvGs_2qScdKUbn7xAq3OCsIdAXorcOdMu1EFp6Qp_ASUVry7ibJKsXxiOQKqwLCXFwQKk3fo3tUfCa9ssJYBMRvQrPx5GZXnrMxvFZasGjBwEfK_EsVzEzRFQVWTLgnMn8cmI88cMmyrwxXnMvNIknU4emoz5kQKbObPBa00ML0mnWSud6jrEdRWHACJvLms3GfJ4ehKxtcd4FsbDOrCpqt19_u6p9NgOYgIGSM4BkASQc-dPmK9CiZttHOQGcZB4sePmcfu2mHra3sxzDioK-ZUagBR2Ndr1pmgaj_-MGgPiXN36Nnv5D7HluIBDs4C1-jcTLTvT1Jh1JQn2Li_xp14GMMxCbrzZw0sX7bCSX00x94An_93r6e0yVarECB23bCkOAXDBgG-9mW4eHNHCkr6V-144vV8MFe3bwGCPe_blYm558SXRjopr5-JUWsfep_7s1Po3YrQxJQ1EYojOjVm2fmCkaq8Gy44xgZKe1DsJ1ZMHLKekCL7Uxwf8aC7QNy0u9Rf2-cCy0toZ0ZOtb7pf0303tLWdCXOU-RA9s6nwr6DZIVRm0eqoO-sIMJBRPkRoiE-xwLDLg9xzaUvsx0l6biLQVhYX7Vieo_-n_0xSL71aGsZ_cnVPGCpYf4A_mYuwYoSmrewHzw";
const PROVIDER_NAME = "MediaFusion";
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
