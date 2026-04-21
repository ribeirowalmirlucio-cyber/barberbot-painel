const BASE = "/api/proxy";

async function req<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, options);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export const api = {
  dashboard: () => req<Dashboard>("/dashboard"),
  agenda: (data: string) => req<Agendamento[]>(`/agenda?data=${data}`),
  barbeiros: () => req<Barbeiro[]>("/barbeiros"),
  clientes: () => req<Cliente[]>("/clientes"),
  servicos: () => req<Servico[]>("/servicos"),
  configuracoes: () => req<Record<string, string>>("/configuracoes"),
  setConfiguracoes: (d: Record<string, string>) =>
    req("/configuracoes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) }),
  mensagens: () => req<Record<string, string>>("/mensagens"),
  setMensagens: (d: Record<string, string>) =>
    req("/mensagens", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) }),
  relatorio: (mes: string) => req<Relatorio>(`/relatorio?mes=${mes}`),
  listaEspera: () => req<ListaEspera[]>("/lista-espera"),
  disponibilidade: (id: number) => req<Disponibilidade[]>(`/barbeiros/${id}/disponibilidade`),
  setDisponibilidade: (id: number, dias: Disponibilidade[]) =>
    req(`/barbeiros/${id}/disponibilidade`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(dias) }),
};

export interface Dashboard {
  agendamentos_hoje: number;
  confirmados_mes: number;
  faturamento_mes: number;
  lista_espera: number;
}
export interface Agendamento {
  id: number;
  data_hora: string;
  status: string;
  cliente_nome: string;
  telefone: string;
  barbeiro: string;
  servico: string;
  preco: number;
}
export interface Barbeiro { id: number; nome: string; ativo: number; }
export interface Cliente {
  id: number;
  telefone: string;
  nome: string;
  noshow_count: number;
  bloqueado: number;
  criado_em: string;
}
export interface Servico { id: number; nome: string; duracao_min: number; preco: number; ativo: number; }
export interface Relatorio { mes: string; total_confirmados: number; faturamento: number; }
export interface ListaEspera {
  id: number;
  cliente_nome: string;
  telefone: string;
  servico_nome: string;
  barbeiro_nome: string;
  criado_em: string;
}
export interface Disponibilidade {
  dia_semana: number;
  hora_abertura: string;
  hora_fechamento: string;
}
