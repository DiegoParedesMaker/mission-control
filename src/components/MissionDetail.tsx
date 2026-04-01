import { ArrowLeft, Clock, User, Crosshair } from 'lucide-react';
import type { Mission } from '@/lib/types';
import { getPriorityColor, getStatusLabel } from '@/lib/types';
import { daysUntilDue } from '@/lib/alerts';

interface Props {
  mission: Mission;
  onBack: () => void;
}

export function MissionDetail({ mission, onBack }: Props) {
  const status = getStatusLabel(mission.status);
  const days = daysUntilDue(mission.dueDate);
  const isOverdue = days <= 0 && mission.status !== 'completada';

  return (
    <section className="space-y-5 animate-fade-in">
      <button onClick={onBack} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft size={16} /> Volver a misiones
      </button>

      {/* Priority badge */}
      <div className="flex items-center gap-2">
        <span className={`text-xs font-bold uppercase px-3 py-1 rounded-full ${getPriorityColor(mission.priority)}`}>
          {mission.priority}
        </span>
        <span className={`text-xs font-bold uppercase px-3 py-1 rounded-full ${status.color}`}>
          {status.label}
        </span>
      </div>

      {/* Title */}
      <h1 className="text-2xl font-display font-bold leading-tight">
        {mission.title}
      </h1>

      {/* Meta */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 bg-card rounded-xl p-4 border border-border">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-lg">
            🦸
          </div>
          <div>
            <p className="font-display font-semibold text-sm">{mission.assignee}</p>
            <p className="text-xs text-muted-foreground">Lead Urban Planner</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Clock size={14} />
              <span className="text-[10px] uppercase tracking-wider">Plazo</span>
            </div>
            <p className={`text-sm font-semibold ${isOverdue ? 'text-destructive' : 'text-foreground'}`}>
              {isOverdue ? `Venció hace ${Math.abs(days)}d` : `${days} día(s)`}
            </p>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Crosshair size={14} />
              <span className="text-[10px] uppercase tracking-wider">XP</span>
            </div>
            <p className="text-sm font-semibold text-mission-amber">+{mission.xpValue} XP</p>
          </div>
        </div>

        <div className="bg-card rounded-xl p-4 border border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Progreso de Misión</span>
            <span className="text-sm font-display font-bold text-primary">{mission.percentComplete}%</span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${isOverdue ? 'bg-destructive' : 'bg-gradient-to-r from-primary to-mission-green'}`}
              style={{ width: `${mission.percentComplete}%` }}
            />
          </div>
        </div>

        <div className="bg-card rounded-xl p-4 border border-border space-y-2">
          <p className="text-xs text-muted-foreground">🏗️ Proyecto: <span className="text-foreground font-medium">{mission.district}</span></p>
          <p className="text-xs text-muted-foreground">📅 Inicio: <span className="text-foreground">{mission.startDate}</span></p>
          <p className="text-xs text-muted-foreground">🏁 Vencimiento: <span className={isOverdue ? 'text-destructive font-medium' : 'text-foreground'}>{mission.dueDate}</span></p>
        </div>
      </div>

      {mission.status !== 'completada' && (
        <button className="w-full bg-primary text-primary-foreground rounded-xl py-3 font-display font-bold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
          <Crosshair size={16} /> Iniciar Enfoque Profundo
        </button>
      )}
    </section>
  );
}
