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

    <label>
      Buscar: <input value={texto} onChange={alEscribir} placeholder="Título, artista o género" />
    </label>
    
  );
}
