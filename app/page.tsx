import Shell from "@/components/Shell";
import { api } from "@/lib/api";
import { CalendarCheck, TrendingUp, DollarSign, Clock } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [dash, rel] = await Promise.all([
    api.dashboard().catch(() => null),
    api.relatorio(new Date().toISOString().slice(0, 7)).catch(() => null),
  ]);

  const cards = [
    { label: "Agendamentos Hoje", value: dash?.agendamentos_hoje ?? "—", icon: CalendarCheck, color: "text-amber-400", bg: "bg-amber-400/10" },
    { label: "Confirmados no Mês", value: dash?.confirmados_mes ?? "—", icon: TrendingUp, color: "text-emerald-400", bg: "bg-emerald-400/10" },
    { label: "Faturamento do Mês", value: dash ? `R$ ${dash.faturamento_mes.toFixed(2).replace(".", ",")}` : "—", icon: DollarSign, color: "text-sky-400", bg: "bg-sky-400/10" },
    { label: "Lista de Espera", value: dash?.lista_espera ?? "—", icon: Clock, color: "text-violet-400", bg: "bg-violet-400/10" },
  ];

  return (
    <Shell>
      <h1 className="text-xl font-bold text-zinc-100 mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {cards.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <div className={`inline-flex p-2 rounded-lg ${bg} mb-3`}>
              <Icon size={18} className={color} />
            </div>
            <p className="text-2xl font-bold text-zinc-100">{value}</p>
            <p className="text-xs text-zinc-500 mt-1">{label}</p>
          </div>
        ))}
      </div>
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
        <h2 className="text-sm font-semibold text-zinc-300 mb-4">Relatório — {rel?.mes ?? "—"}</h2>
        <div className="flex gap-8">
          <div>
            <p className="text-3xl font-bold text-zinc-100">{rel?.total_confirmados ?? "—"}</p>
            <p className="text-xs text-zinc-500 mt-1">Atendimentos confirmados</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-emerald-400">
              {rel ? `R$ ${rel.faturamento.toFixed(2).replace(".", ",")}` : "—"}
            </p>
            <p className="text-xs text-zinc-500 mt-1">Faturamento total</p>
          </div>
        </div>
      </div>
    </Shell>
  );
}
