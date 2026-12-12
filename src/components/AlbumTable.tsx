import type { Album } from "../tipos.ts";
import { AlbumRow } from "./AlbumRow.tsx";

interface AlbumTableProps {
  albumes: Album[];
  onEditar: (album: Album) => void;
  onBorrar: (id: number) => void;
}

export function AlbumTable({ albumes, onEditar, onBorrar }: AlbumTableProps) {
  return (

    <div className="panel overflow-x-auto" role="region" aria-label="Tabla de álbumes" tabIndex={0}>
    <table className="w-full min-w-4xl text-left text-sm">
      <thead className="bg-teal-950 text-white [&_th]:px-3 [&_th]:py-3"><tr>
        <th>#</th><th>Título</th><th>Artista</th><th>Género</th>
        <th>Año</th><th>Formato</th><th>Favorito</th><th>Comentarios</th><th>Acciones</th>
      </tr></thead>
      <tbody className="divide-y divide-stone-200">
        {albumes.map((album, indice) => (
          <AlbumRow key={album.id} album={album} indice={indice}
            onEditar={() => onEditar(album)} onBorrar={onBorrar} />
        ))}
      </tbody>
    </table>
    </div>
    
  );
}
