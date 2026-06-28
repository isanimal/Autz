import Link from "next/link";
import { Search, ShoppingBag, UserRound } from "lucide-react";
import { getSession } from "@/lib/auth";

export async function Header() {
  const session = await getSession();

  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-8 text-sm text-smoke/90">
      <Link href="/" className="font-display text-2xl font-black leading-none">
        PRAGA
        <span className="block text-xs tracking-[0.28em] text-brass">CIGARS</span>
      </Link>
      <nav className="hidden items-center gap-11 md:flex">
        <Link href="/">Cigars</Link>
        <Link href="/#gift-sets">Gift Sets</Link>
        <Link href="/#accessories">Accessories</Link>
        <Link href="/#news">News</Link>
        <Link href="/#magazine">Magazine</Link>
        <Link href="/#about">About us</Link>
      </nav>
      <div className="flex items-center gap-4">
        <button aria-label="Search" className="rounded-full p-1.5 hover:bg-white/10">
          <Search size={20} />
        </button>
        <Link
          href={session ? "/admin" : "/login"}
          aria-label="Account"
          className="rounded-full p-1.5 hover:bg-white/10"
        >
          <UserRound size={20} />
        </Link>
        <button aria-label="Cart" className="rounded-full p-1.5 hover:bg-white/10">
          <ShoppingBag size={20} />
        </button>
      </div>
    </header>
  );
}
