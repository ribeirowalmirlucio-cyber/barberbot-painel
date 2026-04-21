import Shell from "@/components/Shell";
import { api } from "@/lib/api";
import { Clock } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ListaEsperaPage() {
  const lista = await api.listaEspera().catch(() => []);

  return (
    <Shell>
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-xl font-bold text-zinc-100">Lista de Espera</h1>
        {lista.length > 0 && (
          <span className="bg-amber-500/20 text-amber-400 text-xs font-semibold px-2 py-0.5 rounded-full">
            {lista.length}
          </span>
        )}
      </div>

      {lista.length === 0 ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-10 text-center">
          <Clock size={32} className="text-zinc-700 mx-auto mb-3" />
          <p className="text-zinc-500">Nenhum cliente aguardando.</p>
        </div>
      ) : (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-zinc-800">
              <tr className="text-left text-xs text-zinc-500 uppercase tracking-wider">
                <th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3">Telefone</th>
                <th className="px-4 py-3">Serviço</th>
                <th className="px-4 py-3">Barbeiro</th>
                <th className="px-4 py-3">Na fila desde</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {lista.map((e) => (
                <tr key={e.id} className="hover:bg-zinc-800/50 transition-colors">
                  <td className="px-4 py-3 text-zinc-100">{e.cliente_nome || "—"}</td>
                  <td className="px-4 py-3 font-mono text-zinc-400 text-xs">{e.telefone}</td>
                  <td className="px-4 py-3 text-zinc-300">{e.servico_nome || "Qualquer"}</td>
                  <td className="px-4 py-3 text-zinc-300">{e.barbeiro_nome || "Qualquer"}</td>
                  <td className="px-4 py-3 text-xs text-zinc-500">{e.criado_em?.slice(0, 16).replace("T", " ") ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Shell>
  );
}
