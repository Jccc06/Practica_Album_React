interface SpinnerProps { texto?: string; }

export function Spinner({ texto = "Cargando..." }: SpinnerProps) {

  return <div className="panel flex items-center justify-center gap-3 p-8 text-teal-900" role="status">
    <span aria-hidden="true" className="size-5 rounded-full border-2 border-teal-200 border-t-teal-800 motion-safe:animate-spin" />
    {texto}
  </div>;
  
}
