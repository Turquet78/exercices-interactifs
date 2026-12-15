-- ============================================================================
--  014 — La copie d'un devoir maison sur papier, rangée en ligne
-- ============================================================================
--  À COLLER DANS L'ÉDITEUR SQL DE SUPABASE, EN ENTIER.
--
--  ⚠️  ELLE SE JOUE AVANT LA MISE EN LIGNE, PAS APRÈS.
--  Sans elle, la page garde la copie sur l'appareil seulement, comme avant :
--  rien ne casse, mais la copie ne se retrouve pas ailleurs et le professeur
--  ne la voit pas.
--
--  CE QU'ELLE FAIT
--
--  Demande de Turquet (décembre 2026) : « quand on revient sur un devoir
--  maison papier, peut-on retrouver les photos et les documents produits
--  avec ? » — sur n'importe quel appareil, et le professeur avec.
--
--  Un bucket « copies_papier », PRIVÉ, et six politiques. Chaque élève de
--  Terminale a SON dossier : le premier segment du chemin est son identifiant
--  d'élève (table « eleves »), comme le Grand oral (013). Dedans, un dossier
--  par devoir et par exercice (« _tout » pour le devoir entier) :
--     <élève>/<devoir>/<exercice>/<page>.jpg   les photos de la copie
--     <élève>/<devoir>/<exercice>/etat.json    les pages, la dernière relecture
--                                              (le document relu compris) et
--                                              les notes proposées
--  Aucune table : l'état EST le fichier etat.json.
--
--  QUI PEUT QUOI
--  · l'élève DÉPOSE, RELIT, REMPLACE et SUPPRIME dans son dossier, et dans le
--    sien seulement. Le REMPLACEMENT (UPDATE) est permis, à la différence du
--    Grand oral : etat.json se réécrit à chaque relecture ;
--  · le professeur LIT et SUPPRIME tous les dossiers.
--
--  POURQUOI PRIVÉ
--  Une copie porte l'écriture et le nom d'un élève mineur : public voudrait
--  dire lisible par quiconque devine l'adresse. La page lit par le compte
--  connecté (download) ou par une adresse signée, valable une heure.
--
--  UN AVERTISSEMENT QUI NE SE DEVINE PAS
--  npm run test:base ne rejoue PAS cette migration : le schéma « storage » est
--  propre à Supabase (même réserve que les 005 à 007, 012 et 013). Le contrôle
--  est à la fin, dans le DERNIER select — l'éditeur SQL n'affiche que lui.
--
--  ELLE EST IDEMPOTENTE : la rejouer ne casse rien et ne duplique rien.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- ÉTAPE 1 — le bucket, privé
-- ---------------------------------------------------------------------------
-- 5 Mo par fichier : une page de copie part en JPEG de 1600 pixels au plus
-- (moins d'1 Mo), etat.json pèse quelques dizaines de Ko.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('copies_papier', 'copies_papier', false, 5242880,
        array['image/jpeg', 'image/png', 'application/json'])
on conflict (id) do update
  set public             = false,
      file_size_limit    = 5242880,
      allowed_mime_types = excluded.allowed_mime_types;

-- ---------------------------------------------------------------------------
-- ÉTAPE 2 — les politiques, préfixe « p_ » comme toutes celles du projet
-- ---------------------------------------------------------------------------
drop policy if exists p_copies_papier_depot              on storage.objects;
drop policy if exists p_copies_papier_lecture_eleve      on storage.objects;
drop policy if exists p_copies_papier_remplacement_eleve on storage.objects;
drop policy if exists p_copies_papier_suppression_eleve  on storage.objects;
drop policy if exists p_copies_papier_lecture_prof       on storage.objects;
drop policy if exists p_copies_papier_suppression_prof   on storage.objects;

-- L'élève, dans SON dossier : le premier segment du chemin désigne un élève
-- de Terminale dont le compte est celui qui écrit.
create policy p_copies_papier_depot on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'copies_papier'
    and exists (select 1 from public.eleves e
                 where e.user_id = auth.uid()
                   and e.id::text = (storage.foldername(name))[1])
  );

create policy p_copies_papier_lecture_eleve on storage.objects
  for select to authenticated
  using (
    bucket_id = 'copies_papier'
    and exists (select 1 from public.eleves e
                 where e.user_id = auth.uid()
                   and e.id::text = (storage.foldername(name))[1])
  );

-- etat.json se réécrit en place (upload avec upsert) : un UPDATE, dans son
-- dossier, et il y reste.
create policy p_copies_papier_remplacement_eleve on storage.objects
  for update to authenticated
  using (
    bucket_id = 'copies_papier'
    and exists (select 1 from public.eleves e
                 where e.user_id = auth.uid()
                   and e.id::text = (storage.foldername(name))[1])
  )
  with check (
    bucket_id = 'copies_papier'
    and exists (select 1 from public.eleves e
                 where e.user_id = auth.uid()
                   and e.id::text = (storage.foldername(name))[1])
  );

create policy p_copies_papier_suppression_eleve on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'copies_papier'
    and exists (select 1 from public.eleves e
                 where e.user_id = auth.uid()
                   and e.id::text = (storage.foldername(name))[1])
  );

-- Le professeur : tout lire, tout supprimer.
create policy p_copies_papier_lecture_prof on storage.objects
  for select to authenticated
  using (bucket_id = 'copies_papier' and public.est_prof());

create policy p_copies_papier_suppression_prof on storage.objects
  for delete to authenticated
  using (bucket_id = 'copies_papier' and public.est_prof());

-- ---------------------------------------------------------------------------
-- ÉTAPE 3 — état obtenu, et échec bruyant si une pièce manque
-- ---------------------------------------------------------------------------
do $$
declare n_pol int; prive boolean;
begin
  select count(*) into n_pol from pg_policies
   where schemaname = 'storage' and tablename = 'objects'
     and policyname like 'p_copies_papier_%';
  select not public into prive from storage.buckets where id = 'copies_papier';
  if prive is null then
    raise exception 'Le bucket « copies_papier » n''a pas été créé.';
  end if;
  if not prive then
    raise exception 'Le bucket « copies_papier » est PUBLIC : les copies des élèves seraient lisibles sans compte.';
  end if;
  if n_pol <> 6 then
    raise exception 'Il manque des politiques sur le bucket « copies_papier » : % au lieu de 6', n_pol;
  end if;
end $$;

-- Le DERNIER select : c'est lui que l'éditeur SQL affiche.
select 'Migration 014 en place : bucket « copies_papier » privé, 6 politiques. La page peut être mise en ligne.' as resultat,
       b.public, b.file_size_limit,
       (select count(*) from pg_policies
         where schemaname = 'storage' and tablename = 'objects'
           and policyname like 'p_copies_papier_%') as politiques
  from storage.buckets b where b.id = 'copies_papier';
