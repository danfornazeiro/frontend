import { RegisterForm } from "@/components/RegisterForm";
import Image from "next/image";

export default function RegisterPage() {
  return (
    <div className="w-full h-screen flex bg-[url('/bg.png')] bg-cover bg-center">
      {/* Painel esquerdo */}
      <div className="w-105 h-screen backdrop-blur-xl bg-black/40 flex flex-col">
        {/* Header */}
        <div className="px-8 py-10 border-b border-white/10 rounded-b-2xl">
          <h1 className="text-white text-3xl font-bold leading-tight">
            Crie sua conta
          </h1>
          <p className="text-gray-300 mt-2">
            Preencha os dados para se registrar
          </p>
        </div>

        {/* Form */}
        <div className="flex-1 flex items-center px-8">
          <RegisterForm />
        </div>

        {/* Footer */}
        <div className="px-8 pb-8 text-sm text-gray-400">
          © 2026 • Plataforma de eventos
        </div>
      </div>

      {/* Painel direito: só aparece em md+ */}
      <div className="flex-1 hidden md:flex items-center justify-between p-20 text-white gap-16">
        {/* Texto */}
        <div className="max-w-xl">
          <h2 className="text-6xl font-extrabold leading-tight tracking-tight">
            Eventos não são
            <br />
            apenas datas.
          </h2>

          <p className="mt-6 text-2xl text-white/80">
            São experiências que ficam na memória. Compre, gerencie e viva cada
            momento com facilidade.
          </p>
        </div>

        {/* Ilustração */}
        <div className="shrink-0">
          <Image
            src="/illustration.svg"
            alt="Ilustração de eventos"
            width={150}
            height={150}
            className="w-105 max-w-full"
          />
        </div>
      </div>
    </div>
  );
}
