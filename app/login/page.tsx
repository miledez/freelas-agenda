"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const INPUT =
  "w-full border border-gray-200 rounded-sm px-3 py-2.5 text-base text-gray-900 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-300";
const LABEL =
  "text-[11px] uppercase tracking-[0.15em] font-semibold text-gray-400 block mb-2";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (signInError) {
      setError("E-mail ou senha incorretos.");
      return;
    }
    router.replace("/");
    router.refresh();
  }

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white flex flex-col justify-center border-x border-gray-100">
      <div className="px-4 pb-16">
        <p className="text-[11px] uppercase tracking-[0.15em] font-semibold text-brand-600">
          Agenda
        </p>
        <h1 className="text-3xl font-normal tracking-tight text-gray-900 mt-1">
          Entrar
        </h1>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
          <div>
            <label htmlFor="email" className={LABEL}>
              E-mail
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={INPUT}
            />
          </div>
          <div>
            <label htmlFor="password" className={LABEL}>
              Senha
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={INPUT}
            />
          </div>

          {error ? (
            <p className="text-sm text-gray-500 leading-[1.6]">{error}</p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="py-3 bg-brand-600 text-white text-base font-medium rounded-sm hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-400 disabled:opacity-60"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
