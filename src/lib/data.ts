import { Mission, Hero, DistrictProgress, XP_VALUES, getLevel } from './types';

export const MOCK_MISSIONS: Mission[] = [
  { id: '1', title: 'Revisión de planos finales', assignee: 'María López', district: 'Ensenada', priority: 'urgente', status: 'en_curso', startDate: '2026-03-01', dueDate: '2026-03-22', percentComplete: 70, xpValue: 100 },
  { id: '2', title: 'Análisis de impacto ambiental', assignee: 'Carlos Ruiz', district: 'Distrito Plaza', priority: 'media', status: 'en_curso', startDate: '2026-03-05', dueDate: '2026-03-25', percentComplete: 45, xpValue: 25 },
  { id: '3', title: 'Actualización de inventario', assignee: 'Ana Torres', district: 'Solana', priority: 'baja', status: 'pendiente', startDate: '2026-03-10', dueDate: '2026-03-30', percentComplete: 10, xpValue: 10 },
  { id: '4', title: 'Modelación de urbanismo', assignee: 'María López', district: 'Fontanar', priority: 'alta', status: 'completada', startDate: '2026-02-15', dueDate: '2026-03-15', percentComplete: 100, xpValue: 50 },
  { id: '5', title: 'Coordinar diseño estructural', assignee: 'Luis Herrera', district: 'Bantue', priority: 'urgente', status: 'en_curso', startDate: '2026-03-01', dueDate: '2026-03-20', percentComplete: 62, xpValue: 100 },
  { id: '6', title: 'Estudio topográfico zona norte', assignee: 'Carlos Ruiz', district: 'Distrito Plaza', priority: 'alta', status: 'completada', startDate: '2026-02-20', dueDate: '2026-03-10', percentComplete: 100, xpValue: 50 },
  { id: '7', title: 'Diseño paisajístico etapa 2', assignee: 'Ana Torres', district: 'Fontanar', priority: 'media', status: 'completada', startDate: '2026-02-01', dueDate: '2026-03-01', percentComplete: 100, xpValue: 25 },
  { id: '8', title: 'Presupuesto preliminar obras', assignee: 'Luis Herrera', district: 'Ensenada', priority: 'alta', status: 'en_curso', startDate: '2026-03-08', dueDate: '2026-03-24', percentComplete: 35, xpValue: 50 },
];

export function buildHeroes(missions: Mission[]): Hero[] {
  const heroMap = new Map<string, Hero>();
  
  missions.forEach(m => {
    if (!heroMap.has(m.assignee)) {
      heroMap.set(m.assignee, {
        id: m.assignee,
        name: m.assignee,
        avatar: m.assignee.charAt(0),
        xp: 0,
        level: 'Cadete',
        missionsCompleted: 0,
        streak: 0,
        badges: [],
      });
    }
    const hero = heroMap.get(m.assignee)!;
    if (m.status === 'completada') {
      hero.xp += m.xpValue;
      hero.missionsCompleted += 1;
    }
  });

  heroMap.forEach(hero => {
    hero.level = getLevel(hero.xp);
    hero.streak = Math.floor(Math.random() * 5) + 1;
    if (hero.missionsCompleted >= 3) hero.badges.push('Racha de 3');
    if (hero.xp >= 100) hero.badges.push('Centurión');
  });

  return Array.from(heroMap.values()).sort((a, b) => b.xp - a.xp);
}

export function buildDistrictProgress(missions: Mission[]): DistrictProgress[] {
  const districtMap = new Map<string, { total: number; completed: number; progressSum: number }>();
  
  missions.forEach(m => {
    if (!districtMap.has(m.district)) {
      districtMap.set(m.district, { total: 0, completed: 0, progressSum: 0 });
    }
    const d = districtMap.get(m.district)!;
    d.total += 1;
    d.progressSum += m.percentComplete;
    if (m.status === 'completada') d.completed += 1;
  });

  return Array.from(districtMap.entries())
    .map(([name, d]) => ({
      name,
      progress: Math.round(d.progressSum / d.total),
      totalMissions: d.total,
      completedMissions: d.completed,
    }))
    .sort((a, b) => b.progress - a.progress);
}

export function parseCSV(text: string): Mission[] {
  const lines = text.split('\n').filter(l => l.trim());
  if (lines.length < 2) return [];
  
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  
  const findCol = (keywords: string[]) => 
    headers.findIndex(h => keywords.some(k => h.includes(k)));
  
  const titleIdx = findCol(['nombre', 'tarea', 'task', 'title', 'misión']);
  const assigneeIdx = findCol(['asignado', 'responsable', 'assigned', 'assignee']);
  const districtIdx = findCol(['distrito', 'proyecto', 'project', 'bucket']);
  const priorityIdx = findCol(['prioridad', 'priority']);
  const statusIdx = findCol(['estado', 'status', 'progreso']);
  const startIdx = findCol(['inicio', 'start', 'fecha inicio']);
  const dueIdx = findCol(['vencimiento', 'due', 'fecha fin', 'límite']);
  const percentIdx = findCol(['porcentaje', 'percent', '% completado', 'completado']);

  return lines.slice(1).map((line, i) => {
    const cols = line.split(',').map(c => c.trim());
    const priority = mapPriority(cols[priorityIdx] || 'media');
    return {
      id: `csv-${i}`,
      title: cols[titleIdx] || `Tarea ${i + 1}`,
      assignee: cols[assigneeIdx] || 'Sin asignar',
      district: cols[districtIdx] || 'General',
      priority,
      status: mapStatus(cols[statusIdx] || 'pendiente'),
      startDate: cols[startIdx] || new Date().toISOString().split('T')[0],
      dueDate: cols[dueIdx] || new Date().toISOString().split('T')[0],
      percentComplete: parseInt(cols[percentIdx] || '0') || 0,
      xpValue: XP_VALUES[priority],
    };
  });
}

function mapPriority(val: string): Mission['priority'] {
  const v = val.toLowerCase();
  if (v.includes('urgent') || v.includes('críti')) return 'urgente';
  if (v.includes('alt') || v.includes('high')) return 'alta';
  if (v.includes('baj') || v.includes('low')) return 'baja';
  return 'media';
}

function mapStatus(val: string): Mission['status'] {
  const v = val.toLowerCase();
  if (v.includes('complet') || v.includes('done') || v === '100') return 'completada';
  if (v.includes('curso') || v.includes('progress') || v.includes('started')) return 'en_curso';
  if (v.includes('venc') || v.includes('overdue') || v.includes('late')) return 'vencida';
  return 'pendiente';
}