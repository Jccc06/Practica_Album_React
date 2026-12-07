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
    <main>
      <h1>Mi colección de álbumes</h1>
      <div>
        <Buscador inicial={busqueda} onBuscar={setBusqueda} />{" "}
        <Boton onClick={abrirCrear} disabled={modalAbierto}>Nuevo álbum</Boton>{" "}
        <Boton onClick={() => setRecargar(n => n + 1)} disabled={cargando || modalAbierto}>Recargar</Boton>{" "}
        <Boton onClick={() => setVista("tabla")} disabled={vista === "tabla"}>Tabla</Boton>{" "}
        <Boton onClick={() => setVista("tarjetas")} disabled={vista === "tarjetas"}>Tarjetas</Boton>
      </div>
      {error && !modalAbierto && <p role="alert">Error: {error}</p>}
      <Modal abierto={modalAbierto} titulo={enEdicion ? "Editar álbum" : "Nuevo álbum"}
        onCerrar={() => { if (!guardando) cerrarModal(); }}>
        {error && <p role="alert">Error: {error}</p>}
        <AlbumForm key={enEdicion?.id ?? "nuevo"} inicial={enEdicion ?? undefined}
          guardando={guardando} onGuardar={guardar} onCancelar={cerrarModal} />
      </Modal>
      {modalAbierto ? null : cargando ? <Spinner /> : visibles.length === 0 ? (
        <p>No hay álbumes que coincidan con «{busqueda}».</p>
      ) : vista === "tabla" ? (
        <AlbumTable albumes={visibles} onEditar={abrirEditar} onBorrar={borrar} />
      ) : (
        <div>
          {visibles.map(album => <AlbumCard key={album.id} album={album} onEditar={abrirEditar} onBorrar={borrar} />)}
        </div>
      )}
    </main>
  );
}
export default App;
