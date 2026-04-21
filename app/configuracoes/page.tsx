"use client";
import Shell from "@/components/Shell";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";

const GRUPOS: { titulo: string; chaves: { chave: string; label: string; tipo?: string }[] }[] = [
  {
    titulo: "Horário de Funcionamento",
    chaves: [
      { chave: "horario_abertura", label: "Abertura" },
      { chave: "horario_fechamento", label: "Fechamento" },
      { chave: "dias_funcionamento", label: "Dias (ex: 1,2,3,4,5,6)" },
      { chave: "intervalo_agendamento_min", label: "Intervalo entre slots (min)" },
    ],
  },
  {
    titulo: "Disponibilidade por Barbeiro",
    chaves: [
      { chave: "agenda_por_barbeiro", label: "Ativar grade individual por barbeiro (0 = não, 1 = sim)" },
    ],
  },
  {
    titulo: "Lembretes",
    chaves: [
      { chave: "lembrete_d1_horas", label: "Lembrete D-1 (horas antes)" },
      { chave: "lembrete_h1_horas", label: "Lembrete H-1 (horas antes)" },
    ],
  },
  {
    titulo: "No-show",
    chaves: [
      { chave: "tolerancia_noshow_min", label: "Tolerância de atraso (min)" },
      { chave: "tempo_resposta_vaga_min", label: "Tempo para resposta de vaga (min)" },
    ],
  },
  {
    titulo: "Regras de Agendamento",
    chaves: [
      { chave: "antecedencia_minima_horas", label: "Antecedência mínima (horas)" },
      { chave: "antecedencia_maxima_dias", label: "Antecedência máxima (dias)" },
    ],
  },
];

export default function ConfiguracoesPage() {
  const [configs, setConfigs] = useState<Record<string, string>>({});
  const [dirty, setDirty] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    Promise.all([api.configuracoes(), api.relatorio("").catch(() => null)])
      .then(([c]) => setConfigs(c))
      .catch(() => {});
  }, []);

  function change(chave: string, valor: string) {
    setDirty((prev) => ({ ...prev, [chave]: valor }));
  }

  async function salvar() {
    if (Object.keys(dirty).length === 0) return;
    setSaving(true);
    await api.setConfiguracoes(dirty).catch(() => {});
    setConfigs((prev) => ({ ...prev, ...dirty }));
    setDirty({});
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const val = (chave: string) => dirty[chave] ?? configs[chave] ?? "";

  return (
    <Shell>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-zinc-100">Configurações</h1>
        <button
          onClick={salvar}
          disabled={saving || Object.keys(dirty).length === 0}
          className="text-sm bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-zinc-900 font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          {saved ? "✓ Salvo!" : saving ? "Salvando..." : "Salvar alterações"}
        </button>
      </div>

      <div className="space-y-6">
        {GRUPOS.map(({ titulo, chaves }) => (
          <div key={titulo} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-zinc-300 mb-4">{titulo}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {chaves.map(({ chave, label }) => (
                <div key={chave}>
                  <label className="block text-xs text-zinc-500 mb-1">{label}</label>
                  <input
                    type="text"
                    value={val(chave)}
                    onChange={(e) => change(chave, e.target.value)}
                    className="w-full bg-zinc-800 border border-zinc-700 text-zinc-100 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}
