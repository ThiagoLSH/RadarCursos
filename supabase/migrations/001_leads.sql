-- Lista de espera do curso. Qualquer visitante pode ENVIAR; ninguém lê pelo app.
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (char_length(nome) between 2 and 120),
  contato text not null check (char_length(contato) between 5 and 160),
  concurso text not null default 'Ainda não sei',
  criado_em timestamptz not null default now()
);

alter table public.leads enable row level security;

create policy "visitantes podem entrar na lista"
  on public.leads for insert to anon, authenticated
  with check (true);
-- Sem policy de select: só o dono (dashboard/service role) lê os leads.
