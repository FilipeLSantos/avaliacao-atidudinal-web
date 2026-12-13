import { useEffect, useState } from "react";

export function useDebouncedValue<T>(valor: T, atraso: number): T {
  const [valorAtrasado, setValorAtrasado] = useState(valor);

  useEffect(() => {
    const timer = setTimeout(() => setValorAtrasado(valor), atraso);
    return () => clearTimeout(timer);
  }, [valor, atraso]);

  return valorAtrasado;
}
