import type { DistrictProgress as DistrictProgressType } from '@/lib/types';

interface Props {
  districts: DistrictProgressType[];
}

export function DistrictProgressList({ districts }: Props) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold flex items-center gap-2">
        <span className="w-1 h-5 bg-primary rounded-full" />
        Avance por Distrito
      </h2>
      <div className="space-y-2">
        {districts.map(d => (
          <div key={d.name} className="bg-card rounded-xl p-4 flex items-center justify-between">
            <span className="text-sm font-medium">{d.name}</span>
            <div className="flex items-center gap-3 flex-1 ml-4">
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${d.progress}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-primary min-w-[40px] text-right">
                {d.progress}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}