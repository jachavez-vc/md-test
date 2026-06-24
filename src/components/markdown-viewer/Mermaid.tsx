"use client";

import { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";

mermaid.initialize({
  startOnLoad: false,
  securityLevel: "loose",
  theme: "default",
});

export default function Mermaid({ chart }: { chart: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const render = async () => {
      if (!ref.current) return;

      const id = `mermaid-${crypto.randomUUID()}`;

      try {
        setError(null);
        // Limpiar contenido anterior
        ref.current.innerHTML = "";
        
        const { svg } = await mermaid.render(id, chart);
        ref.current.innerHTML = svg;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Error al renderizar diagrama";
        console.error("Mermaid render error:", err);
        setError(errorMessage);
        if (ref.current) {
          ref.current.innerHTML = `<div style="color:#dc2626; padding:1rem; background:#fee2e2; border-radius:0.5rem; font-family:monospace;">
            <strong>Error en diagrama Mermaid:</strong><br/>
            ${errorMessage}
          </div>`;
        }
      }
    };

    render();
  }, [chart]);

  return (
    <div 
      className="my-6 overflow-auto rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900" 
      ref={ref} 
      suppressHydrationWarning
    />
  );
}