import type { Project } from '@/lib/types';

interface Props {
  project: Project;
  onClick?: () => void;
}

export function ProjectCard({ project, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      className="bg-card rounded-xl p-4 cursor-pointer hover:border-primary/30 border border-border transition-all card-glow"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-lg">
          {project.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-sm truncate">{project.name}</h3>
          <p className="text-xs text-muted-foreground">
            {project.missionCount} misiones · {project.completedCount} completadas
          </p>
        </div>
        <div className="text-right">
          <span className="text-lg font-display font-bold text-primary">{project.progress}%</span>
        </div>
      </div>
      <div className="mt-3 h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-mission-green rounded-full transition-all"
          style={{ width: `${project.progress}%` }}
        />
      </div>
    </div>
  );
}
