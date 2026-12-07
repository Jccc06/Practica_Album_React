export interface Album {
  id: number;
  titulo: string;
  artista: string;
  genero: string;
  anio: number;
  formato: "CD" | "Vinilo" | "Digital";
  favorito: boolean;
  comentarios: string;
}

export type NuevoAlbum = Omit<Album, "id">;
