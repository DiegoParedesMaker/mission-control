import { Mission, AlertLog, AlertType } from './types';

const ALERT_LOG_KEY = 'missionops_alert_log';

function getAlertLog(): AlertLog[] {
  try {
    return JSON.parse(localStorage.getItem(ALERT_LOG_KEY) || '[]');
  } catch { return []; }
}

function saveAlertLog(log: AlertLog[]) {
  localStorage.setItem(ALERT_LOG_KEY, JSON.stringify(log));
}

function wasAlertSent(taskId: string, alertType: AlertType): boolean {
  return getAlertLog().some(a => a.taskId === taskId && a.alertType === alertType);
}

function logAlert(taskId: string, alertType: AlertType) {
  const log = getAlertLog();
  log.push({ taskId, alertType, sentAt: new Date().toISOString() });
  saveAlertLog(log);
}

function daysUntilDue(dueDate: string): number {
  const now = new Date();
  const due = new Date(dueDate);
  return Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

function buildMessage(mission: Mission, alertType: AlertType): string {
  switch (alertType) {
    case '5_dias':
      return `🗓️ *Misión en radar, Soldado!*\nTu misión "${mission.title}" en ${mission.district} vence en 5 días.\nNivel actual: ${mission.percentComplete}% completado.\n¡Aún hay tiempo para sumar +${mission.xpValue} XP con entrega anticipada! 💪`;
    case '1_dia':
      return `🚨 *¡Alerta roja, Operador!*\n"${mission.title}" — ${mission.district} vence MAÑANA.\nEstado: ${mission.percentComplete}% completado.\nComplétala a tiempo y gana XP bonus 🥷`;
    case 'vencida':
      return `🔴 *Misión vencida*\n"${mission.title}" en ${mission.district} ha superado su fecha límite.\nAsignado a: ${mission.assignee}.\nContacta a tu líder para reprogramar.`;
  }
}

export interface PendingAlert {
  mission: Mission;
  alertType: AlertType;
  message: string;
}

export function checkAlerts(missions: Mission[]): PendingAlert[] {
  const pending: PendingAlert[] = [];

  missions.forEach(mission => {
    if (mission.status === 'completada') return;
    const days = daysUntilDue(mission.dueDate);

    if (days <= 0 && !wasAlertSent(mission.id, 'vencida')) {
      pending.push({ mission, alertType: 'vencida', message: buildMessage(mission, 'vencida') });
    } else if (days === 1 && !wasAlertSent(mission.id, '1_dia')) {
      pending.push({ mission, alertType: '1_dia', message: buildMessage(mission, '1_dia') });
    } else if (days <= 5 && days > 1 && !wasAlertSent(mission.id, '5_dias')) {
      pending.push({ mission, alertType: '5_dias', message: buildMessage(mission, '5_dias') });
    }
  });

  return pending;
}

export async function sendZapierAlert(webhookUrl: string, alert: PendingAlert): Promise<boolean> {
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      mode: 'no-cors',
      body: JSON.stringify({
        message: alert.message,
        assignee: alert.mission.assignee,
        task: alert.mission.title,
        district: alert.mission.district,
        priority: alert.mission.priority,
        alertType: alert.alertType,
        timestamp: new Date().toISOString(),
      }),
    });
    logAlert(alert.mission.id, alert.alertType);
    return true;
  } catch {
    return false;
  }
}