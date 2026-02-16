"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { register } from "@/lib/authService";

export function RegisterForm() {
  const [name, setName] = React.useState("");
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
      const res = await register(name, email, password);
      localStorage.setItem("token", res.token);
      router.push("/authenticated");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err.message || "Erro ao criar conta");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="w-full max-w-md space-y-6" onSubmit={handleSubmit}>
      {/* Nome */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Nome</label>
        <Input
          type="text"
          placeholder="Seu @"
          value={name}
          onChange={(e) => setName(e.target.value)}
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
          bg-green-600
          hover:bg-green-700
          text-white
          text-base
          font-semibold
          transition-all
          shadow-sm
          shadow-green-600/30
        "
        disabled={loading}
      >
        {loading ? "Registrando..." : "Registrar"}
      </button>

      {/* Divider */}
      <div className="flex items-center gap-4 text-gray-400 text-sm">
        <span className="flex-1 h-px bg-gray-600" />
        ou
        <span className="flex-1 h-px bg-gray-600" />
      </div>

      {/* Já tem conta? */}
      <Link href={"/"}>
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
          Já tem conta? Entrar
        </button>
      </Link>
    </form>
  );
}
