-- Progresso do aluno sincronizado (1 linha por usuário). RLS: cada um só acessa o seu.
create table if not exists public.progresso (
  user_id uuid primary key references auth.users(id) on delete cascade,
  dias text[] not null default '{}',
  questoes_feitas text[] not null default '{}',
  atualizado_em timestamptz not null default now()
);
alter table public.progresso enable row level security;
create policy "usuario le o proprio progresso" on public.progresso for select to authenticated using ((select auth.uid()) = user_id);
create policy "usuario cria o proprio progresso" on public.progresso for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "usuario atualiza o proprio progresso" on public.progresso for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
