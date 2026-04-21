import Shell from "@/components/Shell";
import { api } from "@/lib/api";
import { UserX } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ClientesPage() {
  const clientes = await api.clientes().catch(() => []);

  return (
    <Shell>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-zinc-100">Clientes</h1>
        <span className="text-sm text-zinc-500">{clientes.length} registros</span>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-zinc-800">
            <tr className="text-left text-xs text-zinc-500 uppercase tracking-wider">
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Telefone</th>
              <th className="px-4 py-3">No-shows</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Cadastro</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {clientes.map((c) => (
              <tr key={c.id} className="hover:bg-zinc-800/50 transition-colors">
                <td className="px-4 py-3 text-zinc-100">{c.nome || <span className="text-zinc-600 italic">sem nome</span>}</td>
                <td className="px-4 py-3 font-mono text-zinc-400 text-xs">{c.telefone}</td>
                <td className="px-4 py-3">
                  <span className={`text-sm font-semibold ${c.noshow_count > 0 ? "text-red-400" : "text-zinc-500"}`}>
                    {c.noshow_count}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {c.bloqueado ? (
                    <span className="flex items-center gap-1 text-xs text-red-400">
                      <UserX size={12} /> Bloqueado
                    </span>
                  ) : (
                    <span className="text-xs text-emerald-400">Ativo</span>
                  )}
                </td>
                <td className="px-4 py-3 text-xs text-zinc-500">{c.criado_em?.slice(0, 10) ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Shell>
  );
}
