import { notFound } from "next/navigation";
import { isCurrentUserAdmin } from "@/lib/admin";
import { getPendingExperiments } from "@/lib/experiments";
import VideoEmbed from "@/components/VideoEmbed";
import { approveExperiment, rejectExperiment } from "@/app/actions/experiments";

export const metadata = {
  title: "管理 | サイエンスハブ",
};

export default async function AdminPage() {
  if (!(await isCurrentUserAdmin())) {
    notFound();
  }

  const pending = await getPendingExperiments();

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-bold">投稿の承認待ち一覧</h1>

      {pending.length === 0 ? (
        <p className="mt-8 text-zinc-500 dark:text-zinc-400">
          承認待ちの投稿はありません。
        </p>
      ) : (
        <ul className="mt-8 flex flex-col gap-8">
          {pending.map((experiment) => (
            <li
              key={experiment.id}
              className="rounded-2xl border border-black/[.08] p-5 dark:border-white/[.1]"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <h2 className="text-lg font-semibold">{experiment.title}</h2>
                <span className="text-xs text-zinc-500">
                  {experiment.category} / {experiment.age_group}
                </span>
              </div>

              <VideoEmbed videoUrl={experiment.video_url} />

              <dl className="mt-4 space-y-2 text-sm">
                <Detail label="なにが起きた？" value={experiment.what_happens} />
                <Detail label="なぜ（やさしい）" value={experiment.why_simple} />
                {experiment.why_detailed && (
                  <Detail label="なぜ（詳しい）" value={experiment.why_detailed} />
                )}
                <Detail
                  label="投稿者"
                  value={experiment.submitted_by_name ?? "匿名"}
                />
              </dl>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <form action={approveExperiment.bind(null, experiment.id)}>
                  <button
                    type="submit"
                    className="rounded-full bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
                  >
                    承認して公開
                  </button>
                </form>

                <form
                  action={rejectExperiment.bind(null, experiment.id)}
                  className="flex flex-1 items-center gap-2"
                >
                  <input
                    name="note"
                    placeholder="却下理由（任意）"
                    className="input flex-1"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                  >
                    却下
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-medium text-zinc-500 dark:text-zinc-400">{label}</dt>
      <dd className="whitespace-pre-line">{value}</dd>
    </div>
  );
}
