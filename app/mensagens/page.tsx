"use client";
import Shell from "@/components/Shell";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";

const LABELS: Record<string, string> = {
  boas_vindas: "Boas-vindas",
  lembrete_d1: "Lembrete D-1",
  lembrete_h1: "Lembrete H-1",
  confirmacao_agendamento: "Confirmação de Agendamento",
  cancelamento_ok: "Cancelamento OK",
  noshow_aviso1: "No-show — Aviso 1",
  noshow_aviso2: "No-show — Aviso 2",
  noshow_aviso3: "No-show — Aviso 3",
  vaga_disponivel_1: "Vaga Disponível",
  bloqueado: "Cliente Bloqueado",
};

export default function MensagensPage() {
  const [msgs, setMsgs] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.mensagens().then(setMsgs).catch(() => {});
  }, []);

  async function salvar() {
    if (!editing) return;
    setSaving(true);
    await api.setMensagens({ [editing]: draft }).catch(() => {});
    setMsgs((prev) => ({ ...prev, [editing]: draft }));
    setSaving(false);
    setSaved(true);
    setTimeout(() => { setSaved(false); setEditing(null); }, 1200);
  }

  return (
    <Shell>
      <h1 className="text-xl font-bold text-zinc-100 mb-6">Mensagens</h1>
      <div className="space-y-3">
        {Object.entries(msgs).map(([chave, texto]) => (
          <div key={chave} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-amber-400 mb-1">{LABELS[chave] ?? chave}</p>
                {editing === chave ? (
                  <textarea
                    className="w-full bg-zinc-800 border border-zinc-700 text-zinc-100 text-sm rounded-lg p-3 focus:outline-none focus:border-amber-500 resize-none"
                    rows={4}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                  />
                ) : (
                  <p className="text-sm text-zinc-400 whitespace-pre-wrap">{texto}</p>
                )}
              </div>
              <div className="flex gap-2 shrink-0">
                {editing === chave ? (
                  <>
                    <button
                      onClick={salvar}
                      disabled={saving}
                      className="text-xs bg-amber-500 hover:bg-amber-400 text-zinc-900 font-semibold px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                    >
                      {saved ? "Salvo!" : saving ? "..." : "Salvar"}
                    </button>
                    <button
                      onClick={() => setEditing(null)}
                      className="text-xs text-zinc-500 hover:text-zinc-300 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      Cancelar
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => { setEditing(chave); setDraft(texto); }}
                    className="text-xs text-zinc-500 hover:text-zinc-300 border border-zinc-700 hover:border-zinc-600 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Editar
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}
