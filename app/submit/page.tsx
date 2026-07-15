import { auth } from "@clerk/nextjs/server";
import { AGE_GROUPS, CATEGORIES } from "@/lib/experiments";
import { submitExperiment } from "@/app/actions/experiments";

export const metadata = {
  title: "実験を投稿する | サイエンスハブ",
};

export default async function SubmitPage() {
  const { userId, redirectToSignIn } = await auth();
  if (!userId) {
    return redirectToSignIn({ returnBackUrl: "/submit" });
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-12">
      <h1 className="text-2xl font-bold">実験を投稿する</h1>
      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
        送信された内容は管理者の確認後に公開されます。公開まで少し時間がかかることがあります。
      </p>

      <form action={submitExperiment} className="mt-8 flex flex-col gap-6">
        <Field label="タイトル">
          <input
            name="title"
            required
            maxLength={80}
            className="input"
            placeholder="例: 紫キャベツの色水マジック"
          />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="カテゴリ">
            <select name="category" required className="input" defaultValue="">
              <option value="" disabled>
                選んでください
              </option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>

          <Field label="対象年齢">
            <select name="age_group" required className="input" defaultValue="">
              <option value="" disabled>
                選んでください
              </option>
              {AGE_GROUPS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="動画URL" hint="YouTube・Vimeo・直接再生できる動画ファイルのURLに対応">
          <input
            name="video_url"
            type="url"
            required
            className="input"
            placeholder="https://www.youtube.com/watch?v=..."
          />
        </Field>

        <Field label="なにが起きた？" hint="動画で観察できることを書いてください">
          <textarea name="what_happens" required rows={3} className="input" />
        </Field>

        <Field label="なぜそうなるの？（やさしい説明）" hint="小さな子どもにも伝わる言葉で">
          <textarea name="why_simple" required rows={3} className="input" />
        </Field>

        <Field label="なぜそうなるの？（詳しい説明）" hint="任意。もう少し詳しく知りたい人向け">
          <textarea name="why_detailed" rows={3} className="input" />
        </Field>

        <Field label="材料・道具" hint="1行に1つずつ入力してください">
          <textarea name="materials" rows={3} className="input" />
        </Field>

        <Field label="安全メモ" hint="1行に1つずつ。火や刃物を使う場合など">
          <textarea name="safety_notes" rows={2} className="input" />
        </Field>

        <Field label="自由研究の発展アイデア" hint="1行に1つずつ。任意">
          <textarea name="extension_ideas" rows={2} className="input" />
        </Field>

        <button
          type="submit"
          className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
        >
          投稿する
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium">
      {label}
      {children}
      {hint && (
        <span className="text-xs font-normal text-zinc-500 dark:text-zinc-400">
          {hint}
        </span>
      )}
    </label>
  );
}
