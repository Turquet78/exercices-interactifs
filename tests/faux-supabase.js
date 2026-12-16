/* ============================================================================
   FAUX SUPABASE — la base de données des tests de navigateur
   ============================================================================
   Ce fichier est injecté dans la page À LA PLACE de supabase-js. Aucun test
   n'atteint donc le vrai projet : ni lecture des comptes réels, ni écriture de
   notes fantômes dans la progression des élèves.

   Il tient les lignes en mémoire et journalise chaque opération, ce qui permet
   aux contrôles d'affirmer des choses précises : « une seule insertion », « la
   durée envoyée est un entier », « le brouillon n'a pas été supprimé ».

   Poser window.__faux.panne = true fait échouer toutes les écritures suivantes,
   comme le ferait une coupure réseau ou un refus de la base — c'est ainsi qu'on
   vérifie que l'application le dit à l'élève au lieu de l'assurer du contraire.

   Poser window.__faux.refusMuet = true imite tout autre chose, et de bien pire :
   une SUPPRESSION QUE LA BASE REFUSE SANS LE DIRE. Sous RLS, une ligne qu'on n'a
   pas le droit de toucher est une ligne qui n'existe pas : PostgREST répond
   « 0 ligne effacée », ce qui n'est pas une erreur. Les élèves n'avaient aucune
   politique de suppression sur leurs résultats, et la page a donc annoncé des
   mois durant « Exercice abandonné ✓ » sur des brouillons qui restaient en base.
   Le double sait maintenant jouer ce silence, sans quoi aucun contrôle ne
   pourrait le reproduire — « panne » rend une erreur, ce que RLS ne fait jamais.

   Le texte de ce fichier est envoyé tel quel au navigateur : il doit rester du
   JavaScript autonome, sans require ni export.
   ========================================================================== */
window.__faux = {
  tables: {},
  journal: [],
  panne: false,
  refusMuet: false,
  /* Poser window.__faux.sansRpc = true fait répondre PGRST202 à TOUT rpc : c'est
     la base SANS la fonction cles_de_connexion — avant la migration 009
     (état A), ou après la 010 qui la supprime (état C) — où PostgREST ne la
     trouve pas dans son cache de schéma. C'est le seul moyen d'éprouver ce
     que la page fait sans elle : une liste vide y veut dire « classe vide »,
     et la création de compte s'y replie sur la liste des prénoms — un repli
     qui ne doit se prendre sur AUCUNE autre erreur. */
  sansRpc: false,
  /* Poser window.__faux.listeFermee = true fait rendre ZÉRO ligne, sans
     erreur, à tout select sur une table d'élèves (eleves, eleves_1ere,
     eleves_2nde) tant qu'AUCUNE session n'est ouverte : la RLS de la
     migration 009 vue par un visiteur — la politique « liste » ne nomme plus
     anon, et PostgREST ne rend pas une erreur, il rend une liste vide. C'est
     l'état B (009 jouée, 010 pas encore) : « liste vide » n'y veut pas dire
     « classe vide », et la page doit le reconnaître au lieu d'afficher
     « Aucun compte » à toute la classe. Une fois connecté, la table se lit
     comme avant : la page y relit SA ligne. */
  listeFermee: false,
  /* Poser window.__faux.listeRefusee = true fait REFUSER tout select sur une
     table d'élèves tant qu'aucune session n'est ouverte — l'erreur 42501
     (« permission denied for table … ») que PostgREST rend quand le DROIT de
     lecture a été retiré à anon : le durcissement que la 009 proposait
     (« revoke select … from anon »), appliqué à la main. C'est l'état B' :
     une ERREUR, pas une liste vide — la page doit la lire comme une liste
     fermée, pas comme une page mal configurée. */
  listeRefusee: false,
  /* Poser window.__faux.cadence = true fait répondre 429 à toute connexion :
     la limitation de cadence de Supabase, le seul rempart devant les codes à
     six chiffres — une classe entière derrière l'adresse de l'établissement
     la rencontre. Ce n'est PAS un code faux, et la page ne doit pas le dire. */
  cadence: false,
  /* Poser window.__faux.delaiConnexion = n fait répondre signInWithPassword
     après n millisecondes : le temps que met Supabase, au lycée, à vérifier un
     code. Sans lui, la vérification ne dure qu'une microtâche, et l'état « en
     cours » de la case du code — comme le second appui sur « Entrer » pendant
     ce temps — ne se verrait jamais. */
  delaiConnexion: 0,
  /* Poser window.__faux.nonConfirme = true fait répondre « Email not
     confirmed » (400, email_not_confirmed) : le réglage « confirmation par
     courriel » resté actif sur le projet, qu'aucun banc ne voit. Un 400 n'est
     pas forcément un code faux, et la page ne doit pas le dire. */
  nonConfirme: false,
  /* Poser window.__faux.rls = true fait jouer au double la politique d'accès
     des tables de réglages (parametres, parametres_1ere, parametres_2nde) :
     une ÉCRITURE n'y passe que sous une session dont le compte figure dans
     « professeurs » ; sinon 42501, « new row violates row-level security
     policy » — ce que PostgREST répond quand un élève connecté dans un autre
     onglet a remplacé la session du professeur, ou quand la session est
     tombée (octobre 2026). La lecture reste ouverte à tous, comme en
     production. Éteint par défaut : les bancs écrivent les réglages sans
     session depuis toujours, et c'est le contrôle de la reconnexion du
     professeur qui l'allume. */
  rls: false,
  suivant: 1,
  /* Les comptes tiennent le rôle de auth.users : c'est là que vivent les codes
     depuis qu'ils ont quitté la table des élèves. Le double les compare
     lui-même, comme le ferait Supabase — un mauvais code doit être refusé ICI,
     pas dans la page. */
  comptes: {},
  /* La session, comme chez Supabase, SURVIT au changement de page : le vrai
     client la range dans le stockage du navigateur, et c'est ce qui fait
     qu'une connexion prise sur prof.html vaut encore sur terminale.html.
     Gardée en mémoire seulement, elle disparaissait à chaque navigation et
     aucun contrôle ne pouvait éprouver ce partage. */
  CLE_SESSION: 'faux-supabase.session',
  session: null,
  chargerSession(){
    try{ const t=window.localStorage.getItem(this.CLE_SESSION);
         this.session = t ? JSON.parse(t) : null; }catch(e){ this.session = null; }
    return this.session;
  },
  poserSession(s){
    this.session = s;
    try{ if(s) window.localStorage.setItem(this.CLE_SESSION, JSON.stringify(s));
         else window.localStorage.removeItem(this.CLE_SESSION); }catch(e){}
  },
  /* Le stockage : bucket -> chemin -> { taille, type }. Aucun octet n'est
     gardé — les contrôles ne lisent jamais le contenu d'un PDF, seulement
     ce que la page a déposé, retiré et demandé. */
  fichiers: {},
  depotsSignes: {},
  /* le TÉLÉPHONE, sans compte : il dépose par l'adresse signée, une fois */
  deposerSigne(adresse, blob){
    const jeton = (String(adresse).match(/[?&]token=([^&]+)/) || [])[1];
    const d = jeton && this.depotsSignes[jeton];
    if(!d) return { ok:false, erreur:'adresse inconnue' };
    const B = this.fichiers[d.bucket] || (this.fichiers[d.bucket] = {});
    if(B[d.chemin]) return { ok:false, erreur:'Duplicate' };
    B[d.chemin] = { taille: blob.size, type: blob.type, blob: blob };
    this.journal.push({ op:'depotSigne', table:d.bucket, chemin:d.chemin });
    return { ok:true, chemin:d.chemin };
  },
  /* LE PLAFOND DE POSTGREST : jamais plus de `maxLignes` lignes par select,
     et SANS le dire — ni erreur, ni avertissement. Le double le reproduit
     (1000, le réglage de Supabase), sans quoi une page qui lit toute une
     table d'un seul select passerait au banc et couperait en production :
     c'est ce qui faisait lire au professeur une note de la fiche 5 plus
     basse que celle de l'élève (septembre 2026). Un contrôle le baisse pour
     l'éprouver sans semer mille lignes. */
  maxLignes: 1000,
  lignes(nom){ return this.tables[nom] || (this.tables[nom] = []); },
  semer(nom, lignes){ this.tables[nom] = lignes.map(l => Object.assign({}, l)); },
  semerCompte(courriel, motDePasse, userId, meta){
    const id = userId || ('compte-' + (this.suivant++));
    this.comptes[courriel] = { motDePasse: String(motDePasse), userId: id,
                               app_metadata: meta || {} };
    return id;
  },
  operations(op, table){
    return this.journal.filter(e => (!op || e.op === op) && (!table || e.table === table));
  },
};

window.supabase = {
  createClient(){
    const F = window.__faux;
    F.chargerSession();

    function colonnesDe(demandees){
      return (demandees && String(demandees).trim() !== '*')
        ? String(demandees).split(',').map(c => c.trim()).filter(Boolean) : null;
    }

    function requete(nom, op, charge, colonnes){
      const etat = { filtres: [], unique: false, tolereVide: false, tri: [], plage: null,
                     colonnes: colonnesDe(colonnes && colonnes.colonnes),
                     compte: !!(colonnes && colonnes.options && colonnes.options.count),
                     tete: !!(colonnes && colonnes.options && colonnes.options.head) };

      function correspond(ligne){
        return etat.filtres.every(([type, col, val]) => {
          if(type === 'ilike') return String(ligne[col] == null ? '' : ligne[col]).toLowerCase() === String(val).toLowerCase();
          if(type === 'neq')   return ligne[col] !== val;
          return ligne[col] === val;
        });
      }

      function executer(){
        if(F.panne && op !== 'select'){
          F.journal.push({ op, table: nom, echec: true });
          return { data: null, error: { message: 'panne simulée' } };
        }
        /* la RLS des réglages : écrire exige la session du professeur */
        if(F.rls && op !== 'select' && /^parametres/.test(nom)){
          const prof = !!F.session && F.lignes('professeurs').some(l => l.user_id === F.session.user.id);
          if(!prof){
            F.journal.push({ op, table: nom, echec: true, rls: true });
            return { data: null, error: { code: '42501',
              message: 'new row violates row-level security policy for table "' + nom + '"' } };
          }
        }
        const lignes = F.lignes(nom);
        if(op === 'upsert'){                           /* remplace la ligne de même id, ne l'empile pas */
          const donnees = Array.isArray(charge) ? charge : [charge];
          const posees = donnees.map(p => {
            const existante = p.id != null && lignes.find(l => l.id === p.id);
            if(existante){ Object.assign(existante, p); return existante; }
            const neuve = Object.assign({ id: 'ligne-' + (F.suivant++), created_at: new Date().toISOString() }, p);
            lignes.push(neuve); return neuve;
          });
          F.journal.push({ op: 'upsert', table: nom, lignes: posees });
          return { data: etat.unique ? posees[0] : posees, error: null };
        }
        if(op === 'insert'){
          const ajoutees = (Array.isArray(charge) ? charge : [charge]).map(p =>
            Object.assign({ id: 'ligne-' + (F.suivant++), created_at: new Date().toISOString() }, p));
          lignes.push.apply(lignes, ajoutees);
          F.journal.push({ op: 'insert', table: nom, lignes: ajoutees });
          return { data: etat.unique ? ajoutees[0] : ajoutees, error: null };
        }
        if(op === 'update'){
          const touchees = lignes.filter(correspond);
          touchees.forEach(l => Object.assign(l, charge));
          F.journal.push({ op: 'update', table: nom, n: touchees.length });
          return { data: touchees, error: null };
        }
        if(op === 'delete'){
          /* .delete().select('id') rend les lignes PARTIES, comme PostgREST :
             c'est ainsi qu'une page compte un refus muet. Sans select, rien. */
          if(F.refusMuet){                             /* RLS : rien n'est effacé, rien n'est dit */
            F.journal.push({ op: 'delete', table: nom, n: 0, refusMuet: true });
            return { data: etat.colonnes ? [] : null, error: null };
          }
          const parties = lignes.filter(correspond);
          const gardees = lignes.filter(l => !correspond(l));
          F.journal.push({ op: 'delete', table: nom, n: lignes.length - gardees.length });
          F.tables[nom] = gardees;
          return { data: etat.colonnes ? parties.map(l => { const p = {}; etat.colonnes.forEach(c => { p[c] = l[c]; }); return p; }) : null, error: null };
        }
        /* La RLS de la 009 vue par un visiteur (listeFermee) : zéro ligne,
           et aucune erreur — c'est ce silence que la page doit savoir lire. */
        const fermee = F.listeFermee && !F.session
          && ['eleves', 'eleves_1ere', 'eleves_2nde'].indexOf(nom) >= 0;
        if(F.listeRefusee && !F.session && ['eleves', 'eleves_1ere', 'eleves_2nde'].indexOf(nom) >= 0){
          F.journal.push({ op: 'select', table: nom, n: 0, colonnes: etat.colonnes ? etat.colonnes.join(',') : '*', refusee: true });
          return { data: null, error: { code: '42501', message: 'permission denied for table ' + nom } };
        }
        /* Le vrai PostgREST ne rend que les colonnes demandées. Le double le
           fait aussi, sans quoi un select('id,prenom') et un select('*')
           seraient indiscernables au banc — et la fuite des codes n'aurait
           laissé aucune trace observable. */
        /* select('id', {count:'exact', head:true}) : PostgREST rend le NOMBRE
           de lignes qui passent les filtres — avant toute plage et tout plafond
           — et, avec head, aucune ligne. C'est ainsi qu'on compte sans buter
           sur les 1000 lignes. */
        if(etat.compte){
          const n = fermee ? 0 : lignes.filter(correspond).length;
          F.journal.push({ op: 'select', table: nom, n: etat.tete ? 0 : n, compte: n });
          if(etat.tete) return { data: null, count: n, error: null };
        }
        let trouvees = (fermee ? [] : lignes.filter(correspond)).map(l => {
          if(!etat.colonnes) return Object.assign({}, l);
          const projetee = {};
          etat.colonnes.forEach(c => { projetee[c] = l[c]; });
          return projetee;
        });
        if(etat.tri.length){                           /* supabase-js trie vraiment : le double aussi — */
          trouvees.sort((a, b) => {                    /* et les tris s'ENCHAÎNENT, le premier départage d'abord */
            for(const [col, croissant] of etat.tri){
              const c = (a[col] > b[col] ? 1 : a[col] < b[col] ? -1 : 0) * (croissant ? 1 : -1);
              if(c) return c;
            }
            return 0;
          });
        }
        if(!etat.unique){                              /* .range(de, a), bornes incluses, puis le plafond muet */
          if(etat.plage) trouvees = trouvees.slice(etat.plage[0], etat.plage[1] + 1);
          if(F.maxLignes > 0) trouvees = trouvees.slice(0, F.maxLignes);
        }
        if(etat.unique && !etat.tolereVide && trouvees.length === 0){   /* .single() sans ligne EST une erreur côté Supabase ; .maybeSingle() non */
          return { data: null, error: { message: 'aucune ligne', code: 'PGRST116' } };
        }
        F.journal.push({ op: 'select', table: nom, n: trouvees.length,
                         colonnes: etat.colonnes ? etat.colonnes.join(',') : '*',
                         fermee: fermee || undefined });
        const rendu = { data: etat.unique ? (trouvees[0] || null) : trouvees, error: null };
        if(etat.compte) rendu.count = fermee ? 0 : lignes.filter(correspond).length;
        return rendu;
      }

      const b = {
        select(colonnes){ etat.colonnes = colonnesDe(colonnes); return b; },
        eq(c, v){ etat.filtres.push(['eq', c, v]); return b; },
        neq(c, v){ etat.filtres.push(['neq', c, v]); return b; },
        ilike(c, v){ etat.filtres.push(['ilike', c, v]); return b; },
        order(col, opts){ etat.tri.push([col, !opts || opts.ascending !== false]); return b; },
        range(de, a){ etat.plage = [de, a]; return b; },
        limit(){ return b; },
        single(){ etat.unique = true; return b; },
        maybeSingle(){ etat.unique = true; etat.tolereVide = true; return b; },
        then(ok, ko){ return Promise.resolve().then(executer).then(ok, ko); },
        catch(ko){ return this.then(undefined, ko); },
      };
      return b;
    }

    return {
      from(nom){
        return {
          /* La liste des colonnes arrive sur CE select-là, pas sur celui du
             constructeur de requête : from(x).select('id,prenom'). La première
             version de ce double la jetait, et rendait la ligne entière. */
          select(colonnes, options){ return requete(nom, 'select', undefined, { colonnes, options }); },
          insert(charge){ return requete(nom, 'insert', charge); },
          update(charge){ return requete(nom, 'update', charge); },
          delete(){ return requete(nom, 'delete'); },
          upsert(charge){ return requete(nom, 'upsert', charge); },
        };
      },
      /* rpc imite l'appel d'une fonction SQL par PostgREST. Une seule est
         connue, cles_de_connexion (migration 009) : les clés des élèves de la
         table du niveau dont le prénom normalisé — même règle que
         normaliserPrenom dans la page : minuscules, sans accent, espaces
         réduits — est celui demandé, triées, cinq au plus ; un prénom vide ne
         rend rien, sans erreur. Depuis le retour des pastilles (14 octobre
         2026), la page ne l'appelle plus que pour trois choses : sonder son
         existence quand la liste revient vide, retrouver le prénom TAPÉ du
         repli de transition (état B), et refuser un doublon à la création de
         compte. Le double y lit la table directement, comme la vraie
         fonction, SECURITY DEFINER, traverse la RLS : listeFermee ne la
         touche pas. Un niveau inconnu est une
         erreur, comme le raise exception de la fonction. Un nom de fonction
         inconnu rend ce que rend PostgREST quand la fonction n'est pas dans
         son cache de schéma : le code PGRST202 — et sansRpc = true le rend à
         TOUT appel, pour jouer la base sans la fonction (états A et C).
         Chaque appel est journalisé, ce qui permet d'exiger qu'il n'ait PAS
         eu lieu quand la liste s'affiche. */
      rpc(nom, args){
        F.journal.push({ op: 'rpc', table: nom, args: Object.assign({}, args || {}) });
        /* « panne » : la fonction existe mais échoue — droit retiré, exception,
           search_path cassé — c'est-à-dire TOUTE erreur autre que PGRST202,
           celle sur laquelle la page ne doit PAS se replier */
        if(F.panne) return Promise.resolve({ data: null, error: { code: 'XX000', message: 'panne simulée' } });
        if(F.sansRpc || nom !== 'cles_de_connexion'){
          return Promise.resolve({ data: null, error: { code: 'PGRST202',
            message: 'Could not find the function public.' + nom + ' in the schema cache' } });
        }
        const TABLES = { secondes: 'eleves_2nde', premiere: 'eleves_1ere', terminale: 'eleves' };
        const table = TABLES[args && args.niveau];
        if(!table) return Promise.resolve({ data: null, error: { message: 'niveau inconnu' } });
        const normaliser = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
          .toLowerCase().trim().replace(/\s+/g, ' ');
        const voulu = normaliser(args.prenom);
        if(!voulu) return Promise.resolve({ data: [], error: null });
        /* jamais une clé vide, comme la vraie fonction (« and e.cle is not null ») */
        const cles = F.lignes(table).filter(l => l.cle != null && l.cle !== '' && normaliser(l.prenom) === voulu)
          .map(l => String(l.cle)).sort().slice(0, 5);
        return Promise.resolve({ data: cles, error: null });
      },
      /* auth reproduit ce que fait Supabase : il détient les codes, il les
         compare, et il est le seul à pouvoir le faire. La page, elle, ne peut
         plus que lui demander son avis. */
      auth: {
        signInWithPassword(id){
          const r = this._signIn(id);
          return F.delaiConnexion ? r.then(v => new Promise(ok => setTimeout(() => ok(v), F.delaiConnexion))) : r;
        },
        _signIn(id){
          const courriel = id && id.email, mdp = id && id.password;
          const c = F.comptes[courriel];
          if(F.cadence){
            F.journal.push({ op: 'signIn', table: 'auth', courriel: courriel, ok: false, cadence: true });
            return Promise.resolve({ data: { user: null, session: null },
                                     error: { status: 429, code: 'over_request_rate_limit', message: 'Request rate limit reached' } });
          }
          if(F.nonConfirme){
            F.journal.push({ op: 'signIn', table: 'auth', courriel: courriel, ok: false, nonConfirme: true });
            return Promise.resolve({ data: { user: null, session: null },
                                     error: { status: 400, code: 'email_not_confirmed', message: 'Email not confirmed' } });
          }
          const ok = !!c && c.motDePasse === String(mdp);
          F.journal.push({ op: 'signIn', table: 'auth', courriel: courriel, ok: ok });
          /* le refus d'un code porte le statut 400 et le code d'erreur de
             GoTrue, comme chez Supabase : c'est à cela que la page reconnaît
             un code faux d'une panne */
          if(!ok) return Promise.resolve({ data: { user: null, session: null },
                                           error: { status: 400, code: 'invalid_credentials', message: 'Invalid login credentials' } });
          F.poserSession({ user: { id: c.userId, email: courriel,
                                   app_metadata: c.app_metadata || {} } });
          return Promise.resolve({ data: { user: F.session.user, session: F.session }, error: null });
        },
        signUp(id){
          const courriel = id && id.email, mdp = id && id.password;
          if(F.comptes[courriel]){
            F.journal.push({ op: 'signUp', table: 'auth', courriel: courriel, ok: false });
            return Promise.resolve({ data: { user: null, session: null },
                                     error: { message: 'User already registered' } });
          }
          const userId = F.semerCompte(courriel, mdp);
          F.journal.push({ op: 'signUp', table: 'auth', courriel: courriel, ok: true });
          F.poserSession({ user: { id: userId, email: courriel, app_metadata: {} } });
          return Promise.resolve({ data: { user: F.session.user, session: F.session }, error: null });
        },
        /* Un compte connecté change SON mot de passe, et rien d'autre : le
           double refuse hors session, comme le ferait Supabase. */
        updateUser(attrs){
          if(!F.session){
            F.journal.push({ op: 'updateUser', table: 'auth', ok: false });
            return Promise.resolve({ data: { user: null }, error: { message: 'Auth session missing!' } });
          }
          const courriel = F.session.user.email;
          if(attrs && attrs.password) F.comptes[courriel].motDePasse = String(attrs.password);
          F.journal.push({ op: 'updateUser', table: 'auth', courriel: courriel, ok: true });
          return Promise.resolve({ data: { user: F.session.user }, error: null });
        },
        signOut(){
          F.journal.push({ op: 'signOut', table: 'auth' });
          F.poserSession(null);
          return Promise.resolve({ error: null });
        },
        getUser(){ return Promise.resolve({ data: { user: F.session ? F.session.user : null }, error: null }); },
        getSession(){ return Promise.resolve({ data: { session: F.session }, error: null }); },
      },
      /* storage rejoue les trois gestes du dépôt de cours, et surtout leurs
         SILENCES. remove() rend une liste de ce qui a été retiré : sous RLS,
         un refus n'est pas une erreur, c'est une liste VIDE. refusMuet la
         reproduit, sans quoi aucun contrôle ne pourrait exiger que la page
         cesse d'annoncer « supprimé ✓ » sur un fichier toujours en ligne. */
      storage: {
        from(bucket){
          const B = () => (F.fichiers[bucket] || (F.fichiers[bucket] = {}));
          return {
            upload(chemin, f, opts){
              F.journal.push({ op:'upload', table:bucket, chemin:chemin });
              if(F.panne) return Promise.resolve({ data:null, error:{ message:'panne simulée' } });
              if(!F.refusMuet && B()[chemin] && !(opts && opts.upsert))
                return Promise.resolve({ data:null, error:{ message:'The resource already exists' } });
              if(F.refusMuet) return Promise.resolve({ data:null, error:{ message:'new row violates row-level security policy' } });
              B()[chemin] = { taille: (f && f.size) || 0, type: (opts && opts.contentType) || '', blob: (typeof Blob !== 'undefined' && f instanceof Blob) ? f : undefined };
              return Promise.resolve({ data:{ path: chemin }, error:null });
            },
            remove(chemins){
              F.journal.push({ op:'remove', table:bucket, chemins:chemins });
              if(F.panne) return Promise.resolve({ data:null, error:{ message:'panne simulée' } });
              /* le refus muet : rien n'est retiré, et rien ne le dit */
              if(F.refusMuet) return Promise.resolve({ data:[], error:null });
              const retires = [];
              (chemins || []).forEach(c => { if(B()[c]){ delete B()[c]; retires.push({ name:c }); } });
              return Promise.resolve({ data:retires, error:null });
            },
            createSignedUrl(chemin, secondes){
              F.journal.push({ op:'signedUrl', table:bucket, chemin:chemin });
              if(F.panne) return Promise.resolve({ data:null, error:{ message:'panne simulée' } });
              if(!B()[chemin]) return Promise.resolve({ data:null, error:{ message:'Object not found' } });
              return Promise.resolve({ data:{ signedUrl:'https://exemple.invalid/' + bucket + '/' + chemin +
                                                        '?jeton=faux&duree=' + (secondes || 0) }, error:null });
            },
            /* list(dossier, { search }) comme le vrai : les noms RELATIFS au
               dossier, ceux de ses sous-dossiers exclus, filtrés par search. */
            list(dossier, opts){
              F.journal.push({ op:'list', table:bucket, chemin:dossier || '' });
              if(F.panne) return Promise.resolve({ data:null, error:{ message:'panne simulée' } });
              const pre = dossier ? String(dossier).replace(/\/$/, '') + '/' : '';
              const cherche = (opts && opts.search) || '';
              const noms = Object.keys(B())
                .filter(c => c.indexOf(pre) === 0 && c.slice(pre.length).indexOf('/') < 0)
                .map(c => c.slice(pre.length))
                .filter(n => !cherche || n.indexOf(cherche) >= 0);
              return Promise.resolve({ data: noms.map(n => ({ name:n })), error:null });
            },
            /* l'adresse de dépôt signée (photo prise au téléphone) : le banc
               joue ensuite le téléphone par __faux.deposerSigne(adresse, blob) */
            createSignedUploadUrl(chemin){
              F.journal.push({ op:'signedUploadUrl', table:bucket, chemin:chemin });
              if(F.panne) return Promise.resolve({ data:null, error:{ message:'panne simulée' } });
              if(F.refusMuet) return Promise.resolve({ data:null, error:{ message:'new row violates row-level security policy' } });
              const jeton = 'jeton-' + Math.random().toString(36).slice(2);
              F.depotsSignes[jeton] = { bucket:bucket, chemin:chemin };
              return Promise.resolve({ data:{ signedUrl:'https://exemple.invalid/storage/v1/object/upload/sign/' + bucket + '/' + chemin
                                                       + '?token=' + jeton, path:chemin, token:jeton }, error:null });
            },
            download(chemin){
              F.journal.push({ op:'download', table:bucket, chemin:chemin });
              if(F.panne) return Promise.resolve({ data:null, error:{ message:'panne simulée' } });
              const o = B()[chemin];
              if(!o) return Promise.resolve({ data:null, error:{ message:'Object not found' } });
              return Promise.resolve({ data: o.blob || new Blob([], { type:o.type || '' }), error:null });
            },
          };
        },
      },
      functions: {
        invoke(nom, opts){
          const action = opts && opts.body && opts.body.action;
          F.journal.push({ op: 'invoke', table: nom, action: action });
          if(action === 'code-choisi'){
            /* le service retire le marqueur du compte connecté, et de lui seul */
            if(F.session){
              const c = F.comptes[F.session.user.email];
              if(c){ c.app_metadata = Object.assign({}, c.app_metadata, { code_provisoire: false }); }
              F.session.user.app_metadata = Object.assign({}, F.session.user.app_metadata, { code_provisoire: false });
            }
            return Promise.resolve({ data: { ok: true }, error: null });
          }
          if(action === 'verif') return Promise.resolve({ data: { correct: false, feedback: 'Réponse de contrôle.' }, error: null });
          /* le pas à pas en cases : un PLAN de contrôle, deux étapes (un
             calcul que la page calcule, un choix), au format que la page lit */
          if(action === 'conseil' && /^MISSION « pas à pas en cases »/.test(String((opts && opts.body && opts.body.contexte) || '')))
            return Promise.resolve({ data: { feedback: JSON.stringify({ etapes: [
              { texte: 'Étape de contrôle : calcule.', ligne: '3 × 4 = [[a]]', cases: { a: { calcul: '3*4', indice: 'Multiplie 3 par 4.' } } },
              { texte: 'Puis choisis.', ligne: 'Ce nombre est [[s]]', cases: { s: { choix: ['positif', 'négatif'], bon: 0 } } },
            ] }) }, error: null });
          return Promise.resolve({ data: { feedback: 'Indice de contrôle.' }, error: null });
        },
      },
    };
  },
};
