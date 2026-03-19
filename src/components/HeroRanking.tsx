import type { Hero } from '@/lib/types';
import { Trophy, Flame, Award } from 'lucide-react';

interface Props {
  heroes: Hero[];
}

const rankColors = ['text-mission-amber', 'text-muted-foreground', 'text-mission-amber/60'];

export function HeroRanking({ heroes }: Props) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold flex items-center gap-2">
        <span className="w-1 h-5 bg-mission-amber rounded-full" />
        Ranking de Héroes
      </h2>
      <div className="space-y-2">
        {heroes.map((hero, i) => (
          <div key={hero.id} className="bg-card rounded-xl p-4 flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full bg-secondary flex items-center justify-center font-display font-bold text-sm ${rankColors[i] || 'text-foreground'}`}>
              {i < 3 ? <Trophy size={16} /> : i + 1}
            </div>
            <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center font-display font-bold text-primary">
              {hero.avatar}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{hero.name}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-secondary-foreground font-medium">
                  {hero.level}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                <span className="flex items-center gap-1">
                  <Award size={12} className="text-mission-amber" /> {hero.xp} XP
                </span>
                <span className="flex items-center gap-1">
                  <Flame size={12} className="text-mission-red" /> Racha: {hero.streak}
                </span>
              </div>
            </div>
            <span className="text-xs text-muted-foreground">
              {hero.missionsCompleted} ✓
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}