import { useEffect } from "react";
import type { ReactNode } from "react";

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
  return <section><h2>{titulo}</h2><button type="button" onClick={onCerrar}>Cerrar</button>{children}<hr /></section>;
}
