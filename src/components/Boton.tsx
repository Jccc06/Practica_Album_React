import type { ButtonHTMLAttributes, ReactNode } from "react";

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  cargando?: boolean;
  variante?: "normal" | "principal" | "peligro" | "vista";
}

const colores = {
  normal: "border-stone-400 bg-white text-stone-800 enabled:hover:bg-stone-100",
  principal: "border-teal-800 bg-teal-800 text-white enabled:hover:bg-teal-950",
  peligro: "border-red-300 bg-white text-red-800 enabled:hover:bg-red-50",
  vista: "border-teal-700 bg-white text-teal-900 enabled:hover:bg-teal-50 disabled:bg-teal-900 disabled:text-white",
};

export function Boton({ children, cargando = false, disabled, type = "button", variante = "normal", className = "", ...props }: BotonProps) {
  return (

    <button type={type} disabled={disabled || cargando} {...props}
      className={`min-h-11 rounded-lg border px-3 py-2 text-sm font-semibold enabled:cursor-pointer disabled:cursor-default ${variante !== "vista" ? "disabled:opacity-60" : ""} ${colores[variante]} ${className}`}>
      {cargando ? "Guardando..." : children}
    </button>
    
  );
}
