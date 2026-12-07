import type { Album } from "../tipos.ts";
import { AlbumRow } from "./AlbumRow.tsx";

interface AlbumTableProps {
  albumes: Album[];
  onEditar: (album: Album) => void;
  onBorrar: (id: number) => void;
}

export function AlbumTable({ albumes, onEditar, onBorrar }: AlbumTableProps) {
  return (

    <table>
      <thead><tr>
        <th>#</th><th>Título</th><th>Artista</th><th>Género</th>
        <th>Año</th><th>Formato</th><th>Favorito</th><th>Comentarios</th><th>Acciones</th>
      </tr></thead>
      <tbody>
        {albumes.map((album, indice) => (
          <AlbumRow key={album.id} album={album} indice={indice}
            onEditar={() => onEditar(album)} onBorrar={onBorrar} />
        ))}
      </tbody>
    </table>
    
  );
}
