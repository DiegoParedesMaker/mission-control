export type MissionPriority = 'urgente' | 'alta' | 'media' | 'baja';
export type MissionStatus = 'pendiente' | 'en_curso' | 'completada' | 'vencida';
export type AlertType = '5_dias' | '1_dia' | 'vencida';
export type HeroLevel = 'Cadete' | 'Operador' | 'Estratega' | 'Comandante';

export interface Mission {
  id: string;
  title: string;
  assignee: string;
  district: string;
  priority: MissionPriority;
  status: MissionStatus;
  startDate: string;
  dueDate: string;
  percentComplete: number;
  notes?: string;
  xpValue: number;
}

export interface Hero {
  id: string;
  name: string;
  avatar: string;
  xp: number;
  level: HeroLevel;
  missionsCompleted: number;
  missionsActive: number;
  missionsPending: number;
  streak: number;
  badges: string[];
}

export interface DistrictProgress {
  name: string;
  progress: number;
  totalMissions: number;
  completedMissions: number;
}

export interface AlertLog {
  taskId: string;
  alertType: AlertType;
  sentAt: string;
}

export const XP_VALUES: Record<MissionPriority, number> = {
  baja: 10,
  media: 25,
  alta: 50,
  urgente: 100,
};

export const LEVEL_THRESHOLDS: { level: HeroLevel; minXp: number }[] = [
  { level: 'Comandante', minXp: 1501 },
  { level: 'Estratega', minXp: 501 },
  { level: 'Operador', minXp: 101 },
  { level: 'Cadete', minXp: 0 },
];

export function getLevel(xp: number): HeroLevel {
  return LEVEL_THRESHOLDS.find(t => xp >= t.minXp)?.level ?? 'Cadete';
}

export function getPriorityColor(p: MissionPriority): string {
  switch (p) {
    case 'urgente': return 'bg-mission-red text-destructive-foreground';
    case 'alta': return 'bg-mission-amber text-primary-foreground';
    case 'media': return 'bg-mission-blue text-destructive-foreground';
    case 'baja': return 'bg-mission-green text-primary-foreground';
  }
}