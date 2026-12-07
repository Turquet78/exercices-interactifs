-- ============================================================================
--  012 — La photo prise avec le téléphone arrive sur l'ordinateur
-- ============================================================================
--  À COLLER DANS L'ÉDITEUR SQL DE SUPABASE, EN ENTIER.
--
--  ⚠️  ELLE SE JOUE AVANT LA MISE EN LIGNE, PAS APRÈS.
--  Sans elle, le bouton « 📱 Prendre la photo avec mon téléphone » répond
--  « Le serveur n'a pas préparé l'envoi » : rien ne casse, mais rien ne marche.
--  La page qui ne la connaît pas encore n'en souffre pas.
--
--  CE QU'ELLE FAIT
--
--  Un bucket « photos_telephone », PRIVÉ, et trois politiques. L'ordinateur
--  (élève connecté) demande à Supabase une ADRESSE DE DÉPÔT SIGNÉE pour un
--  fichier de SON dossier — le premier segment du chemin est son auth.uid().
--  Le QR code porte cette adresse ; le téléphone, SANS COMPTE, y dépose la
--  photo (une adresse signée ne demande aucune politique au moment du dépôt :
--  Supabase vérifie le droit d'INSERT quand il SIGNE). L'ordinateur guette le
--  fichier (list), le récupère (download), puis l'efface (remove).
--
--  QUI PEUT QUOI — tout compte connecté, élève ou professeur, et dans son
--  dossier SEULEMENT :
--  · déposer (c'est ce qui l'autorise à demander l'adresse signée) ;
--  · lire, pour récupérer la photo ;
--  · supprimer, pour qu'elle ne reste pas.
--  Personne ne lit le dossier d'un autre ; aucune politique d'UPDATE.
--
--  POURQUOI auth.uid() ET PAS L'IDENTIFIANT D'ÉLÈVE (comme la 007)
--  La photo ne voyage pas avec une ligne d'une table : elle ne vit que le temps
--  d'aller du téléphone à l'ordinateur. Le compte suffit, et vaut pour les
--  trois niveaux, dont les identifiants d'élève n'ont pas le même type.
--
--  UN AVERTISSEMENT QUI NE SE DEVINE PAS
--  npm run test:base ne rejoue PAS cette migration : le schéma « storage » est
--  propre à Supabase (même réserve que les 005 à 007). Le contrôle est à la fin,
--  dans le DERNIER select — l'éditeur SQL n'affiche que lui.
--
--  ELLE EST IDEMPOTENTE : la rejouer ne casse rien et ne duplique rien.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- ÉTAPE 1 — le bucket, privé
-- ---------------------------------------------------------------------------
-- 5 Mo : le téléphone réduit la photo avant l'envoi (1600 px, JPEG), ce qui
-- donne 200 à 600 Ko. La borne est le dernier rempart, pas le premier.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos_telephone', 'photos_telephone', false, 5242880,
        array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public             = false,
      file_size_limit    = 5242880,
      allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

-- ---------------------------------------------------------------------------
-- ÉTAPE 2 — les politiques, préfixe « p_ » comme toutes celles du projet
-- ---------------------------------------------------------------------------
drop policy if exists p_photos_telephone_depot       on storage.objects;
drop policy if exists p_photos_telephone_lecture     on storage.objects;
drop policy if exists p_photos_telephone_suppression on storage.objects;

create policy p_photos_telephone_depot on storage.objects
  for insert to authenticated
  with check (bucket_id = 'photos_telephone'
              and (storage.foldername(name))[1] = auth.uid()::text);

create policy p_photos_telephone_lecture on storage.objects
  for select to authenticated
  using (bucket_id = 'photos_telephone'
         and (storage.foldername(name))[1] = auth.uid()::text);

create policy p_photos_telephone_suppression on storage.objects
  for delete to authenticated
  using (bucket_id = 'photos_telephone'
         and (storage.foldername(name))[1] = auth.uid()::text);

-- ---------------------------------------------------------------------------
-- ÉTAPE 3 — état obtenu, et échec bruyant si une pièce manque
-- ---------------------------------------------------------------------------
do $$
declare n_pol int; prive boolean;
begin
  select count(*) into n_pol from pg_policies
   where schemaname = 'storage' and tablename = 'objects'
     and policyname in ('p_photos_telephone_depot', 'p_photos_telephone_lecture',
                        'p_photos_telephone_suppression');
  select not public into prive from storage.buckets where id = 'photos_telephone';
  if prive is null then
    raise exception 'Le bucket « photos_telephone » n''a pas été créé.';
  end if;
  if not prive then
    raise exception 'Le bucket « photos_telephone » est PUBLIC : les photos des élèves seraient lisibles sans compte.';
  end if;
  if n_pol <> 3 then
    raise exception 'Il manque des politiques sur le bucket « photos_telephone » : % au lieu de 3', n_pol;
  end if;
end $$;

-- Le DERNIER select : c'est lui que l'éditeur SQL affiche.
select 'Migration 012 en place : bucket « photos_telephone » privé, 3 politiques. La page peut être mise en ligne.' as resultat,
       b.public, b.file_size_limit,
       (select count(*) from pg_policies
         where schemaname = 'storage' and tablename = 'objects'
           and policyname like 'p_photos_telephone_%') as politiques
  from storage.buckets b where b.id = 'photos_telephone';
