import { notFound } from "next/navigation";
import { getExperimentBySlug } from "@/lib/experiments";
import { CATEGORY_STYLE } from "@/lib/category";
import VideoEmbed from "@/components/VideoEmbed";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: PageProps<"/experiments/[slug]">) {
  const { slug } = await props.params;
  const experiment = await getExperimentBySlug(slug);

  if (!experiment || experiment.status !== "approved") {
    return { title: "見つかりませんでした | サイエンスハブ" };
  }

  return {
    title: `${experiment.title} | サイエンスハブ`,
    description: experiment.what_happens,
  };
}

export default async function ExperimentPage(
  props: PageProps<"/experiments/[slug]">
) {
  const { slug } = await props.params;
  const experiment = await getExperimentBySlug(slug);

  if (!experiment || experiment.status !== "approved") {
    notFound();
  }

  const style = CATEGORY_STYLE[experiment.category];

  return (
    <article className="mx-auto w-full max-w-3xl px-6 py-12">
      <div className="mb-4 flex items-center gap-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
        <span>
          {style.emoji} {experiment.category}
        </span>
        <span aria-hidden>・</span>
        <span>{experiment.age_group}</span>
      </div>

      <h1 className="text-3xl font-bold tracking-tight">{experiment.title}</h1>
      {experiment.submitted_by_name && (
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          投稿: {experiment.submitted_by_name}
        </p>
      )}

      <div className="mt-6">
        <VideoEmbed videoUrl={experiment.video_url} />
      </div>

      <Section title="なにが起きた？">
        <p className="whitespace-pre-line">{experiment.what_happens}</p>
      </Section>

      <Section title="なぜそうなるの？">
        <p className="whitespace-pre-line">{experiment.why_simple}</p>
        {experiment.why_detailed && (
          <details className="mt-4 rounded-xl bg-black/[.03] p-4 dark:bg-white/[.06]">
            <summary className="cursor-pointer font-medium">
              もっと詳しく知りたい人へ
            </summary>
            <p className="mt-3 whitespace-pre-line text-zinc-600 dark:text-zinc-400">
              {experiment.why_detailed}
            </p>
          </details>
        )}
      </Section>

      {experiment.materials.length > 0 && (
        <Section title="材料・道具">
          <ul className="list-inside list-disc space-y-1">
            {experiment.materials.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </Section>
      )}

      {experiment.safety_notes.length > 0 && (
        <Section title="安全メモ">
          <ul className="list-inside list-disc space-y-1 text-amber-700 dark:text-amber-400">
            {experiment.safety_notes.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </Section>
      )}

      {experiment.extension_ideas.length > 0 && (
        <Section title="自由研究の発展アイデア">
          <ul className="list-inside list-disc space-y-1">
            {experiment.extension_ideas.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </Section>
      )}
    </article>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}
