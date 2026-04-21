import Shell from "@/components/Shell";
import { api } from "@/lib/api";
import { Clock, DollarSign } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ServicosPage() {
  const servicos = await api.servicos().catch(() => []);

  return (
    <Shell>
      <h1 className="text-xl font-bold text-zinc-100 mb-6">Serviços</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {servicos.map((s) => (
          <div key={s.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <p className="text-zinc-100 font-semibold mb-3">{s.nome}</p>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5 text-sm text-zinc-400">
                <Clock size={14} className="text-amber-400" />
                {s.duracao_min} min
              </div>
              <div className="flex items-center gap-1.5 text-sm text-zinc-400">
                <DollarSign size={14} className="text-emerald-400" />
                R$ {s.preco.toFixed(2).replace(".", ",")}
              </div>
            </div>
            <p className={`text-xs mt-3 ${s.ativo ? "text-emerald-400" : "text-zinc-600"}`}>
              {s.ativo ? "Ativo" : "Inativo"}
            </p>
          </div>
        ))}
      </div>
    </Shell>
  );
}
