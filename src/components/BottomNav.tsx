import { LayoutGrid, BarChart3, Bell, Trophy, Settings } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  alertCount?: number;
}

const tabs = [
  { id: 'misiones', label: 'Misiones', icon: LayoutGrid },
  { id: 'ranking', label: 'Ranking', icon: Trophy },
  { id: 'alertas', label: 'Alertas', icon: Bell },
  { id: 'sync', label: 'Sync', icon: BarChart3 },
  { id: 'ajustes', label: 'Ajustes', icon: Settings },
];

export function BottomNav({ activeTab, onTabChange, alertCount = 0 }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-md border-t border-border px-1 py-2 flex justify-around items-center z-50 max-w-lg mx-auto">
      {tabs.map(tab => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`relative flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all ${
              isActive
                ? 'text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <div className="relative">
              <Icon size={20} />
              {tab.id === 'alertas' && alertCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-destructive text-destructive-foreground text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse-glow">
                  {alertCount}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium">{tab.label}</span>
            {isActive && (
              <div className="absolute -bottom-2 w-6 h-0.5 bg-primary rounded-full" />
            )}
          </button>
        );
      })}
    </nav>
  );
}
