export interface Event {
  id?: string;
  title: string;
  description: string;
  finish_date: string;
  start_date: string;
  imageUrl?: string;
}

const API_URL =
  (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080") + "/event";

export async function fetchEvents(): Promise<Event[]> {
  const headers: Record<string, string> = {};
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }
  const res = await fetch(API_URL, { headers });
  if (!res.ok) throw new Error("Erro ao buscar eventos");
  return res.json();
}

export async function createEvent(event: Omit<Event, "id">): Promise<Event> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }
  const res = await fetch(API_URL, {
    method: "POST",
    headers,
    body: JSON.stringify(event),
  });
  if (!res.ok) throw new Error("Erro ao criar evento");
  return res.json();
}
