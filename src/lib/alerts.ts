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

export function daysUntilDue(dueDate: string): number {
  const now = new Date();
  const due = new Date(dueDate);
  return Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

// Mensajes graciosos para alertas URGENTES (1 día o vencidas)
const URGENT_MESSAGES = [
  '💣 ¡Soldado, tu misión EXPLOTA mañana! No hay tiempo para café.',
  '🚨 ¡CÓDIGO ROJO! "{title}" vence mañana. ¡Mueve esas manos!',
  '⚡ ¡Alerta máxima, héroe! Tu misión en {district} necesita un milagro... o que trabajes hoy.',
  '🔥 ¡FUEGO EN LA BASE! "{title}" está a punto de arder. ¡Apágalo YA!',
  '🥷 Misión casi fallida: "{title}". Tu reputación de héroe pende de un hilo...',
  '💀 ¿Recuerdas "{title}"? Ella no te ha olvidado. Vence MAÑANA.',
  '🎯 ¡Francotirador necesitado! "{title}" en {district} requiere un disparo de precisión. Tienes 24h.',
];

// Mensajes relajados para pendientes de la semana (5 días)
const WEEKLY_MESSAGES = [
  '🧐 Tranquilo, héroe. "{title}" vence en {days} días... pero no te confíes.',
  '📋 Recordatorio amistoso: "{title}" en {district} aún te espera. Tienes {days} días.',
  '☕ Hey, tómate un café y planifica "{title}". Tienes {days} días, pero el tiempo vuela.',
  '🗓️ Tu misión "{title}" aparece en el radar. {days} días para el despliegue final.',
  '🦸 Un héroe siempre planifica. "{title}" vence en {days} días. ¡Adelántate!',
  '🎮 Misión desbloqueada: "{title}" en {district}. {days} días para ganar +{xp} XP.',
];

// Mensajes para misiones vencidas
const OVERDUE_MESSAGES = [
  '☠️ GAME OVER para "{title}". Venció hace {days} día(s). ¡Contacta a tu Comandante!',
  '🔴 Misión fallida: "{title}" en {district}. Hora de reagruparse y reprogramar.',
  '💔 "{title}" ha caído. No hay XP para misiones vencidas. ¡Rescátala!',
  '🏚️ La misión "{title}" está abandonada. {assignee}, tu equipo te necesita.',
  '⚠️ ALERTA: "{title}" superó su fecha límite. Sin acción = sin puntos.',
];

function pickRandom(arr: string[]): string {
  return arr[Math.floor(Math.random() * arr.length)];
}

function fillTemplate(template: string, mission: Mission, days: number): string {
  return template
    .replace(/\{title\}/g, mission.title)
    .replace(/\{district\}/g, mission.district)
    .replace(/\{assignee\}/g, mission.assignee)
    .replace(/\{days\}/g, Math.abs(days).toString())
    .replace(/\{xp\}/g, mission.xpValue.toString())
    .replace(/\{percent\}/g, mission.percentComplete.toString());
}

function buildMessage(mission: Mission, alertType: AlertType): string {
  const days = daysUntilDue(mission.dueDate);
  switch (alertType) {
    case '1_dia':
      return fillTemplate(pickRandom(URGENT_MESSAGES), mission, days);
    case '5_dias':
      return fillTemplate(pickRandom(WEEKLY_MESSAGES), mission, days);
    case 'vencida':
      return fillTemplate(pickRandom(OVERDUE_MESSAGES), mission, days);
  }
}

export interface PendingAlert {
  mission: Mission;
  alertType: AlertType;
  message: string;
  severity: 'critical' | 'warning' | 'info';
}

export function checkAlerts(missions: Mission[]): PendingAlert[] {
  const pending: PendingAlert[] = [];

  missions.forEach(mission => {
    if (mission.status === 'completada') return;
    const days = daysUntilDue(mission.dueDate);

    if (days <= 0 && !wasAlertSent(mission.id, 'vencida')) {
      pending.push({ mission, alertType: 'vencida', message: buildMessage(mission, 'vencida'), severity: 'critical' });
    } else if (days === 1 && !wasAlertSent(mission.id, '1_dia')) {
      pending.push({ mission, alertType: '1_dia', message: buildMessage(mission, '1_dia'), severity: 'critical' });
    } else if (days <= 5 && days > 1 && !wasAlertSent(mission.id, '5_dias')) {
      pending.push({ mission, alertType: '5_dias', message: buildMessage(mission, '5_dias'), severity: 'warning' });
    }
  });

  return pending;
}

export function generateAlertPreview(mission: Mission, alertType: AlertType): string {
  return buildMessage(mission, alertType);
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
        severity: alert.severity,
        timestamp: new Date().toISOString(),
      }),
    });
    logAlert(alert.mission.id, alert.alertType);
    return true;
  } catch {
    return false;
  }
}
