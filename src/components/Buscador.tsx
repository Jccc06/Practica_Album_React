import { useState } from "react";
import type { ChangeEvent } from "react";

interface BuscadorProps {
  inicial: string;
  onBuscar: (texto: string) => void;
}

export function Buscador({ inicial, onBuscar }: BuscadorProps) {

  const [texto, setTexto] = useState(inicial);

  function alEscribir(e: ChangeEvent<HTMLInputElement>) {

    const valor = e.target.value;
    setTexto(valor);
    onBuscar(valor);

  }
  return (

    <label className="grid w-full gap-1 text-sm font-semibold sm:min-w-56 sm:flex-1">
      Buscar: <input className="campo" value={texto} onChange={alEscribir} placeholder="Título, artista o género" />
    </label>
    
  );
}
