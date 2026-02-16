/* eslint-disable @typescript-eslint/no-explicit-any */
// ...existing code...
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { useCreateEvent } from "@/lib/useEvents";

interface CreateEventModalProps {
  open: boolean;
  onClose: () => void;
}

export function CreateEventModal({ open, onClose }: CreateEventModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [startDate, setStartDate] = useState("");
  const [finishDate, setFinishDate] = useState("");
  const [error, setError] = useState("");

  const createEvent = useCreateEvent();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    createEvent.mutate(
      {
        title,
        description,
        imageUrl,
        start_date: startDate,
        finish_date: finishDate,
      },
      {
        onSuccess: () => {
          setTitle("");
          setDescription("");
          setImageUrl("");
          setStartDate("");
          setFinishDate("");
          onClose();
        },
        onError: (err: any) => setError(err.message || "Erro ao criar evento"),
      },
    );
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 text-white">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-8 rounded-xl w-full max-w-md space-y-4 shadow-lg"
      >
        <h2 className="text-xl font-bold mb-2">Criar Evento</h2>
        {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
        <Input
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <Input
          placeholder="Descrição"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <Input
          placeholder="URL da Imagem"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          required
        />
        <Input
          type="datetime-local"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          required
        />
        <Input
          type="datetime-local"
          value={finishDate}
          onChange={(e) => setFinishDate(e.target.value)}
          required
        />
        <div className="flex gap-2 mt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-12 rounded-xl border border-white/20 text-white hover:bg-white/10 transition bg-white/5"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="flex-1 h-12 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold transition-all shadow-sm shadow-green-600/30"
            disabled={createEvent.status === "pending"}
          >
            {createEvent.status === "pending" ? "Criando..." : "Criar"}
          </button>
        </div>
      </form>
    </div>
  );
}
