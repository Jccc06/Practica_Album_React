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

    <form onSubmit={enviar} noValidate className="grid gap-5 text-sm font-medium accent-teal-800 sm:grid-cols-2">
      <div>
        <label>Título <input className="campo mt-1" name="titulo" value={valores.titulo} onChange={handleChange} /></label>
        {errores.titulo && <p className="aviso-error mt-1">{errores.titulo}</p>}
      </div>
      <div>
        <label>Artista <input className="campo mt-1" name="artista" value={valores.artista} onChange={handleChange} /></label>
        {errores.artista && <p className="aviso-error mt-1">{errores.artista}</p>}
      </div>
      <div>
        <label>Género <select className="campo mt-1" name="genero" value={valores.genero} onChange={handleChange}>
        <option value="">Selecciona un género...</option>
        {GENEROS.map(g => <option key={g} value={g}>{g}</option>)}
        </select></label>
        {errores.genero && <p className="aviso-error mt-1">{errores.genero}</p>}
      </div>
      <div>
        <label>Año <input className="campo mt-1" type="number" name="anio" value={valores.anio} onChange={handleChange} /></label>
        {errores.anio && <p className="aviso-error mt-1">{errores.anio}</p>}
      </div>

      <fieldset className="space-x-3">
        <legend className="mb-2">Formato</legend>
        <label><input type="radio" name="formato" value="CD" checked={valores.formato === "CD"} onChange={handleChange} /> CD</label>{" "}
        <label><input type="radio" name="formato" value="Vinilo" checked={valores.formato === "Vinilo"} onChange={handleChange} /> Vinilo</label>{" "}
        <label><input type="radio" name="formato" value="Digital" checked={valores.formato === "Digital"} onChange={handleChange} /> Digital</label>
      </fieldset>
      <p className="self-end"><label><input type="checkbox" name="favorito" checked={valores.favorito} onChange={handleChange} /> Favorito</label></p>
      <label className="sm:col-span-2">Comentarios <textarea className="campo mt-1 min-h-24 resize-y" name="comentarios" value={valores.comentarios} onChange={handleChange} /></label>
      <div className="flex flex-wrap gap-2 border-t border-stone-200 pt-4 sm:col-span-2">
        <Boton variante="principal" type="submit" cargando={guardando}>Guardar</Boton>
        <Boton onClick={onCancelar} disabled={guardando}>Cancelar</Boton>
      </div>
    </form>
    
  );
}
