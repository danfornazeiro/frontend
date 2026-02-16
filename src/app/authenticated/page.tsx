"use client";

import React, { useState, useEffect } from "react";

import { getUserFromToken } from "@/lib/jwtUtils";
import { useEvents } from "@/lib/useEvents";
import { CreateEventModal } from "@/components/CreateEventModal";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("Usuário");

  // 🔐 Protege a página + pega nome do usuário
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    const user = getUserFromToken(token);
    setName(user?.name || user?.sub || user?.username || "Usuário");
  }, [router]);

  const { data: events, isLoading, error } = useEvents();

  // 🚪 Logout JWT
  function handleLogout() {
    localStorage.removeItem("token");
    router.push("/");
  }

  return (
    <div className="min-h-screen w-full bg-[url('/bg.png')] bg-cover bg-center">
      <div className="min-h-screen bg-black/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-10">
          {/* HEADER */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
            <div>
              <h1 className="text-white text-3xl font-bold">Meus Eventos</h1>
              <p className="text-white/70 mt-1">Bem-vindo, {name}</p>
            </div>

            <div className="flex gap-4">
              <Button
                variant="outline"
                className="h-12 px-8 rounded-xl text-black border-white/30 hover:bg-white/10"
                onClick={handleLogout}
              >
                Logout
              </Button>

              <Button
                onClick={() => setModalOpen(true)}
                className="h-12 px-8 rounded-xl"
              >
                Criar Evento
              </Button>
            </div>
          </div>

          <CreateEventModal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
          />

          {isLoading && <p className="text-white/70">Carregando eventos...</p>}

          {error && <p className="text-red-500">Erro ao carregar eventos</p>}

          {!isLoading && !error && (
            <>
              {events?.length ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                  {events.map((event, idx) => (
                    <div
                      key={event.id || idx}
                      className="relative bg-white/10 rounded-2xl border border-white/10 overflow-hidden hover:bg-white/20 transition"
                    >
                      <button className="absolute top-3 right-3 bg-black/60 p-2 rounded-full hover:bg-red-600 transition">
                        <Trash2 size={18} className="text-white" />
                      </button>
                      {event.im5ageUrl && (
                        <img
                          src={event.imageUrl}
                          alt={event.title}
                          className="w-full h-48 object-cover"
                        />
                      )}
                      <div className="p-5">
                        <h2 className="text-white font-semibold text-lg">
                          {event.title}
                        </h2>
                        <p className="text-white/70 text-sm mt-2 line-clamp-3">
                          {event.description}
                        </p>
                        {event.date && (
                          <p className="text-white/40 text-xs mt-3">
                            {new Date(event.date).toLocaleString()}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-white/50">Nenhum evento criado ainda.</p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
