import Link from "next/link";
import { getApprovedExperiments } from "@/lib/experiments";
import ExperimentGrid from "@/components/ExperimentGrid";

export const dynamic = "force-dynamic";

export default async function Home() {
  const experiments = await getApprovedExperiments();

  return (
    <div className="flex flex-col items-center">
      <section className="w-full bg-gradient-to-b from-sky-100 to-transparent px-6 py-16 text-center dark:from-sky-950">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            実験動画で、「なぜ？」を楽しもう
          </h1>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            身近な実験の動画と、その理由をみんなで投稿・共有するプラットフォームです。
            自由研究のネタ探しにもどうぞ。
          </p>
          <Link
            href="/submit"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
          >
            実験を投稿する
          </Link>
        </div>
      </section>

      <section className="w-full max-w-5xl px-6 py-12">
        <h2 className="mb-6 text-xl font-semibold">みんなの実験</h2>
        {experiments.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-black/[.15] py-16 text-center text-zinc-500 dark:border-white/[.2] dark:text-zinc-400">
            まだ投稿がありません。最初の投稿者になろう！
          </p>
        ) : (
          <ExperimentGrid experiments={experiments} />
        )}
      </section>
    </div>
  );
}
