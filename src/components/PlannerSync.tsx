import { useState, useRef } from 'react';
import { Upload, FileText, Check, RefreshCw, Wifi } from 'lucide-react';
import { parseCSV, buildProjects } from '@/lib/data';
import type { Mission } from '@/lib/types';
import { ProjectCard } from '@/components/ProjectCard';

interface Props {
  onImport: (missions: Mission[]) => void;
  missions: Mission[];
}

export function PlannerSync({ onImport, missions }: Props) {
  const [imported, setImported] = useState(false);
  const [count, setCount] = useState(0);
  const [lastSync, setLastSync] = useState<string | null>(
    localStorage.getItem('herotask_last_sync')
  );
  const fileRef = useRef<HTMLInputElement>(null);
  const projects = buildProjects(missions);

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const parsed = parseCSV(text);
      setCount(parsed.length);
      setImported(true);
      const now = new Date().toLocaleString();
      setLastSync(now);
      localStorage.setItem('herotask_last_sync', now);
      onImport(parsed);
    };
    reader.readAsText(file);
  };

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-xl font-display font-bold flex items-center gap-2">
          <RefreshCw size={20} className="text-primary" />
          Sincronización de Planner
        </h2>
        <p className="text-xs text-muted-foreground mt-1">
          Conecta tu exportación de Microsoft Planner para desplegar misiones AEC.
        </p>
      </div>

      {/* Connection banner */}
      <div className="bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/25 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <Wifi size={16} className={missions.length > 0 ? 'text-mission-green' : 'text-muted-foreground'} />
          <span className={`text-sm font-display font-semibold ${missions.length > 0 ? 'text-mission-green' : 'text-muted-foreground'}`}>
            {missions.length > 0 ? 'Conexión Activa' : 'Sin Datos'}
          </span>
        </div>
        {lastSync && (
          <p className="text-[10px] text-muted-foreground">
            Última sincronización: {lastSync}
          </p>
        )}
        <p className="text-[10px] text-muted-foreground mt-1">
          {missions.length} misiones cargadas · {projects.length} proyectos detectados
        </p>
      </div>

      {/* Upload area */}
      <div
        onClick={() => fileRef.current?.click()}
        className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center gap-3 cursor-pointer hover:border-primary/50 transition-colors"
      >
        {imported ? (
          <>
            <Check size={32} className="text-mission-green" />
            <p className="text-sm text-mission-green font-display font-semibold">{count} misiones desplegadas</p>
            <p className="text-[10px] text-muted-foreground">Haz clic para sincronizar nuevamente</p>
          </>
        ) : (
          <>
            <Upload size={32} className="text-muted-foreground" />
            <p className="text-sm text-muted-foreground font-medium">Arrastra tu CSV de Planner aquí</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <FileText size={14} /> .csv exportado de Microsoft Planner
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

      {/* Projects detected */}
      {projects.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider">
            Proyectos Disponibles
          </h3>
          {projects.map(p => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </div>
      )}

      {/* Expected columns */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="text-xs font-display font-semibold mb-2 uppercase tracking-wider text-muted-foreground">Columnas Compatibles</h3>
        <div className="flex flex-wrap gap-1.5">
          {['Nombre de la tarea', 'Asignado a', 'Etiqueta', 'Prioridad', 'Progreso', 'Fecha inicio', 'Vencimiento', '% Completado'].map(col => (
            <span key={col} className="text-[10px] px-2 py-1 bg-secondary rounded-full text-secondary-foreground">
              {col}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
