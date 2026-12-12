import type { Album } from "../tipos.ts";
import { Boton } from "./Boton.tsx";

interface AlbumRowProps {
  album: Album;
  indice: number;
  onEditar: (id: number) => void;
  onBorrar: (id: number) => void;
}

export function AlbumRow({ album, indice, onEditar, onBorrar }: AlbumRowProps) {
  return (

    <tr className="even:bg-stone-50 [&>td]:px-3 [&>td]:py-3">
      <td>{indice + 1}</td>
      <td className="font-semibold">{album.titulo}</td>
      <td>{album.artista}</td>
      <td>{album.genero}</td>
      <td>{album.anio}</td>
      <td>{album.formato}</td>
      <td>{album.favorito ? "Sí" : "No"}</td>
      <td>{album.comentarios}</td>
      <td className="whitespace-nowrap">
        <Boton onClick={() => onEditar(album.id)}>Editar</Boton>{" "}
        <Boton variante="peligro" onClick={() => onBorrar(album.id)}>Borrar</Boton>
      </td>
    </tr>
    
  );
}
