import Link from "next/link";
import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import { isCurrentUserAdmin } from "@/lib/admin";

export default async function Header() {
  const isAdmin = await isCurrentUserAdmin();

  return (
    <header className="border-b border-black/[.08] bg-white/80 backdrop-blur dark:border-white/[.1] dark:bg-black/60 sticky top-0 z-10">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <span aria-hidden>🔬</span>
          サイエンスハブ
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link href="/" className="hover:underline">
            みんなの実験
          </Link>
          <Link href="/submit" className="hover:underline">
            投稿する
          </Link>
          <Show when="signed-in">
            <Link href="/mypage" className="hover:underline">
              マイページ
            </Link>
            {isAdmin && (
              <Link href="/admin" className="hover:underline">
                管理
              </Link>
            )}
          </Show>

          <Show when="signed-out">
            <SignInButton mode="modal">
              <button className="rounded-full bg-foreground px-4 py-2 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]">
                ログイン
              </button>
            </SignInButton>
          </Show>
          <Show when="signed-in">
            <UserButton />
          </Show>
        </nav>
      </div>
    </header>
  );
}
