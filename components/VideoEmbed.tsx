import { parseVideoUrl } from "@/lib/video";

export default function VideoEmbed({ videoUrl }: { videoUrl: string }) {
  const video = parseVideoUrl(videoUrl);

  if (video.type === "youtube" || video.type === "vimeo") {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
        <iframe
          src={video.embedUrl}
          title="実験動画"
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-2xl bg-black">
      <video controls className="aspect-video w-full" src={video.url}>
        お使いのブラウザは動画の再生に対応していません。
        <a href={video.url} className="text-white underline">
          動画を開く
        </a>
      </video>
    </div>
  );
}
