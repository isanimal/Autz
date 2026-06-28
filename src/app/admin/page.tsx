import Link from "next/link";
import { redirect } from "next/navigation";
import { Header } from "@/components/Header";
import { getSession } from "@/lib/auth";

export default async function AdminPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  if (session.role !== "admin") {
    return (
      <main className="min-h-screen px-4 py-6">
        <section className="mx-auto min-h-[calc(100vh-3rem)] max-w-6xl rounded-lg border border-white/10 bg-[#1a0907]/78 shadow-glow">
          <Header />
          <div className="mx-auto max-w-2xl px-5 py-20">
            <p className="text-sm text-brass">Restricted</p>
            <h1 className="mt-2 font-display text-5xl font-black text-[#efc0aa]">
              Admin access required
            </h1>
            <p className="mt-4 text-white/68">
              Your current session is valid, but it does not include inventory control privileges.
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex h-12 items-center rounded-full bg-white px-6 text-sm font-bold text-mahogany"
            >
              Return to storefront
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 py-6">
      <section className="mx-auto min-h-[calc(100vh-3rem)] max-w-6xl rounded-lg border border-white/10 bg-[#1a0907]/78 shadow-glow">
        <Header />
        <div className="mx-auto max-w-3xl px-5 py-20">
          <p className="text-sm text-brass">Private inventory console</p>
          <h1 className="mt-2 font-display text-5xl font-black text-[#efc0aa]">
            Welcome, admin
          </h1>
          <div className="mt-8 rounded-lg border border-brass/40 bg-black/28 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-white/50">Lab flag</p>
            <p className="mt-3 font-mono text-lg text-brass">AUTZ&#123;xxe_auth_bypass_lab&#125;</p>
          </div>
        </div>
      </section>
    </main>
  );
}
