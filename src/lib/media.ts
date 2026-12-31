/**
 * Converts common video URLs (YouTube, youtu.be, Shorts, Vimeo, or direct MP4/WebM)
 * into a safe embed descriptor for the project detail page.
 */
export type VideoEmbedInfo =
  | { kind: "iframe"; embedUrl: string; provider: "YouTube" | "Vimeo" }
  | { kind: "video"; src: string }
  | { kind: "link"; url: string };

export function parseVideoUrl(rawUrl: string): VideoEmbedInfo | null {
  const url = rawUrl.trim();
  if (!url) return null;

  // Direct local or remote video files
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return { kind: "video", src: url };
  }

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");

    // YouTube variants
    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      const watchId = parsed.searchParams.get("v");
      if (watchId && /^[\w-]{6,20}$/.test(watchId)) {
        return {
          kind: "iframe",
          provider: "YouTube",
          embedUrl: `https://www.youtube-nocookie.com/embed/${watchId}?rel=0`,
        };
      }
      const match = parsed.pathname.match(/^\/(embed|shorts|live)\/([\w-]{6,20})/);
      if (match) {
        return {
          kind: "iframe",
          provider: "YouTube",
          embedUrl: `https://www.youtube-nocookie.com/embed/${match[2]}?rel=0`,
        };
      }
    }

    if (host === "youtu.be") {
      const id = parsed.pathname.replace(/^\//, "").split("/")[0];
      if (id && /^[\w-]{6,20}$/.test(id)) {
        return {
          kind: "iframe",
          provider: "YouTube",
          embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
        };
      }
    }

    // Vimeo
    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const match = parsed.pathname.match(/(?:\/video)?\/(\d+)/);
      if (match) {
        return {
          kind: "iframe",
          provider: "Vimeo",
          embedUrl: `https://player.vimeo.com/video/${match[1]}`,
        };
      }
    }

    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return { kind: "link", url: parsed.toString() };
    }
  } catch {
    // Allow relative video links if uploaded locally
    if (url.startsWith("/")) {
      return { kind: "video", src: url };
    }
  }

  return null;
}
