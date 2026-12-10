-- Registro de gerações de conteúdo (limite diário + custo). Só a Edge Function escreve.
create table if not exists public.geracoes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  materia text not null,
  tema text,
  formato text not null,
  input_tokens int,
  output_tokens int,
  criado_em timestamptz not null default now()
);
create index if not exists geracoes_user_data on public.geracoes (user_id, criado_em desc);
alter table public.geracoes enable row level security;
-- O usuário pode ver o próprio histórico; ninguém escreve pelo app (a função usa a service role).
create policy "usuario le as proprias geracoes" on public.geracoes
  for select to authenticated using ((select auth.uid()) = user_id);
