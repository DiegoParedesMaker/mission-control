import type { Mission, Hero } from '@/lib/types';
import { Target, Zap, CheckCircle2 } from 'lucide-react';
import { daysUntilDue } from '@/lib/alerts';
import { getPriorityColor } from '@/lib/types';

interface Props {
  hero: Hero | null;
  missions: Mission[];
  onSelectMission?: (mission: Mission) => void;
}

export function FocusMode({ hero, missions, onSelectMission }: Props) {
  const todayMissions = missions
    .filter(m => m.status !== 'completada')
    .sort((a, b) => daysUntilDue(a.dueDate) - daysUntilDue(b.dueDate))
    .slice(0, 5);

  const completedToday = missions.filter(m => m.status === 'completada').length;
  const totalTarget = 5;
  const progressPercent = Math.min((completedToday / totalTarget) * 100, 100);

  return (
    <section className="space-y-5 animate-fade-in">
      {/* Hero header */}
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-2xl">
          🦸
        </div>
        <div>
          <h2 className="text-xl font-display font-bold">
            {hero ? hero.name : 'Mi Enfoque'}
          </h2>
          <p className="text-xs text-muted-foreground">
            {hero ? hero.role : 'Modo concentración activo'}
          </p>
        </div>
      </div>

      {/* Daily progress */}
      <div className="bg-card rounded-xl p-4 border border-border card-glow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground uppercase tracking-wider font-display">Progreso Diario</span>
          <span className="text-sm font-display font-bold text-primary">
            {completedToday}/{totalTarget} misiones hoy
          </span>
        </div>
        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-mission-green rounded-full transition-all"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Hero stats */}
      {hero && (
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-card rounded-xl p-3 border border-border text-center">
            <Target size={16} className="text-primary mx-auto mb-1" />
            <span className="text-lg font-display font-bold">{hero.missionsActive}</span>
            <p className="text-[9px] text-muted-foreground">Activas</p>
          </div>
          <div className="bg-card rounded-xl p-3 border border-border text-center">
            <Zap size={16} className="text-mission-amber mx-auto mb-1" />
            <span className="text-lg font-display font-bold">{hero.xp}</span>
            <p className="text-[9px] text-muted-foreground">XP Total</p>
          </div>
          <div className="bg-card rounded-xl p-3 border border-border text-center">
            <CheckCircle2 size={16} className="text-mission-green mx-auto mb-1" />
            <span className="text-lg font-display font-bold">{hero.missionsCompleted}</span>
            <p className="text-[9px] text-muted-foreground">Completadas</p>
          </div>
        </div>
      )}

      {/* Priority missions */}
      <div className="space-y-2">
        <h3 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider">
          Misiones Prioritarias
        </h3>
        {todayMissions.map(m => {
          const days = daysUntilDue(m.dueDate);
          const isOverdue = days <= 0;
          return (
            <div
              key={m.id}
              onClick={() => onSelectMission?.(m)}
              className={`bg-card rounded-xl p-3 border cursor-pointer hover:border-primary/30 transition-all ${
                isOverdue ? 'border-destructive/30' : 'border-border'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${getPriorityColor(m.priority)}`}>
                  {m.priority}
                </span>
                <span className="text-sm font-medium truncate flex-1">{m.title}</span>
                <span className={`text-[10px] ${isOverdue ? 'text-destructive' : 'text-muted-foreground'}`}>
                  {isOverdue ? `−${Math.abs(days)}d` : `${days}d`}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${isOverdue ? 'bg-destructive' : 'bg-primary'}`}
                    style={{ width: `${m.percentComplete}%` }}
                  />
                </div>
                <span className="text-[10px] text-muted-foreground">{m.percentComplete}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
