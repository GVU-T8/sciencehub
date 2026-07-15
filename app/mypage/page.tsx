import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { getUserSubmissions } from "@/lib/experiments";

export const metadata = {
  title: "マイページ | サイエンスハブ",
};

const STATUS_LABEL: Record<string, { text: string; className: string }> = {
  pending: {
    text: "審査中",
    className: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  },
  approved: {
    text: "公開中",
    className: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
  },
  rejected: {
    text: "却下",
    className: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
  },
};

export default async function MyPage() {
  const { userId, redirectToSignIn } = await auth();
  if (!userId) {
    return redirectToSignIn({ returnBackUrl: "/mypage" });
  }

  const submissions = await getUserSubmissions(userId);

  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-12">
      <h1 className="text-2xl font-bold">マイページ</h1>
      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
        あなたが投稿した実験と審査状況です。
      </p>

      {submissions.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-black/[.15] py-12 text-center text-zinc-500 dark:border-white/[.2] dark:text-zinc-400">
          まだ投稿がありません。
          <br />
          <Link href="/submit" className="underline">
            最初の実験を投稿してみましょう
          </Link>
        </p>
      ) : (
        <ul className="mt-8 flex flex-col gap-4">
          {submissions.map((s) => {
            const status = STATUS_LABEL[s.status];
            return (
              <li
                key={s.id}
                className="rounded-2xl border border-black/[.08] p-4 dark:border-white/[.1]"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-semibold">{s.title}</span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${status.className}`}
                  >
                    {status.text}
                  </span>
                </div>
                {s.status === "rejected" && s.review_note && (
                  <p className="mt-2 text-sm text-red-700 dark:text-red-400">
                    却下理由: {s.review_note}
                  </p>
                )}
                {s.status === "approved" && (
                  <Link
                    href={`/experiments/${s.slug}`}
                    className="mt-2 inline-block text-sm underline"
                  >
                    公開ページを見る
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
