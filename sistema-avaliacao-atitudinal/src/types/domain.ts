export type Identifier = string;
export type ISODateString = string;

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export type TipoObservacao = 'POSITIVA' | 'NEUTRA' | 'ATENCAO';
export type StatusEstudante = 'ATIVO' | 'INATIVO' | 'TRANSFERIDO';
export type TipoSolicitacao = 'CONVERSA' | 'CONTESTACAO' | 'ESCLARECIMENTO';
export type StatusSolicitacao = 'PENDENTE' | 'RESOLVIDA' | 'EM_ANALISE' | 'CANCELADA';
export type StatusAlerta = 'PENDENTE' | 'EM_ACOMPANHAMENTO' | 'RESOLVIDO';


