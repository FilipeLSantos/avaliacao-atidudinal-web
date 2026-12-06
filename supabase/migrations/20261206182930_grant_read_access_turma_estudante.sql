-- Concede permissão de leitura nas tabelas públicas para uso com a chave pública (anon/authenticated)
grant usage on schema public to anon, authenticated;
grant select on table public.turma to anon, authenticated;
grant select on table public.estudante to anon, authenticated;

-- Habilita RLS e libera leitura temporária para desenvolvimento/testes
alter table public.turma enable row level security;
alter table public.estudante enable row level security;

drop policy if exists "Permitir leitura de turmas" on public.turma;
create policy "Permitir leitura de turmas"
on public.turma
for select
to anon, authenticated
using (true);

drop policy if exists "Permitir leitura de estudantes" on public.estudante;
create policy "Permitir leitura de estudantes"
on public.estudante
for select
to anon, authenticated
using (true);
