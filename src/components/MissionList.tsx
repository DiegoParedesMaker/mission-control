import { useState } from 'react';
import type { Mission } from '@/lib/types';
import { getPriorityColor, getStatusLabel } from '@/lib/types';
import { daysUntilDue } from '@/lib/alerts';
import { Star, ChevronRight } from 'lucide-react';

interface Props {
  missions: Mission[];
  onSelectMission?: (mission: Mission) => void;
}

export function MissionList({ missions, onSelectMission }: Props) {
  const [showCompleted, setShowCompleted] = useState(false);

  const active = missions.filter(m => m.status !== 'completada');
  const completed = missions.filter(m => m.status === 'completada');

  const sorted = [...active].sort((a, b) => {
    if (a.status === 'vencida' && b.status !== 'vencida') return -1;
    if (b.status === 'vencida' && a.status !== 'vencida') return 1;
    const pOrder = { urgente: 0, alta: 1, media: 2, baja: 3 };
    if (pOrder[a.priority] !== pOrder[b.priority]) return pOrder[a.priority] - pOrder[b.priority];
    return a.percentComplete - b.percentComplete;
  });

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold flex items-center gap-2">
        <span className="w-1.5 h-6 bg-primary rounded-full" />
        Misiones Activas
        <span className="text-xs font-normal text-muted-foreground ml-auto">{active.length} en radar</span>
      </h2>
      <div className="space-y-2">
        {sorted.map(m => (
          <MissionCard key={m.id} mission={m} onClick={() => onSelectMission?.(m)} />
        ))}
      </div>

      {completed.length > 0 && (
        <div className="pt-2">
          <button
            onClick={() => setShowCompleted(!showCompleted)}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            {showCompleted ? 'Ocultar' : 'Mostrar'} {completed.length} completadas ✓
          </button>
          {showCompleted && (
            <div className="space-y-2 mt-2 opacity-60">
              {completed.map(m => (
                <MissionCard key={m.id} mission={m} onClick={() => onSelectMission?.(m)} />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function MissionCard({ mission: m, onClick }: { mission: Mission; onClick?: () => void }) {
  const status = getStatusLabel(m.status);
  const days = daysUntilDue(m.dueDate);
  const isOverdue = days <= 0 && m.status !== 'completada';
  const isUrgent = days <= 1 && m.status !== 'completada';

  return (
    <div
      onClick={onClick}
      className={`bg-card rounded-xl p-4 cursor-pointer border transition-all hover:border-primary/30 ${
        isOverdue ? 'border-destructive/30 card-glow-red' : 'border-border card-glow'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${status.color}`}>
              {status.label}
            </span>
            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${getPriorityColor(m.priority)}`}>
              {m.priority}
            </span>
            {isUrgent && (
              <span className="text-[10px] animate-pulse-glow">⚠️</span>
            )}
          </div>
          <h3 className="font-semibold text-sm">{m.title}</h3>
          <p className="text-xs text-muted-foreground mt-1">
            🏗️ {m.district} · 👤 {m.assignee}
          </p>
          {m.status !== 'completada' && (
            <p className={`text-[10px] mt-1 ${isOverdue ? 'text-destructive font-medium' : 'text-muted-foreground'}`}>
              {isOverdue ? `⏰ Venció hace ${Math.abs(days)} día(s)` : `📅 ${days} día(s) restantes`}
            </p>
          )}
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-xs text-muted-foreground font-medium">+{m.xpValue} XP</span>
          <ChevronRight size={16} className="text-muted-foreground" />
        </div>
      </div>
      {m.status !== 'completada' && (
        <div className="mt-3 flex items-center gap-2">
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${isOverdue ? 'bg-destructive' : 'bg-primary'}`}
              style={{ width: `${m.percentComplete}%` }}
            />
          </div>
          <span className="text-xs text-muted-foreground font-medium">{m.percentComplete}%</span>
        </div>
      )}
    </div>
  );
}
