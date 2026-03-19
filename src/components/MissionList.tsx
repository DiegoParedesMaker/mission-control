import type { Mission } from '@/lib/types';
import { getPriorityColor } from '@/lib/types';

interface Props {
  missions: Mission[];
}

export function MissionList({ missions }: Props) {
  const recent = missions.slice(0, 6);

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold flex items-center gap-2">
        <span className="w-1 h-5 bg-primary rounded-full" />
        Desglose de Tareas Recientes
      </h2>
      <div className="space-y-2">
        {recent.map(m => (
          <div key={m.id} className="bg-card rounded-xl p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`w-2 h-2 rounded-full ${
                    m.status === 'completada' ? 'bg-mission-green' :
                    m.status === 'vencida' ? 'bg-mission-red' :
                    m.status === 'en_curso' ? 'bg-mission-teal' : 'bg-muted-foreground'
                  }`} />
                  <span className="text-xs text-muted-foreground uppercase tracking-wide">
                    {m.status === 'en_curso' ? 'Vigente' : m.status}
                  </span>
                </div>
                <h3 className="font-medium text-sm">{m.title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Proyecto: {m.district} · {m.assignee}
                </p>
              </div>
              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${getPriorityColor(m.priority)}`}>
                {m.priority}
              </span>
            </div>
            {m.status !== 'completada' && (
              <div className="mt-3 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${m.percentComplete}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{m.percentComplete}%</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}