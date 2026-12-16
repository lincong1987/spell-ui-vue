import type { IncomingMessage, ServerResponse } from "node:http";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

interface SpotifyPayload {
  title: string;
  artist: string;
  image: string;
  link: string;
  audio?: string;
}

const SPOTIFY_DEMO_TRACKS: Record<string, SpotifyPayload> = {
  "0DTSnA1bcVI5niJzoyBPyZ": {
    title: "Midnight Glass",
    artist: "Spell UI Demo",
    image: "covers/cover-1.svg",
    link: "https://open.spotify.com/track/0DTSnA1bcVI5niJzoyBPyZ",
  },
  "2OZVskV28xxJjjhQqKTLSg": {
    title: "Paper Lantern",
    artist: "Spell UI Demo",
    image: "covers/cover-2.svg",
    link: "https://open.spotify.com/track/2OZVskV28xxJjjhQqKTLSg",
  },
  "7tTRFVlFzk6yTnoMcParmi": {
    title: "Slow Orbit",
    artist: "Spell UI Demo",
    image: "covers/cover-3.svg",
    link: "https://open.spotify.com/track/7tTRFVlFzk6yTnoMcParmi",
  },
  "2EiGLWYEH6x79f9ir0VEah": {
    title: "Violet Static",
    artist: "Spell UI Demo",
    image: "covers/cover-4.svg",
    link: "https://open.spotify.com/track/2EiGLWYEH6x79f9ir0VEah",
  },
};

function trackId(url: string): string | null {
  const match = url.match(
    /spotify\.com\/(?:intl-[a-z]{2}\/)?track\/([A-Za-z0-9]+)/,
  );
  return match ? match[1] : null;
}

async function fetchSpotifyLive(url: string): Promise<SpotifyPayload> {
  const spotifyUrlInfo = require("spotify-url-info") as (
    fetchImpl: typeof fetch,
  ) => {
    getPreview: (target: string) => Promise<SpotifyPayload>;
  };
  const { getPreview } = spotifyUrlInfo((input, init) =>
    fetch(input, { ...init, signal: AbortSignal.timeout(5000) }),
  );
  const data = await getPreview(url.replace(/\/intl-[a-z]{2}\//, "/"));
  return {
    title: data.title,
    artist: data.artist,
    image: data.image,
    link: data.link,
    audio: data.audio,
  };
}

function sendJson(
  res: ServerResponse,
  status: number,
  body: unknown,
  cache = false,
) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", cache ? "public, max-age=3600" : "no-store");
  res.end(JSON.stringify(body));
}

/**
 * Serves the Spotify demo endpoint in dev and preview:
 *   /api/spotify/<trackId>.json  → local demo fixtures or live lookup
 *   /api/spotify?url=<trackUrl>  → live lookup (compatibility endpoint)
 */
export async function apiMiddleware(
  req: IncomingMessage,
  res: ServerResponse,
  next: () => void,
) {
  const url = new URL(req.url ?? "/", "http://127.0.0.1");

  const trackFile = url.pathname.match(/^\/api\/spotify\/([^/]+)\.json$/);
  if (trackFile) {
    const id = decodeURIComponent(trackFile[1]);
    const fixture = SPOTIFY_DEMO_TRACKS[id];
    if (fixture) {
      sendJson(res, 200, fixture, true);
      return;
    }
    if (/^[A-Za-z0-9]+$/.test(id)) {
      try {
        sendJson(res, 200, await fetchSpotifyLive(`https://open.spotify.com/track/${id}`));
      } catch {
        sendJson(res, 500, { error: "Failed to fetch Spotify data" });
      }
      return;
    }
    sendJson(res, 400, { error: "Invalid track id" });
    return;
  }

  if (url.pathname !== "/api/spotify") {
    next();
    return;
  }

  const target = url.searchParams.get("url");
  if (!target) {
    sendJson(res, 400, { error: "URL is required" });
    return;
  }

  const fixture = SPOTIFY_DEMO_TRACKS[trackId(target) ?? ""];
  if (fixture) {
    sendJson(res, 200, fixture, true);
    return;
  }

  try {
    sendJson(res, 200, await fetchSpotifyLive(target));
  } catch {
    sendJson(res, 500, { error: "Failed to fetch Spotify data" });
  }
}
