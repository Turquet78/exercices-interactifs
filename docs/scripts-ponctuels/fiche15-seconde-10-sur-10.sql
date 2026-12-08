-- ============================================================================
--  FICHE DE TRAVAIL N° 15 (SECONDE) : 10 / 10 AUX EXERCICES 12.3 ET 12.8
-- ============================================================================
--  À COLLER DANS L'ÉDITEUR SQL DE SUPABASE. Demande de Turquet (décembre 2026) :
--  « en seconde dans la fiche de travail n°15 mettre tous les élèves qui ont été
--  évalués un 10/10 pour les exercices 12.3 et 12.8 ». Ces deux exercices
--  donnaient 0 à une question pour une seule petite erreur (corrigé en v804 :
--  la note compte désormais les cinq parties de chaque question).
--
--  CE QU'IL FAIT
--   Pour chacun des deux exercices — 12.3 {tracer-droite} et 12.8
--   {tracer-droite-pouce} —, chaque élève qui a AU MOINS UNE ligne de résultat
--   de cet exercice dans la fiche n° 15 (essai fini ou brouillon de pause)
--   reçoit une NOTE POSÉE de 10 / 10 : la même que le professeur pose à la main
--   dans le bilan de la fiche (« <id élève>|<id exercice> » dans
--   parametres_2nde.valeurs.fiches[…].notes). Elle prime sur la note obtenue.
--   Un élève qui n'a jamais ouvert l'exercice n'en reçoit pas.
--
--  CE QU'IL NE TOUCHE PAS
--   Aucune ligne de resultats_2nde : les essais de l'élève restent tels quels,
--   et effacer la note posée (case vide dans le bilan) rend la note obtenue.
--
--  IDEMPOTENT : le relancer repose les mêmes 10 / 10.
--  Il S'ARRÊTE, sans rien écrire, s'il n'y a pas exactement une fiche n° 15,
--  ou si elle ne contient pas les deux exercices.
--
--  Le DERNIER select liste les notes posées (l'éditeur SQL n'affiche que lui).
-- ============================================================================

begin;

do $$
declare
  fiches jsonb;
  idx    int;
  fiche  jsonb;
  notes  jsonb;
  n      int;
  exo    text;
  r      record;
begin
  select valeurs->'fiches' into fiches from public.parametres_2nde where id = 1 for update;
  if fiches is null or jsonb_typeof(fiches) <> 'array' then
    raise exception 'Aucune fiche de travail dans parametres_2nde : rien n''est écrit.';
  end if;

  select count(*) into n from jsonb_array_elements(fiches) f where (f->>'num')::numeric = 15;
  if n <> 1 then
    raise exception 'Il y a % fiche(s) n° 15, au lieu d''une : rien n''est écrit.', n;
  end if;

  select (o - 1)::int, f into idx, fiche
    from jsonb_array_elements(fiches) with ordinality as t(f, o)
   where (f->>'num')::numeric = 15;

  foreach exo in array array['tracer-droite', 'tracer-droite-pouce'] loop
    if not exists (select 1 from jsonb_array_elements(coalesce(fiche->'exercices', '[]'::jsonb)) e
                    where e->>'id' = exo) then
      raise exception 'La fiche n° 15 (%) ne contient pas l''exercice % : rien n''est écrit.', fiche->>'titre', exo;
    end if;
  end loop;

  notes := case when jsonb_typeof(fiche->'notes') = 'object' then fiche->'notes' else '{}'::jsonb end;

  for r in
    select distinct eleve_id::text as eleve, details->>'test' as exo
      from public.resultats_2nde
     where details->>'dm' = fiche->>'id'
       and details->>'test' in ('tracer-droite', 'tracer-droite-pouce')
  loop
    notes := notes || jsonb_build_object(r.eleve || '|' || r.exo, 10);
  end loop;

  fiche  := jsonb_set(fiche, '{notes}', notes);
  fiches := jsonb_set(fiches, array[idx::text], fiche);
  update public.parametres_2nde set valeurs = jsonb_set(valeurs, '{fiches}', fiches) where id = 1;
end $$;

commit;

-- Ce qui est posé maintenant, élève par élève
select e.prenom,
       case split_part(k.key, '|', 2) when 'tracer-droite' then '12.3' when 'tracer-droite-pouce' then '12.8' end as exercice,
       k.value as note_posee_sur_10
  from public.parametres_2nde p,
       jsonb_array_elements(p.valeurs->'fiches') f,
       jsonb_each(f->'notes') k
  left join public.eleves_2nde e on e.id::text = split_part(k.key, '|', 1)
 where p.id = 1 and (f->>'num')::numeric = 15
   and split_part(k.key, '|', 2) in ('tracer-droite', 'tracer-droite-pouce')
 order by exercice, e.prenom;
