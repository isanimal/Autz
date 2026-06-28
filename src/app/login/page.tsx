import Link from "next/link";
import { Header } from "@/components/Header";
import { LoginForm } from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="min-h-screen px-4 py-6">
      <section className="mx-auto min-h-[calc(100vh-3rem)] max-w-6xl rounded-lg border border-white/10 bg-[#1a0907]/78 shadow-glow">
        <Header />
        <div className="mx-auto grid max-w-md gap-6 px-5 py-16">
          <div>
            <p className="text-sm text-brass">Member access</p>
            <h1 className="mt-2 font-display text-5xl font-black text-[#efc0aa]">
              Sign in
            </h1>
            <p className="mt-4 text-sm leading-6 text-white/68">
              Use the demo account to view a standard member session. Admin inventory is
              restricted.
            </p>
          </div>
          <LoginForm />
          <Link href="/" className="text-sm text-white/60 hover:text-white">
            Back to storefront
          </Link>
        </div>
      </section>
    </main>
  );
}
