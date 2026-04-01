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
  favorited?: boolean;
}

export interface Hero {
  id: string;
  name: string;
  avatar: string;
  role: string;
  xp: number;
  level: HeroLevel;
  missionsCompleted: number;
  missionsActive: number;
  missionsPending: number;
  streak: number;
  badges: BadgeInfo[];
}

export interface BadgeInfo {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface Project {
  name: string;
  icon: string;
  missionCount: number;
  completedCount: number;
  progress: number;
  buckets: string[];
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

export const AEC_ROLES: string[] = [
  'Lead Urban Planner',
  'BIM Specialist',
  'Structural Engineer',
  'Environmental Analyst',
  'Project Director',
  'Landscape Architect',
  'Cost Estimator',
  'Site Supervisor',
];

export const HERO_BADGES: BadgeInfo[] = [
  { id: 'streak3', name: 'Racha de 3', icon: '🔥', description: '3 misiones seguidas a tiempo' },
  { id: 'centurion', name: 'Centurión', icon: '⚔️', description: 'Acumular 100+ XP' },
  { id: 'pioneer', name: 'Pionero AEC', icon: '🏗️', description: 'Completar misión de infraestructura' },
  { id: 'sniper', name: 'Francotirador', icon: '🎯', description: 'Completar misión urgente a tiempo' },
  { id: 'architect', name: 'Arquitecto Maestro', icon: '📐', description: 'Completar 5+ misiones de diseño' },
  { id: 'shield', name: 'Escudo de Acero', icon: '🛡️', description: '0 misiones vencidas' },
];

export function getLevel(xp: number): HeroLevel {
  return LEVEL_THRESHOLDS.find(t => xp >= t.minXp)?.level ?? 'Cadete';
}

export function getPriorityColor(p: MissionPriority): string {
  switch (p) {
    case 'urgente': return 'bg-destructive text-destructive-foreground';
    case 'alta': return 'bg-mission-amber text-primary-foreground';
    case 'media': return 'bg-mission-blue text-destructive-foreground';
    case 'baja': return 'bg-mission-green text-primary-foreground';
  }
}

export function getStatusLabel(s: MissionStatus): { label: string; color: string } {
  switch (s) {
    case 'completada': return { label: 'COMPLETADA', color: 'bg-mission-green/20 text-mission-green' };
    case 'vencida': return { label: 'ATRASADA', color: 'bg-destructive/20 text-destructive' };
    case 'en_curso': return { label: 'VIGENTE', color: 'bg-primary/20 text-primary' };
    case 'pendiente': return { label: 'PRÓXIMA', color: 'bg-mission-amber/20 text-mission-amber' };
  }
}
