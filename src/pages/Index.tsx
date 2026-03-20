import { useState, useEffect } from 'react';
import { LayoutGrid, User } from 'lucide-react';
import { MOCK_MISSIONS, buildHeroes, buildDistrictProgress } from '@/lib/data';
import type { Mission } from '@/lib/types';
import { StatCard } from '@/components/StatCard';
import { DistrictProgressList } from '@/components/DistrictProgress';
import { MissionList } from '@/components/MissionList';
import { HeroRanking } from '@/components/HeroRanking';
import { CSVImport } from '@/components/CSVImport';
import { SettingsPanel } from '@/components/SettingsPanel';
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

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(missions));
  }, [missions]);

  const handleImport = (imported: Mission[]) => {
    // Replace all data with imported CSV (no mock mixing)
    setMissions(imported);
    setActiveTab('misiones');
  };

  const totalMissions = missions.length;
  const enCurso = missions.filter(m => m.status === 'en_curso').length;
  const criticas = missions.filter(m => m.priority === 'urgente' && m.status !== 'completada').length;
  const heroes = buildHeroes(missions);
  const districts = buildDistrictProgress(missions);

  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto pb-20">
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-5 pb-2">
        <div className="flex items-center gap-2 text-primary">
          <LayoutGrid size={20} />
          <span className="font-display font-semibold text-sm">Panel de Misiones</span>
        </div>
        <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center">
          <User size={18} className="text-primary" />
        </div>
      </header>

      <main className="px-5 space-y-6 pb-4">
        {activeTab === 'misiones' && (
          <>
            {/* Hero section */}
            <div>
              <h1 className="text-2xl font-display font-bold leading-tight">
                Estatus Global de<br />Misiones
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Resumen ejecutivo del despliegue táctico en tiempo real.
              </p>
            </div>

            {/* Stats */}
            <div className="space-y-3">
              <StatCard value={`${totalMissions}+`} label="Misiones Totales" variant="teal" />
              <StatCard value={enCurso} label="En Curso" variant="green" />
              <StatCard value={criticas} label="Críticas" variant="red" />
            </div>

            {/* District progress */}
            <DistrictProgressList districts={districts} />

            {/* Recent missions */}
            <MissionList missions={missions} />
          </>
        )}

        {activeTab === 'metricas' && (
          <HeroRanking heroes={heroes} />
        )}

        {activeTab === 'importar' && (
          <CSVImport onImport={handleImport} />
        )}

        {activeTab === 'ajustes' && (
          <SettingsPanel missions={missions} />
        )}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}