-- ============================================================================
--  015 — Le Grand oral accepte aussi les images
-- ============================================================================
--  À COLLER DANS L'ÉDITEUR SQL DE SUPABASE, EN ENTIER, APRÈS LA 013.
--
--  ⚠️  ELLE SE JOUE AVANT LA MISE EN LIGNE, PAS APRÈS.
--  Sans elle, la page propose les images mais le bucket les refuse : l'élève
--  lit « … n'a pas été déposé : mime type image/jpeg is not supported ».
--  Les autres fichiers (PDF, ODT, diaporama…) passent comme avant.
--
--  CE QU'ELLE FAIT
--  Elle ajoute les images (JPEG, PNG, WebP, HEIC/HEIF des iPhone) aux types
--  acceptés par le bucket « grand_oral ». Rien d'autre : le bucket reste
--  PRIVÉ, à 20 Mo par fichier, et ses cinq politiques (migration 013) ne
--  bougent pas — une image se dépose, se lit et se supprime comme un PDF.
--
--  npm run test:base ne la rejoue PAS (schéma « storage », propre à
--  Supabase). Le contrôle est à la fin, dans le DERNIER select.
--
--  ELLE EST IDEMPOTENTE : la rejouer ne casse rien.
-- ============================================================================

do $$
begin
  if not exists (select 1 from storage.buckets where id = 'grand_oral') then
    raise exception 'Le bucket « grand_oral » n''existe pas : jouez d''abord la migration 013.';
  end if;
end $$;

update storage.buckets
   set allowed_mime_types = array[
         'application/pdf',
         'application/vnd.oasis.opendocument.text',
         'application/vnd.oasis.opendocument.presentation',
         'application/vnd.oasis.opendocument.spreadsheet',
         'application/msword',
         'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
         'application/vnd.ms-powerpoint',
         'application/vnd.openxmlformats-officedocument.presentationml.presentation',
         'text/plain',
         'image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'],
       public = false,
       file_size_limit = 20971520
 where id = 'grand_oral';

do $$
declare prive boolean; img boolean;
begin
  select not public, 'image/jpeg' = any(allowed_mime_types)
    into prive, img from storage.buckets where id = 'grand_oral';
  if not prive then
    raise exception 'Le bucket « grand_oral » est PUBLIC : les travaux des élèves seraient lisibles sans compte.';
  end if;
  if not img then
    raise exception 'Le bucket « grand_oral » n''accepte toujours pas les images.';
  end if;
end $$;

-- Le DERNIER select : c'est lui que l'éditeur SQL affiche.
select 'Migration 015 en place : le Grand oral accepte les images. La page peut être mise en ligne.' as resultat,
       b.public, b.file_size_limit, array_length(b.allowed_mime_types, 1) as types_acceptes
  from storage.buckets b where b.id = 'grand_oral';
