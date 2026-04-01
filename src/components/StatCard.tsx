import { Shield, Zap, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  value: string | number;
  label: string;
  variant: 'teal' | 'green' | 'red';
  subtitle?: string;
  icon?: 'shield' | 'zap' | 'alert';
  trend?: 'up' | 'down';
}

const variantClasses: Record<string, string> = {
  teal: 'bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/25',
  green: 'bg-gradient-to-br from-mission-green/15 to-mission-green/5 border border-mission-green/25',
  red: 'bg-gradient-to-br from-destructive/15 to-destructive/5 border border-destructive/25',
};

const textClasses: Record<string, string> = {
  teal: 'text-primary',
  green: 'text-mission-green',
  red: 'text-destructive',
};

const IconMap = { shield: Shield, zap: Zap, alert: AlertTriangle };

export function StatCard({ value, label, variant, subtitle, icon, trend }: StatCardProps) {
  const Icon = icon ? IconMap[icon] : null;

  return (
    <div className={`rounded-xl p-4 ${variantClasses[variant]} card-glow`}>
      <div className="flex items-center gap-3">
        {Icon && (
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${textClasses[variant]} bg-background/50`}>
            <Icon size={20} />
          </div>
        )}
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className={`text-3xl font-display font-bold ${textClasses[variant]}`}>
              {value}
            </span>
            {trend && (
              <span className={trend === 'up' ? 'text-mission-green' : 'text-destructive'}>
                {trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              </span>
            )}
          </div>
          <div className="text-xs text-muted-foreground uppercase tracking-widest mt-0.5">
            {label}
          </div>
          {subtitle && (
            <div className={`text-[10px] mt-1 ${textClasses[variant]} opacity-80`}>
              {subtitle}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
