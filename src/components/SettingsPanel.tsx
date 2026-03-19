import { useState } from 'react';
import { Send, Bell, Webhook } from 'lucide-react';
import { checkAlerts, sendZapierAlert } from '@/lib/alerts';
import type { Mission } from '@/lib/types';
import { toast } from '@/hooks/use-toast';

interface Props {
  missions: Mission[];
}

export function SettingsPanel({ missions }: Props) {
  const [webhookUrl, setWebhookUrl] = useState(
    localStorage.getItem('missionops_webhook') || ''
  );

  const saveWebhook = () => {
    localStorage.setItem('missionops_webhook', webhookUrl);
    toast({ title: 'Webhook guardado', description: 'URL de Zapier actualizada correctamente.' });
  };

  const triggerAlerts = async () => {
    if (!webhookUrl) {
      toast({ title: 'Sin webhook', description: 'Configura tu URL de Zapier primero.', variant: 'destructive' });
      return;
    }
    const pending = checkAlerts(missions);
    if (pending.length === 0) {
      toast({ title: 'Sin alertas pendientes', description: 'No hay nuevas alertas para enviar.' });
      return;
    }
    let sent = 0;
    for (const alert of pending) {
      const ok = await sendZapierAlert(webhookUrl, alert);
      if (ok) sent++;
    }
    toast({ title: `${sent} alerta(s) enviada(s)`, description: 'Revisa tu Zap para confirmar la entrega.' });
  };

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold flex items-center gap-2">
        <span className="w-1 h-5 bg-primary rounded-full" />
        Ajustes
      </h2>

      <div className="bg-card rounded-xl p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Webhook size={18} className="text-primary" />
          <h3 className="text-sm font-medium">Zapier Webhook (WhatsApp)</h3>
        </div>
        <p className="text-xs text-muted-foreground">
          Conecta tu Zap con trigger Webhook para enviar alertas por WhatsApp automáticamente.
        </p>
        <input
          type="url"
          placeholder="https://hooks.zapier.com/hooks/catch/..."
          value={webhookUrl}
          onChange={e => setWebhookUrl(e.target.value)}
          className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        <button
          onClick={saveWebhook}
          className="w-full bg-primary text-primary-foreground rounded-lg py-2 text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Guardar Webhook
        </button>
      </div>

      <div className="bg-card rounded-xl p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Bell size={18} className="text-mission-amber" />
          <h3 className="text-sm font-medium">Alertas Inteligentes</h3>
        </div>
        <p className="text-xs text-muted-foreground">
          Revisa y envía alertas pendientes. No se enviarán duplicados.
        </p>
        <div className="text-xs text-muted-foreground space-y-1">
          <p>• 🗓️ Alerta a 5 días del vencimiento</p>
          <p>• 🚨 Alerta a 1 día del vencimiento</p>
          <p>• 🔴 Alerta de tarea vencida</p>
        </div>
        <button
          onClick={triggerAlerts}
          className="w-full bg-mission-amber text-primary-foreground rounded-lg py-2 text-sm font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Send size={14} /> Enviar Alertas Pendientes
        </button>
      </div>
    </section>
  );
}