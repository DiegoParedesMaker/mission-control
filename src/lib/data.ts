import { Mission, Hero, DistrictProgress, Project, XP_VALUES, getLevel, AEC_ROLES, HERO_BADGES } from './types';

export const MOCK_MISSIONS: Mission[] = [
  { id: '1', title: 'Revisión de planos finales', assignee: 'María López', district: 'Ensenada', priority: 'urgente', status: 'en_curso', startDate: '2026-03-01', dueDate: '2026-03-22', percentComplete: 70, xpValue: 100 },
  { id: '2', title: 'Análisis de impacto ambiental', assignee: 'Carlos Ruiz', district: 'Distrito Plaza', priority: 'media', status: 'en_curso', startDate: '2026-03-05', dueDate: '2026-03-25', percentComplete: 45, xpValue: 25 },
  { id: '3', title: 'Actualización de inventario BIM', assignee: 'Ana Torres', district: 'Solana', priority: 'baja', status: 'pendiente', startDate: '2026-03-10', dueDate: '2026-03-30', percentComplete: 10, xpValue: 10 },
  { id: '4', title: 'Modelación de urbanismo', assignee: 'María López', district: 'Fontanar', priority: 'alta', status: 'completada', startDate: '2026-02-15', dueDate: '2026-03-15', percentComplete: 100, xpValue: 50 },
  { id: '5', title: 'Coordinar diseño estructural', assignee: 'Luis Herrera', district: 'Bantue', priority: 'urgente', status: 'en_curso', startDate: '2026-03-01', dueDate: '2026-03-20', percentComplete: 62, xpValue: 100 },
  { id: '6', title: 'Estudio topográfico zona norte', assignee: 'Carlos Ruiz', district: 'Distrito Plaza', priority: 'alta', status: 'completada', startDate: '2026-02-20', dueDate: '2026-03-10', percentComplete: 100, xpValue: 50 },
  { id: '7', title: 'Diseño paisajístico etapa 2', assignee: 'Ana Torres', district: 'Fontanar', priority: 'media', status: 'completada', startDate: '2026-02-01', dueDate: '2026-03-01', percentComplete: 100, xpValue: 25 },
  { id: '8', title: 'Presupuesto preliminar obras', assignee: 'Luis Herrera', district: 'Ensenada', priority: 'alta', status: 'en_curso', startDate: '2026-03-08', dueDate: '2026-03-24', percentComplete: 35, xpValue: 50 },
];

export function buildHeroes(missions: Mission[]): Hero[] {
  const heroMap = new Map<string, Hero>();
  
  missions.forEach(m => {
    const assignees = m.assignee.split(/[;,]/).map(a => a.trim()).filter(Boolean);
    assignees.forEach((assignee, idx) => {
      if (!heroMap.has(assignee)) {
        const roleIndex = heroMap.size % AEC_ROLES.length;
        heroMap.set(assignee, {
          id: assignee,
          name: assignee,
          avatar: assignee.split(' ').map(w => w.charAt(0)).join('').slice(0, 2).toUpperCase(),
          role: AEC_ROLES[roleIndex],
          xp: 0,
          level: 'Cadete',
          missionsCompleted: 0,
          missionsActive: 0,
          missionsPending: 0,
          streak: 0,
          badges: [],
        });
      }
      const hero = heroMap.get(assignee)!;
      if (m.status === 'completada') {
        hero.xp += m.xpValue;
        hero.missionsCompleted += 1;
      } else if (m.status === 'en_curso') {
        hero.missionsActive += 1;
      } else {
        hero.missionsPending += 1;
      }
    });
  });

  heroMap.forEach(hero => {
    hero.level = getLevel(hero.xp);
    hero.streak = Math.floor(Math.random() * 5) + 1;
    if (hero.missionsCompleted >= 3) hero.badges.push(HERO_BADGES[0]); // Racha de 3
    if (hero.xp >= 100) hero.badges.push(HERO_BADGES[1]); // Centurión
    if (hero.missionsCompleted >= 1) hero.badges.push(HERO_BADGES[2]); // Pionero AEC
    if (hero.missionsPending === 0 && hero.missionsCompleted > 0) hero.badges.push(HERO_BADGES[5]); // Escudo
  });

  return Array.from(heroMap.values()).sort((a, b) => {
    const aActive = a.missionsActive + a.missionsPending;
    const bActive = b.missionsActive + b.missionsPending;
    if (bActive !== aActive) return bActive - aActive;
    return b.xp - a.xp;
  });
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

export function buildProjects(missions: Mission[]): Project[] {
  const projectMap = new Map<string, { missions: Mission[]; buckets: Set<string> }>();
  
  missions.forEach(m => {
    if (!projectMap.has(m.district)) {
      projectMap.set(m.district, { missions: [], buckets: new Set() });
    }
    const p = projectMap.get(m.district)!;
    p.missions.push(m);
  });

  const PROJECT_ICONS = ['🏗️', '🏢', '🌳', '🏘️', '🏛️', '🌆', '🏠', '⚙️'];

  return Array.from(projectMap.entries()).map(([name, data], i) => {
    const completed = data.missions.filter(m => m.status === 'completada').length;
    const total = data.missions.length;
    return {
      name,
      icon: PROJECT_ICONS[i % PROJECT_ICONS.length],
      missionCount: total,
      completedCount: completed,
      progress: total > 0 ? Math.round((completed / total) * 100) : 0,
      buckets: Array.from(data.buckets),
    };
  });
}

export function parseCSV(text: string): Mission[] {
  const lines = text.split('\n').filter(l => l.trim());
  if (lines.length < 2) return [];

  const firstLine = lines[0];
  let delimiter = ',';
  if (firstLine.split(';').length > firstLine.split(',').length) delimiter = ';';
  if (firstLine.split('\t').length > firstLine.split(';').length) delimiter = '\t';

  const splitRow = (line: string): string[] => {
    const cols: string[] = [];
    let current = '';
    let inQuotes = false;
    for (const ch of line) {
      if (ch === '"') { inQuotes = !inQuotes; continue; }
      if (ch === delimiter && !inQuotes) { cols.push(current.trim()); current = ''; continue; }
      current += ch;
    }
    cols.push(current.trim());
    return cols;
  };

  const headers = splitRow(lines[0]).map(h => h.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''));

  const findCol = (keywords: string[]) =>
    headers.findIndex(h => keywords.some(k => h.includes(k)));

  const titleIdx = findCol(['task name', 'nombre de la tarea', 'nombre', 'tarea', 'title', 'mision']);
  const assigneeIdx = findCol(['assigned to', 'asignado a', 'asignado', 'responsable', 'assignee']);
  const labelIdx = findCol(['labels', 'etiqueta', 'etiquetas', 'label']);
  const bucketIdx = findCol(['bucket', 'bucket name', 'cubo', 'distrito', 'proyecto', 'project']);
  const districtIdx = labelIdx >= 0 ? labelIdx : bucketIdx;
  const priorityIdx = findCol(['priority', 'prioridad']);
  const statusIdx = findCol(['progress', 'progreso', 'estado', 'status']);
  const startIdx = findCol(['start date', 'fecha de inicio', 'inicio', 'fecha inicio']);
  const dueIdx = findCol(['due date', 'fecha de vencimiento', 'vencimiento', 'fecha fin', 'limite']);
  const percentIdx = findCol(['% complete', '% completado', 'porcentaje', 'percent', 'completado']);
  const completedDateIdx = findCol(['completed date', 'fecha de finalizacion', 'fecha completado']);
  const createdByIdx = findCol(['created by', 'creado por']);

  return lines.slice(1).map((line, i) => {
    const cols = splitRow(line);
    const rawPriority = cols[priorityIdx] || 'Medium';
    const rawStatus = cols[statusIdx] || '';
    const rawPercent = cols[percentIdx] || '0';
    const priority = mapPriority(rawPriority);
    const percent = parseInt(rawPercent.replace('%', '')) || 0;

    let status = mapStatus(rawStatus);
    if (percent === 100 && status !== 'completada') status = 'completada';

    const assignee = cols[assigneeIdx] || cols[createdByIdx] || 'Sin asignar';

    return {
      id: `csv-${i}`,
      title: cols[titleIdx] || `Tarea ${i + 1}`,
      assignee,
      district: cols[districtIdx] || 'General',
      priority,
      status,
      startDate: parseDate(cols[startIdx]),
      dueDate: parseDate(cols[dueIdx]),
      percentComplete: percent,
      xpValue: XP_VALUES[priority],
    };
  });
}

function parseDate(val?: string): string {
  if (!val) return new Date().toISOString().split('T')[0];
  if (/^\d{4}-\d{2}-\d{2}/.test(val)) return val.split('T')[0];
  const parts = val.split(/[\/\-\.]/);
  if (parts.length === 3) {
    const [a, b, c] = parts.map(Number);
    if (c > 100) return `${c}-${String(b).padStart(2,'0')}-${String(a).padStart(2,'0')}`;
    if (a > 100) return `${a}-${String(b).padStart(2,'0')}-${String(c).padStart(2,'0')}`;
  }
  const d = new Date(val);
  return isNaN(d.getTime()) ? new Date().toISOString().split('T')[0] : d.toISOString().split('T')[0];
}

function mapPriority(val: string): Mission['priority'] {
  const v = val.toLowerCase();
  if (v.includes('urgent') || v.includes('criti')) return 'urgente';
  if (v.includes('important') || v.includes('high') || v.includes('alt')) return 'alta';
  if (v.includes('low') || v.includes('baj')) return 'baja';
  return 'media';
}

function mapStatus(val: string): Mission['status'] {
  const v = val.toLowerCase();
  if (v.includes('complet') || v.includes('done') || v === '100') return 'completada';
  if (v.includes('in progress') || v.includes('curso') || v.includes('started')) return 'en_curso';
  if (v.includes('not started')) return 'pendiente';
  if (v.includes('venc') || v.includes('overdue') || v.includes('late')) return 'vencida';
  return 'pendiente';
}
