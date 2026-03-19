interface StatCardProps {
  value: string | number;
  label: string;
  variant: 'teal' | 'green' | 'red';
}

const variantClasses: Record<string, string> = {
  teal: 'bg-gradient-to-br from-[hsl(175,70%,45%,0.15)] to-[hsl(175,70%,45%,0.05)] border border-[hsl(175,70%,45%,0.25)]',
  green: 'bg-gradient-to-br from-[hsl(152,60%,42%,0.15)] to-[hsl(152,60%,42%,0.05)] border border-[hsl(152,60%,42%,0.25)]',
  red: 'bg-gradient-to-br from-[hsl(0,65%,45%,0.15)] to-[hsl(0,65%,45%,0.05)] border border-[hsl(0,65%,45%,0.25)]',
};

const textClasses: Record<string, string> = {
  teal: 'text-mission-teal',
  green: 'text-mission-green',
  red: 'text-mission-red',
};

export function StatCard({ value, label, variant }: StatCardProps) {
  return (
    <div className={`rounded-xl p-5 ${variantClasses[variant]}`}>
      <div className={`text-4xl font-display font-bold text-center ${textClasses[variant]}`}>
        {value}
      </div>
      <div className="text-xs text-muted-foreground uppercase tracking-widest text-center mt-1">
        {label}
      </div>
    </div>
  );
}