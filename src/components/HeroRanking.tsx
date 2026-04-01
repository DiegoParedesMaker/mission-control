import type { Hero } from '@/lib/types';
import { Trophy, Flame, Award, Target, Clock, Zap } from 'lucide-react';

interface Props {
  heroes: Hero[];
}

const HERO_EMOJIS = ['🦸', '🦹', '🧙', '🥷', '🦾', '🎯', '⚡', '🛡️'];

export function HeroRanking({ heroes }: Props) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-display font-bold flex items-center gap-2">
          <Trophy size={22} className="text-mission-amber" />
          Ranking de Héroes
        </h2>
        <p className="text-xs text-muted-foreground mt-1">
          {heroes.length} agentes desplegados · clasificados por rendimiento táctico
        </p>
      </div>

      <div className="space-y-3">
        {heroes.map((hero, i) => (
          <HeroCard key={hero.id} hero={hero} rank={i + 1} />
        ))}
      </div>
    </section>
  );
}

function HeroCard({ hero, rank }: { hero: Hero; rank: number }) {
  const emoji = HERO_EMOJIS[(rank - 1) % HERO_EMOJIS.length];
  const isTop3 = rank <= 3;
  const medalColors = ['text-mission-amber', 'text-muted-foreground', 'text-mission-amber/60'];

  return (
    <div className={`bg-card rounded-xl p-4 border transition-all ${
      isTop3 ? 'border-mission-amber/20 card-glow' : 'border-border'
    }`}>
      <div className="flex items-center gap-3">
        {/* Rank */}
        <div className={`w-8 h-8 rounded-full bg-secondary flex items-center justify-center font-display font-bold text-sm ${
          isTop3 ? medalColors[rank - 1] : 'text-foreground'
        }`}>
          {isTop3 ? <Trophy size={16} /> : rank}
        </div>

        {/* Avatar */}
        <div className="relative">
          <div className="w-11 h-11 rounded-full bg-primary/20 flex items-center justify-center text-lg">
            {emoji}
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 text-[10px]">
            {hero.level === 'Comandante' ? '⭐' : hero.level === 'Estratega' ? '🔷' : ''}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-display font-semibold truncate">{hero.name}</span>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-primary/20 text-primary font-bold shrink-0 uppercase">
              {hero.level}
            </span>
          </div>
          <p className="text-[10px] text-muted-foreground">{hero.role}</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1 flex-wrap">
            <span className="flex items-center gap-1">
              <Target size={11} className="text-primary" /> {hero.missionsActive} activas
            </span>
            <span className="flex items-center gap-1">
              <Zap size={11} className="text-mission-amber" /> {hero.xp} XP
            </span>
            <span className="flex items-center gap-1">
              <Flame size={11} className="text-destructive" /> {hero.streak}🔥
            </span>
          </div>
        </div>

        {/* Completed count */}
        <div className="text-center">
          <span className="text-lg font-display font-bold text-mission-green">{hero.missionsCompleted}</span>
          <p className="text-[9px] text-muted-foreground">completadas</p>
        </div>
      </div>

      {/* Badges */}
      {hero.badges.length > 0 && (
        <div className="flex gap-1.5 mt-3 flex-wrap">
          {hero.badges.map(badge => (
            <span
              key={badge.id}
              className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground flex items-center gap-1"
              title={badge.description}
            >
              {badge.icon} {badge.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
