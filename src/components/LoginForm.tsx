"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";

export function LoginForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        username: form.get("username"),
        password: form.get("password"),
      }),
    });

    setLoading(false);

    if (!response.ok) {
      setMessage("Invalid demo credentials.");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <label className="grid gap-2 text-sm text-smoke/80">
        Username
        <input
          name="username"
          autoComplete="username"
          className="h-12 rounded-md border border-white/15 bg-white/10 px-4 text-white outline-none focus:border-brass"
          placeholder="demo"
        />
      </label>
      <label className="grid gap-2 text-sm text-smoke/80">
        Password
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          className="h-12 rounded-md border border-white/15 bg-white/10 px-4 text-white outline-none focus:border-brass"
          placeholder="demo"
        />
      </label>
      <button
        disabled={loading}
        className="mt-2 flex h-12 items-center justify-center gap-2 rounded-full bg-brass px-6 text-sm font-bold text-mahogany hover:bg-[#e7bc69] disabled:opacity-60"
      >
        <LogIn size={18} />
        {loading ? "Signing in" : "Sign in"}
      </button>
      {message ? <p className="text-sm text-[#ffb4a8]">{message}</p> : null}
    </form>
  );
}
