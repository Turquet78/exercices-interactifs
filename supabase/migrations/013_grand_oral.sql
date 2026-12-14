-- ============================================================================
--  013 — Le Grand oral : chaque élève de Terminale dépose ses fichiers
-- ============================================================================
--  À COLLER DANS L'ÉDITEUR SQL DE SUPABASE, EN ENTIER.
--
--  ⚠️  ELLE SE JOUE AVANT LA MISE EN LIGNE, PAS APRÈS.
--  Sans elle, la carte « Grand oral » de l'élève répond « Le dépôt du Grand
--  oral n'est pas encore ouvert » : rien ne casse, mais rien ne marche. La
--  page qui ne la connaît pas encore n'en souffre pas.
--
--  CE QU'ELLE FAIT
--
--  Un bucket « grand_oral », PRIVÉ, et cinq politiques. Chaque élève de
--  Terminale a SON dossier : le premier segment du chemin est son identifiant
--  d'élève (table « eleves », celle de la Terminale) — comme les captures de
--  signalement (007), et pour la même raison : le professeur range les
--  fichiers par élève, et c'est l'identifiant d'élève qui porte le prénom.
--
--  Aucune table : la liste des fichiers EST le dossier (storage.list).
--
--  QUI PEUT QUOI
--  · l'élève DÉPOSE, RELIT et SUPPRIME dans son dossier, et dans le sien
--    seulement : il remplace une version de son travail en déposant la
--    nouvelle et en supprimant l'ancienne. Il ne voit pas le dossier d'un
--    autre élève ;
--  · le professeur LIT et SUPPRIME tous les dossiers ;
--  · personne ne REMPLACE un fichier en place : aucune politique d'UPDATE.
--
--  POURQUOI PRIVÉ
--  Un travail de Grand oral porte le nom d'un élève mineur et son projet
--  d'orientation : public voudrait dire lisible par quiconque devine
--  l'adresse. La page demande une adresse signée, valable une heure.
--
--  UN AVERTISSEMENT QUI NE SE DEVINE PAS
--  npm run test:base ne rejoue PAS cette migration : le schéma « storage » est
--  propre à Supabase (même réserve que les 005 à 007 et 012). Le contrôle est à
--  la fin, dans le DERNIER select — l'éditeur SQL n'affiche que lui.
--
--  ELLE EST IDEMPOTENTE : la rejouer ne casse rien et ne duplique rien.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- ÉTAPE 1 — le bucket, privé
-- ---------------------------------------------------------------------------
-- 20 Mo par fichier, comme les cours en PDF : un diaporama avec des images
-- passe, une vidéo non. La page vérifie la taille et le type AVANT l'envoi et
-- écrit elle-même le type du fichier d'après son extension (un ordinateur sans
-- LibreOffice envoie un .odt comme « application/octet-stream », que le bucket
-- refuserait) ; la borne du bucket est le dernier rempart, pas le premier.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('grand_oral', 'grand_oral', false, 20971520,
        array['application/pdf',
              'application/vnd.oasis.opendocument.text',
              'application/vnd.oasis.opendocument.presentation',
              'application/vnd.oasis.opendocument.spreadsheet',
              'application/msword',
              'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
              'application/vnd.ms-powerpoint',
              'application/vnd.openxmlformats-officedocument.presentationml.presentation',
              'text/plain'])
on conflict (id) do update
  set public             = false,
      file_size_limit    = 20971520,
      allowed_mime_types = excluded.allowed_mime_types;

-- ---------------------------------------------------------------------------
-- ÉTAPE 2 — les politiques, préfixe « p_ » comme toutes celles du projet
-- ---------------------------------------------------------------------------
drop policy if exists p_grand_oral_depot             on storage.objects;
drop policy if exists p_grand_oral_lecture_eleve     on storage.objects;
drop policy if exists p_grand_oral_suppression_eleve on storage.objects;
drop policy if exists p_grand_oral_lecture_prof      on storage.objects;
drop policy if exists p_grand_oral_suppression_prof  on storage.objects;

-- L'élève, dans SON dossier : le premier segment du chemin désigne un élève
-- de Terminale dont le compte est celui qui écrit.
create policy p_grand_oral_depot on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'grand_oral'
    and exists (select 1 from public.eleves e
                 where e.user_id = auth.uid()
                   and e.id::text = (storage.foldername(name))[1])
  );

create policy p_grand_oral_lecture_eleve on storage.objects
  for select to authenticated
  using (
    bucket_id = 'grand_oral'
    and exists (select 1 from public.eleves e
                 where e.user_id = auth.uid()
                   and e.id::text = (storage.foldername(name))[1])
  );

create policy p_grand_oral_suppression_eleve on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'grand_oral'
    and exists (select 1 from public.eleves e
                 where e.user_id = auth.uid()
                   and e.id::text = (storage.foldername(name))[1])
  );

-- Le professeur : tout lire, tout supprimer.
create policy p_grand_oral_lecture_prof on storage.objects
  for select to authenticated
  using (bucket_id = 'grand_oral' and public.est_prof());

create policy p_grand_oral_suppression_prof on storage.objects
  for delete to authenticated
  using (bucket_id = 'grand_oral' and public.est_prof());

-- ---------------------------------------------------------------------------
-- ÉTAPE 3 — état obtenu, et échec bruyant si une pièce manque
-- ---------------------------------------------------------------------------
do $$
declare n_pol int; prive boolean;
begin
  select count(*) into n_pol from pg_policies
   where schemaname = 'storage' and tablename = 'objects'
     and policyname like 'p_grand_oral_%';
  select not public into prive from storage.buckets where id = 'grand_oral';
  if prive is null then
    raise exception 'Le bucket « grand_oral » n''a pas été créé.';
  end if;
  if not prive then
    raise exception 'Le bucket « grand_oral » est PUBLIC : les travaux des élèves seraient lisibles sans compte.';
  end if;
  if n_pol <> 5 then
    raise exception 'Il manque des politiques sur le bucket « grand_oral » : % au lieu de 5', n_pol;
  end if;
end $$;

-- Le DERNIER select : c'est lui que l'éditeur SQL affiche.
select 'Migration 013 en place : bucket « grand_oral » privé, 5 politiques. La page peut être mise en ligne.' as resultat,
       b.public, b.file_size_limit,
       (select count(*) from pg_policies
         where schemaname = 'storage' and tablename = 'objects'
           and policyname like 'p_grand_oral_%') as politiques
  from storage.buckets b where b.id = 'grand_oral';
