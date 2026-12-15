-- ============================================================================
--  RECALCULER LES NOTES DU 11.17 (SECONDE) AU BARÈME PAR PARTIES
-- ============================================================================
--  À COLLER DANS L'ÉDITEUR SQL DE SUPABASE, APRÈS la mise en ligne de la
--  Seconde v847. Comme corriger-notes-11-16.sql, dont il est le jumeau : il est
--  IDEMPOTENT, il ne BAISSE jamais une note, et il ne détruit rien —
--  l'ancienne note reste dans la ligne, sous details.correction_parties (le
--  dernier paragraphe dit comment revenir en arrière). Le tableau qu'il affiche
--  à la fin dit, élève par élève, ce qu'il a fait et ce qu'il a laissé.
--
--  POURQUOI CE FICHIER EXISTE
--
--  Le 11.17 {intersection-calcul} pose trois questions : l'élève rédige, ligne
--  par ligne, le calcul du point d'intersection A de deux droites. Jusqu'à la
--  v846, une question ne valait un point que si la rédaction était PARFAITE :
--  une seule ligne fausse donnait 0 à toute la question. Depuis la v847, elle
--  vaut DEUX parties d'un point (dfiParties) :
--    · l'ABSCISSE : une ligne atteint x = x₀ (ou A(… ; …)), et aucune ligne
--      n'est fausse jusque-là ;
--    · l'ORDONNÉE : y₀ est atteint, et aucune ligne n'est fausse après celle
--      de x₀.
--  Turquet (15 décembre 2026) : « oui recalcule aussi les notes du 11.17 ».
--
--  CE QUI SE PROUVE SUR LA LIGNE ELLE-MÊME
--
--  Une question PARFAITE n'est pas écrite dans la ligne, mais elle est comptée
--  dans le score : elle vaut ses deux parties. Une question qui ne l'était pas
--  est rangée dans details.misses avec l'énoncé (« q », qui porte f(x) et
--  g(x)) et chaque ligne de la rédaction, telle que le juge l'a lue
--  (« donne », les lignes séparées par « | »). Chaque ligne est rejugée par
--  une COPIE FIDÈLE du juge de la page — driLin (l'expression a·x + b),
--  dfiJugeLigne (la ligne), dfiParties (les deux parties) —, inchangé depuis
--  la création du 11.17 (v841). tests/base.js (section « 6 ter ») confronte
--  cette copie au juge de la page sur des centaines de lignes tirées : le
--  moindre écart le fait rougir.
--
--  CE QU'IL REFUSE DE DEVINER
--
--  Une question dont l'énoncé ne se relit pas, ou dont le point A recalculé
--  n'est pas celui que la ligne a rangé (« bon »), compte 0 partie, et le
--  tableau le dit. La lecture des expressions se fait caractère par
--  caractère : rien de ce que l'élève a écrit n'est exécuté.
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
--  REVENIR EN ARRIÈRE, si besoin (les lignes du 11.16 reprises par son propre
--  fichier portent la même marque : le « and » garde ce retour au 11.17) :
--    update public.resultats_2nde
--       set score   = (details->'correction_parties'->>'score_avant')::numeric,
--           total   = (details->'correction_parties'->>'total_avant')::int,
--           percent = (details->'correction_parties'->>'percent_avant')::numeric,
--           details = (details - 'correction_parties')
--                     || jsonb_build_object('note', details->'correction_parties'->'note_avant')
--     where details ? 'correction_parties' and details->>'test' = 'intersection-calcul';
-- ============================================================================

/* driLin, copié fonction par fonction : une lecture récursive de l'expression,
   caractère par caractère (j : la position où la lecture s'arrête, 1 pour le
   premier caractère ; ko : illisible). Rien n'est exécuté. */
create or replace function pg_temp.dfi_prim(t text, i int, out j int, out a numeric, out b numeric, out ko boolean)
language plpgsql as $f$
declare c text := substr(t, i, 1); m text; r record;
begin
  j := i; ko := false;
  if c = '(' then
    select * into r from pg_temp.dfi_expr(t, i + 1);
    j := r.j;
    if r.ko or substr(t, r.j, 1) <> ')' then ko := true; return; end if;
    j := r.j + 1; a := r.a; b := r.b; return;
  end if;
  if c = 'x' then j := i + 1; a := 1; b := 0; return; end if;
  m := substring(substr(t, i) from '^([0-9]+(?:\.[0-9]+)?|\.[0-9]+)');
  if m is null then ko := true; return; end if;
  j := i + length(m); a := 0; b := m::numeric;
end $f$;

create or replace function pg_temp.dfi_un(t text, i int, out j int, out a numeric, out b numeric, out ko boolean)
language plpgsql as $f$
declare c text := substr(t, i, 1); r record;
begin
  if c = '-' then
    select * into r from pg_temp.dfi_un(t, i + 1);
    j := r.j; ko := r.ko; a := -r.a; b := -r.b; return;
  end if;
  if c = '+' then select * into r from pg_temp.dfi_un(t, i + 1);
  else select * into r from pg_temp.dfi_prim(t, i); end if;
  j := r.j; ko := r.ko; a := r.a; b := r.b;
end $f$;

create or replace function pg_temp.dfi_terme(t text, i int, out j int, out a numeric, out b numeric, out ko boolean)
language plpgsql as $f$
declare c text; r record; op text;
begin
  select * into r from pg_temp.dfi_un(t, i);
  j := r.j; ko := r.ko; a := r.a; b := r.b;
  while not ko and j <= length(t) loop
    c := substr(t, j, 1);
    if c = '*' then op := '*'; select * into r from pg_temp.dfi_un(t, j + 1);
    elsif c = '/' then op := '/'; select * into r from pg_temp.dfi_un(t, j + 1);
    elsif c = 'x' or c = '(' or c ~ '^[0-9]$' then op := '*'; select * into r from pg_temp.dfi_prim(t, j);
    else exit; end if;
    j := r.j;
    if r.ko then ko := true; return; end if;
    if op = '*' then
      if a <> 0 and r.a <> 0 then ko := true; return; end if;
      a := a * r.b + r.a * b; b := b * r.b;
    else
      if r.a <> 0 or abs(r.b) < 1e-15 then ko := true; return; end if;
      a := a / r.b; b := b / r.b;
    end if;
  end loop;
end $f$;

create or replace function pg_temp.dfi_expr(t text, i int, out j int, out a numeric, out b numeric, out ko boolean)
language plpgsql as $f$
declare r record; sg int;
begin
  select * into r from pg_temp.dfi_terme(t, i);
  j := r.j; ko := r.ko; a := r.a; b := r.b;
  while not ko and substr(t, j, 1) in ('+', '-') loop
    sg := case when substr(t, j, 1) = '-' then -1 else 1 end;
    select * into r from pg_temp.dfi_terme(t, j + 1);
    j := r.j;
    if r.ko then ko := true; return; end if;
    a := a + sg * r.a; b := b + sg * r.b;
  end loop;
end $f$;

/* {a, b}, ou NULL si l'expression ne se lit pas (driLin) */
create or replace function pg_temp.dfi_lin(src text) returns numeric[]
language plpgsql as $f$
declare t text; r record;
begin
  t := regexp_replace(coalesce(src, ''), '\s+', '', 'g');
  t := replace(translate(t, '−–—,×·÷:X', '---.**//x'), '𝑥', 'x');
  if t = '' then return null; end if;
  select * into r from pg_temp.dfi_expr(t, 1);
  if r.ko or r.a is null or r.j <> length(t) + 1 then return null; end if;
  return array[r.a, r.b];
end $f$;

create or replace function pg_temp.dfi_nombre(s text) returns boolean
language sql as $f$ select coalesce(s, '') ~ '^[+-]?[0-9]+(\.[0-9]+)?$' $f$;

/* dfiJugeLigne : etat ('vide', 'ok', 'bad'), et si la ligne atteint x₀ (x) ou
   y₀ (y). d = {a₁, b₁, a₂, b₂} ; ax, ay : le point A. Les messages de la page
   ne sont pas copiés : seul le verdict compte pour la note. */
create or replace function pg_temp.dfi_ligne(src text, d numeric[], ax numeric, ay numeric,
                                             out etat text, out x boolean, out y boolean)
language plpgsql as $f$
declare t text; m text[]; vx numeric[]; vy numeric[]; mm text[]; tete text[]; ytete boolean;
        nom text; arg text; k int; s text; v numeric[]; xv numeric; yv numeric; p numeric[];
        g numeric[]; dd numeric[]; pp numeric; cc numeric; avecx boolean := false; n int;
begin
  x := false; y := false;
  /* dfiPlain, sur une ligne déjà passée par lui : les blancs, les signes */
  t := regexp_replace(coalesce(src, ''), '\s+', '', 'g');
  t := replace(translate(t, '−–—×·', '---**'), '\cdot', '*');
  if t = '' then etat := 'vide'; return; end if;
  /* A(x ; y), (x ; y) */
  m := regexp_match(t, '^(?:[aA])?\((.+)[;,](.+)\)$');
  if m is not null and position('x' in m[1] || m[2]) = 0 then
    vx := pg_temp.dfi_lin(m[1]); vy := pg_temp.dfi_lin(m[2]);
    if vx is null or vy is null or vx[1] <> 0 or vy[1] <> 0 then etat := 'bad'; return; end if;
    if abs(vx[2] - ax) < 1e-9 and abs(vy[2] - ay) < 1e-9 then etat := 'ok'; x := true; y := true; return; end if;
    etat := 'bad'; return;
  end if;
  mm := string_to_array(t, '=');
  if '' = any(mm) then etat := 'bad'; return; end if;
  n := cardinality(mm);
  /* f(…), g(…), y en tête */
  tete := regexp_match(mm[1], '^([fgFG])\((.+)\)$');
  ytete := mm[1] ~ '^[yY]$';
  if tete is not null or ytete then
    nom := lower(tete[1]); arg := tete[2];
    if tete is not null and arg ~ '^[xX]$' then
      if n < 2 then etat := 'bad'; return; end if;
      k := case when nom = 'f' then 0 else 1 end;
      foreach s in array mm[2:n] loop
        if s ~ '^[fgFG]\([xX]\)$' then continue; end if;
        v := pg_temp.dfi_lin(s);
        if v is null or abs(v[1] - d[2*k+1]) >= 1e-9 or abs(v[2] - d[2*k+2]) >= 1e-9 then etat := 'bad'; return; end if;
      end loop;
      etat := 'ok'; return;
    end if;
    xv := ax;
    if tete is not null then
      v := pg_temp.dfi_lin(arg);
      if v is null or v[1] <> 0 then etat := 'bad'; return; end if;
      xv := v[2];
    end if;
    if abs(xv - ax) > 1e-9 then etat := 'bad'; return; end if;
    k := case when nom = 'g' then 1 else 0 end;
    yv := d[2*k+1] * xv + d[2*k+2];
    if n < 2 then etat := 'bad'; return; end if;
    foreach s in array mm[2:n] loop
      v := pg_temp.dfi_lin(s);
      if v is null or abs(v[1]) > 1e-12 then
        if v is not null and abs(v[1] - d[2*k+1]) < 1e-9 and abs(v[2] - d[2*k+2]) < 1e-9 then continue; end if;
        etat := 'bad'; return;
      end if;
      if abs(v[2] - yv) > 1e-9 then etat := 'bad'; return; end if;
    end loop;
    etat := 'ok'; y := pg_temp.dfi_nombre(mm[n]); return;
  end if;
  /* une chaîne d'équations en x, ou un calcul */
  for k in 1..n loop
    if pg_temp.dfi_lin(mm[k]) is null then etat := 'bad'; return; end if;
  end loop;
  if n < 2 then etat := 'bad'; return; end if;
  for k in 1..n-1 loop
    g := pg_temp.dfi_lin(mm[k]); dd := pg_temp.dfi_lin(mm[k+1]);
    if abs(g[1]) < 1e-12 and abs(dd[1]) < 1e-12 then
      if abs(g[2] - dd[2]) > 1e-9 then etat := 'bad'; return; end if;
      continue;
    end if;
    pp := g[1] - dd[1]; cc := dd[2] - g[2];
    if abs(pp) < 1e-12 or abs(cc / pp - ax) > 1e-9 then etat := 'bad'; return; end if;
    avecx := true;
  end loop;
  etat := 'ok';
  x := avecx and ((mm[1] ~ '^\+?1?\*?[xX]$' and pg_temp.dfi_nombre(mm[n]))
               or (mm[n] ~ '^\+?1?\*?[xX]$' and pg_temp.dfi_nombre(mm[1])));
end $f$;

/* dfiParties sur une question rangée : 0, 1 ou 2 ; NULL si elle ne se relit pas */
create or replace function pg_temp.dfi_parties(q text, donne text, bon text) returns int
language plpgsql as $f$
declare e text[]; f numeric[]; g numeric[]; d numeric[]; ax numeric; ay numeric; bA text[];
        bx numeric[]; bya numeric[]; lignes text[]; r record; i int := 0; ix int; xs boolean := false;
        ys boolean := false; bad int[] := '{}'; px boolean; py boolean; li text;
begin
  e := regexp_match(coalesce(q, ''), 'de f\(x\) = (.+) et g\(x\) = (.+), par le calcul$');
  if e is null then return null; end if;
  f := pg_temp.dfi_lin(e[1]); g := pg_temp.dfi_lin(e[2]);
  if f is null or g is null or f[1] = g[1] then return null; end if;
  d := array[f[1], f[2], g[1], g[2]];
  ax := round((g[2] - f[2]) / (f[1] - g[1]), 6);
  ay := round(f[1] * ax + f[2], 6);
  /* le point A que la page a rangé doit être celui-là */
  bA := regexp_match(coalesce(bon, ''), '^A\((.+) ; (.+)\)$');
  if bA is null then return null; end if;
  bx := pg_temp.dfi_lin(bA[1]); bya := pg_temp.dfi_lin(bA[2]);
  if bx is null or bya is null or abs(bx[2] - ax) > 1e-9 or abs(bya[2] - ay) > 1e-9 then return null; end if;
  if coalesce(btrim(donne), '') in ('', '?') then return 0; end if;
  lignes := string_to_array(donne, ' | ');
  foreach li in array lignes loop
    i := i + 1;
    select * into r from pg_temp.dfi_ligne(li, d, ax, ay);
    if r.etat = 'bad' then bad := bad || i; end if;
    if r.x then xs := true; if ix is null then ix := i; end if; end if;
    if r.y then ys := true; end if;
  end loop;
  px := xs and not exists (select 1 from unnest(bad) b where ix is null or b <= ix);
  py := ys and not exists (select 1 from unnest(bad) b where ix is not null and b > ix);
  return (case when px then 1 else 0 end) + (case when py then 1 else 0 end);
end $f$;

drop table if exists _dfi_lignes, _dfi_parties, _dfi_notes;

/* Les lignes du 11.17 et ce qu'on en fait : « reprise » ou la raison de les laisser. */
create temporary table _dfi_lignes as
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
   and r.details->>'test' = 'intersection-calcul';

/* Chaque question non parfaite, rejugée ligne par ligne. */
create temporary table _dfi_parties as
select l.id, m.ord, pg_temp.dfi_parties(m.v->>'q', m.v->>'donne', m.v->>'bon') as parties
  from _dfi_lignes l
  cross join lateral jsonb_array_elements(l.details->'misses') with ordinality as m(v, ord)
 where l.sort = 'reprise';

create temporary table _dfi_notes as
select l.id,
       l.score::int * 2 + coalesce(sum(coalesce(p.parties, 0)), 0) as score_neuf,
       l.total * 2 as total_neuf,
       bool_and(p.id is null or p.parties is not null) as lisible
  from _dfi_lignes l
  left join _dfi_parties p on p.id = l.id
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
                      'motif', '11.17 : abscisse et ordonnée de A, deux parties par question au lieu d''un point par rédaction parfaite'))
  from _dfi_notes n
 where r.id = n.id;

/* LE COMPTE RENDU — le seul que l'éditeur SQL de Supabase affiche. */
select coalesce(e.prenom, '(élève absent)')                                   as eleve,
       coalesce(l.details->>'dm', 'hors devoir')                              as devoir,
       coalesce(l.details->>'mode', '')                                       as mode,
       l.sort                                                                 as ce_qui_est_fait,
       case when l.sort = 'reprise'
            then round(10.0 * l.score / l.total, 1) || ' / 10  →  '
                 || round(10.0 * n.score_neuf / n.total_neuf, 1) || ' / 10'
                 || case when not n.lisible then '  (une question illisible : comptée fausse)' else '' end
            else round(10.0 * l.score / nullif(l.total, 0), 1) || ' / 10' end as note
  from _dfi_lignes l
  left join _dfi_notes n on n.id = l.id
  left join public.eleves_2nde e on e.id = l.eleve_id
 order by (l.sort = 'reprise') desc, eleve, devoir;
