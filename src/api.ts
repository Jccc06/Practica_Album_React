import type { Album, NuevoAlbum } from "./tipos.ts";

const URL_ALBUMES = "http://localhost:3000/albumes";

async function peticion<T>(url: string, opciones?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...opciones,
  });
  if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const api = {
  listar: (signal?: AbortSignal) => peticion<Album[]>(URL_ALBUMES, { signal }),

  crear: (datos: NuevoAlbum) =>
    peticion<Album>(URL_ALBUMES, {
      method: "POST",
      body: JSON.stringify(datos),
    }),

  actualizar: (id: number, datos: NuevoAlbum) =>
    peticion<Album>(`${URL_ALBUMES}/${id}`, {
      method: "PUT",
      body: JSON.stringify({ ...datos, id }),
    }),

  eliminar: (id: number) =>
    peticion<unknown>(`${URL_ALBUMES}/${id}`, { method: "DELETE" }),
};
