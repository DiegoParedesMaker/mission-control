import { useState, useRef } from 'react';
import { Upload, FileText, Check } from 'lucide-react';
import { parseCSV } from '@/lib/data';
import type { Mission } from '@/lib/types';

interface Props {
  onImport: (missions: Mission[]) => void;
}

export function CSVImport({ onImport }: Props) {
  const [imported, setImported] = useState(false);
  const [count, setCount] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const missions = parseCSV(text);
      setCount(missions.length);
      setImported(true);
      onImport(missions);
    };
    reader.readAsText(file);
  };

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold flex items-center gap-2">
        <span className="w-1 h-5 bg-primary rounded-full" />
        Importar desde Planner
      </h2>
      <p className="text-sm text-muted-foreground">
        Exporta tu plan de Planner como CSV y súbelo aquí para convertir las tareas en misiones.
      </p>

      <div
        onClick={() => fileRef.current?.click()}
        className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center gap-3 cursor-pointer hover:border-primary/50 transition-colors"
      >
        {imported ? (
          <>
            <Check size={32} className="text-mission-green" />
            <p className="text-sm text-mission-green font-medium">{count} misiones importadas</p>
          </>
        ) : (
          <>
            <Upload size={32} className="text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Arrastra tu CSV aquí o haz clic</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <FileText size={14} /> .csv
            </div>
          </>
        )}
      </div>

      <input
        ref={fileRef}
        type="file"
        accept=".csv"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />

      <div className="bg-card rounded-xl p-4">
        <h3 className="text-sm font-medium mb-2">Columnas esperadas:</h3>
        <div className="flex flex-wrap gap-1.5">
          {['Nombre/Tarea', 'Asignado', 'Distrito/Proyecto', 'Prioridad', 'Estado', 'Fecha inicio', 'Fecha vencimiento', '% Completado'].map(col => (
            <span key={col} className="text-[10px] px-2 py-1 bg-secondary rounded-full text-secondary-foreground">
              {col}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}