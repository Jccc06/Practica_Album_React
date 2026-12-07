import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import type { Album, NuevoAlbum } from "../tipos.ts";
import { Boton } from "./Boton.tsx";

interface AlbumFormProps {
  inicial?: Partial<Album>;
  guardando?: boolean;
  onCancelar: () => void;
  onGuardar: (datos: NuevoAlbum) => void;
}

type AlbumFormValores = {
  titulo: string;
  artista: string;
  genero: string;
  anio: string;
  formato: Album["formato"];
  favorito: boolean;
  comentarios: string;
};

const GENEROS = ["Rock", "Pop", "Jazz", "Electrónica", "Hip hop", "Clásica", "Otros"];
type ErroresForm = Partial<Record<keyof AlbumFormValores, string>>;

export function AlbumForm({ inicial = {}, guardando = false, onGuardar, onCancelar }: AlbumFormProps) {
  const [valores, setValores] = useState<AlbumFormValores>(() => ({
    titulo: inicial.titulo ?? "",
    artista: inicial.artista ?? "",
    genero: inicial.genero ?? "",
    anio: String(inicial.anio ?? ""),
    formato: inicial.formato ?? "CD",
    favorito: inicial.favorito ?? false,
    comentarios: inicial.comentarios ?? "",
  }));

  const [errores, setErrores] = useState<ErroresForm>({});

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setValores(v => ({ ...v, [name]: type === "checkbox" ? checked : value }) as AlbumFormValores);
  }

  function validar(v: AlbumFormValores): ErroresForm {
    const nuevosErrores: ErroresForm = {};
    if (!v.titulo.trim()) nuevosErrores.titulo = "El título es obligatorio";
    if (!v.artista.trim()) nuevosErrores.artista = "El artista es obligatorio";
    if (!v.genero) nuevosErrores.genero = "Selecciona un género";
    const anio = Number(v.anio);
    if (!v.anio.trim() || Number.isNaN(anio) || !Number.isInteger(anio) || anio < 1900 || anio > new Date().getFullYear()) {
      nuevosErrores.anio = "Introduce un año válido (desde 1900 hasta el actual)";
    }
    return nuevosErrores;
  }

  function enviar(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validar(valores);
    setErrores(errs);
    if (Object.keys(errs).length > 0) return;
    onGuardar({
      titulo: valores.titulo.trim(),
      artista: valores.artista.trim(),
      genero: valores.genero,
      anio: Number(valores.anio),
      formato: valores.formato,
      favorito: valores.favorito,
      comentarios: valores.comentarios.trim(),
    });
  }

  return (

    <form onSubmit={enviar} noValidate>
      <p><label>Título <input name="titulo" value={valores.titulo} onChange={handleChange} /></label></p>
      {errores.titulo && <p>{errores.titulo}</p>}
      <p><label>Artista <input name="artista" value={valores.artista} onChange={handleChange} /></label></p>
      {errores.artista && <p>{errores.artista}</p>}
      <p><label>Género <select name="genero" value={valores.genero} onChange={handleChange}>
        <option value="">Selecciona un género...</option>
        {GENEROS.map(g => <option key={g} value={g}>{g}</option>)}
      </select></label></p>
      {errores.genero && <p>{errores.genero}</p>}
      <p><label>Año <input type="number" name="anio" value={valores.anio} onChange={handleChange} /></label></p>
      {errores.anio && <p>{errores.anio}</p>}

      <fieldset>
        <legend>Formato</legend>
        <label><input type="radio" name="formato" value="CD" checked={valores.formato === "CD"} onChange={handleChange} /> CD</label>{" "}
        <label><input type="radio" name="formato" value="Vinilo" checked={valores.formato === "Vinilo"} onChange={handleChange} /> Vinilo</label>{" "}
        <label><input type="radio" name="formato" value="Digital" checked={valores.formato === "Digital"} onChange={handleChange} /> Digital</label>
      </fieldset>
      <p><label><input type="checkbox" name="favorito" checked={valores.favorito} onChange={handleChange} /> Favorito</label></p>
      <p><label>Comentarios <textarea name="comentarios" value={valores.comentarios} onChange={handleChange} /></label></p>
      <div>
        <Boton type="submit" cargando={guardando}>Guardar</Boton>{" "}
        <Boton onClick={onCancelar} disabled={guardando}>Cancelar</Boton>
      </div>
    </form>
    
  );
}
