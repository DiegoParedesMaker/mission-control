import { useState } from 'react';
import { AlertTriangle, Bell, Zap, RefreshCw } from 'lucide-react';
import { checkAlerts, generateAlertPreview, daysUntilDue } from '@/lib/alerts';
import type { Mission, AlertType } from '@/lib/types';
import { getStatusLabel } from '@/lib/types';

interface Props {
  missions: Mission[];
}

export function AlertCenter({ missions }: Props) {
  const [simulatedAlerts, setSimulatedAlerts] = useState<{ mission: Mission; type: AlertType; message: string }[]>([]);
  const alerts = checkAlerts(missions);

  const nearDeadline = missions
    .filter(m => m.status !== 'completada')
    .map(m => ({ ...m, daysLeft: daysUntilDue(m.dueDate) }))
    .sort((a, b) => a.daysLeft - b.daysLeft)
    .slice(0, 8);

  const simulateAlert = (mission: Mission, type: AlertType) => {
    const message = generateAlertPreview(mission, type);
    setSimulatedAlerts(prev => [{ mission, type, message }, ...prev]);
  };

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-xl font-display font-bold flex items-center gap-2">
          <Bell size={22} className="text-mission-amber" />
          Centro de Alertas
        </h2>
        <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">
          Simulación de Misión — Centro de Pruebas Tácticas
        </p>
      </div>

      {/* Pending real alerts */}
      {alerts.length > 0 && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-destructive">
            <AlertTriangle size={16} />
            <span className="text-sm font-bold">{alerts.length} Alerta(s) Pendiente(s)</span>
          </div>
          {alerts.map((a, i) => (
            <div key={i} className="bg-background/50 rounded-lg p-3 text-sm whitespace-pre-line">
              {a.message}
            </div>
          ))}
        </div>
      )}

      {/* Mission timeline */}
      <div className="space-y-2">
        <h3 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider">
          Activador Planner
        </h3>
        {nearDeadline.map(m => {
          const status = getStatusLabel(m.status);
          const isOverdue = m.daysLeft <= 0;
          const isUrgent = m.daysLeft <= 1;
          return (
            <div key={m.id} className={`bg-card rounded-xl p-3 border ${isOverdue ? 'border-destructive/30' : 'border-border'}`}>
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                  isOverdue ? 'bg-destructive/20 text-destructive' : 
                  isUrgent ? 'bg-mission-amber/20 text-mission-amber' :
                  status.color
                }`}>
                  {isOverdue ? 'ATRASADA' : isUrgent ? 'MAÑANA' : `${m.daysLeft}d`}
                </span>
                <span className="text-xs font-medium truncate flex-1">{m.title}</span>
              </div>
              <p className="text-[10px] text-muted-foreground">
                🏗️ {m.district} · 👤 {m.assignee}
              </p>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => simulateAlert(m, isOverdue ? 'vencida' : isUrgent ? '1_dia' : '5_dias')}
                  className="text-[10px] px-2 py-1 rounded bg-destructive/20 text-destructive hover:bg-destructive/30 transition-colors font-medium flex items-center gap-1"
                >
                  <Zap size={10} /> Simular Alerta
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Simulated alerts output */}
      {simulatedAlerts.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-display font-semibold text-mission-amber flex items-center gap-1">
              <Zap size={14} /> Alertas Simuladas
            </h3>
            <button
              onClick={() => setSimulatedAlerts([])}
              className="text-[10px] text-muted-foreground flex items-center gap-1 hover:text-foreground"
            >
              <RefreshCw size={10} /> Limpiar
            </button>
          </div>
          {simulatedAlerts.map((a, i) => (
            <div key={i} className={`rounded-xl p-4 text-sm whitespace-pre-line border ${
              a.type === 'vencida' || a.type === '1_dia'
                ? 'bg-destructive/10 border-destructive/20 text-destructive-foreground'
                : 'bg-mission-amber/10 border-mission-amber/20 text-foreground'
            }`}>
              {a.message}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
