export type ParsedVideo =
  | { type: "youtube"; embedUrl: string }
  | { type: "vimeo"; embedUrl: string }
  | { type: "direct"; url: string };

const YOUTUBE_PATTERNS = [
  /(?:youtube\.com\/watch\?v=|youtube\.com\/shorts\/|youtube\.com\/embed\/|youtu\.be\/)([\w-]{11})/,
];

const VIMEO_PATTERN = /vimeo\.com\/(?:video\/)?(\d+)/;

export function parseVideoUrl(rawUrl: string): ParsedVideo {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    return { type: "direct", url: rawUrl };
  }

  for (const pattern of YOUTUBE_PATTERNS) {
    const match = url.href.match(pattern);
    if (match) {
      return {
        type: "youtube",
        embedUrl: `https://www.youtube-nocookie.com/embed/${match[1]}`,
      };
    }
  }

  const vimeoMatch = url.href.match(VIMEO_PATTERN);
  if (vimeoMatch) {
    return {
      type: "vimeo",
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
    };
  }

  return { type: "direct", url: url.href };
}
