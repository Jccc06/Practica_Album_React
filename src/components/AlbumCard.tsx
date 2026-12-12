import type { Album } from "../tipos.ts";
import { Boton } from "./Boton.tsx";

interface AlbumCardProps {

  album: Album;
  onEditar: (album: Album) => void;
  onBorrar: (id: number) => void;

}

export function AlbumCard({ album, onEditar, onBorrar }: AlbumCardProps) {
  return (

    <article className="panel flex min-w-0 flex-col gap-1.5 wrap-anywhere border-t-4 border-t-teal-700 p-5 text-sm text-stone-700">
      <h2 className="text-xl font-bold text-stone-950">{album.titulo}</h2>
      <p className="mb-2 font-semibold text-teal-800">Artista: {album.artista}</p>
      <p>Género: {album.genero}</p>
      <p>Año: {album.anio}</p>
      <p>Formato: {album.formato}</p>
      <p>Favorito: {album.favorito ? "Sí" : "No"}</p>
      <p>Comentarios: {album.comentarios}</p>
      <div className="mt-auto flex flex-wrap gap-2 pt-4">
        <Boton onClick={() => onEditar(album)}>Editar</Boton>{" "}
        <Boton variante="peligro" onClick={() => onBorrar(album.id)}>Borrar</Boton>
      </div>
    </article>
    
  );
}
