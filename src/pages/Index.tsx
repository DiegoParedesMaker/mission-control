import { useState, useEffect } from 'react';
import { Crosshair, Bell, User } from 'lucide-react';
import { MOCK_MISSIONS, buildHeroes, buildDistrictProgress, buildProjects } from '@/lib/data';
import { checkAlerts } from '@/lib/alerts';
import type { Mission } from '@/lib/types';
import { StatCard } from '@/components/StatCard';
import { DistrictProgressList } from '@/components/DistrictProgress';
import { MissionList } from '@/components/MissionList';
import { HeroRanking } from '@/components/HeroRanking';
import { PlannerSync } from '@/components/PlannerSync';
import { SettingsPanel } from '@/components/SettingsPanel';
import { AlertCenter } from '@/components/AlertCenter';
import { MissionDetail } from '@/components/MissionDetail';
import { FocusMode } from '@/components/FocusMode';
import { ProjectCard } from '@/components/ProjectCard';
import { BottomNav } from '@/components/BottomNav';

const STORAGE_KEY = 'missionControl_missions';

function loadMissions(): Mission[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}
  return MOCK_MISSIONS;
}

export default function Index() {
  const [activeTab, setActiveTab] = useState('misiones');
  const [missions, setMissions] = useState<Mission[]>(loadMissions);
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(missions));
  }, [missions]);

  const handleImport = (imported: Mission[]) => {
    setMissions(imported);
    setActiveTab('misiones');
  };

  const totalMissions = missions.length;
  const completadas = missions.filter(m => m.status === 'completada').length;
  const enCurso = missions.filter(m => m.status === 'en_curso').length;
  const criticas = missions.filter(m => m.priority === 'urgente' && m.status !== 'completada').length;
  const heroes = buildHeroes(missions);
  const districts = buildDistrictProgress(missions);
  const projects = buildProjects(missions);
  const alerts = checkAlerts(missions);

  // If viewing mission detail
  if (selectedMission) {
    return (
      <div className="min-h-screen bg-background max-w-lg mx-auto pb-20">
        <main className="px-5 pt-5">
          <MissionDetail
            mission={selectedMission}
            onBack={() => setSelectedMission(null)}
          />
        </main>
        <BottomNav activeTab={activeTab} onTabChange={(t) => { setSelectedMission(null); setActiveTab(t); }} alertCount={alerts.length} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto pb-20">
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-5 pb-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Crosshair size={16} className="text-primary" />
          </div>
          <div>
            <span className="font-display font-bold text-sm text-primary">HEROTASK</span>
            <p className="text-[9px] text-muted-foreground uppercase tracking-widest">Sector AEC</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('alertas')}
            className="relative w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center"
          >
            <Bell size={16} className="text-muted-foreground" />
            {alerts.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse-glow">
                {alerts.length}
              </span>
            )}
          </button>
          <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center">
            <User size={16} className="text-primary" />
          </div>
        </div>
      </header>

      <main className="px-5 space-y-6 pb-4">
        {activeTab === 'misiones' && (
          <>
            {/* Hero section */}
            <div>
              <h1 className="text-2xl font-display font-bold leading-tight">
                Estatus de la<br />
                <span className="text-primary text-glow-teal">Base Táctica</span>
              </h1>
              <p className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest">
                Resumen ejecutivo del despliegue en tiempo real
              </p>
            </div>

            {/* Stats */}
            <div className="space-y-3">
              <StatCard
                value={completadas}
                label="Misiones Completadas"
                variant="green"
                icon="shield"
                subtitle={`de ${totalMissions} misiones totales`}
                trend="up"
              />
              <StatCard
                value={enCurso}
                label="En Curso (Activas)"
                variant="teal"
                icon="zap"
                subtitle={criticas > 0 ? `${criticas} con prioridad urgente` : 'Sin urgencias detectadas'}
              />
              <StatCard
                value={criticas}
                label="Críticas en Radar"
                variant="red"
                icon="alert"
                subtitle="Requieren atención inmediata"
                trend={criticas > 0 ? 'down' : undefined}
              />
            </div>

            {/* Projects */}
            {projects.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider">
                  Proyectos Disponibles
                </h2>
                {projects.map(p => (
                  <ProjectCard key={p.name} project={p} />
                ))}
              </div>
            )}

            {/* District progress */}
            <DistrictProgressList districts={districts} />

            {/* Missions */}
            <MissionList missions={missions} onSelectMission={setSelectedMission} />
          </>
        )}

        {activeTab === 'ranking' && (
          <>
            <HeroRanking heroes={heroes} />
            <FocusMode hero={heroes[0] || null} missions={missions} onSelectMission={setSelectedMission} />
          </>
        )}

        {activeTab === 'alertas' && (
          <AlertCenter missions={missions} />
        )}

        {activeTab === 'sync' && (
          <PlannerSync onImport={handleImport} missions={missions} />
        )}

        {activeTab === 'ajustes' && (
          <SettingsPanel missions={missions} />
        )}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} alertCount={alerts.length} />
    </div>
  );
}
