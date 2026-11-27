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

export type Turma = {
  id: Identifier;
  nome: string;
  periodoLetivo: number;
  criadoEm: ISODateString;
  atualizadoEm: ISODateString;
};

export type Disciplina = {
  id: Identifier;
  nome: string;
  cargaHoraria: number;
  sigla: string;
  criadoEm: ISODateString;
  atualizadoEm: ISODateString;
};

export type Professor = {
  id: Identifier;
  nome: string;
  telefone: string;
  criadoEm: ISODateString;
  atualizadoEm: ISODateString;
};

export type TurmaDisciplina = {
  id: Identifier;
  turmaId: Identifier;
  disciplinaId: Identifier;
  professorId: Identifier;
  criadoEm: ISODateString;
  atualizadoEm: ISODateString;
};
