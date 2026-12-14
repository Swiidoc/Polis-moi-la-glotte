-- À coller dans Supabase › SQL Editor › New query, puis « Run ».
-- Une ligne par utilisateur, qui contient toute sa progression.
create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  -- Limite de taille (≈ 500 Ko) : empêche quelqu'un de remplir ta base gratuite avec des données géantes.
  constraint progress_taille_max check (pg_column_size(data) < 500000)
);

-- Sécurité : chacun ne voit et ne modifie que SA ligne.
alter table public.progress enable row level security;

-- Les visiteurs non connectés (rôle « anon ») n'ont aucun droit sur la table.
revoke all on public.progress from anon;
-- Les comptes connectés peuvent lire, créer et modifier (jamais supprimer) ; les règles RLS ci-dessous
-- limitent ensuite chacun à SA ligne. Sans cette ligne, les nouveaux projets Supabase refusent tout accès
-- (erreur « permission denied for table progress ») et la synchro ne marche pas.
revoke all on public.progress from authenticated;
grant select, insert, update on public.progress to authenticated;

drop policy if exists "lire sa progression" on public.progress;
create policy "lire sa progression" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "créer sa progression" on public.progress;
create policy "créer sa progression" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "modifier sa progression" on public.progress;
create policy "modifier sa progression" on public.progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Pas de règle « delete » : personne ne peut effacer de ligne depuis l'appli
-- (la ligne disparaît seulement si le compte est supprimé).
