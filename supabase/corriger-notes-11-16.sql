-- ============================================================================
--  RECALCULER LES NOTES DU 11.16 (SECONDE) AU BARÈME PAR PARTIES
-- ============================================================================
--  À COLLER DANS L'ÉDITEUR SQL DE SUPABASE, APRÈS la mise en ligne de la
--  Seconde v847. Il est IDEMPOTENT (le relancer ne reprend aucune ligne), il ne
--  BAISSE jamais une note, et il ne détruit rien : l'ancienne note est gardée
--  dans la ligne, sous details.correction_parties (le dernier paragraphe dit
--  comment revenir en arrière). Le tableau qu'il affiche à la fin dit, élève
--  par élève, ce qu'il a fait — et ce qu'il a laissé, avec la raison.
--
--  POURQUOI CE FICHIER EXISTE
--
--  Signalé par Turquet (15 décembre 2026) : « dans le 11.16 en seconde j'ai une
--  élève qui a 0 / 10 alors qu'elle n'a fait presque aucune erreur ». Le 11.16
--  {droites-intersection} pose deux questions, et chacune ne valait un point
--  que PARFAITE : les deux fractions du coefficient directeur justes au premier
--  essai ET les onze cases du calcul justes. Depuis la v847, chaque question
--  vaut CINQ parties d'un point (driParties) :
--    · la fraction de f, juste au premier essai ;
--    · la fraction de g, juste au premier essai ;
--    · la résolution de f(x) = g(x) jusqu'à x  (cases 1 à 5) ;
--    · l'abscisse et l'ordonnée par f(…)       (cases 6 à 9) ;
--    · les coordonnées de A                    (cases 10 et 11).
--  Les notes enregistrées AVANT portent l'ancien barème.
--
--  CE QUI SE PROUVE SUR LA LIGNE ELLE-MÊME
--
--  Une question PARFAITE n'est pas écrite dans la ligne, mais elle est comptée
--  dans le score : elle vaut ses cinq parties. Une question qui ne l'était pas
--  est rangée dans details.misses avec ce que l'élève a écrit dans chacune des
--  onze cases (« donne ») et la bonne réponse (« bon ») : chaque case est
--  rejugée comme la page la juge (driJuste) — une chaîne « −3/−3 = 1 » juste
--  si chacun de ses maillons vaut la réponse, le terme en x avec son signe,
--  le nombre qui change de côté avec le sien, la case vide devant x qui vaut 1.
--  Le nombre de fractions fausses est écrit dans l'intitulé de la question
--  (« fractions fausses : n »).
--
--  CE QU'IL REFUSE DE DEVINER
--
--  « fractions fausses : 2 » peut être une fraction ratée deux fois (une partie
--  gagnée) ou les deux ratées une fois (aucune) : la ligne ne le dit pas, et la
--  question ne reçoit AUCUN point de fraction. Une case que ce fichier ne sait
--  pas lire compte fausse. Toujours la même doctrine que
--  corriger-notes-coupe.sql : une note laissée trop basse se voit et se
--  rattrape (l'élève refait l'exercice), une note remontée à tort non.
--
--  CE QU'IL NE TOUCHE PAS (et le tableau final le dit)
--   · les brouillons de pause (details.state = 'paused') ;
--   · les notes PROVISOIRES (details.partiel) : elles ne gardent pas les
--     réponses, rien ne se rejuge ;
--   · les lignes écrites au nouveau barème (details.bareme), ou déjà reprises
--     (details.correction_parties) ;
--   · une ligne dont les questions rangées ne correspondent pas au score
--     (questions non parfaites ≠ total − score) ;
--   · tout autre exercice, la Première et la Terminale.
--
--  REVENIR EN ARRIÈRE, si besoin :
--    update public.resultats_2nde
--       set score   = (details->'correction_parties'->>'score_avant')::numeric,
--           total   = (details->'correction_parties'->>'total_avant')::int,
--           percent = (details->'correction_parties'->>'percent_avant')::numeric,
--           details = (details - 'correction_parties')
--                     || jsonb_build_object('note', details->'correction_parties'->'note_avant')
--     where details ? 'correction_parties';
-- ============================================================================

/* Une expression affine a·x + b lue sans risque : seuls des chiffres, « . »,
   « x », + − × / et des parenthèses passent la liste blanche ; le reste rend
   NULL (la case compte fausse). Les nombres sont lus en numeric (2/3 n'est pas
   une division entière), le produit implicite (« 0,5x », « 2(…) ») est écrit.
   L'expression est calculée en x = 0, 1 et 2 : b, puis a, puis le contrôle
   qu'elle est bien affine. Rend {a, b}. */
create or replace function pg_temp.dri_lin(src text) returns numeric[]
language plpgsql as $f$
declare t text; v0 numeric; v1 numeric; v2 numeric;
begin
  t := regexp_replace(coalesce(src, ''), '\s+', '', 'g');
  t := translate(t, '−–—,×·÷:𝑥X', '---.**//xx');
  if t = '' or t !~ '^[0-9.+*/()x-]+$' then return null; end if;
  t := regexp_replace(t, '([0-9.x)])([x(])', '\1*\2', 'g');
  t := regexp_replace(t, '([0-9.x)])([x(])', '\1*\2', 'g');
  t := regexp_replace(t, '([x)])([0-9.])', '\1*\2', 'g');
  t := regexp_replace(t, '([0-9]+(\.[0-9]+)?|\.[0-9]+)', '(\1::numeric)', 'g');
  t := replace(t, 'x', '($1)');
  t := regexp_replace(t, '([-+*/])', ' \1 ', 'g');
  begin
    execute 'select (' || t || ')::numeric' into v0 using 0::numeric;
    execute 'select (' || t || ')::numeric' into v1 using 1::numeric;
    execute 'select (' || t || ')::numeric' into v2 using 2::numeric;
  exception when others then
    return null;
  end;
  if v0 is null or v1 is null or v2 is null or abs(v2 - 2 * v1 + v0) > 1e-9 then return null; end if;
  return array[v1 - v0, v0];
end $f$;

/* Une case peut écrire un calcul suivi de son résultat : chaque maillon de la
   chaîne doit valoir le même. Rend la valeur, ou NULL. */
create or replace function pg_temp.dri_chaine(src text) returns numeric[]
language plpgsql as $f$
declare morceau text; v numeric[]; dernier numeric[];
begin
  if src is null or btrim(src) = '' then return null; end if;
  foreach morceau in array string_to_array(src, '=') loop
    if btrim(morceau) = '' then return null; end if;
    v := pg_temp.dri_lin(morceau);
    if v is null then return null; end if;
    if dernier is not null and (abs(v[1] - dernier[1]) > 1e-9 or abs(v[2] - dernier[2]) > 1e-9) then return null; end if;
    dernier := v;
  end loop;
  return dernier;
end $f$;

/* La case k (1 à 11, dans l'ordre de driCases) est-elle juste ? */
create or replace function pg_temp.dri_juste(k int, donne text, bon text) returns boolean
language plpgsql as $f$
declare g text := btrim(coalesce(donne, '')); s text; gv numeric[]; bv numeric[];
begin
  bv := pg_temp.dri_chaine(bon);
  if bv is null then return false; end if;
  if k = 3 then   /* le nombre devant x : vide ou « + » vaut 1, « − » seul −1 */
    s := translate(regexp_replace(g, '\s+', '', 'g'), '−–', '--');
    if s in ('', '?', '+') then return abs(bv[1]) < 1e-9 and abs(bv[2] - 1) < 1e-9; end if;
    if s = '-' then return abs(bv[1]) < 1e-9 and abs(bv[2] + 1) < 1e-9; end if;
  end if;
  if g = '' or g = '?' then return false; end if;
  gv := pg_temp.dri_chaine(g);
  if gv is null then return false; end if;
  if k = 1 then   /* le terme en x ; son signe exigé quand la correction l'écrit (« +2x », v846) */
    return translate(g, '𝑥X', 'xx') like '%x%'
       and (left(btrim(bon), 1) <> '+' or g ~ '^[-+−–]')
       and abs(gv[2]) < 1e-9 and abs(gv[1] - bv[1]) < 1e-9;
  end if;
  if abs(gv[1]) > 1e-12 or abs(gv[2] - bv[2]) > 1e-9 then return false; end if;
  if k = 2 then return g ~ '^[-+−–]'; end if;   /* le nombre qui change de côté, avec son signe */
  return true;
end $f$;

drop table if exists _dri_lignes, _dri_questions, _dri_parties, _dri_notes;

/* Les lignes du 11.16 et ce qu'on en fait : « reprise » ou la raison de les laisser. */
create temporary table _dri_lignes as
select r.id, r.eleve_id, r.score, r.total, r.percent, r.details,
       case
         when coalesce(r.details->>'state', '') = 'paused'            then 'laissée : brouillon de pause'
         when coalesce((r.details->>'partiel')::boolean, false)       then 'laissée : note provisoire, sans les réponses'
         when r.details ? 'bareme'                                    then 'laissée : déjà au barème par parties'
         when r.details ? 'correction_parties'                        then 'laissée : déjà recalculée'
         when jsonb_typeof(r.details->'misses') <> 'array'
           or r.score is null or r.total is null or r.total <= 0
           or r.score <> trunc(r.score)
           or jsonb_array_length(r.details->'misses') <> r.total - r.score
                                                                      then 'laissée : la ligne ne se relit pas'
         else 'reprise'
       end as sort
  from public.resultats_2nde r
 where jsonb_typeof(r.details) = 'object'
   and r.details->>'test' = 'droites-intersection';

/* Chaque question non parfaite, rejugée case par case. */
create temporary table _dri_questions as
select l.id, m.ord,
       coalesce(substring(m.v->>'q' from 'fractions fausses : ([0-9]+)')::int, 99) as n_fr,
       string_to_array(coalesce(m.v->>'donne', ''), ' ; ') as donnes,
       string_to_array(split_part(coalesce(m.v->>'bon', ''), ' — A(', 1), ' ; ') as bons
  from _dri_lignes l
  cross join lateral jsonb_array_elements(l.details->'misses') with ordinality as m(v, ord)
 where l.sort = 'reprise';

create temporary table _dri_parties as
select q.id, q.ord,
       greatest(0, 2 - q.n_fr) as fractions,
       (cardinality(q.donnes) = 11 and cardinality(q.bons) = 11) as lisible,
       case when cardinality(q.donnes) = 11 and cardinality(q.bons) = 11 then
         (select bool_and(pg_temp.dri_juste(k, q.donnes[k], q.bons[k])) from generate_series(1, 5) k) end as eq,
       case when cardinality(q.donnes) = 11 and cardinality(q.bons) = 11 then
         (select bool_and(pg_temp.dri_juste(k, q.donnes[k], q.bons[k])) from generate_series(6, 9) k) end as ordonnee,
       case when cardinality(q.donnes) = 11 and cardinality(q.bons) = 11 then
         (select bool_and(pg_temp.dri_juste(k, q.donnes[k], q.bons[k])) from generate_series(10, 11) k) end as coord_a
  from _dri_questions q;

create temporary table _dri_notes as
select l.id,
       l.score::int * 5 + coalesce(sum(p.fractions + (case when p.eq then 1 else 0 end)
                                   + (case when p.ordonnee then 1 else 0 end)
                                   + (case when p.coord_a then 1 else 0 end)), 0) as score_neuf,
       l.total * 5 as total_neuf,
       bool_and(coalesce(p.lisible, true)) as lisible
  from _dri_lignes l
  left join _dri_parties p on p.id = l.id
 where l.sort = 'reprise'
 group by l.id, l.score, l.total;

update public.resultats_2nde r
   set score   = n.score_neuf,
       total   = n.total_neuf,
       percent = round(100.0 * n.score_neuf / n.total_neuf),
       details = r.details
                 || jsonb_build_object('note', n.score_neuf)
                 || jsonb_build_object('correction_parties', jsonb_build_object(
                      'score_avant', r.score, 'total_avant', r.total, 'percent_avant', r.percent,
                      'note_avant', r.details->'note',
                      'le', to_char(now(), 'YYYY-MM-DD"T"HH24:MI:SSOF'),
                      'motif', '11.16 : cinq parties par question au lieu d''un point par question parfaite'))
  from _dri_notes n
 where r.id = n.id;

/* LE COMPTE RENDU — le seul que l'éditeur SQL de Supabase affiche. */
select coalesce(e.prenom, '(élève absent)')                                   as eleve,
       coalesce(l.details->>'dm', 'hors devoir')                              as devoir,
       coalesce(l.details->>'mode', '')                                       as mode,
       l.sort                                                                 as ce_qui_est_fait,
       case when l.sort = 'reprise'
            then round(10.0 * l.score / l.total, 1) || ' / 10  →  '
                 || round(10.0 * n.score_neuf / n.total_neuf, 1) || ' / 10'
                 || case when not n.lisible then '  (une copie illisible : comptée fausse)' else '' end
            else round(10.0 * l.score / nullif(l.total, 0), 1) || ' / 10' end as note
  from _dri_lignes l
  left join _dri_notes n on n.id = l.id
  left join public.eleves_2nde e on e.id = l.eleve_id
 order by (l.sort = 'reprise') desc, eleve, devoir;
