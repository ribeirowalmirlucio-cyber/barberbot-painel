import Shell from "@/components/Shell";
import { api } from "@/lib/api";

export const dynamic = "force-dynamic";

const STATUS: Record<string, { label: string; cls: string }> = {
  agendado:   { label: "Agendado",   cls: "bg-amber-400/15 text-amber-400" },
  confirmado: { label: "Confirmado", cls: "bg-emerald-400/15 text-emerald-400" },
  cancelado:  { label: "Cancelado",  cls: "bg-red-400/15 text-red-400" },
  noshow:     { label: "No-show",    cls: "bg-zinc-500/15 text-zinc-400" },
};

export default async function AgendaPage({ searchParams }: { searchParams: Promise<{ data?: string }> }) {
  const { data: dataParam } = await searchParams;
  const hoje = new Date().toISOString().slice(0, 10);
  const data = dataParam ?? hoje;
  const ags = await api.agenda(data).catch(() => []);

  return (
    <Shell>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-zinc-100">Agenda</h1>
        <form method="get">
          <input
            type="date"
            name="data"
            defaultValue={data}
            className="bg-zinc-800 border border-zinc-700 text-zinc-100 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-amber-500"
          />
        </form>
      </div>

      {ags.length === 0 ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-10 text-center text-zinc-500">
          Nenhum agendamento para esta data.
        </div>
      ) : (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-zinc-800">
              <tr className="text-left text-xs text-zinc-500 uppercase tracking-wider">
                <th className="px-4 py-3">Horário</th>
                <th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3">Barbeiro</th>
                <th className="px-4 py-3">Serviço</th>
                <th className="px-4 py-3">Valor</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {ags.map((a) => {
                const st = STATUS[a.status] ?? { label: a.status, cls: "bg-zinc-700 text-zinc-300" };
                const hora = a.data_hora.slice(11, 16);
                return (
                  <tr key={a.id} className="hover:bg-zinc-800/50 transition-colors">
                    <td className="px-4 py-3 font-mono text-amber-400">{hora}</td>
                    <td className="px-4 py-3">
                      <p className="text-zinc-100">{a.cliente_nome || "—"}</p>
                      <p className="text-xs text-zinc-500">{a.telefone}</p>
                    </td>
                    <td className="px-4 py-3 text-zinc-300">{a.barbeiro}</td>
                    <td className="px-4 py-3 text-zinc-300">{a.servico}</td>
                    <td className="px-4 py-3 text-zinc-300">R$ {a.preco.toFixed(2).replace(".", ",")}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${st.cls}`}>{st.label}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Shell>
  );
}
