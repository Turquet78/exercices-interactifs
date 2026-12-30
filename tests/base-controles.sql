-- ============================================================================
--  CONTRÔLES DES POLITIQUES — ce que chaque rôle peut réellement faire
-- ============================================================================
--  Poser une politique ne prouve pas qu'elle protège. Ce fichier se met tour à
--  tour dans la peau d'un visiteur non connecté, de deux élèves et du
--  professeur, et vérifie ce que chacun obtient VRAIMENT de PostgreSQL.
--
--  Chaque contrôle qui échoue lève une exception : psql -v ON_ERROR_STOP=1
--  s'arrête alors, et le banc devient rouge.
--
--  « set role » est indispensable : le propriétaire d'une table et le
--  superutilisateur TRAVERSENT la RLS sans la voir. Un contrôle écrit sans lui
--  passerait au vert quelles que soient les politiques — y compris sans aucune.
-- ============================================================================

\set ON_ERROR_STOP on

-- --------------------------------------------------------------------------
-- Jeu d'essai, posé en superutilisateur
-- --------------------------------------------------------------------------
insert into auth.users (id, email) values
  ('11111111-1111-1111-1111-111111111111', 'a@eleves.test'),
  ('22222222-2222-2222-2222-222222222222', 'b@eleves.test'),
  ('33333333-3333-3333-3333-333333333333', 'c@eleves.test'),
  ('99999999-9999-9999-9999-999999999999', 'prof@test')
on conflict (id) do nothing;

-- On n'écrit PAS « id » : c'est exactement ce que fait l'application depuis
-- que les trois niveaux se sont révélés avoir des types d'identifiant
-- différents. La base le produit ; le jeu d'essai s'en remet à elle.
-- Chloé n'a ni note ni signalement. Elle était venue pour la fonction de
-- connexion de la 009 (un prénom accentué à retrouver tapé « CHLOE ») ; ces
-- contrôles vivent désormais dans tests/base.js (1 sexies), contre l'état où
-- la 009 est jouée et pas encore la 010 — c'est là seulement que la fonction
-- existe. Elle reste ici en troisième prénom de la liste : un compte de 3
-- distingue « toute la liste » de « la ligne d'Alice seule » comme de « tout
-- sauf une ». Les comptes exigés plus bas (3 notes vues par le professeur,
-- 3 signalements, 1 note d'Alice) ne la voient pas.
insert into public.eleves_2nde (prenom, cle, user_id) values
  ('Alice', 'cle-alice', '11111111-1111-1111-1111-111111111111'),
  ('Bob',   'cle-bob',   '22222222-2222-2222-2222-222222222222'),
  ('Chloé', 'cle-chloe', '33333333-3333-3333-3333-333333333333');

insert into public.professeurs (user_id) values ('99999999-9999-9999-9999-999999999999')
on conflict do nothing;

insert into public.resultats_2nde (eleve_id, score, total, percent, duration_sec, details)
select e.id, 8, 10, 80, 120, '{"test":"pourcentage"}'::jsonb from public.eleves_2nde e where e.prenom = 'Alice'
union all
select e.id, 5, 10, 50, 200, '{"test":"pourcentage"}'::jsonb from public.eleves_2nde e where e.prenom = 'Bob';

-- Le lagon de Bob (016) : celui d'Alice, c'est elle qui le crée plus bas.
insert into public.lagons_2nde (eleve_id, etat)
select e.id, '{"a":{"paille":40}}'::jsonb from public.eleves_2nde e where e.cle = 'cle-bob';

insert into public.parametres_2nde (id, valeurs) values (1, '{"devoirs":[]}')
on conflict (id) do nothing;

-- Deux signalements DÉJÀ répondus par le professeur, un par élève : c'est ce
-- que la migration 008 rend lisible à son AUTEUR, et à lui seul. Semés ici
-- plutôt que dans la section de l'élève, parce qu'un élève ne peut pas écrire
-- de réponse — c'est justement l'un des bords contrôlés plus bas.
do $$
begin
  if to_regclass('public.signalements_2nde') is null then return; end if;
  if not exists (select 1 from information_schema.columns
                  where table_schema = 'public' and table_name = 'signalements_2nde'
                    and column_name = 'reponse') then return; end if;
  insert into public.signalements_2nde (eleve_id, exercice, message, reponse, repondu_at)
  select e.id, 'pourcentage', 'je ne comprends pas la question 3',
         'REPONSE POUR ALICE : regarde le rappel de cours.', now()
    from public.eleves_2nde e where e.cle = 'cle-alice';
  insert into public.signalements_2nde (eleve_id, exercice, message, reponse, repondu_at)
  select e.id, 'pourcentage', 'moi non plus',
         'REPONSE POUR BOB : on en reparle lundi.', now()
    from public.eleves_2nde e where e.cle = 'cle-bob';
end $$;

-- Le compteur sert de preuve de passage : le banc compare le nombre de lignes
-- « OK » qu'il a lues au total annoncé ici. Un fichier interrompu au milieu, ou
-- une sortie mal captée, se voit alors au lieu de passer pour un succès.
create temporary table if not exists pg_temp_compte (n int);
insert into pg_temp_compte values (0);

-- « security definer » n'est pas un détail : exige() est appelée APRÈS
-- « set local role anon », et le compteur appartient au superutilisateur.
-- Sans cela, le premier contrôle joué sous un autre rôle échoue sur un refus
-- de permission — et l'échec ressemble à une politique cassée.
create or replace function pg_temp.exige(intitule text, obtenu bool) returns void
language plpgsql
security definer
as $$
begin
  if obtenu then
    update pg_temp_compte set n = n + 1;
    raise notice '   OK  %', intitule;
  else
    raise exception 'ÉCHEC : %', intitule;
  end if;
end $$;

-- ==========================================================================
-- 1. UN VISITEUR NON CONNECTÉ (rôle anon)
-- ==========================================================================
do $$
declare n int; ok bool; vus text; alice uuid;
begin
  raise notice '';
  raise notice '1. VISITEUR NON CONNECTÉ';
  -- L'identifiant d'Alice se lit AVANT de devenir visiteur. Un « insert …
  -- select » qui passerait par la table des élèves ferait dépendre le refus
  -- d'ÉCRITURE plus bas de la politique de LECTURE : quand la 009 l'avait
  -- fermée, il ne trouvait aucune ligne, n'insérait rien, n'était refusé par
  -- rien — le contrôle rougissait sans avoir rien mesuré, et chaque mutation
  -- de la section 3 était « détectée » pour cette seule raison. La 010 a
  -- rouvert la liste ; le contrôle d'écriture ne doit pas dépendre d'elle
  -- pour autant.
  select id into alice from public.eleves_2nde where cle = 'cle-alice';
  set local role anon;

  -- LA LISTE DES PRÉNOMS SE LIT SANS ÊTRE CONNECTÉ : l'écran de connexion
  -- l'affiche en pastilles avant toute authentification. La 001 l'avait
  -- ouverte, la 009 l'avait fermée — ce banc exigeait alors « il ne voit PLUS
  -- la liste » —, la 010 la rouvre (décision de Turquet, 14 octobre 2026).
  -- Le prix est nommé dans la 010 : n'importe qui lit les prénoms de trois
  -- classes de mineurs, et la clé de chacun.
  begin
    select count(*) into n from public.lagons_2nde;
    ok := false;
  exception when insufficient_privilege then ok := true;
  end;
  perform pg_temp.exige('il ne lit aucun lagon', ok);
  select count(*) into n from public.eleves_2nde;
  perform pg_temp.exige('il voit la liste des prénoms (' || n || ')', n = 3);

  -- Et ce que la pastille demande, d'UN seul select : id, prénom et clé —
  -- la clé, dont la page dérive l'adresse de connexion. « Garder la liste,
  -- cacher les clés » par un droit de colonne retiré à anon est le
  -- durcissement le plus tentant, et il ne laisserait pas la liste vide : il
  -- ferait ÉCHOUER la lecture de la page, et plus personne n'entrerait. Le
  -- refus est attrapé pour qu'il se lise comme un échec de CE contrôle, pas
  -- comme une erreur sans nom.
  begin
    select count(*)::text into vus from (select id, prenom, cle from public.eleves_2nde where cle is not null) t;
  exception when insufficient_privilege then vus := 'refusée';
  end;
  perform pg_temp.exige('il lit aussi la clé de chacun, dont la pastille dérive l''adresse de connexion (' || vus || ')',
                        vus = '3');

  -- Il ne doit voir AUCUNE note. C'est la fuite principale d'avant.
  select count(*) into n from public.resultats_2nde;
  perform pg_temp.exige('il ne voit aucune note (' || n || ')', n = 0);

  -- Les devoirs et verrous doivent rester lisibles : l'accueil les consulte.
  select count(*) into n from public.parametres_2nde;
  perform pg_temp.exige('il lit les paramètres (devoirs, verrous)', n = 1);

  -- Il ne doit pouvoir écrire nulle part. L'identifiant est écrit en dur,
  -- lu plus haut en superutilisateur : c'est la seule façon de PRÉSENTER une
  -- ligne à la politique d'écriture, et donc d'obtenir d'elle un refus.
  begin
    insert into public.resultats_2nde (eleve_id, score, total) values (alice, 10, 10);
    ok := false;
  exception when insufficient_privilege then ok := true;
  end;
  perform pg_temp.exige('il ne peut pas poser de note', ok);

  begin
    update public.parametres_2nde set valeurs = '{"pirate":true}' where id = 1;
    ok := not found;
  exception when insufficient_privilege then ok := true;
  end;
  perform pg_temp.exige('il ne peut pas modifier les devoirs', ok);

  begin
    delete from public.eleves_2nde where prenom = 'Alice';
    ok := not found;
  exception when insufficient_privilege then ok := true;
  end;
  perform pg_temp.exige('il ne peut pas supprimer un élève', ok);

  reset role;
end $$;

-- ==========================================================================
-- 2. UN ÉLÈVE CONNECTÉ (Alice)
-- ==========================================================================
do $$
declare n int; ok bool;
begin
  raise notice '';
  raise notice '2. ALICE, CONNECTÉE';
  set local role authenticated;
  set local request.jwt.claim.sub = '11111111-1111-1111-1111-111111111111';

  select count(*) into n from public.resultats_2nde;
  perform pg_temp.exige('elle voit ses notes, et elles seules (' || n || ')', n = 1);

  select count(*) into n from public.resultats_2nde r
    join public.eleves_2nde e on e.id = r.eleve_id where e.prenom = 'Bob';
  perform pg_temp.exige('elle ne voit pas les notes de Bob', n = 0);

  -- Elle enregistre sa propre note : c'est le cas normal, il doit marcher.
  insert into public.resultats_2nde (eleve_id, score, total, percent, duration_sec, details)
  select e.id, 9, 10, 90, 60, '{"test":"pourcentage"}'::jsonb
    from public.eleves_2nde e where e.cle = 'cle-alice';
  perform pg_temp.exige('elle enregistre sa propre note', true);

  -- Elle ne doit pas pouvoir en poser une sur le compte de Bob.
  begin
    insert into public.resultats_2nde (eleve_id, score, total)
    select e.id, 0, 10 from public.eleves_2nde e where e.cle = 'cle-bob';
    ok := false;
  exception when insufficient_privilege then ok := true;
  end;
  perform pg_temp.exige('elle ne peut pas noter à la place de Bob', ok);

  -- Ni se déclarer professeur.
  begin
    insert into public.professeurs (user_id) values ('11111111-1111-1111-1111-111111111111');
    ok := false;
  exception when insufficient_privilege then ok := true;
  end;
  perform pg_temp.exige('elle ne peut pas se déclarer professeur', ok);

  -- Ni supprimer un camarade.
  begin
    delete from public.eleves_2nde where prenom = 'Bob';
    ok := not found;
  exception when insufficient_privilege then ok := true;
  end;
  perform pg_temp.exige('elle ne peut pas supprimer un camarade', ok);

  -- Ni le RENOMMER. Le professeur peut changer un prénom depuis sa liste, et ce
  -- droit est donc EXERCÉ pour de vrai (section 3, « il renomme un élève ») : la
  -- politique d'UPDATE sur cette table est la seule chose qui le réserve à lui.
  -- Un élève qui renommerait un camarade brouillerait l'écran de connexion, où
  -- chacun choisit SA pastille — deux « Bob » côte à côte, et un camarade qui
  -- n'y trouve plus son prénom. Le refus est MUET, comme partout : la ligne
  -- qu'on n'a pas le droit de toucher est une ligne qui n'existe pas.
  begin
    update public.eleves_2nde set prenom = 'Pirate' where prenom = 'Bob';
    ok := not found;
  exception when insufficient_privilege then ok := true;
  end;
  perform pg_temp.exige('elle ne peut pas renommer un camarade', ok);

  -- Ni SE renommer : la liste de la classe appartient au professeur, et se
  -- donner le prénom d'un camarade est le même défaut par l'autre bout.
  begin
    update public.eleves_2nde set prenom = 'Bob' where cle = 'cle-alice';
    ok := not found;
  exception when insufficient_privilege then ok := true;
  end;
  perform pg_temp.exige('elle ne peut pas se renommer elle-même', ok);

  -- Ni verrouiller/déverrouiller les évaluations.
  begin
    update public.parametres_2nde set valeurs = '{"pirate":true}' where id = 1;
    ok := not found;
  exception when insufficient_privilege then ok := true;
  end;
  perform pg_temp.exige('elle ne peut pas toucher aux devoirs', ok);

  -- ...mais elle doit les LIRE : c'est par là que le devoir à la maison arrive
  -- jusqu'à elle. Ce banc n'exigeait ici que des refus, et le seul contrôle de
  -- lecture des paramètres portait sur le VISITEUR non connecté. Un droit qui
  -- couvrirait « anon » sans couvrir « authenticated » passait donc au vert
  -- pendant que l'espace élève annonçait « Aucun devoir à la maison » — la
  -- page ne sait pas distinguer « rien à faire » de « je n'ai pas pu lire ».
  select count(*) into n from public.parametres_2nde;
  perform pg_temp.exige('elle LIT les devoirs (' || n || ')', n = 1);

  select count(*) into n from public.parametres_2nde
    where valeurs -> 'devoirs' is not null;
  perform pg_temp.exige('et elle en lit le contenu, pas une ligne vide', n = 1);

  -- LE LAGON DU TANGUE (016) : elle crée et modifie le sien, jamais celui de Bob.
  insert into public.lagons_2nde (eleve_id, etat)
  select e.id, '{}'::jsonb from public.eleves_2nde e where e.cle = 'cle-alice';
  update public.lagons_2nde set etat = '{"a":{"collier":30}}'::jsonb
   where eleve_id = (select id from public.eleves_2nde where cle = 'cle-alice');
  get diagnostics n = row_count;
  perform pg_temp.exige('elle crée puis modifie son lagon', n = 1);
  select count(*) into n from public.lagons_2nde;
  perform pg_temp.exige('elle voit son lagon, et lui seul (' || n || ')', n = 1);
  update public.lagons_2nde set etat = '{}'::jsonb
   where eleve_id = (select id from public.eleves_2nde where cle = 'cle-bob');
  get diagnostics n = row_count;
  perform pg_temp.exige('elle ne touche pas au lagon de Bob', n = 0);
  begin
    update public.lagons_2nde set etat = jsonb_build_object('a', repeat('x', 30000));
    ok := false;
  exception when check_violation then ok := true;
  end;
  perform pg_temp.exige('un lagon démesuré est refusé', ok);

  -- ------------------------------------------------------------------------
  -- LE BROUILLON DE PAUSE : le seul geste où l'élève MODIFIE et SUPPRIME.
  -- ------------------------------------------------------------------------
  -- Ce banc n'exigeait jusqu'ici que des REFUS : tout ce qu'un élève ne doit
  -- pas pouvoir faire. Il ne demandait nulle part qu'un geste normal de
  -- l'application marche — et celui-là ne marchait pas.
  --
  -- La mise en pause écrit une ligne « state: paused », la fait avancer à
  -- chaque réponse (update), puis la supprime quand le test se termine ou que
  -- l'élève abandonne (delete). Sans politique, les deux sont refusés — et
  -- SANS ERREUR : sous RLS, une ligne qu'on n'a pas le droit de toucher est
  -- une ligne qui n'existe pas. PostgREST rend « 0 ligne modifiée », pas un
  -- refus. L'application croyait donc avoir effacé, disait « Exercice
  -- abandonné ✓ », et l'exercice restait proposé « à reprendre » pour
  -- toujours. C'est ainsi que le défaut a vécu sans qu'aucun banc ne bouge.
  insert into public.resultats_2nde (eleve_id, score, total, percent, duration_sec, details)
  select e.id, 0, 10, 0, 12, '{"test":"pourcentage","mode":"train","state":"paused"}'::jsonb
    from public.eleves_2nde e where e.cle = 'cle-alice';

  update public.resultats_2nde set details = details || '{"idx":3}'::jsonb
   where details->>'state' = 'paused'
     and eleve_id in (select id from public.eleves_2nde where cle = 'cle-alice');
  perform pg_temp.exige('sa pause avance quand elle répond', found);

  delete from public.resultats_2nde
   where details->>'state' = 'paused'
     and eleve_id in (select id from public.eleves_2nde where cle = 'cle-alice');
  perform pg_temp.exige('elle efface son propre brouillon de pause', found);

  -- Mais une NOTE, elle n'y touche pas : ce serait effacer une mauvaise note.
  begin
    delete from public.resultats_2nde
     where details->>'state' is distinct from 'paused'
       and eleve_id in (select id from public.eleves_2nde where cle = 'cle-alice');
    ok := not found;
  exception when insufficient_privilege then ok := true;
  end;
  perform pg_temp.exige('elle ne peut pas effacer une note obtenue', ok);

  begin
    update public.resultats_2nde set score = 10, percent = 100
     where eleve_id in (select id from public.eleves_2nde where cle = 'cle-alice');
    ok := not found;
  exception when insufficient_privilege then ok := true;
  end;
  perform pg_temp.exige('elle ne peut pas se relever une note', ok);

  -- Ni toucher au brouillon de Bob.
  begin
    delete from public.resultats_2nde
     where eleve_id in (select id from public.eleves_2nde where cle = 'cle-bob');
    ok := not found;
  exception when insufficient_privilege then ok := true;
  end;
  perform pg_temp.exige('elle ne touche pas au travail de Bob', ok);

  -- Les signalements : elle en dépose un sous son nom.
  -- Le contexte part en jsonb — c'est l'instantané de l'exercice, celui-là même
  -- que la mise en pause enregistre.
  if to_regclass('public.signalements_2nde') is not null then
    insert into public.signalements_2nde (eleve_id, exercice, message, contexte)
    select e.id, 'pourcentage', 'la case reste rouge alors que j''ai bon', '{"kind":"pct"}'::jsonb
      from public.eleves_2nde e where e.cle = 'cle-alice';
    perform pg_temp.exige('elle signale un problème sous son propre nom', true);

    -- mais pas sous celui de Bob.
    begin
      insert into public.signalements_2nde (eleve_id, exercice, message)
      select e.id, 'pourcentage', 'signalement usurpé'
        from public.eleves_2nde e where e.cle = 'cle-bob';
      ok := false;
    exception when insufficient_privilege then ok := true;
    end;
    perform pg_temp.exige('elle ne peut pas signaler au nom de Bob', ok);

    -- LA LECTURE A ÉTÉ RENVERSÉE PAR LA MIGRATION 008, et le dire vaut mieux
    -- que de le taire. La 003 ne laissait lire personne d'autre que le
    -- professeur, et sa raison était bonne : un signalement porte le prénom
    -- d'un mineur et un texte libre qu'il a tapé. Cette raison ne change pas —
    -- l'élève ne lit que SA PROPRE ligne, jamais celle d'un camarade. Ce qui
    -- change est qu'il lui faut bien lire quelque part la réponse que le
    -- professeur lui écrit : sans cela elle serait parfaitement enregistrée et
    -- parfaitement invisible.
    select count(*) into n from public.signalements_2nde;
    perform pg_temp.exige('elle relit SES signalements, et eux seuls (' || n || ')', n = 2);

    select count(*) into n from public.signalements_2nde where reponse like 'REPONSE POUR ALICE%';
    perform pg_temp.exige('elle lit la réponse que le professeur lui a écrite (' || n || ')', n = 1);

    select count(*) into n from public.signalements_2nde where reponse like 'REPONSE POUR BOB%';
    perform pg_temp.exige('elle ne lit pas la réponse faite à Bob (' || n || ')', n = 0);

    -- Et elle n'ÉCRIT aucune réponse : le droit qu'on ne donne pas est celui
    -- qu'on n'a pas à surveiller. Sans politique d'UPDATE, PostgreSQL ne lève
    -- rien — il ne touche simplement aucune ligne, le refus muet, encore.
    begin
      update public.signalements_2nde set reponse = 'je me réponds tout seul';
      ok := not found;
    exception when insufficient_privilege then ok := true;
    end;
    perform pg_temp.exige('elle ne peut écrire aucune réponse, pas même sur sa ligne', ok);

    -- Ni retoucher son message une fois parti : c'est la même absence de droit,
    -- et l'exiger séparément dit que le refus ne tient pas au seul nom de la
    -- colonne.
    begin
      update public.signalements_2nde set message = 'message réécrit après coup';
      ok := not found;
    exception when insufficient_privilege then ok := true;
    end;
    perform pg_temp.exige('elle ne réécrit pas son propre message', ok);

    -- LA SUPPRESSION A ÉTÉ OUVERTE PAR LA MIGRATION 011, et sur un seul bord :
    -- « J'ai lu » efface SA ligne une fois que le professeur y a répondu
    -- (demande de Turquet, octobre 2026). Celle qu'elle vient de déposer, sans
    -- réponse encore, reste au professeur — sans quoi elle l'effacerait avant
    -- qu'il l'ait lue.
    begin
      delete from public.signalements_2nde where reponse is null;
      ok := not found;
    exception when insufficient_privilege then ok := true;
    end;
    perform pg_temp.exige('elle n''efface pas un signalement resté sans réponse', ok);

    -- Ni celui de Bob, répondu ou non.
    begin
      delete from public.signalements_2nde
       where eleve_id in (select id from public.eleves_2nde where cle = 'cle-bob');
      ok := not found;
    exception when insufficient_privilege then ok := true;
    end;
    perform pg_temp.exige('elle n''efface pas le signalement de Bob', ok);

    -- Mais la réponse qu'elle a lue, oui : c'est le bouton « J'ai lu ».
    delete from public.signalements_2nde where reponse like 'REPONSE POUR ALICE%';
    perform pg_temp.exige('elle efface la réponse qu''elle a lue (« J''ai lu »)', found);
  end if;

  reset role;

  -- Relu sous le superutilisateur, qui voit tout : un « not found » sous la RLS
  -- ne prouve pas que la ligne est restée, il prouve qu'elle n'a pas été vue.
  if to_regclass('public.signalements_2nde') is not null then
    select count(*) into n from public.signalements_2nde
     where eleve_id in (select id from public.eleves_2nde where cle = 'cle-bob');
    perform pg_temp.exige('le signalement de Bob est toujours là (' || n || ')', n = 1);
    select count(*) into n from public.signalements_2nde
     where reponse is null
       and eleve_id in (select id from public.eleves_2nde where cle = 'cle-alice');
    perform pg_temp.exige('celui qu''elle vient de déposer aussi (' || n || ')', n = 1);
  end if;
end $$;

-- ==========================================================================
-- 3. LE PROFESSEUR
-- ==========================================================================
do $$
declare n int;
begin
  raise notice '';
  raise notice '3. LE PROFESSEUR';
  set local role authenticated;
  set local request.jwt.claim.sub = '99999999-9999-9999-9999-999999999999';

  -- La page se reconnaît professeur en lisant SA ligne de professeurs (les
  -- trois niveaux et prof.html, « from('professeurs') »). Cette table naît de
  -- la migration 001, APRÈS le « grant … on all tables » du projet : son droit
  -- de lecture ne lui venait que du don automatique de Supabase, qui cesse le
  -- 30 octobre 2026 pour toute table créée ensuite. Ce banc, qui n'a jamais eu
  -- ce don, est donc la base telle qu'elle renaîtrait après cette date.
  select count(*) into n from public.lagons_2nde;
  perform pg_temp.exige('il voit les lagons de tous (' || n || ')', n = 2);
  select count(*) into n from public.professeurs;
  perform pg_temp.exige('il lit sa ligne de professeurs, et elle seule (' || n || ')', n = 1);

  select count(*) into n from public.resultats_2nde;
  perform pg_temp.exige('il voit toutes les notes de la classe (' || n || ')', n = 3);

  -- Le professeur voit la liste de sa classe : son tableau, les signalements
  -- et le bilan nomment chaque ligne par son élève. Elle lui est restée
  -- ouverte quand la 009 la fermait aux visiteurs, et la 010 la lui laisse —
  -- p_eleves_2nde_liste nomme authenticated aussi bien qu'anon.
  select count(*) into n from public.eleves_2nde;
  perform pg_temp.exige('il voit la liste des prénoms de sa classe (' || n || ')', n = 3);

  update public.parametres_2nde set valeurs = '{"devoirs":[{"id":"dm1"}]}' where id = 1;
  perform pg_temp.exige('il modifie les devoirs', found);

  update public.eleves_2nde set prenom = 'Alice B.' where prenom = 'Alice';
  perform pg_temp.exige('il renomme un élève', found);

  delete from public.resultats_2nde where score = 5;
  perform pg_temp.exige('il supprime une note', found);

  if to_regclass('public.signalements_2nde') is not null then
    select count(*) into n from public.signalements_2nde;
    -- 2 et non 3 : Alice a effacé la réponse qu'elle avait lue (migration 011).
    perform pg_temp.exige('il voit les signalements de TOUTE la classe (' || n || ')', n = 2);

    update public.signalements_2nde set reponse = 'ma réponse', repondu_at = now(), lu = true
     where reponse is null;
    perform pg_temp.exige('il répond à un signalement', found);

    update public.signalements_2nde set lu = true;
    perform pg_temp.exige('il marque un signalement comme lu', found);

    delete from public.signalements_2nde;
    perform pg_temp.exige('il supprime un signalement traité', found);
  end if;

  reset role;
end $$;

-- La CLÉ DE SERVICE traverse la RLS, mais pas l'absence de droit de table :
-- la sauvegarde (supabase/sauvegarde.mjs) lit professeurs avec elle. Sur une
-- table créée par une migration, ce droit doit être écrit (voir 001).
do $$
declare n int;
begin
  raise notice '';
  raise notice '3 bis. LA CLÉ DE SERVICE';
  set local role service_role;
  select count(*) into n from public.professeurs;
  perform pg_temp.exige('elle lit toute la table professeurs (' || n || ')', n >= 1);
  if to_regclass('public.signalements_2nde') is not null then
    select count(*) into n from public.signalements_2nde;
    perform pg_temp.exige('elle lit les signalements', true);
  end if;
  reset role;
end $$;

-- ==========================================================================
-- 4. LA COLONNE « pin » A DISPARU PARTOUT
-- ==========================================================================
do $$
declare n int;
begin
  raise notice '';
  raise notice '4. LES CODES NE PEUVENT PLUS PARTIR EN CLAIR';
  select count(*) into n from information_schema.columns
    where table_schema = 'public' and column_name = 'pin';
  perform pg_temp.exige('aucune colonne pin ne subsiste (' || n || ')', n = 0);

  select count(*) into n from pg_class
    where relnamespace = 'public'::regnamespace and relkind = 'r' and not relrowsecurity;
  perform pg_temp.exige('aucune table publique sans RLS (' || n || ')', n = 0);
  raise notice '';
end $$;

-- ==========================================================================
-- 5. CRÉER UN COMPTE MARCHE SUR LES TROIS NIVEAUX
-- ==========================================================================
--  LE contrôle qui manquait. Les trois niveaux n'ont pas le même type
--  d'identifiant — uuid en Terminale et en Seconde, bigint en Première — et le
--  code écrivait un uuid dans « id ». Il marchait donc sur deux niveaux et
--  cassait la création de compte sur le troisième, sans que rien ne le dise :
--  le banc ne jouait que la Seconde, et son double en mémoire acceptait
--  n'importe quel type.
--
--  On rejoue ici ce que fait exactement l'application : insérer un élève SANS
--  écrire « id », avec une clé et un compte. Si un niveau exige un id, ou si
--  la colonne « cle » manque quelque part, ce contrôle le dit.
do $$
declare t text; n int; ok bool;
begin
  raise notice '';
  raise notice '5. CRÉATION DE COMPTE, LES TROIS NIVEAUX';

  -- Un compte À PART : « 3333… » est celui de Chloé, déjà reliée en Seconde,
  -- et user_id y est unique — le réemployer ferait rougir ce contrôle pour
  -- une raison qui n'a rien à voir avec ce qu'il mesure.
  insert into auth.users (id, email) values
    ('44444444-4444-4444-4444-444444444444', 'nouveau@eleves.test')
  on conflict (id) do nothing;

  foreach t in array array['eleves', 'eleves_1ere', 'eleves_2nde'] loop
    begin
      execute format(
        'insert into public.%I (prenom, cle, user_id) values ($1, $2, $3::uuid)', t)
        using 'Nouveau', 'cle-nouveau-' || t, '44444444-4444-4444-4444-444444444444';
      ok := true;
    exception when others then
      ok := false;
      raise notice '      (% : %)', t, sqlerrm;
    end;
    perform pg_temp.exige('un compte se crée dans ' || t || ' sans écrire id', ok);

    if ok then
      execute format('delete from public.%I where cle = $1', t) using 'cle-nouveau-' || t;
    end if;
  end loop;

  -- Et la clé doit être unique : deux élèves ne peuvent pas partager un compte.
  begin
    insert into public.eleves_2nde (prenom, cle, user_id)
      values ('Doublon', 'cle-alice', null);
    ok := false;
  exception when unique_violation then ok := true;
  end;
  perform pg_temp.exige('deux élèves ne peuvent pas partager la même clé', ok);
end $$;

-- --------------------------------------------------------------------------
-- Preuve de passage : le banc exige de retrouver exactement ce nombre.
-- --------------------------------------------------------------------------
do $$
declare n int;
begin
  select pg_temp_compte.n into n from pg_temp_compte;
  raise notice 'CONTROLES EXECUTES : %', n;
end $$;
