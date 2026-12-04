CREATE EXTENSION IF NOT EXISTS pgcrypto;

create table Turma (
    id UUID primary key default gen_random_uuid(),
    nome text not null check (char_length(nome) >= 2),
    criado_em timestamptz not null default now(),
    atualiza_em timestamptz not null default now()
);

create table Estudante (
    id UUID primary key default gen_random_uuid(),
    turma_id UUID not null references Turma(id),
    nome text not null check (char_length(nome) >= 2),
    matricula text not null unique,
    data_nascimento date not null,
    status_estudante text not null
    check (Status_estudante in ('ATIVO', 'INATIVO', 'TRANSFERIDO')),
    criado_em timestamptz not null default now(),
    atualiza_em timestamptz not null default now()
);