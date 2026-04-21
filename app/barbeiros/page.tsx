import Shell from "@/components/Shell";
import { api } from "@/lib/api";

export const dynamic = "force-dynamic";

const DIAS = ["", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

export default async function BarbeirosPage() {
  const barbeiros = await api.barbeiros().catch(() => []);

  const disponibilidades = await Promise.all(
    barbeiros.map((b) => api.disponibilidade(b.id).catch(() => []))
  );

  return (
    <Shell>
      <h1 className="text-xl font-bold text-zinc-100 mb-6">Barbeiros</h1>
      <div className="space-y-4">
        {barbeiros.map((b, i) => {
          const disp = disponibilidades[i];
          return (
            <div key={b.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold text-sm">
                    {b.nome[0]}
                  </div>
                  <div>
                    <p className="text-zinc-100 font-semibold">{b.nome}</p>
                    <p className="text-xs text-zinc-500">{b.ativo ? "Ativo" : "Inativo"}</p>
                  </div>
                </div>
              </div>
              {disp.length > 0 ? (
                <div>
                  <p className="text-xs text-zinc-500 mb-2 uppercase tracking-wider">Disponibilidade cadastrada</p>
                  <div className="flex flex-wrap gap-2">
                    {disp.map((d) => (
                      <span key={d.dia_semana} className="text-xs bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-1 text-zinc-300">
                        {DIAS[d.dia_semana]} {d.hora_abertura}–{d.hora_fechamento}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-zinc-600 italic">Sem disponibilidade individual — usa horário global.</p>
              )}
            </div>
          );
        })}
      </div>
    </Shell>
  );
}
