import type { Album } from "../tipos.ts";
import { Boton } from "./Boton.tsx";

interface AlbumCardProps {

  album: Album;
  onEditar: (album: Album) => void;
  onBorrar: (id: number) => void;

}

export function AlbumCard({ album, onEditar, onBorrar }: AlbumCardProps) {
  return (

    <article>
      <h3>{album.titulo}</h3>
      <p>Artista: {album.artista}</p>
      <p>Género: {album.genero}</p>
      <p>Año: {album.anio}</p>
      <p>Formato: {album.formato}</p>
      <p>Favorito: {album.favorito ? "Sí" : "No"}</p>
      <p>Comentarios: {album.comentarios}</p>
      <div>
        <Boton onClick={() => onEditar(album)}>Editar</Boton>{" "}
        <Boton onClick={() => onBorrar(album.id)}>Borrar</Boton>
      </div>
    </article>
    
  );
}
