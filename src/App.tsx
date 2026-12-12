import { useEffect, useMemo, useRef, useState } from "react";
import { Buscador } from "./components/Buscador.tsx";
import { Boton } from "./components/Boton.tsx";
import { Modal } from "./components/Modal.tsx";
import { AlbumCard } from "./components/AlbumCard.tsx";
import { AlbumForm } from "./components/AlbumForm.tsx";
import { AlbumTable } from "./components/AlbumTable.tsx";
import { Spinner } from "./components/Spinner.tsx";
import { api } from "./api.ts";
import type { Album, NuevoAlbum } from "./tipos.ts";

function App() {
  const [albumes, setAlbumes] = useState<Album[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [recargar, setRecargar] = useState(0);

  const [busqueda, setBusqueda] = useState(() => localStorage.getItem("busquedaAlbumes") ?? "");
  const [busquedaDebounced, setBusquedaDebounced] = useState(busqueda);
  const timerRef = useRef<number | null>(null);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [enEdicion, setEnEdicion] = useState<Album | null>(null);
  const [vista, setVista] = useState<"tabla" | "tarjetas">("tabla");

  useEffect(() => {
    const controller = new AbortController();
    async function cargar() {
      setCargando(true);
      setError(null);
      try {
        const datos = await api.listar(controller.signal);
        setAlbumes(datos);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setCargando(false);
      }
    }
    void cargar();
    return () => controller.abort();
  }, [recargar]);


  useEffect(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setBusquedaDebounced(busqueda), 300);
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [busqueda]);



  useEffect(() => {
    localStorage.setItem("busquedaAlbumes", busquedaDebounced);
  }, [busquedaDebounced]);


  const visibles = useMemo(() => albumes.filter(a => {
    const texto = busquedaDebounced.toLowerCase();
    return a.titulo.toLowerCase().includes(texto) || a.artista.toLowerCase().includes(texto) || a.genero.toLowerCase().includes(texto);
  }), [albumes, busquedaDebounced]);


  const abrirCrear = () => {
    setError(null);
    setEnEdicion(null);
    setModalAbierto(true);
  };


  const abrirEditar = (album: Album) => {
    setError(null);
    setEnEdicion(album);
    setModalAbierto(true);
  };


  const cerrarModal = () => {
    setModalAbierto(false);
    setEnEdicion(null);
  };


  const guardar = async (datos: NuevoAlbum) => {
    setGuardando(true);
    setError(null);
    try {
      if (enEdicion) await api.actualizar(enEdicion.id, datos);
      else await api.crear(datos);
      cerrarModal();
      setRecargar(n => n + 1);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setGuardando(false);
    }
  };

  
  const borrar = async (id: number) => {
    setError(null);
    try {
      await api.eliminar(id);
      setRecargar(n => n + 1);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <main className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-8 sm:py-10">
      <header className="rounded-2xl bg-teal-950 px-6 py-8 text-white sm:px-10 sm:py-12">
        <h1 className="border-l-4 border-amber-300 pl-4 text-3xl font-bold tracking-tight sm:text-5xl">Mi colección de álbumes</h1>
      </header>
      <div className="panel flex flex-wrap items-end gap-3 p-4 sm:p-5">
        <Buscador inicial={busqueda} onBuscar={setBusqueda} />
        <div className="flex flex-wrap gap-2">
          <Boton variante="principal" onClick={abrirCrear} disabled={modalAbierto}>Nuevo álbum</Boton>
          <Boton onClick={() => setRecargar(n => n + 1)} disabled={cargando || modalAbierto}>Recargar</Boton>
        </div>
        <div className="flex gap-2" role="group" aria-label="Vista de la colección">
          <Boton variante="vista" onClick={() => setVista("tabla")} disabled={vista === "tabla"}>Tabla</Boton>
          <Boton variante="vista" onClick={() => setVista("tarjetas")} disabled={vista === "tarjetas"}>Tarjetas</Boton>
        </div>
      </div>
      {error && !modalAbierto && <p className="aviso-error" role="alert">Error: {error}</p>}
      <Modal abierto={modalAbierto} titulo={enEdicion ? "Editar álbum" : "Nuevo álbum"}
        onCerrar={() => { if (!guardando) cerrarModal(); }}>
        {error && <p className="aviso-error" role="alert">Error: {error}</p>}
        <AlbumForm key={enEdicion?.id ?? "nuevo"} inicial={enEdicion ?? undefined}
          guardando={guardando} onGuardar={guardar} onCancelar={cerrarModal} />
      </Modal>
      {modalAbierto ? null : cargando ? <Spinner /> : visibles.length === 0 ? (
        <p className="panel wrap-anywhere p-8 text-center text-stone-700">No hay álbumes que coincidan con «{busqueda}».</p>
      ) : vista === "tabla" ? (
        <AlbumTable albumes={visibles} onEditar={abrirEditar} onBorrar={borrar} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map(album => <AlbumCard key={album.id} album={album} onEditar={abrirEditar} onBorrar={borrar} />)}
        </div>
      )}
    </main>
  );
}
export default App;
