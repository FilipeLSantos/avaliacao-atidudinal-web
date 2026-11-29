export type Identifier = string;
export type ISODateString = string;

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export type TipoObservacao = "POSITIVA" | "NEUTRA" | "ATENCAO";
export type StatusEstudante = "ATIVO" | "INATIVO" | "TRANSFERIDO";
export type TipoSolicitacao = "CONVERSA" | "CONTESTACAO" | "ESCLARECIMENTO";
export type StatusSolicitacao =
  | "PENDENTE"
  | "RESOLVIDA"
  | "EM_ANALISE"
  | "CANCELADA";
export type StatusAlerta = "PENDENTE" | "EM_ACOMPANHAMENTO" | "RESOLVIDO";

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

export type Estudante = {
  id: Identifier;
  nome: string;
  matricula: string;
  dataNascimento: ISODateString;
  status: StatusEstudante;
  turmaId: Identifier;
  criadoEm: ISODateString;
  atualizadoEm: ISODateString;
};

export type Student = Estudante;

export type Responsavel = {
  id: Identifier;
  nome: string;
  telefone: string;
  criadoEm: ISODateString;
  atualizadoEm: ISODateString;
};

export type EstudanteResponsavel = {
  id: Identifier;
  estudanteId: Identifier;
  responsavelId: Identifier;
  criadoEm: ISODateString;
  atualizadoEm: ISODateString | null;
};

export type Coordenador = {
  id: Identifier;
  nome: string;
  telefone: string;
  criadoEm: ISODateString;
  atualizadoEm: ISODateString;
};

export type DimensaoAtitudinal = {
  id: Identifier;
  nome: string;
  descricao: string;
  criadoEm: ISODateString;
  atualizadoEm: ISODateString;
};

export type Observacao = {
  id: Identifier;
  descricao: string | null;
  data: ISODateString;
  tipo: TipoObservacao;
  estudanteId: Identifier;
  professorId: Identifier;
  dimensaoAtitudinalId: Identifier;
  criadoEm: ISODateString;
  atualizadoEm: ISODateString;
};

export type Devolutiva = {
  id: Identifier;
  descricao: string;
  data: ISODateString;
  observacaoId: Identifier;
  professorId: Identifier;
  criadoEm: ISODateString;
  atualizadoEm: ISODateString;
};

export type AutoAvaliacao = {
  id: Identifier;
  descricao: string;
  data: ISODateString;
  estudanteId: Identifier;
  criadoEm: ISODateString;
  atualizadoEm: ISODateString;
};

export type AlertaPrecoce = {
  id: Identifier;
  data: ISODateString;
  motivo: string;
  status: StatusAlerta;
  estudanteId: Identifier;
  coordenadorId?: Identifier | null;
  criadoEm: ISODateString;
  atualizadoEm: ISODateString;
};

export type IntervencaoPedagogica = {
  id: Identifier;
  dataIntervencao: ISODateString;
  motivo: string;
  acaoTomada: string;
  estudanteId: Identifier;
  coordenadorId: Identifier;
  alertaPrecoceId?: Identifier | null;
  criadoEm: ISODateString;
  atualizadoEm: ISODateString | null;
};

type SolicitacaoBase = {
  id: Identifier;
  mensagem: string;
  estudanteReferenteId: Identifier;
  status: StatusSolicitacao;
  criadoEm: ISODateString;
  atualizadoEm: ISODateString;
};

type SolicitacaoAutor =
  | { estudanteId: Identifier; responsavelId?: never }
  | { responsavelId: Identifier; estudanteId?: never };

type SolicitacaoContexto =
  | { tipo: "CONTESTACAO"; observacaoId: Identifier; devolutivaId?: never }
  | { tipo: "ESCLARECIMENTO"; devolutivaId: Identifier; observacaoId?: never }
  | { tipo: "CONVERSA"; observacaoId?: never; devolutivaId?: never };

export type Solicitacao = SolicitacaoBase &
  SolicitacaoAutor &
  SolicitacaoContexto;
