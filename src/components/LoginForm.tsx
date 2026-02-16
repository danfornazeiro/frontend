"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { login } from "@/lib/authService";

export function LoginForm() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await login(email, password);
      localStorage.setItem("token", res.token);
      router.push("/authenticated");
    } catch (err: any) {
      setError(err.message || "Erro ao fazer login");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="w-full max-w-md space-y-6" onSubmit={handleSubmit}>
      {/* Email */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Email</label>
        <Input
          type="email"
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="
            h-14
            text-base
            bg-white/90
            rounded-xl
            px-5
            focus:ring-4
            focus:ring-blue-500/30
          "
        />
      </div>

      {/* Senha */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Senha</label>
        <Input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="
            h-14
            text-base
            bg-white/90
            rounded-xl
            px-5
            focus:ring-4
            focus:ring-blue-500/30
          "
        />
      </div>

      {/* Erro */}
      {error && <div className="text-red-500 text-sm text-center">{error}</div>}

      {/* Botão principal */}
      <button
        type="submit"
        className="
          w-full
          h-14
          rounded-xl
          bg-blue-600
          hover:bg-blue-700
          text-white
          text-base
          font-semibold
          transition-all
          shadow-sm
          shadow-blue-600/30
        "
        disabled={loading}
      >
        {loading ? "Entrando..." : "Entrar"}
      </button>

      {/* Divider */}
      <div className="flex items-center gap-4 text-gray-400 text-sm">
        <span className="flex-1 h-px bg-gray-600" />
        ou
        <span className="flex-1 h-px bg-gray-600" />
      </div>

      {/* Criar conta */}
      <Link href={"/register"}>
        <button
          type="button"
          className="
          w-full
          h-14
          rounded-xl
          border
          border-white/20
          text-white
          hover:bg-white/10
          transition
          bg-white/5
        "
        >
          Criar conta
        </button>
      </Link>
    </form>
  );
}
