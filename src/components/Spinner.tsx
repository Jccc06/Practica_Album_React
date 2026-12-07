interface SpinnerProps { texto?: string; }

export function Spinner({ texto = "Cargando..." }: SpinnerProps) {

  return <div role="status">{texto}</div>;
  
}
