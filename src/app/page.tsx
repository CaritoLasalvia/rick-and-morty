"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useApp();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(false);
    setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (success) {
      router.push("/home");
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-50 via-stone-50 to-orange-50">
      {/* Geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 border-2 border-violet-200/50 rotate-12" />
        <div className="absolute bottom-32 right-32 w-48 h-48 border-2 border-orange-200/50 -rotate-6" />
        <div className="absolute top-1/2 left-10 w-32 h-32 border-2 border-stone-200/50 rotate-45" />
        <div className="absolute top-10 right-1/4 w-24 h-24 bg-violet-100/30 rotate-12" />
        <div className="absolute bottom-20 left-1/3 w-20 h-20 bg-orange-100/30 -rotate-12" />
      </div>

      {/* Login form */}
      <div className="relative z-10 w-full max-w-xs mx-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black uppercase tracking-tight text-violet-700 mb-1">
            Rick & Morty
          </h1>
          <div className="w-12 h-1 bg-orange-400 mx-auto mb-3" />
          <p className="text-stone-400 text-[11px] tracking-[0.3em] uppercase font-semibold">
            Explorador de personajes
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border-2 border-stone-200 rounded-none p-6 shadow-lg"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-violet-600 mb-1.5 uppercase tracking-widest">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="usuario@usuario.com"
                className="w-full px-3 py-2.5 bg-stone-50 border-2 border-stone-200 rounded-none text-stone-800 placeholder-stone-400 focus:outline-none focus:border-violet-400 transition-colors duration-150 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-violet-600 mb-1.5 uppercase tracking-widest">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="password"
                className="w-full px-3 py-2.5 bg-stone-50 border-2 border-stone-200 rounded-none text-stone-800 placeholder-stone-400 focus:outline-none focus:border-violet-400 transition-colors duration-150 text-sm"
              />
            </div>
          </div>

          {error && (
            <div className="mt-3 p-2.5 bg-rose-50 border-2 border-rose-200 rounded-none">
              <p className="text-xs text-rose-600 text-center font-semibold">
                Credenciales incorrectas
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full py-2.5 bg-violet-600 hover:bg-violet-700 disabled:bg-stone-300 disabled:cursor-not-allowed text-white font-bold uppercase tracking-wider rounded-none transition-colors duration-150 shadow-md hover:shadow-lg cursor-pointer text-xs"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="w-3.5 h-3.5 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Ingresando...
              </span>
            ) : (
              "Ingresar"
            )}
          </button>

          <p className="mt-4 text-[10px] text-stone-400 text-center tracking-wide">
            Credenciales: usuario@usuario.com / password
          </p>
        </form>
      </div>
    </div>
  );
}
