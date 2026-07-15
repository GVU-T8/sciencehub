import Link from "next/link";
import type { Experiment } from "@/lib/experiment-fields";
import { CATEGORY_STYLE } from "@/lib/category";

export default function ExperimentCard({
  experiment,
}: {
  experiment: Experiment;
}) {
  const style = CATEGORY_STYLE[experiment.category];

  return (
    <Link
      href={`/experiments/${experiment.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-black/[.08] transition-shadow hover:shadow-lg dark:border-white/[.1]"
    >
      <div
        className={`flex aspect-video items-center justify-center bg-gradient-to-br ${style.gradient} text-6xl`}
      >
        {style.emoji}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          <span>{experiment.category}</span>
          <span aria-hidden>・</span>
          <span>{experiment.age_group}</span>
        </div>
        <h3 className="text-lg font-semibold leading-snug group-hover:underline">
          {experiment.title}
        </h3>
        <p className="line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
          {experiment.what_happens}
        </p>
        {experiment.submitted_by_name && (
          <p className="mt-auto pt-2 text-xs text-zinc-400">
            投稿: {experiment.submitted_by_name}
          </p>
        )}
      </div>
    </Link>
  );
}
