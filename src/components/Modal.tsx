import { useEffect } from "react";
import type { ReactNode } from "react";
import { Boton } from "./Boton.tsx";

interface ModalProps {

  abierto: boolean;
  titulo: string;
  onCerrar: () => void;
  children: ReactNode;

}
export function Modal({ abierto, titulo, onCerrar, children }: ModalProps) {

  useEffect(() => {
    if (!abierto) return;
    function teclaEsc(e: KeyboardEvent) {
      if (e.key === "Escape") onCerrar();
    }
    window.addEventListener("keydown", teclaEsc);
    return () => window.removeEventListener("keydown", teclaEsc);
  }, [abierto, onCerrar]);
  if (!abierto) return null;
  return (
    <section className="panel mx-auto max-w-2xl space-y-5 p-5 sm:p-8">
      <div className="flex items-center justify-between gap-3 border-b border-stone-200 pb-4">
        <h2 className="text-2xl font-bold">{titulo}</h2>
        <Boton onClick={onCerrar}>Cerrar</Boton>
      </div>
      {children}
    </section>
  );
}
