-- ============================================================================
--  016 — Le lagon du tangue : ce que chaque élève a acheté avec ses letchis
-- ============================================================================
--  À COLLER DANS L'ÉDITEUR SQL DE SUPABASE, EN ENTIER.
--
--  Elle peut se jouer avant ou après la mise en ligne : sans elle, la carte
--  « Mon tangue » ne s'affiche pas sur l'accueil, et rien d'autre ne change.
--
--  CE QU'ELLE FAIT
--
--  Une table par niveau (lagons, lagons_1ere, lagons_2nde), une ligne par
--  élève : les accessoires et les habitants achetés, ceux qu'il porte ou qu'il
--  a posés, leur place, les tampons de son carnet. Seule la Seconde s'en sert
--  pour l'instant ; les deux autres sont prêtes, pour ne pas avoir à coller un
--  second fichier.
--
--  LES LETCHIS GAGNÉS N'Y SONT PAS. La page les recalcule à partir des
--  résultats déjà enregistrés : les exercices faits avant cette migration
--  comptent donc aussi, et rien n'est recopié.
--
--  QUI PEUT QUOI
--  · l'élève lit, crée et modifie SA ligne, et aucune autre ;
--  · le professeur lit et supprime toutes les lignes ;
--  · un visiteur ne voit rien.
--
--  CE N'EST PAS UNE NOTE. L'élève écrit lui-même sa ligne : un élève qui
--  saurait écrire à la base à la main s'offrirait un chapeau. C'est pourquoi
--  aucun letchi ne doit jamais entrer dans une moyenne.
--
--  ELLE EST IDEMPOTENTE : la rejouer ne casse rien et n'efface aucun lagon.
-- ============================================================================

do $$
declare
  niveaux text[][] := array[
    array['lagons',      'eleves'],
    array['lagons_1ere', 'eleves_1ere'],
    array['lagons_2nde', 'eleves_2nde']
  ];
  n text[]; la text; el text; type_id text; faits int := 0;
begin
  foreach n slice 1 in array niveaux loop
    la := n[1]; el := n[2];
    if to_regclass('public.' || el) is null then
      raise notice '  % : table absente, ignorée', el;
      continue;
    end if;

    -- « id » n'a pas le même type d'un niveau à l'autre (uuid ici, bigint en
    -- Première) : il se lit sur la table des élèves, il ne se devine pas.
    select format_type(a.atttypid, a.atttypmod) into type_id
      from pg_attribute a
     where a.attrelid = to_regclass('public.' || el) and a.attname = 'id';

    -- La borne : un lagon plein pèse environ 1 Ko.
    execute format($f$create table if not exists public.%I (
        eleve_id %s primary key references public.%I(id) on delete cascade,
        etat     jsonb not null default '{}'::jsonb
                 check (jsonb_typeof(etat) = 'object' and octet_length(etat::text) <= 20000),
        maj      timestamptz not null default now()
      )$f$, la, type_id, el);

    execute format('alter table public.%I enable row level security', la);
    execute format('revoke all on public.%I from anon', la);
    execute format('grant select, insert, update, delete on public.%I to authenticated', la);
    execute format('grant select, insert, update, delete on public.%I to service_role', la);

    execute format('drop policy if exists p_%s_lecture on public.%I', la, la);
    execute format($f$create policy p_%s_lecture on public.%I for select to authenticated
      using (public.est_prof() or exists (select 1 from public.%I e
             where e.id = eleve_id and e.user_id = auth.uid()))$f$, la, la, el);

    execute format('drop policy if exists p_%s_creation on public.%I', la, la);
    execute format($f$create policy p_%s_creation on public.%I for insert to authenticated
      with check (exists (select 1 from public.%I e
                  where e.id = eleve_id and e.user_id = auth.uid()))$f$, la, la, el);

    execute format('drop policy if exists p_%s_modif on public.%I', la, la);
    execute format($f$create policy p_%s_modif on public.%I for update to authenticated
      using (exists (select 1 from public.%I e
             where e.id = eleve_id and e.user_id = auth.uid()))
      with check (exists (select 1 from public.%I e
                  where e.id = eleve_id and e.user_id = auth.uid()))$f$, la, la, el, el);

    execute format('drop policy if exists p_%s_prof_suppr on public.%I', la, la);
    execute format('create policy p_%s_prof_suppr on public.%I for delete to authenticated using (public.est_prof())', la, la);

    faits := faits + 1;
    raise notice '  % : une ligne par élève, la sienne seulement', la;
  end loop;
  if faits = 0 then raise exception 'aucune table d''élèves : ce projet n''est pas le bon'; end if;
end $$;

-- PostgREST relit la liste des tables : sans ce signal, la page pourrait
-- répondre « table inconnue » pendant quelques minutes.
notify pgrst, 'reload schema';

-- L'éditeur SQL n'affiche que ce dernier tableau.
select case when count(distinct tablename) = 3 and count(*) = 12
            then 'Migration 016 en place : ' else 'INCOMPLET : ' end
       || count(distinct tablename) || ' tables de lagon, ' || count(*) || ' politiques' as resultat
  from pg_policies
 where schemaname = 'public' and tablename in ('lagons', 'lagons_1ere', 'lagons_2nde');
