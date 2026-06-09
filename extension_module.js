// ============================================================
// MODULE D'EXTENSION — UNES, SYSTÈME INTERNATIONAL, DIPLOMATIE
// IRAN: Destin d'une Nation
// Injecter APRÈS game.js dans index.html
// ============================================================

// ============================================================
// 1. SYSTÈME INTERNATIONAL — Contexte mondial dynamique
// ============================================================

const WORLD_EVENTS_DB = [
  // USA
  { id:'wev_usa_election', title:'Élections aux USA', icon:'🇺🇸', subtitle:'Un nouveau président prend ses fonctions',
    condition: (G,WS) => G.year%4===0 && G.month>=11 && !WS.seenUSElection[G.year],
    onTrigger:(G,WS)=>{
      WS.seenUSElection = WS.seenUSElection||{};
      WS.seenUSElection[G.year]=true;
      const hawk = Math.random()<0.5;
      WS.usaHawk = hawk;
      return hawk
        ? { body:`Un candidat républicain hawkish remporte la Maison Blanche. Son discours inaugural mentionne l'Iran comme "menace existentielle". La pression internationale monte.`, effects:{nuclear_pressure:12, relations_usa:-8}, tone:'danger' }
        : { body:`Un démocrate modéré prend la présidence. Washington signale une ouverture diplomatique avec Téhéran. Une fenêtre d'opportunité s'ouvre.`, effects:{nuclear_pressure:-8, relations_usa:10}, tone:'pos' };
    }
  },
  { id:'wev_usa_sanctions_tighten', title:'Nouvelles Sanctions Américaines', icon:'🇺🇸', subtitle:'Washington resserre l\'étau',
    condition:(G,WS)=>G.nuclear.sanctions && !WS.seenSanctTighten && G.turn>8,
    onTrigger:(G,WS)=>{WS.seenSanctTighten=true; return { body:`Le Congrès vote un nouveau paquet de sanctions secondaires visant les partenaires commerciaux de l'Iran. Les banques européennes ferment leurs lignes de crédit à Téhéran.`, effects:{economy:-8, relations_europe:-5, nuclear_pressure:8}, tone:'danger'};}
  },

  // Israël
  { id:'wev_israel_election', title:'Changement de Gouvernement en Israël', icon:'🇮🇱', subtitle:'La ligne dure prend le pouvoir',
    condition:(G,WS)=> G.year>=1996 && G.year%4===0 && !WS.seenIsraelElec[G.year],
    onTrigger:(G,WS)=>{WS.seenIsraelElec=WS.seenIsraelElec||{}; WS.seenIsraelElec[G.year]=true;
      const hawk = G.relations.israel<-40;
      WS.israelHawk = hawk;
      return hawk
        ? { body:`Un gouvernement d'union nationale israélien, mené par des faucons, arrive au pouvoir. Le Premier ministre déclare que l'Iran nucléaire est une "ligne rouge". Les frappes préventives sont à nouveau évoquées.`, effects:{nuclear_pressure:15, relations_israel:-10, military:-3}, tone:'danger'}
        : { body:`Un gouvernement de centre-gauche remporte les élections israéliennes, promettant "une approche plus nuancée" sur l'Iran. Légère détente régionale.`, effects:{nuclear_pressure:-5, relations_israel:5}, tone:'neu'};
    }
  },
  { id:'wev_israel_strike_threat', title:'Israël Menace de Frapper', icon:'✈️', subtitle:'F-35 en route vers l\'Iran?',
    condition:(G,WS)=>G.nuclear.program>=60 && G.relations.israel<-70 && !WS.seenIsraelStrikeThreat,
    onTrigger:(G,WS)=>{WS.seenIsraelStrikeThreat=true; return { body:`Des sources américaines révèlent qu'Israël a demandé des codes de survol à Washington pour une frappe sur Natanz et Fordow. L'administration US refuse — pour l'instant. La tension monte d'un cran.`, effects:{nuclear_pressure:18, military:-5, stability:-5}, tone:'danger'};}
  },

  // Russie
  { id:'wev_russia_ukraine', title:'La Russie Envahit l\'Ukraine', icon:'⚔️', subtitle:'Un choc géopolitique mondial',
    condition:(G,WS)=>G.year>=2022 && !WS.seenRussiaUkraine,
    onTrigger:(G,WS)=>{WS.seenRussiaUkraine=true; WS.russiaUkraineWar=true;
      return { body:`Les chars russes franchissent la frontière ukrainienne. Le monde est sous le choc. L'Occident impose des sanctions massives contre Moscou. Pour l'Iran, c'est une opportunité et un risque : Moscou a besoin de vous, mais l'Occident est en état de guerre économique totale.`, effects:{relations_russia:15, relations_europe:-5, relations_usa:-5, economy:8}, tone:'neu'};
    }
  },
  { id:'wev_russia_drones_deal', title:'Contrat de Drones Iran-Russie', icon:'🚁', subtitle:'Alliance technologique',
    condition:(G,WS)=>WS.russiaUkraineWar && G.relations.russia>=40 && !WS.seenDronesDeal && G.completedFocuses.includes('mil_drone_force'),
    onTrigger:(G,WS)=>{WS.seenDronesDeal=true; return { body:`Moscou commande 3000 drones Shahed-136 supplémentaires. L'argent coule, l'alliance se renforce — mais l'Occident crie à la complicité de guerre.`, effects:{economy:15, relations_russia:15, relations_europe:-15, relations_usa:-10, military:10}, tone:'neu'};
    }
  },
  { id:'wev_russia_weakened', title:'Guerre d\'Usure : La Russie S\'affaiblit', icon:'📉', subtitle:'Le bouclier de Moscou vacille',
    condition:(G,WS)=>WS.russiaUkraineWar && G.year>=2024 && !WS.seenRussiaWeak,
    onTrigger:(G,WS)=>{WS.seenRussiaWeak=true; return { body:`Après deux années de guerre d'attrition, la Russie peine à maintenir ses engagements internationaux. Son bouclier diplomatique à l'ONU pour l'Iran devient moins fiable. Washington en profite pour renforcer sa pression.`, effects:{nuclear_pressure:8, relations_russia:-5}, tone:'neg'};
    }
  },

  // Chine
  { id:'wev_china_taiwan', title:'Crise du Détroit de Taïwan', icon:'🇨🇳', subtitle:'Pékin teste sa force',
    condition:(G,WS)=>G.year>=2023 && !WS.seenTaiwanCrisis,
    onTrigger:(G,WS)=>{WS.seenTaiwanCrisis=true; WS.chinaTaiwanTension=true;
      return { body:`La Chine lance ses plus grandes manœuvres militaires autour de Taïwan depuis 1996. Washington déploie deux groupes aéronavals. La communauté internationale est absorbée par cette crise — l'Iran respire momentanément.`, effects:{nuclear_pressure:-10, relations_china:8, relations_usa:-5}, tone:'pos'};
    }
  },
  { id:'wev_china_belt_road', title:'Investissements Massifs Chinois', icon:'🛤️', subtitle:'La Route de la Soie s\'élargit',
    condition:(G,WS)=>G.relations.china>=50 && !WS.seenChiInvest && G.economy<55,
    onTrigger:(G,WS)=>{WS.seenChiInvest=true; return { body:`Pékin annonce 25 milliards de dollars d'investissements dans l'infrastructure iranienne sur 25 ans. Ports, chemins de fer, raffineries. Une transformation économique en marche — mais avec quels contreparties géopolitiques ?`, effects:{economy:12, relations_china:10}, tone:'pos'};
    }
  },

  // Arabie Saoudite / Région
  { id:'wev_saudi_iran_rapprochement', title:'Accord Irano-Saoudien à Pékin', icon:'🤝', subtitle:'Médiation de la Chine',
    condition:(G,WS)=>G.year>=2023 && G.relations.saudiArabia>-20 && !WS.seenSaudiRapp,
    onTrigger:(G,WS)=>{WS.seenSaudiRapp=true; return { body:`Dans un accord-surprise négocié par Pékin, l'Iran et l'Arabie Saoudite rétablissent leurs relations diplomatiques après 7 ans de rupture. Le Golfe Persique retrouve un fragile équilibre.`, effects:{relations_saudiArabia:25, nuclear_pressure:-8, stability:5, economy:5}, tone:'pos'};
    }
  },
  { id:'wev_opec_oil_cut', title:'Réduction de Production OPEP', icon:'🛢️', subtitle:'Le pétrole s\'envole',
    condition:(G,WS)=>!WS.seenOPECCut && G.year>=1990 && Math.random()<0.15,
    onTrigger:(G,WS)=>{WS.seenOPECCut=true; return { body:`L'OPEP+ annonce une réduction collective de 2 millions de barils par jour. Le brut franchit les 100$/baril. Pour l'Iran, même sous sanctions, des recettes pétrolières s'améliorent via des circuits parallèles.`, effects:{economy:10, nuclear_pressure:3}, tone:'pos'};
    }
  },
  { id:'wev_arab_spring', title:'Printemps Arabe', icon:'🌷', subtitle:'La rue arabe se soulève',
    condition:(G,WS)=>G.year>=2011 && G.year<=2013 && !WS.seenArabSpring,
    onTrigger:(G,WS)=>{WS.seenArabSpring=true; return { body:`L'Égypte, la Tunisie, la Libye, la Syrie — la région est en feu. Les régimes tombent un par un. Téhéran voit une opportunité de combler le vide, mais aussi un risque de contagion démocratique.`, effects:{stability:-5, relations_hezbollah:10, relations_saudiArabia:-10, popularity:-8}, tone:'neu'};
    }
  },

  // Nucléaire mondial
  { id:'wev_npt_crisis', title:'Crise du TNP', icon:'☢️', subtitle:'Le traité de non-prolifération menacé',
    condition:(G,WS)=>G.nuclear.program>=50 && !WS.seenNPTCrisis,
    onTrigger:(G,WS)=>{WS.seenNPTCrisis=true; return { body:`Une conférence d'urgence de l'AIEA consacrée à l'Iran se tient à Vienne. Le directeur général présente un rapport accablant sur les activités iraniennes à Natanz. Une résolution du Conseil de Sécurité est en préparation.`, effects:{nuclear_pressure:20, relations_europe:-10, legitimacy:-5}, tone:'danger'};
    }
  },
  { id:'wev_north_korea_nuke', title:'La Corée du Nord Teste une Bombe', icon:'💣', subtitle:'Un précédent dangereux',
    condition:(G,WS)=>G.year>=2006 && !WS.seenNKoreaTest,
    onTrigger:(G,WS)=>{WS.seenNKoreaTest=true; return { body:`Pyongyang fait exploser sa première arme nucléaire. La communauté internationale est en état de choc. Pour l'Iran, un précédent : si la Corée du Nord a pu, pourquoi pas l'Iran ? La pression internationale double.`, effects:{nuclear_pressure:12}, tone:'neg'};
    }
  },

  // Economie mondiale
  { id:'wev_2008_crash', title:'Crise Financière Mondiale', icon:'📉', subtitle:'Wall Street s\'effondre',
    condition:(G,WS)=>G.year>=2008 && G.year<=2009 && !WS.seen2008Crash,
    onTrigger:(G,WS)=>{WS.seen2008Crash=true; return { body:`La faillite de Lehman Brothers déclenche la pire crise financière depuis 1929. Le prix du pétrole s'effondre. Les économies occidentales se contractent — et ont moins de ressources pour la politique iranienne.`, effects:{economy:-8, nuclear_pressure:-5, relations_usa:5}, tone:'neg'};
    }
  },
  { id:'wev_covid_pandemic', title:'Pandémie Mondiale', icon:'🦠', subtitle:'Le monde s\'arrête',
    condition:(G,WS)=>G.year>=2020 && G.year<=2021 && !WS.seenCovid,
    onTrigger:(G,WS)=>{WS.seenCovid=true; return { body:`Un coronavirus balaye la planète. L'Iran est l'un des premiers pays sévèrement touchés. 100 000 morts, économie à l'arrêt, hôpitaux débordés. Mais le monde est distrait — la pression nucléaire baisse momentanément.`, effects:{economy:-12, stability:-8, nuclear_pressure:-8, popularity:-10, military:-3}, tone:'danger'};
    }
  },
];

// Statuts des relations internationales : qualité narrative
function getRelationStatus(key) {
  const rel = (G.relations && G.relations[key]) || 0;
  if(rel >= 60)  return {label:'Alliance', color:'#52b788', icon:'🤝'};
  if(rel >= 30)  return {label:'Amicale', color:'#74c476', icon:'👍'};
  if(rel >= 5)   return {label:'Neutre+', color:'#c9a84c', icon:'🤔'};
  if(rel >= -15) return {label:'Neutre', color:'#8a7a5a', icon:'😐'};
  if(rel >= -40) return {label:'Froide', color:'#e67e22', icon:'❄️'};
  if(rel >= -65) return {label:'Hostile', color:'#e74c3c', icon:'⚡'};
  return {label:'Guerre froide', color:'#c0392b', icon:'☠️'};
}

// Initialiser WorldState dans G
function initWorldState() {
  if(!G.worldState) {
    G.worldState = {
      seenUSElection:{}, seenIsraelElec:{},
      russiaUkraineWar:false, chinaTaiwanTension:false,
      usaHawk:false, israelHawk:false,
      seenEvents:{},
      oilPrice: 60 + Math.floor(Math.random()*20),
      globalTension: 40, // 0-100
    };
  }
  // Relations supplémentaires (désormais initialisées dans game.js — garde-fou pour sauvegardes anciennes)
  if(G.relations) {
    if(G.relations.iraq    === undefined) G.relations.iraq    = 0;
    if(G.relations.india   === undefined) G.relations.india   = 10;
    if(G.relations.turkey  === undefined) G.relations.turkey  = 0;
    if(G.relations.pakistan=== undefined) G.relations.pakistan= 5;
    if(G.relations.un      === undefined) G.relations.un      = 0;
  }
}

// Tick WorldState chaque tour
function tickWorldState() {
  initWorldState();
  const WS = G.worldState;

  // Fluctuation prix pétrole
  const priceDelta = (Math.random()-0.45)*5;
  WS.oilPrice = Math.max(20, Math.min(150, (WS.oilPrice||60) + priceDelta));
  // Répercussion économie
  if(WS.oilPrice > 90 && G.nuclear && !G.nuclear.sanctions) G.economy = clamp(G.economy+1);
  if(WS.oilPrice < 40) G.economy = clamp(G.economy-1);

  // Tension globale évolue
  if(WS.russiaUkraineWar) WS.globalTension = Math.min(100, WS.globalTension+1);
  if(G.nuclear && G.nuclear.program>70) WS.globalTension = Math.min(100, WS.globalTension+1);
  if(G.relations && G.relations.usa>20) WS.globalTension = Math.max(0, WS.globalTension-1);

  // Relations nouvelles pays évoluent
  if(G.relations) {
    // Inde : pragmatique, intéressée par le gaz iranien
    const indiaNat = G.path==='shah'?15 : G.path==='dem'?20 : G.path==='aya'?5 : 10;
    if(G.relations.india > indiaNat+10 && Math.random()<0.3) G.relations.india = clamp(G.relations.india-1,-100,100);
    if(G.relations.india < indiaNat-10 && Math.random()<0.3) G.relations.india = clamp(G.relations.india+1,-100,100);

    // Turquie : rivale régionale, mais commerçante
    const turkeyNat = G.path==='aya'?-10 : G.path==='shah'?10 : 5;
    if(Math.random()<0.2) G.relations.turkey = clamp(G.relations.turkey + (G.relations.turkey<turkeyNat?1:-1),-100,100);

    // Pakistan : sunnite, méfiant mais voisin inévitable
    const pakNat = G.path==='aya'?-5 : G.path==='com'?-15 : 5;
    if(Math.random()<0.2) G.relations.pakistan = clamp(G.relations.pakistan + (G.relations.pakistan<pakNat?1:-1),-100,100);
  }

  // Vérifier et déclencher world events
  checkAndFireWorldEvents();
}

function checkAndFireWorldEvents() {
  const WS = G.worldState;
  for(const wev of WORLD_EVENTS_DB) {
    if(WS.seenEvents[wev.id]) continue;
    try {
      if(!wev.condition(G, WS)) continue;
      WS.seenEvents[wev.id] = true;
      const result = wev.onTrigger(G, WS);
      if(!result) continue;
      // Apply effects
      if(result.effects) applyEffects(result.effects);
      // Queue as a popup
      const ev = {
        id: 'wev_'+wev.id,
        icon: wev.icon,
        title: wev.title,
        subtitle: wev.subtitle,
        body: result.body,
        urgent: result.tone==='danger',
        choices:[{
          text: 'Prendre note — surveiller la situation',
          eff:{},
          log: '🌍 '+wev.title+' — situation internationale modifiée.',
          type: result.tone||'neu'
        }]
      };
      setTimeout(()=>showEventPopup(ev), 300);
      break; // un seul à la fois
    } catch(e) {}
  }
}

// ============================================================
// 2. REFONTE DIPLOMATIE — Panel international enrichi
// ============================================================

// Overrider renderDiplomacyRelations pour afficher le nouveau panel
const _origRenderDiplomacyRelations = typeof renderDiplomacyRelations === 'function' ? renderDiplomacyRelations : null;

function renderDiplomacyRelations() {
  initWorldState();
  const el = document.getElementById('diplomacy-relations') || document.getElementById('diplomacy-relations-list');
  if(!el) { if(_origRenderDiplomacyRelations) _origRenderDiplomacyRelations(); return; }

  const COUNTRIES = [
    {key:'usa',         label:'États-Unis',    flag:'🇺🇸', region:'Occident'},
    {key:'europe',      label:'Europe',        flag:'🇪🇺', region:'Occident'},
    {key:'israel',      label:'Israël',        flag:'🇮🇱', region:'Moyen-Orient'},
    {key:'russia',      label:'Russie',        flag:'🇷🇺', region:'Eurasie'},
    {key:'china',       label:'Chine',         flag:'🇨🇳', region:'Eurasie'},
    {key:'saudiArabia', label:'Arabie Saoudite',flag:'🇸🇦', region:'Golfe'},
    {key:'iraq',        label:'Irak',          flag:'🇮🇶', region:'Moyen-Orient'},
    {key:'hezbollah',   label:'Hezbollah',     flag:'💣', region:'Levant'},
    {key:'india',       label:'Inde',          flag:'🇮🇳', region:'Asie'},
    {key:'turkey',      label:'Turquie',       flag:'🇹🇷', region:'Région'},
    {key:'pakistan',    label:'Pakistan',      flag:'🇵🇰', region:'Asie'},
    {key:'un',          label:'ONU',           flag:'🌐', region:'International'},
  ];

  const WS = G.worldState || {};
  const oilPrice = WS.oilPrice || 60;
  const globalTension = WS.globalTension || 40;
  const tensionColor = globalTension>70?'#e74c3c':globalTension>40?'#e67e22':'#52b788';

  // Contexte mondial
  let html = `<div style="margin-bottom:12px;padding:8px 10px;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.15);border-radius:3px">
    <div style="font-family:Cinzel,serif;font-size:9px;color:#8a7a5a;letter-spacing:2px;margin-bottom:6px">🌍 CONTEXTE INTERNATIONAL</div>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <div style="font-size:11px;color:#c9a84c">🛢️ Pétrole : <strong>${Math.round(oilPrice)}$/baril</strong></div>
      <div style="font-size:11px;color:${tensionColor}">⚡ Tension mondiale : <strong>${Math.round(globalTension)}/100</strong></div>
      ${WS.russiaUkraineWar ? '<div style="font-size:10px;color:#e74c3c">⚔️ Guerre Ukraine en cours</div>' : ''}
      ${WS.chinaTaiwanTension ? '<div style="font-size:10px;color:#e67e22">🇨🇳 Tension Taïwan</div>' : ''}
      ${WS.usaHawk ? '<div style="font-size:10px;color:#e74c3c">🦅 USA: administration dure</div>' : ''}
      ${WS.israelHawk ? '<div style="font-size:10px;color:#e74c3c">🇮🇱 Israël: ligne dure</div>' : ''}
    </div>
  </div>`;

  // Groupes régionaux
  const regions = {};
  COUNTRIES.forEach(c => {
    if(!regions[c.region]) regions[c.region] = [];
    regions[c.region].push(c);
  });

  for(const [region, countries] of Object.entries(regions)) {
    html += `<div style="font-family:Cinzel,serif;font-size:9px;color:#6a5a42;letter-spacing:1.5px;margin:10px 0 4px">${region.toUpperCase()}</div>`;
    for(const c of countries) {
      const rel = (G.relations && G.relations[c.key]) || 0;
      let cap = 100;
      try { cap = (getIdeologyCap(c.key)||{cap:100}).cap; } catch(e){}
      const pct = Math.round((rel+100)/200*100);
      const capPct = Math.round((cap+100)/200*100);
      const status = getRelationStatus(c.key);
      const atCap = rel >= cap - 3;
      const trend = getTrendIndicator(c.key);
      html += `<div style="margin-bottom:8px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px">
          <span style="font-size:12px">${c.flag} ${c.label} <span style="font-size:9px;color:${status.color}">${status.icon} ${status.label}</span></span>
          <span style="font-size:11px;color:${status.color}">${rel>0?'+':''}${rel}${atCap?' 🚫':''} <span style="font-size:9px;color:#7a6a52">/ ${cap}</span> ${trend}</span>
        </div>
        <div style="background:rgba(255,255,255,0.05);height:3px;border-radius:2px;position:relative">
          <div style="background:${status.color};height:100%;width:${pct}%;border-radius:2px;transition:width 0.3s"></div>
          <div style="position:absolute;top:-2px;width:1px;height:7px;background:rgba(201,168,76,0.4);left:${capPct}%"></div>
        </div>
      </div>`;
    }
  }

  // Actions diplomatiques rapides
  html += `<div style="margin-top:12px;font-family:Cinzel,serif;font-size:9px;color:#8a7a5a;letter-spacing:2px;margin-bottom:6px">DIPLOMATIE RAPIDE</div>`;
  html += buildQuickDiploActions();

  el.innerHTML = html;
}

function getTrendIndicator(key) {
  if(!G._prevRelations) return '';
  const prev = G._prevRelations[key]||0;
  const cur = (G.relations && G.relations[key])||0;
  const diff = cur-prev;
  if(diff>=3) return '<span style="color:#52b788;font-size:9px">▲</span>';
  if(diff<=-3) return '<span style="color:#e74c3c;font-size:9px">▼</span>';
  return '';
}

function buildQuickDiploActions() {
  // Actions diplomatiques contextuelles basées sur la situation
  const actions = [];
  const WS = G.worldState || {};

  if(G.relations && G.relations.usa > -80 && !G.nuclear.sanctions) {
    actions.push({label:'📞 Appel à Washington', cost:12, fn:'quickDiplo(\'usa\',\'call\')', note:'Dialogue informel'});
  }
  if(G.relations && G.relations.russia >= 30) {
    actions.push({label:'🛡️ Garanties russes ONU', cost:18, fn:'quickDiplo(\'russia\',\'veto\')', note:'Veto au Conseil'});
  }
  if(G.relations && G.relations.china >= 40) {
    actions.push({label:'🏭 Commande industrielle', cost:15, fn:'quickDiplo(\'china\',\'trade\')', note:'+économie'});
  }
  if(G.nuclear && G.nuclear.sanctions && (G.relations.europe||0)>-30) {
    actions.push({label:'🇪🇺 Lobbying UE', cost:20, fn:'quickDiplo(\'europe\',\'lobby\')', note:'Allègement sanctions'});
  }
  if(WS.russiaUkraineWar && G.completedFocuses.includes('mil_drone_force')) {
    actions.push({label:'🚁 Vente de drones RU', cost:0, fn:'quickDiplo(\'russia\',\'drones\')', note:'+15 Éco, +10 RU'});
  }
  if(!actions.length) return '<div style="font-size:10px;color:#5a4a32;font-style:italic">Aucune action disponible.</div>';

  return actions.map(a=>'<button onclick="'+a.fn+'" style="width:100%;text-align:left;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);color:#c9a84c;padding:5px 8px;margin-bottom:4px;cursor:pointer;font-size:11px;border-radius:2px" '+(G.pp<a.cost?'disabled style="opacity:0.4"':'')+'>'+
    a.label+' <span style="color:#7a6a52;float:right">'+(a.cost?a.cost+' PP':'')+' '+a.note+'</span>'+
  '</button>').join('');
}

window.quickDiplo = function(country, action) {
  // Anti-spam protection
  if(window._quickDiploBusy){
    console.log('[QUICK-DIPLO] Action bloquée - déjà en cours');
    return;
  }
  window._quickDiploBusy = true;
  setTimeout(()=>{ window._quickDiploBusy = false; }, 400);
  
  initWorldState();
  const WS = G.worldState;
  const costs = {call:12, veto:18, trade:15, lobby:20, drones:0};
  const cost = costs[action]||10;
  if(G.pp < cost) { showSimpleMessage('PP insuffisant','Il vous faut '+cost+' PP.'); return; }
  G.pp -= cost;
  G.diplomaCooldowns = G.diplomaCooldowns||{};
  const ck = country+'_quick_'+action;
  G.diplomaCooldowns[ck] = G.turn+4;

  const results = {
    usa_call: ()=>{ const g=6+Math.round(Math.random()*4); G.relations.usa=clamp(G.relations.usa+g,-100,100); G.nuclear.international_pressure=clamp(G.nuclear.international_pressure-5); addLog('📞 Appel Washington — +'+g+' USA, pression réduite.','info'); },
    russia_veto: ()=>{ G.relations.russia=clamp(G.relations.russia+8,-100,100); G.nuclear.international_pressure=clamp(G.nuclear.international_pressure-12); addLog('🛡️ Veto russe obtenu à l\'ONU. Résolution bloquée.','success'); },
    china_trade: ()=>{ G.relations.china=clamp(G.relations.china+8,-100,100); G.economy=clamp(G.economy+5); addLog('🏭 Contrat industriel sino-iranien signé.','success'); },
    europe_lobby: ()=>{ G.relations.europe=clamp(G.relations.europe+10,-100,100); G.nuclear.international_pressure=clamp(G.nuclear.international_pressure-8); addLog('🇪🇺 Lobbying européen — allègement partiel envisagé.','info'); },
    russia_drones: ()=>{ G.economy=clamp(G.economy+15); G.relations.russia=clamp(G.relations.russia+10,-100,100); G.relations.europe=clamp(G.relations.europe-15,-100,100); G.relations.usa=clamp(G.relations.usa-10,-100,100); addLog('🚁 Vente de drones à Moscou — +15 Éco, colère occidentale.','warn'); WS.seenDronesDeal=true; },
  };
  const k = country+'_'+action;
  if(results[k]) results[k]();
  renderAll();
};

// ============================================================
// 3. SYSTÈME DE UNES DE JOURNAUX — contextuelles et choisies
// ============================================================

const NEWSPAPER_TEMPLATES = {
  // Unes économiques
  eco_boom: {
    title:'LE TEMPS DE TÉHÉRAN', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'L\'Économie Iranienne Renoue Avec La Croissance',
    subhead:(G)=>`L'indice économique atteint ${G.economy} points. Le rial se stabilise.`,
    body:(G)=>`Les marchés de Téhéran affichent leur meilleur score depuis des années. Les investissements étrangers — notamment chinois et russes — reprennent. Le gouverneur de la Banque Centrale annonce que l'inflation est "sous contrôle".`,
    sidebar:(G)=>[`📈 Économie : ${G.economy}/100`, `💰 Pétrole : ${Math.round((G.worldState||{oilPrice:60}).oilPrice)}$/baril`, `📊 Inflation : ${G.inflation||20}%`],
    condition:(G)=>G.economy>=60,
    tone:'pos'
  },
  eco_crisis: {
    title:'KAYHAN', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'La Crise Économique S\'Approfondit',
    subhead:(G)=>`Chômage à ${G.unemployment||25}%. Les files devant les boulangeries s'allongent.`,
    body:(G)=>`Sous le poids des sanctions et de la mauvaise gestion, l'économie iranienne continue de se contracter. Les importations de médicaments sont désormais problématiques. Des syndicats d'enseignants et de travailleurs descendent dans la rue. Le ministre de l'Économie assure que "des mesures courageuses" seront prises.`,
    sidebar:(G)=>[`📉 Économie : ${G.economy}/100`, `❌ Chômage : ${G.unemployment||25}%`, `⚠️ Inflation : ${G.inflation||20}%`],
    condition:(G)=>G.economy<30,
    tone:'danger'
  },
  eco_sanctions: {
    title:'IRAN DAILY', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Les Sanctions Étranglent L\'Économie Nationale',
    subhead:(G)=>`Le rial perd 40% de sa valeur depuis les nouvelles mesures américaines.`,
    body:(G)=>`L'administration Biden a annoncé ce mois un renforcement des sanctions ciblant le secteur pétrolier. Les exportations de brut chutent à leur plus bas niveau depuis 2013. La Banque Centrale tente de stabiliser le rial sans succès. Des files d'attente devant les bureaux de change témoignent de la panique financière.`,
    sidebar:(G)=>[`💔 Sanctions actives`, `💵 Rial effondré`, `🛢️ Export pétrole bloqué`],
    condition:(G)=>G.nuclear && G.nuclear.sanctions && G.economy<50,
    tone:'danger'
  },
  eco_oil_high: {
    title:'TEHRAN TRIBUNE', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>`Le Pétrole à ${Math.round((G.worldState||{oilPrice:80}).oilPrice)}$ : L\'Iran Profite de la Manne`,
    subhead:(G)=>`Les recettes pétrolières permettent de renflouer les réserves de change.`,
    body:(G)=>`Avec le brut dépassant les ${Math.round((G.worldState||{oilPrice:80}).oilPrice)} dollars, les recettes pétrolières iraniennes — même réduites par les sanctions — remplissent à nouveau les caisses de l'État. Le gouvernement annonce une hausse des salaires des fonctionnaires et des subventions alimentaires maintenues pour un an.`,
    sidebar:(G)=>[`🛢️ Brut : ${Math.round((G.worldState||{}).oilPrice||70)}$`, `✅ Réserves : en hausse`, `👍 Popularité : +`],
    condition:(G)=>G.worldState && G.worldState.oilPrice>85,
    tone:'pos'
  },

  // Unes nucléaires
  nuke_progress: {
    title:'MEHR NEWS AGENCY', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Natanz : Des Milliers De Centrifugeuses Supplémentaires',
    subhead:(G)=>`L'enrichissement atteint ${G.nuclear.enrichment}%. L'AIEA demande des explications.`,
    body:(G)=>`Des images satellites révèlent l'installation de nouvelles cascades de centrifugeuses IR-6 à Natanz. Le taux d'enrichissement approche désormais les ${G.nuclear.enrichment}%, bien au-delà de ce que nécessite un programme civil. L'Agence Internationale de l'Énergie Atomique convoque une réunion d'urgence. Washington parle de "franchissement d'un seuil".`,
    sidebar:(G)=>[`☢️ Enrichissement : ${G.nuclear.enrichment}%`, `🔬 Programme : ${G.nuclear.program}/100`, `⚠️ Pression : ${G.nuclear.international_pressure||0}`],
    condition:(G)=>G.nuclear && G.nuclear.program>=40 && G.nuclear.enrichment>=20,
    tone:'neg'
  },
  nuke_deal: {
    title:'TEHRAN TIMES', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Accord Nucléaire : Les Négociations Reprennent à Vienne',
    subhead:(G)=>`L'Iran et le P5+1 se retrouvent pour une "nouvelle opportunité historique".`,
    body:(G)=>`Après des mois de stagnation, des diplomates iraniens et occidentaux ont repris les discussions à Vienne. L'Union Européenne joue les médiateurs. Téhéran demande la levée totale des sanctions avant toute concession sur son programme nucléaire. Washington exige l'inverse. L'issue reste incertaine.`,
    sidebar:(G)=>[`🇪🇺 Médiateur : UE`, `⚗️ Enjeu : enrichissement`, `📋 Durée : indéterminée`],
    condition:(G)=>G.nuclear && G.nuclear.international_pressure>=40 && (G.relations.europe||0)>-20,
    tone:'neu'
  },
  nuke_bomb: {
    title:'KAYHAN — ÉDITION SPÉCIALE', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'IRAN : PUISSANCE NUCLÉAIRE',
    subhead:(G)=>`Le Désert de Lout a tremblé. L'Iran a rejoint le club.`,
    body:(G)=>`Une détonation d'une puissance de 12 kilotonnes a été enregistrée ce matin dans la région du Désert de Lout. Aucun doute possible : l'Iran dispose désormais d'une arme nucléaire opérationnelle. Le monde retient son souffle. Téhéran jubile. Washington convoque son ambassadeur. Israël déclare l'état d'alerte maximum.`,
    sidebar:(G)=>[`☢️ BOMBE : CONFIRMÉE`, `💥 Puissance : ~12 kt`, `🌍 Réaction : mondiale`],
    condition:(G)=>G.nuclear && G.nuclear.warheads>=1,
    tone:'danger',
    urgent:true
  },

  // Unes politique intérieure
  pol_stability: {
    title:'IRAN NEWS WIRE', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Le Gouvernement Consolide Son Autorité',
    subhead:(G)=>`Stabilité à ${G.stability}. Le régime en position de force.`,
    body:(G)=>`Selon un sondage (officiel) du Centre Iranien de Recherches d'Opinion, 78% des Iraniens "soutiennent fermement la direction". Les factions politiques s'alignent derrière le pouvoir. Les observateurs étrangers notent une consolidation du régime sans précédent depuis ${G.year>2000?'des années':'la révolution'}.`,
    sidebar:(G)=>[`🏛️ Stabilité : ${G.stability}/100`, `📊 Légitimité : ${G.legitimacy}/100`, `👥 Popularité : ${G.popularity}/100`],
    condition:(G)=>G.stability>=65 && G.legitimacy>=60,
    tone:'pos'
  },
  pol_unrest: {
    title:'BBC PERSIAN (INTERDIT)', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Manifestations Dans Plusieurs Villes Iraniennes',
    subhead:(G)=>`La colère gronde. La stabilité à ${G.stability} inquiète le régime.`,
    body:(G)=>`Des milliers de manifestants ont envahi les rues de Téhéran, Ispahan, Mashhad et Tabriz. Les slogans s'en prennent directement au chef de l'État. Les forces de sécurité ont utilisé des gaz lacrymogènes dans plusieurs quartiers. Les réseaux sociaux, malgré la censure, diffusent des images troublantes. Le régime parle d'"agents étrangers".`,
    sidebar:(G)=>[`⚠️ Stabilité : ${G.stability}/100`, `😤 Popularité : ${G.popularity}/100`, `🚨 Risque coup : élevé`],
    condition:(G)=>G.stability<35,
    tone:'danger'
  },
  pol_election: {
    title:'SHARGH DAILY', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Élections Présidentielles : La Course est Lancée',
    subhead:(G)=>`Les candidats rivalisent de promesses. Qui gagnera la confiance du peuple ?`,
    body:(G)=>`À quelques semaines du scrutin présidentiel, les candidats multiplient les déclarations. Les réformistes promettent l'assouplissement des restrictions sociales. Les conservateurs jurent de "protéger les valeurs révolutionnaires". Les citoyens, eux, parlent surtout du prix du pain et du chômage à ${G.unemployment||25}%.`,
    sidebar:(G)=>[`🗳️ Vote : dans 30 jours`, `💬 Débat : économie`, `👤 Favori : indéterminé`],
    condition:(G)=>G.year%4===0 && G.month>=5 && G.month<=7,
    tone:'neu'
  },

  // Unes internationales
  int_usa_tension: {
    title:'AL JAZEERA EN FRANÇAIS', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Washington Hausse Le Ton Contre Téhéran',
    subhead:(G)=>`Les relations irano-américaines à leur plus bas depuis ${G.year>2018?'2018':'des décennies'}.`,
    body:(G)=>`Le Secrétaire d'État américain a qualifié l'Iran de "premier sponsor du terrorisme mondial" lors d'une conférence de presse. Deux groupes aéronavals américains naviguent dans le Golfe Persique. Le Pentagone dément préparer des frappes, mais les sources militaires évoquent "toutes les options sur la table". Téhéran répond par des menaces sur le Détroit d'Ormuz.`,
    sidebar:(G)=>[`🇺🇸 USA relations: ${G.relations.usa}`, `✈️ Porte-avions : 2 déployés`, `⚡ Risque de conflit : élevé`],
    condition:(G)=>G.relations.usa<-60,
    tone:'danger'
  },
  int_russia_ally: {
    title:'PRESS TV', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'L\'Axe Moscou-Téhéran : Une Alliance Renforcée',
    subhead:(G)=>`Iran et Russie tiennent des manœuvres militaires conjointes dans la mer Caspienne.`,
    body:(G)=>`Pour la troisième fois cette année, des navires de guerre iraniens et russes conduisent des exercices communs. Le communiqué conjoint évoque un "partenariat stratégique durable". Moscou promet des livraisons d'armes et un soutien diplomatique renforcé. L'Occident voit dans cet axe une menace pour l'ordre international.`,
    sidebar:(G)=>[`🇷🇺 Russie relations: ${G.relations.russia}`, `⚓ Flotte conjointe`, `🛡️ Axe de résistance actif`],
    condition:(G)=>G.relations.russia>=50,
    tone:'pos'
  },
  int_war_gaza: {
    title:'AL ARABIYA (PROSCRIT)', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Gaza En Flammes : L\'Iran Dans L\'Œil du Cyclone',
    subhead:(G)=>`Le Hamas, financé par Téhéran, affronte Tsahal. Les regards se tournent vers l'Iran.`,
    body:(G)=>`Alors que l'offensive israélienne sur Gaza entre dans sa ${G.year>=2024?'deuxième':'première'} année, le rôle de l'Iran comme parrain du Hamas est au centre des discussions. Washington accuse directement Téhéran d'avoir armé et entraîné le Hamas. L'Iran dément tout lien opérationnel, mais ses soutiens régionaux ne cachent pas leur jubilation.`,
    sidebar:(G)=>[`🔥 Conflit Gaza actif`, `💣 Hezbollah: ${G.relations.hezbollah}`, `⚠️ Risque d'escalade régionale`],
    condition:(G)=>G.year>=2023 && G.relations.hezbollah>=50,
    tone:'neg'
  },

  // Unes selon le chemin
  path_aya: {
    title:'KAYHAN', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Le Guide Suprême Appelle À L\'Unité Face Aux Ennemis',
    subhead:(G)=>`"L'axe de la résistance est invincible", déclare le Guide.`,
    body:(G)=>`Dans un discours prononcé devant des dizaines de milliers de fidèles à Téhéran, le Guide Suprême a appelé le peuple iranien à "rester ferme face au Grand et au Petit Satan". Les images de missiles Shahab défilaient en arrière-plan. Les Gardiens de la Révolution ont organisé des défilés dans cinq villes. Le soutien aux milices régionales alliées — Hezbollah, Houthis, milices irakiennes — a été réaffirmé.`,
    sidebar:(G)=>[`☪️ Religiosité : ${G.religiosity}/100`, `⚔️ Gardiens : mobilisés`, `💪 Factions rév. : ${G.factions&&G.factions.revolutionaries||0}/100`],
    condition:(G)=>G.path==='aya' || G.path==='paydari',
    tone:'neg'
  },
  path_shah: {
    title:'TEHRAN JOURNAL', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'L\'Iran Impérial Sur La Voie De La Modernité',
    subhead:(G)=>`La monarchie constitutionnelle séduit les investisseurs étrangers.`,
    body:(G)=>`Depuis la restauration de la monarchie, les capitaux étrangers affluent. Des entreprises américaines et européennes ont signé des contrats record. Le PIB par habitant a augmenté de 18% en deux ans. Le tourisme explose à Persépolis et Ispahan. Les partisans du Shah affirment : "C'est la preuve que nous avions raison."`,
    sidebar:(G)=>[`👑 Monarchie constitutionnelle`, `💶 IDE : record`, `🏛️ Légitimité : ${G.legitimacy}/100`],
    condition:(G)=>G.path==='shah' || G.path==='empire',
    tone:'pos'
  },
  path_dem: {
    title:'SHARGH DAILY', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'La Démocratie Iranienne : Un Modèle Pour La Région ?',
    subhead:(G)=>`Des observateurs internationaux saluent "l'expérience démocratique persane".`,
    body:(G)=>`Le parlement démocratiquement élu iranien tient sa première session plénière sans ingérence du Conseil des Gardiens. Des journalistes internationaux sont présents. L'ONU salue "un pas historique vers l'État de droit". Des voisins arabes observent avec un mélange d'espoir et d'inquiétude. "Si l'Iran peut le faire, pourquoi pas nous ?" titrait hier un journal jordanien.`,
    sidebar:(G)=>[`🗳️ Démocratie naissante`, `🌍 Relations : ${G.relations&&G.relations.europe||0} UE`, `📜 Légitimité : ${G.legitimacy}/100`],
    condition:(G)=>G.path==='dem' || G.path==='rep',
    tone:'pos'
  },
  path_com: {
    title:'TUDEH DAILY', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'La Révolution Prolétarienne Avance',
    subhead:(G)=>`Les travailleurs aux commandes. Les capitalistes dehors.`,
    body:(G)=>`Le Parti Tudeh annonce la nationalisation complète du secteur bancaire et le transfert de propriété des grandes entreprises aux comités ouvriers. Moscou félicite. Pékin adopte une "attitude d'observation bienveillante". Washington fulmine. L'Iran rouge trace sa voie — cahin-caha, mais avec détermination.`,
    sidebar:(G)=>[`☭ Chemin communiste`, `🏭 Industries : nationalisées`, `🤝 Russie : ${G.relations&&G.relations.russia||0}`],
    condition:(G)=>G.path==='com',
    tone:'neg'
  },

  // Unes militaires
  mil_war_israel: {
    title:'EDITION SPECIALE — FLASH', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'L\'IRAN ET ISRAËL EN GUERRE',
    subhead:(G)=>`Des missiles au-dessus de Tel Aviv. Des drones au-dessus de Téhéran.`,
    body:(G)=>`La guerre ouverte entre l'Iran et Israël a débuté ce matin à l'aube. Plus de 300 missiles balistiques ont été tirés depuis le territoire iranien. Israël a répondu en frappant plusieurs installations militaires iraniennes. Le bilan provisoire : plusieurs centaines de morts des deux côtés. Le monde retient son souffle. Les marchés s'effondrent. Le pétrole dépasse les 130 dollars.`,
    sidebar:(G)=>[`⚔️ GUERRE DÉCLARÉE`, `🚀 Missiles : lancés`, `💀 Victimes : +++ `],
    condition:(G)=>G.warWithIsrael || G.israelWar,
    tone:'danger',
    urgent:true
  },
  mil_strength: {
    title:'IRAN DEFENSE REVIEW', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Les IRGC Dévoilent Leurs Nouvelles Capacités Militaires',
    subhead:(G)=>`Missiles hypersoniques, drones furtifs : l'Iran innove.`,
    body:(G)=>`Lors d'un exercice baptisé "Puissance du Prophète", les Gardiens de la Révolution ont présenté pour la première fois des missiles hypersoniques et une nouvelle génération de drones furtifs. Les commandants américains et israéliens "étudient les images attentivement". La pression sur les budgets défense régionaux monte.`,
    sidebar:(G)=>[`💪 Militaire : ${G.military}/100`, `🚀 Arsenal : opérationnel`, `🛡️ Défense : renforcée`],
    condition:(G)=>G.military>=65,
    tone:'pos'
  },

  // Unes humanitaires / sociales
  soc_brain_drain: {
    title:'IRAN WIRE', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Exode Des Cerveaux : L\'Iran Saigne Ses Élites',
    subhead:(G)=>`300 000 diplômés ont quitté le pays cette année.`,
    body:(G)=>`Une étude de l'Université de Téhéran, malgré la censure, a fuité : l'Iran perd chaque année entre 150 000 et 300 000 de ses meilleurs diplômés au profit du Canada, de l'Australie et de l'Allemagne. Les médecins, ingénieurs et chercheurs fuient l'instabilité, les restrictions sociales, et le manque de perspectives. "C'est une hémorragie qui tue le pays lentement", déplore un économiste sous couvert d'anonymat.`,
    sidebar:(G)=>[`📉 Éducation : en déclin`, `✈️ Emigrés : +300k/an`, `💔 Capital humain perdu`],
    condition:(G)=>(G.religiosity||50)>60 && (G.economy||50)<50,
    tone:'neg'
  },
  soc_women: {
    title:'IRAN INDEPENDENT', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Les Femmes Au Centre Du Débat National',
    subhead:(G)=>`Entre émancipation et répression, un Iran à deux vitesses.`,
    body:(G)=>`Alors que des femmes iraniennes trustent les premières places dans les concours d'entrée aux grandes universités techniques, les restrictions légales sur leur liberté de mouvement et leur tenue sont renforcées. Cette contradiction déchire la société. Les jeunes femmes dans les villes disent vivre une "guerre quotidienne contre elles-mêmes". Le chef de la police religieuse annonce plus de contrôles.`,
    sidebar:(G)=>[`⚖️ Tension sociale`, `📚 Femmes : 55% des universités`, `🧕 Restrictions : renforcées`],
    condition:(G)=>(G.religiosity||50)>50 && (G.popularity||50)<60,
    tone:'neg'
  },

  // ─── Nouvelles unes post-frappe américaine ────────────────────────────
  post_usa_strike: {
    title:'LE MONDE — ÉDITION SPÉCIALE', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'L\'AMÉRIQUE A FRAPPÉ L\'IRAN',
    subhead:(G)=>`Des bombardiers B-2 ont rasé Natanz. Le monde sous le choc.`,
    body:(G)=>`Dans la nuit de ${['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'][new Date().getDay()]}, une frappe préventive américaine d'une ampleur sans précédent a détruit les installations nucléaires iraniennes. Le Président américain a qualifié l'opération de "défense préventive nécessaire". Téhéran brûle de rage. Les Gardiens de la Révolution sont en état d'alerte maximale. L'Iran, meurtri mais debout, choisit maintenant sa réponse.`,
    sidebar:(G)=>[`💥 Programme nucléaire : détruit`, `⚔️ Militaire : -40`, `🌍 Monde en état de choc`],
    condition:(G)=>G.postUSAIntervention===true,
    tone:'danger',
    urgent:true
  },
  post_usa_submit: {
    title:'LE FIGARO', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Iran : Le Protectorat Américain Commence',
    subhead:(G)=>`Téhéran signe les accords de Washington. Une ère nouvelle s\'ouvre.`,
    body:(G)=>`Après des jours de négociations intenses, l'Iran a signé les "Accords de Washington", acceptant une démilitarisation partielle et une surveillance internationale accrue de ses installations en échange d'une aide économique massive et de la levée des sanctions. Des conseillers américains arrivent à Téhéran. La rue est divisée : certains crient à la trahison, d'autres à la survie pragmatique.`,
    sidebar:(G)=>[`🤝 Accord signé`, `💰 Aide économique : +25`, `🇺🇸 Tutelle USA : active`],
    condition:(G)=>G.postUSAIntervention && G.postUSAInterventionChoice==='submit',
    tone:'neg'
  },
  post_usa_resist: {
    title:'KAYHAN — RÉSISTANCE', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Khamenei : "Nous Ne Nous Soumettrons Jamais"',
    subhead:(G)=>`Le Guide appelle au Jihad contre l\'occupant américain.`,
    body:(G)=>`Debout dans les ruines fumantes de Natanz, Khamenei a prononcé le discours le plus important de sa vie. "Ils ont détruit nos silos, mais notre âme est indestructible. Chaque caillou d'Iran sera une arme. Chaque enfant sera un soldat." Des millions d'Iraniens sont descendus dans la rue. La guérilla s'organise. Le monde observe, stupéfait, une nation refuser de mourir.`,
    sidebar:(G)=>[`✊ Résistance : totale`, `⚔️ Guérilla : en cours`, `🔥 Jihad national : déclaré`],
    condition:(G)=>G.postUSAIntervention && G.postUSAInterventionChoice==='resist',
    tone:'neg'
  },
  post_usa_russia: {
    title:'RT FRANCE', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Moscou et Pékin Bloquent Washington à l\'ONU',
    subhead:(G)=>`Double veto au Conseil de Sécurité. L\'Iran respire.`,
    body:(G)=>`Poutine et Xi Jinping ont exercé leur droit de veto conjoint pour bloquer la résolution américaine de "stabilisation post-conflit" en Iran. Dans une déclaration commune, ils ont dénoncé "un acte d'agression impérialiste". L'Iran a remercié ses alliés par un contrat gazier massif accordé à Moscou et une ouverture totale de son marché à Pékin. Un nouvel axe géopolitique se dessine.`,
    sidebar:(G)=>[`🤝 Veto Rus/Chine`, `🛡️ Iran protégé`, `🌍 Nouvel axe mondial`],
    condition:(G)=>G.postUSAIntervention && G.postUSAInterventionChoice==='russia_china',
    tone:'neu'
  },

  // ─── Unes militaires supplémentaires ─────────────────────────────────
  mil_drone_power: {
    title:'DEFENCE NEWS', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Iran : La Puissance Des Drones Dévoilée',
    subhead:(G)=>`Shahed, Mohajer, Arash : un arsenal qui change les règles.`,
    body:(G)=>`L'Iran a présenté lors d'un défilé militaire sa nouvelle génération de drones de combat. Le Shahed-238, propulsé par turbofan, peut voler à 900 km/h — deux fois plus vite que ses prédécesseurs. Des experts occidentaux sont "sévèrement préoccupés". La vente présumée de milliers d'unités à la Russie a confirmé l'Iran comme puissance drone mondiale. Le Pentagone demande des fonds d'urgence.`,
    sidebar:(G)=>[`🚁 Drones : flotte record`, `🛡️ Défense : renforcée`, `🌍 Exportations : actives`],
    condition:(G)=>G.completedFocuses&&G.completedFocuses.includes('mil_drone_force') && G.military>=50,
    tone:'pos'
  },
  mil_irgc_power: {
    title:'AL ARABIYA', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Les IRGC : Un État Dans l\'État',
    subhead:(G)=>`Les Gardiens de la Révolution contrôlent 40% de l\'économie.`,
    body:(G)=>`Un rapport de l'Institute for Strategic Studies révèle que les Gardiens de la Révolution islamique contrôlent désormais 40% de l'économie iranienne via leurs filiales et holdings. Banques, télécommunications, construction, pétrole : rien n'échappe aux IRGC. Leurs revenus extrabudgétaires dépassent de loin le budget officiel de la défense. Certains économistes parlent de "para-État".`,
    sidebar:(G)=>[`⚔️ IRGC : omnipotents`, `💰 40% économie`, `🔒 Contrôle : total`],
    condition:(G)=>(G.factions&&G.factions.revolutionaries>60) && (G.path==='aya'||G.path==='paydari'),
    tone:'neg'
  },

  // ─── Unes économiques supplémentaires ─────────────────────────────────
  eco_reconstruction: {
    title:'TEHRAN ECONOMIC REVIEW', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Plan de Reconstruction : 50 Milliards en 5 Ans',
    subhead:(G)=>`Le gouvernement annonce un programme massif d\'infrastructures.`,
    body:(G)=>`Le Parlement a voté à l'unanimité un plan de reconstruction nationale de 50 milliards de dollars sur 5 ans. Routes, hôpitaux, réseaux électriques, usines de dessalement : l'Iran entend moderniser ses infrastructures vieillissantes. Des contrats sont ouverts aux entreprises chinoises et russes, et — sous conditions — aux firmes européennes. L'opposition salue le plan mais doute du financement.`,
    sidebar:(G)=>[`🏗️ Investissements : massifs`, `💶 Budget : ${G.economy}/100`, `📈 Croissance : attendue`],
    condition:(G)=>G.economy>=55 && G.stability>=55,
    tone:'pos'
  },
  eco_hyperinflation: {
    title:'IRAN WIRE', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Hyperinflation : Le Rial Perd 60% en Un Mois',
    subhead:(G)=>`${G.inflation||80}% d\'inflation. La classe moyenne disparaît.`,
    body:(G)=>`Le rial iranien a atteint un nouveau plancher historique cette semaine : un dollar s'échange désormais contre plus de 600 000 rials. Les supermarchés affichent des prix qui changent deux fois par jour. Des familles autrefois de classe moyenne se retrouvent incapables d'acheter de la viande. La Banque Centrale a épuisé ses réserves de change. Des économistes évoquent "une catastrophe humanitaire silencieuse".`,
    sidebar:(G)=>[`📉 Rial : effondré`, `🛒 Prix : +${G.inflation||80}%`, `😰 Classe moyenne : détruite`],
    condition:(G)=>(G.inflation||20)>65,
    tone:'danger'
  },

  // ─── Unes politiques supplémentaires ─────────────────────────────────
  pol_coup_attempt: {
    title:'IRAN INTERNATIONAL (INTERDIT)', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Tentative de Coup d\'État Avortée',
    subhead:(G)=>`Des généraux en fuite. Mehrabad sous haute tension.`,
    body:(G)=>`Des sources confidentielles au sein de l'armée confirment qu'une tentative de renversement a eu lieu dans les premières heures de la matinée. Trois généraux — dont le commandant de la 1ère Division blindée — auraient mobilisé leurs unités avant d'être neutralisés par les Gardiens de la Révolution loyaux. Le gouvernement parle d'"agents provocateurs". La réalité est plus sombre : le régime est plus fragilisé qu'il ne l'admet.`,
    sidebar:(G)=>[`⚠️ Stabilité : ${G.stability}/100`, `⚔️ Armée : fracturée`, `🚨 Menace coup : réelle`],
    condition:(G)=>G.stability<45 && (G.factions&&G.factions.military<40),
    tone:'danger'
  },
  pol_paydari_rise: {
    title:'KAYHAN — ULTRANATIONALISTE', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Le Front Paydari Prend Le Contrôle',
    subhead:(G)=>`Mesbah Yazdi au sommet. L\'heure de la confrontation totale.`,
    body:(G)=>`L'accession du Grand Ayatollah Mesbah Yazdi à la tête du Front Paydari marque un tournant radical dans l'histoire de la République Islamique. Sa doctrine : la bombe nucléaire comme "obligation divine", l'isolement total de l'Occident, la terreur sacrée comme instrument de gouvernement. Ses partisans jubilent. Les réformistes, effarés, parlent de "l'Iran des fous". Le monde tremble.`,
    sidebar:(G)=>[`🐊 Paydari : au pouvoir`, `☢️ Bombe : obligation divine`, `🌍 Occident : ennemi absolu`],
    condition:(G)=>G.path==='paydari' && G.completedFocuses&&G.completedFocuses.includes('paydari_rise'),
    tone:'danger'
  },
  pol_shah_return: {
    title:'TEHRAN HERALD', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Retour de la Monarchie : L\'Iran Tourne La Page',
    subhead:(G)=>`La famille Pahlavi de retour au palais Niavaran.`,
    body:(G)=>`Pour la première fois depuis 1979, la famille Pahlavi foule le sol du palais Niavaran. Des milliers de Téhéranais ont convergé vers les grilles pour acclamer le retour de la monarchie constitutionnelle. Les rues de Téhéran ont retrouvé un air de fête. Les commerces ont sorti les portraits du Shah. Mais des cortèges de manifestants hostiles rappellent que l'Iran reste profondément divisé sur son avenir.`,
    sidebar:(G)=>[`👑 Monarchie : restaurée`, `🇮🇷 Iran : divisé`, `✨ Légitimité : ${G.legitimacy}/100`],
    condition:(G)=>(G.path==='shah'||G.path==='empire') && G.completedFocuses&&G.completedFocuses.includes('shah_return_shah'),
    tone:'pos',
    urgent:true
  },

  // ─── Unes internationales supplémentaires ────────────────────────────
  int_hezbollah_war: {
    title:'L\'ORIENT LE JOUR', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Beyrouth Sous Les Bombes : Hezbollah et Israël En Guerre',
    subhead:(G)=>`Le Liban, théâtre d'un conflit par procuration entre l'Iran et Israël.`,
    body:(G)=>`Après des mois de tensions, une guerre ouverte a éclaté entre le Hezbollah et Tsahal au Liban. Des milliers de roquettes arrosent le nord d'Israël. Des frappes israéliennes d'une précision chirurgicale déciment les dépôts d'armes à Beyrouth. L'Iran, discret en façade mais omniprésent dans les coulisses, ravitaille son allié. Le spectre d'un embrasement régional n'a jamais été aussi proche.`,
    sidebar:(G)=>[`💣 Guerre Liban : active`, `🔗 Hezbollah : ${G.relations.hezbollah||0}`, `⚡ Escalade : imminente`],
    condition:(G)=>G.relations.hezbollah>=60 && G.year>=2006 && G.relations.israel<-50,
    tone:'danger'
  },
  int_jcpoa_collapse: {
    title:'THE GUARDIAN', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'L\'Accord Nucléaire s\'Effondre : La Dernière Chance Perdue',
    subhead:(G)=>`Les négociations de Vienne échouent. L'Iran accélère.`,
    body:(G)=>`Après six rounds de négociations infructueux, les talks de Vienne sur la relance du JCPOA ont officiellement été suspendus sine die. L'Europe est consternée. Washington durcit les sanctions. Téhéran annonce l'installation de nouvelles cascades de centrifugeuses IR-6. La fenêtre diplomatique, déjà étroite, vient de se fermer. Les analystes évoquent "la dernière chance perdue avant le point de non-retour".`,
    sidebar:(G)=>[`❌ JCPOA : mort`, `☢️ Programme : accéléré`, `⏱️ Temps : compté`],
    condition:(G)=>G.nuclear&&G.nuclear.international_pressure>=60 && (G.relations.usa||0)<-20 && (G.relations.europe||0)<20,
    tone:'danger'
  },
  int_techno_iran: {
    title:'MIT TECHNOLOGY REVIEW', date:(G)=>`${['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'][G.month-1]} ${G.year}`,
    headline:(G)=>'Iran 2050 : La Silicon Valley Du Moyen-Orient ?',
    subhead:(G)=>`Téhéran comme hub tech mondial : le pari audacieux de la technocratie.`,
    body:(G)=>`Contre toute attente, Téhéran est devenu l'une des capitales tech les plus dynamiques du Moyen-Orient. Startups en IA, biotech, fintech : 2000 entreprises ont été créées en deux ans. Des ingénieurs iraniens de la diaspora reviennent en masse. Le gouvernement a instauré des "zones de liberté numérique" où les restrictions habituelles ne s'appliquent pas. Silicon Valley est à la fois inquiète et fascinée.`,
    sidebar:(G)=>[`⚙️ Tech : en plein essor`, `🏙️ Téhéran : hub mondial`, `🧠 Cerveaux : revenus`],
    condition:(G)=>G.path==='techno' && G.economy>=60,
    tone:'pos'
  },
};

// ── Entrées de journal supplémentaires (injectées dynamiquement) ──────────────
const EXTRA_LOG_ENTRIES = [
  // Post-frappe
  { cond:(G)=>G.postUSAIntervention && !G.extraLog_postStrike, text:'📰 Les journaux du monde entier titrent sur la frappe américaine. "L\'Iran après la bombe" — une nouvelle ère s\'ouvre.', type:'warn', flag:'extraLog_postStrike' },
  { cond:(G)=>G.postUSAIntervention && G.postUSAInterventionChoice==='resist' && !G.extraLog_jihadDeclared, text:'🔥 Radio Téhéran diffuse en boucle : "Le Grand Satan a frappé — mais l\'Iran se relèvera." Les bazars sont fermés, les rues désertes.', type:'danger', flag:'extraLog_jihadDeclared' },
  { cond:(G)=>G.postUSAIntervention && G.postUSAInterventionChoice==='submit' && !G.extraLog_submitLog, text:'🤝 Des soldats américains patrouillent pour la première fois à Téhéran depuis 1979. La ville est silencieuse, hébétée.', type:'info', flag:'extraLog_submitLog' },
  { cond:(G)=>G.postUSAIntervention && G.postUSAInterventionChoice==='negotiate' && !G.extraLog_negotiateLog, text:'⚖️ Moussavi s\'envole pour La Haye. La délégation iranienne négocie dans la dignité — et depuis une position de faiblesse.', type:'info', flag:'extraLog_negotiateLog' },
  { cond:(G)=>G.postUSAIntervention && G.postUSAInterventionChoice==='russia_china' && !G.extraLog_rcLog, text:'🧩 Pékin et Moscou ont posé leur veto. Pour la première fois, l\'Iran n\'est pas seul face à Washington.', type:'success', flag:'extraLog_rcLog' },
  // Nucléaire
  { cond:(G)=>G.nuclear&&G.nuclear.warheads>=1 && !G.extraLog_nuke1, text:'☢️ L\'Iran rejoint le club des puissances nucléaires. Le monde retient son souffle. Israël déclare l\'état d\'urgence maximale.', type:'danger', flag:'extraLog_nuke1' },
  { cond:(G)=>G.nuclear&&G.nuclear.international_pressure>=80 && !G.extraLog_nuke80, text:'⚠️ La pression nucléaire internationale atteint un niveau critique. Le Conseil de Sécurité est convoqué en session d\'urgence.', type:'warn', flag:'extraLog_nuke80' },
  { cond:(G)=>G.nuclear&&G.nuclear.international_pressure>=95 && !G.extraLog_nuke95, text:'🚨 ALERTE MAXIMALE : la frappe américaine est imminente selon les services de renseignement. Plus aucune fenêtre diplomatique.', type:'danger', flag:'extraLog_nuke95' },
  // Économie
  { cond:(G)=>(G.inflation||20)>70 && !G.extraLog_inflation70, text:'📉 L\'inflation dépasse les 70%. Des files d\'attente s\'allongent devant les boulangeries d\'État. Le rial s\'effondre.', type:'danger', flag:'extraLog_inflation70' },
  { cond:(G)=>G.economy>=75 && !G.extraLog_eco75, text:'📈 L\'économie iranienne dépasse les 75 points. Les investisseurs étrangers reviennent timidement. Un signal encourageant.', type:'success', flag:'extraLog_eco75' },
  { cond:(G)=>G.nuclear&&G.nuclear.sanctions && (G.sanctionTurns||0)>12 && !G.extraLog_sanct12, text:'🔒 Les sanctions durent depuis plus d\'un an. L\'économie informelle explose — trafics, contrebande, système D généralisé.', type:'warn', flag:'extraLog_sanct12' },
  // Politique
  { cond:(G)=>G.path==='paydari' && !G.extraLog_paydari, text:'🐊 Le Front Paydari a pris le pouvoir. L\'Iran entre dans sa phase la plus radicale. Le monde ferme ses ambassades.', type:'danger', flag:'extraLog_paydari' },
  { cond:(G)=>G.path==='empire' && !G.extraLog_empire, text:'🦅 L\'Empire de Pars est proclamé. Téhéran redevient capitale d\'un empire millénaire. Les voisins s\'inquiètent.', type:'warn', flag:'extraLog_empire' },
  { cond:(G)=>G.stability>=80 && G.legitimacy>=75 && !G.extraLog_stable80, text:'🏛️ L\'Iran atteint une stabilité remarquable. Les indicateurs sociaux sont au vert. Les observateurs internationaux sont impressionnés.', type:'success', flag:'extraLog_stable80' },
  { cond:(G)=>G.stability<25 && !G.extraLog_unstable25, text:'🚨 L\'Iran au bord du gouffre. Des généraux se réunissent en secret. La chute du régime n\'est plus une hypothèse d\'école.', type:'danger', flag:'extraLog_unstable25' },
  // Militaire
  { cond:(G)=>G.warWithIsrael && !G.extraLog_warIsrael, text:'⚔️ L\'Iran et Israël sont officiellement en guerre. Le Golfe Persique ferme ses routes maritimes. Le brut s\'envole à 130$.', type:'danger', flag:'extraLog_warIsrael' },
  { cond:(G)=>G.military>=80 && !G.extraLog_mil80, text:'💪 L\'arsenal militaire iranien atteint un niveau sans précédent. Les exercices "Puissance du Prophète" impressionnent — et inquiètent.', type:'pos', flag:'extraLog_mil80' },
  // Chemin
  { cond:(G)=>G.path==='shah' && G.completedFocuses&&G.completedFocuses.includes('shah_return_shah') && !G.extraLog_shahReturn, text:'👑 Le Shah est de retour. 45 ans après la révolution, la monarchie reprend ses droits. L\'histoire se répète — mais différemment.', type:'success', flag:'extraLog_shahReturn' },
  { cond:(G)=>G.path==='com' && G.completedFocuses&&G.completedFocuses.includes('com_soviets') && !G.extraLog_com, text:'☭ La révolution prolétarienne est irréversible. L\'Iran rouge étend son influence. Moscou félicite. Washington menace.', type:'warn', flag:'extraLog_com' },
];

function checkExtraLogs(){
  if(!G || !G.log) return;
  for(const entry of EXTRA_LOG_ENTRIES){
    try {
      if(entry.cond(G)){
        if(!G[entry.flag]){
          G[entry.flag]=true;
          addLog(entry.text, entry.type||'info');
        }
      }
    } catch(e){}
  }
}

// Choisir et afficher la bonne une selon contexte
function selectNewspaper() {
  const candidates = [];
  for(const [key, tmpl] of Object.entries(NEWSPAPER_TEMPLATES)) {
    try {
      if(tmpl.condition && tmpl.condition(G)) {
        // Priorité : urgent > danger > situation actuelle
        const priority = tmpl.urgent ? 3 : tmpl.tone==='danger' ? 2 : 1;
        candidates.push({key, tmpl, priority});
      }
    } catch(e) {}
  }
  if(!candidates.length) return null;
  // Trier par priorité, prendre le plus urgent, avec un peu d'aléatoire entre égaux
  candidates.sort((a,b)=>b.priority-a.priority);
  const topPriority = candidates[0].priority;
  const topGroup = candidates.filter(c=>c.priority===topPriority);
  return topGroup[Math.floor(Math.random()*topGroup.length)];
}

// Construire le HTML de la une
function buildNewspaper(entry) {
  if(!entry) return '';
  const {tmpl} = entry;
  let title, dateStr, headline, subhead, body, sidebar;
  try { title = tmpl.title; } catch(e){ title = 'TEHRAN PRESS'; }
  try { dateStr = tmpl.date(G); } catch(e){ dateStr = G.year; }
  try { headline = tmpl.headline(G); } catch(e){ headline = '...'; }
  try { subhead = tmpl.subhead(G); } catch(e){ subhead = ''; }
  try { body = tmpl.body(G); } catch(e){ body = ''; }
  try { sidebar = tmpl.sidebar(G); } catch(e){ sidebar = []; }

  const toneColor = {pos:'#52b788', neg:'#e67e22', danger:'#e74c3c', neu:'#c9a84c'}[tmpl.tone||'neu'];

  return `
<div id="newspaper-popup" style="
  position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:999990;
  display:flex;align-items:center;justify-content:center;padding:20px;
  animation:fadeIn 0.3s ease
">
<div style="
  max-width:520px;width:100%;
  background:#f5f0e8;color:#1a1208;
  border:3px solid ${toneColor};
  font-family:'Crimson Pro',Georgia,serif;
  box-shadow:0 0 60px rgba(0,0,0,0.8),0 0 20px ${toneColor}40;
  overflow:hidden;position:relative;
  animation:slideUp 0.3s ease
">
  <!-- Bandeau couleur -->
  <div style="height:5px;background:${toneColor}"></div>
  
  <!-- En-tête journal -->
  <div style="padding:12px 16px 8px;border-bottom:2px solid #1a1208;text-align:center;background:#f5f0e8">
    <div style="font-family:'Cinzel',serif;font-size:22px;font-weight:900;letter-spacing:4px;color:#1a1208">${title}</div>
    <div style="display:flex;justify-content:space-between;font-size:11px;color:#5a4a32;margin-top:4px">
      <span>ÉDITION QUOTIDIENNE</span>
      <span>${dateStr} • Tour ${G.turn}</span>
      <span>PRIX : 2 000 RIALS</span>
    </div>
  </div>

  <!-- Filet décoratif -->
  <div style="height:3px;background:repeating-linear-gradient(90deg,#1a1208 0,#1a1208 8px,transparent 8px,transparent 12px)"></div>

  <!-- Contenu principal -->
  <div style="padding:14px 16px;display:flex;gap:12px">
    <!-- Corps article -->
    <div style="flex:1">
      <div style="font-family:'Cinzel',serif;font-size:17px;font-weight:700;line-height:1.2;color:#1a1208;margin-bottom:6px;border-bottom:1px solid #8a7a5a;padding-bottom:6px">
        ${headline}
      </div>
      <div style="font-size:13px;font-style:italic;color:#5a4a32;margin-bottom:8px">${subhead}</div>
      <div style="font-size:12px;line-height:1.6;color:#2a1a08;column-count:2;column-gap:10px;text-align:justify">${body}</div>
    </div>
    
    <!-- Encadré stats -->
    <div style="width:110px;flex-shrink:0;border-left:1px solid #8a7a5a;padding-left:10px">
      <div style="font-family:'Cinzel',serif;font-size:9px;letter-spacing:1px;color:#5a4a32;margin-bottom:6px">EN BREF</div>
      ${sidebar.map(s=>`<div style="font-size:11px;color:#2a1a08;margin-bottom:5px;padding-bottom:5px;border-bottom:1px dotted #c9a84c">${s}</div>`).join('')}
    </div>
  </div>

  <!-- Boutons choices -->
  <div style="padding:0 16px 14px;display:flex;flex-direction:column;gap:6px" id="newspaper-choices"></div>

  <!-- Bas de page -->
  <div style="padding:6px 16px;background:#e8e0d0;border-top:1px solid #8a7a5a;font-size:10px;color:#5a4a32;display:flex;justify-content:space-between">
    <span>© Presse Iranienne Officielle — Toute reproduction interdite</span>
    <span style="cursor:pointer;color:#5a4a32" onclick="closeNewspaper()">✕ Fermer</span>
  </div>
</div>
</div>`;
}

window.closeNewspaper = function() {
  const el = document.getElementById('newspaper-popup');
  if(el) el.remove();
};

// Afficher une une contextuelle après un focus ou un événement
function showContextualNewspaper(forceKey) {
  // Anti-spam protection
  if(window._newspaperBusy){
    console.log('[NEWSPAPER] Action bloquée - déjà en cours');
    return;
  }
  window._newspaperBusy = true;
  setTimeout(()=>{ window._newspaperBusy = false; }, 500);
  
  // Ne pas empiler avec d'autres popups
  if(document.querySelector('.popup-box') && !forceKey) return;
  if(document.getElementById('newspaper-popup')) return;

  let entry;
  if(forceKey && NEWSPAPER_TEMPLATES[forceKey]) {
    entry = {key:forceKey, tmpl:NEWSPAPER_TEMPLATES[forceKey]};
  } else {
    entry = selectNewspaper();
  }
  if(!entry) return;

  const html = buildNewspaper(entry);
  if(!html) return;

  document.body.insertAdjacentHTML('beforeend', html);

  // Ajouter les choix contextuels
  buildNewspaperChoices(entry);
}

function buildNewspaperChoices(entry) {
  const cont = document.getElementById('newspaper-choices');
  if(!cont) return;
  const {tmpl} = entry;
  const tone = tmpl.tone||'neu';

  // Choix selon la situation
  const choices = [];

  if(tone==='danger') {
    if(G.nuclear && G.nuclear.sanctions) {
      choices.push({ text:'Proposer des négociations', eff:{nuclear_pressure:-5,relations_europe:8,relations_usa:5}, log:'Vous proposez des négociations. La presse internationale est attentive.', type:'pos' });
    }
    choices.push({ text:'Rhetoric dure — "Pas de capitulation"', eff:{popularity:10,factions_revolutionaries:10,relations_usa:-10,relations_europe:-5}, log:'Discours incendiaire. Vos partisans applaudissent. L\'Occident condamne.', type:'neg' });
    choices.push({ text:'Hausser les épaules — les journaux mentent', eff:{}, log:'Vous ignorez l\'article. La situation ne change pas.', type:'neu' });
  } else if(tone==='pos') {
    choices.push({ text:'Capitaliser — discours national', eff:{popularity:8,legitimacy:5,pp:5}, log:'Vous transformez la bonne nouvelle en capital politique.', type:'pos' });
    choices.push({ text:'Conférence de presse internationale', eff:{legitimacy:10,relations_europe:8,relations_usa:5}, log:'Le monde voit un Iran en position de force.', type:'pos' });
    choices.push({ text:'Rester discret — ne pas provoquer', eff:{stability:3}, log:'Prudence diplomatique.', type:'neu' });
  } else {
    choices.push({ text:'Prendre note et passer au suivant', eff:{}, log:'Vous lisez le journal et continuez.', type:'neu' });
    if(G.pp>=10) {
      choices.push({ text:'Répondre officiellement (10 PP)', eff:{legitimacy:5,pp:-10}, log:'Communiqué officiel publié.', type:'pos' });
    }
  }

  choices.forEach((c,i)=>{
    const btn = document.createElement('button');
    btn.style.cssText = `
      width:100%;text-align:left;background:#e8e0d0;border:1px solid #8a7a5a;
      color:#1a1208;padding:8px 10px;cursor:pointer;font-size:12px;
      font-family:'Crimson Pro',Georgia,serif;border-radius:2px;
    `;
    const effTexts = Object.entries(c.eff||{}).map(([k,v])=>{
      if(!v||typeof v!=='number') return '';
      const key = k.replace('relations_','').replace('nuclear_','nuc.').replace('factions_','');
      return `<span style="color:${v>0?'#2a7a4a':'#8a2a1a'};font-size:11px">${v>0?'+':''}${v} ${key}</span>`;
    }).filter(Boolean).join(' ');

    btn.innerHTML = `<span style="color:#5a4a32;margin-right:6px">${i+1}.</span>${c.text}${effTexts?`<div style="margin-top:2px">${effTexts}</div>`:''}`;
    btn.addEventListener('click', ()=>{
      if(c.eff) applyEffects(c.eff);
      if(c.log) addLog('📰 '+c.log, c.type||'info');
      closeNewspaper();
      renderAll();
    });
    cont.appendChild(btn);
  });
}

// ============================================================
// 4. HOOK — Intégrer tout dans le cycle de jeu
// ============================================================

// Sauvegarder les relations du tour précédent pour les tendances
const _origNextTurnBase = typeof _doNextTurn === 'function' ? _doNextTurn : null;

// Hook sur _doNextTurn
(function hookGameLoop() {
  if(typeof _doNextTurn !== 'function') {
    setTimeout(hookGameLoop, 500);
    return;
  }
  const _orig = _doNextTurn;
  window._doNextTurn = function() {
    // Sauvegarder relations avant
    if(G && G.relations) {
      G._prevRelations = Object.assign({}, G.relations);
    }
    // Appel original
    _orig.apply(this, arguments);
    // Système international
    try { initWorldState(); tickWorldState(); } catch(e) { console.warn('WorldState error:', e); }
    // Journaux contextuels supplémentaires
    try { checkExtraLogs(); } catch(e) {}
    // Afficher une une tous les 3-5 tours si pas de popup en cours
    if(G && G.turn && G.turn % 3 === 0) {
      setTimeout(()=>{
        try { if(!document.querySelector('.popup-box') && !document.getElementById('newspaper-popup')) showContextualNewspaper(); } catch(e){}
      }, 1500);
    }
  };
  console.log('[Extension] Game loop hooked successfully');
})();

// Hook sur resolveChoice pour déclencher une une après un choix important
(function hookResolveChoice() {
  if(typeof resolveChoice !== 'function') { setTimeout(hookResolveChoice, 500); return; }
  const _orig = resolveChoice;
  window.resolveChoice = function(idx, ev) {
    _orig.apply(this, arguments);
    // Afficher une une 2s après un event important si pas de popup
    if(ev && ev.urgent) {
      setTimeout(()=>{
        try { if(!document.querySelector('.popup-box') && !document.getElementById('newspaper-popup')) showContextualNewspaper(); }catch(e){}
      }, 2000);
    }
  };
})();

// Bouton "Lire le journal" dans la barre du haut ou comme action
function injectNewspaperButton() {
  // Chercher la barre top-bar ou un conteneur approprié
  const topBar = document.querySelector('#top-bar, .top-bar, [id*="top"]');
  if(!topBar || document.getElementById('newspaper-btn')) return;
  const btn = document.createElement('button');
  btn.id = 'newspaper-btn';
  btn.style.cssText = `
    background:rgba(201,168,76,0.1);border:1px solid rgba(201,168,76,0.4);
    color:#c9a84c;font-size:11px;padding:3px 8px;cursor:pointer;
    font-family:'Cinzel',serif;letter-spacing:1px;border-radius:2px;
    margin-left:8px;vertical-align:middle;
  `;
  btn.textContent = '📰 JOURNAL';
  btn.title = 'Lire la une du jour';
  btn.addEventListener('click', ()=>showContextualNewspaper());
  topBar.appendChild(btn);
}

// Ajouter action "Lire le journal" dans les actions diplomatiques
function injectJournalDiploAction() {
  const ab = document.getElementById('action-buttons-tab') || document.getElementById('action-buttons');
  if(!ab || document.getElementById('journal-action-btn')) return;
  const btn = document.createElement('button');
  btn.id = 'journal-action-btn';
  btn.className = 'action-btn';
  btn.innerHTML = '<span class="ab-icon">📰</span><span style="flex:1">Lire la presse internationale<br><span style="font-size:10px;color:#7a6a52">Unes contextuelles — gratuit</span></span>';
  btn.style.cssText = 'border-color:rgba(201,168,76,0.3);margin-top:8px;';
  btn.addEventListener('click', ()=>showContextualNewspaper());
  ab.appendChild(btn);
}

// Surcharger renderActions pour ajouter le bouton journal
const _origRenderActions = typeof renderActions === 'function' ? renderActions : null;
(function hookRenderActions(){
  if(typeof renderActions !== 'function'){ setTimeout(hookRenderActions,500); return; }
  const _orig = renderActions;
  window.renderActions = function(){
    _orig.apply(this,arguments);
    try { injectJournalDiploAction(); } catch(e){}
  };
})();

// Ajouter des styles CSS pour les animations
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
  @keyframes slideUp { from { transform:translateY(20px);opacity:0 } to { transform:translateY(0);opacity:1 } }
  #newspaper-popup button:hover { background:#ddd5c0 !important; }
`;
document.head.appendChild(styleSheet);

// Init au chargement
(function initExtension(){
  if(typeof G === 'undefined' || !G || !G.turn){ setTimeout(initExtension, 1000); return; }
  try { initWorldState(); } catch(e){}
  try { injectNewspaperButton(); } catch(e){}
  console.log('[Extension Iran] Module chargé : unes, système international, diplomatie enrichie');
})();

// Exposer pour debug
window.EXT = { showNewspaper: showContextualNewspaper, worldState: ()=>G.worldState, tickWorld: tickWorldState };

// ============================================================
// 5. CARTE MONDIALE INTERACTIVE — Onglet Diplomatie
// Carte SVG scrollable/zoomable centrée sur l'Iran
// Régions colorées selon relations, conquêtes, contexte année
// ============================================================

(function() {

// ── Données géographiques simplifiées (polygones SVG monde) ──────────────────
// Projection équirectangulaire : lon/lat → x/y dans viewBox 1000x500
function ll(lon, lat) {
  return [(lon + 180) / 360 * 1000, (90 - lat) / 180 * 500];
}
function pts(coords) {
  return coords.map(([lon,lat]) => ll(lon,lat).join(',')).join(' ');
}

// Régions principales avec leurs coordonnées et clés de relation
const MAP_REGIONS = [
  // ── Moyen-Orient / Zone de focus ─────────────────────────────────────────
  { id:'iran', label:'Iran', key:null, isIran:true,
    coords:[[-61.19,36.56],[-62.38,35.74],[-62.97,35.40],[-60.58,34.26],[-61.68,33.12],[-60.81,31.38],[-60.07,29.83],[-57.79,29.84],[-57.40,29.25],[-55.38,27.01],[-55.00,26.00],[-53.92,26.16],[-53.10,26.81],[-50.12,26.10],[-49.57,25.56],[-48.00,25.50],[-48.02,26.00],[-46.50,26.50],[-46.00,27.18],[-44.03,28.67],[-42.59,31.08],[-44.04,33.98],[-45.97,35.80],[-47.48,37.92],[-44.99,39.43],[-44.79,37.55],[-46.18,38.84],[-47.59,38.00],[-46.62,37.38],[-47.53,36.49],[-45.44,36.46],[-44.30,37.07],[-44.55,38.54],[-44.05,39.25],[-44.88,40.27],[-46.22,41.20],[-47.89,41.21],[-48.68,41.81],[-50.17,41.84],[-53.92,41.73],[-53.63,43.25],[-53.93,43.97],[-52.55,44.40],[-50.86,44.48],[-52.43,45.12],[-51.55,46.55],[-54.20,47.37],[-55.27,48.67],[-57.83,48.64],[-57.75,48.00],[-61.19,36.56]]
    // Utiliser forme simplifiée Iran
  },
];

// Formes SVG simplifiées pour les pays clés (approximations)
const COUNTRY_PATHS = {
  // Iran (approximatif, centré autour de ~53E, 33N)
  iran: 'M 580 205 L 595 215 L 605 220 L 615 230 L 625 235 L 630 245 L 620 255 L 615 265 L 610 275 L 600 280 L 590 285 L 580 290 L 570 295 L 560 295 L 555 285 L 550 275 L 545 265 L 550 255 L 545 245 L 550 235 L 555 225 L 565 215 Z',
  // Iraq
  iraq: 'M 543 230 L 555 225 L 550 235 L 545 245 L 550 255 L 545 265 L 535 270 L 525 265 L 520 255 L 520 245 L 525 235 L 535 230 Z',
  // Arabie Saoudite
  saudi: 'M 530 275 L 545 265 L 550 275 L 555 285 L 550 295 L 555 305 L 550 315 L 540 320 L 530 320 L 520 315 L 515 305 L 515 295 L 520 285 L 525 278 Z',
  // Israel/Palestine
  israel: 'M 520 250 L 525 245 L 530 248 L 530 255 L 527 260 L 522 258 Z',
  // Russie (très simplifié)
  russia: 'M 520 70 L 600 65 L 680 70 L 760 75 L 820 80 L 850 90 L 840 110 L 800 120 L 750 125 L 700 120 L 650 115 L 600 110 L 550 105 L 510 100 L 505 85 Z',
  // Chine
  china: 'M 720 170 L 760 160 L 810 155 L 840 165 L 850 180 L 840 200 L 820 210 L 790 215 L 760 210 L 740 200 L 725 190 Z',
  // Europe (très simplifié)
  europe: 'M 450 90 L 510 85 L 520 100 L 515 120 L 500 135 L 480 140 L 460 135 L 445 120 L 440 105 Z',
  // USA
  usa: 'M 80 140 L 180 130 L 280 135 L 320 145 L 330 165 L 310 180 L 260 185 L 200 180 L 140 175 L 90 165 L 75 155 Z',
  // Liban/Hezbollah
  lebanon: 'M 518 242 L 522 240 L 524 245 L 521 248 L 518 246 Z',
  // Syrie
  syria: 'M 520 230 L 535 225 L 545 228 L 543 238 L 535 240 L 522 238 Z',
  // Yemen
  yemen: 'M 530 295 L 545 290 L 555 295 L 560 305 L 555 315 L 545 318 L 535 315 L 528 308 Z',
  // Turquie
  turkey: 'M 515 175 L 545 170 L 570 172 L 575 182 L 565 190 L 545 192 L 520 188 L 510 182 Z',
  // Pakistan
  pakistan: 'M 615 230 L 640 220 L 660 225 L 665 240 L 655 252 L 635 255 L 618 248 Z',
  // Afghanistan
  afghanistan: 'M 610 210 L 635 205 L 645 215 L 640 225 L 625 228 L 612 222 Z',
  // UAE/Gulf
  gulf: 'M 574 277 L 580 272 L 587 275 L 587 282 L 580 285 L 573 282 Z',
  // Égypte
  egypt: 'M 500 255 L 515 250 L 520 260 L 518 275 L 510 280 L 500 278 L 495 268 Z',
};

// Associations : clé de relation → ids de pays
const KEY_TO_REGIONS = {
  usa:         ['usa'],
  russia:      ['russia'],
  china:       ['china'],
  europe:      ['europe'],
  israel:      ['israel'],
  saudiArabia: ['saudi'],
  hezbollah:   ['lebanon'],
  iraq:        ['iraq'],
  // Secondaires
  syria:       ['syria'],
  yemen:       ['yemen'],
  turkey:      ['turkey'],
  pakistan:    ['pakistan'],
  afghanistan: ['afghanistan'],
};

// Étiquettes de pays avec position
const LABELS = [
  { id:'iran',        x:588, y:258, text:'IRAN',         size:11, bold:true },
  { id:'iraq',        x:534, y:252, text:'IRAK',         size:8  },
  { id:'saudi',       x:536, y:298, text:'ARABIE S.',    size:7  },
  { id:'israel',      x:524, y:252, text:'ISR',          size:7  },
  { id:'russia',      x:660, y:97,  text:'RUSSIE',       size:9  },
  { id:'china',       x:783, y:188, text:'CHINE',        size:9  },
  { id:'europe',      x:478, y:115, text:'EUROPE',       size:8  },
  { id:'usa',         x:200, y:157, text:'ÉTATS-UNIS',   size:9  },
  { id:'lebanon',     x:520, y:243, text:'LB',           size:6  },
  { id:'syria',       x:530, y:233, text:'SYR',          size:7  },
  { id:'yemen',       x:540, y:307, text:'YÉMEN',        size:7  },
  { id:'turkey',      x:540, y:181, text:'TURQUIE',      size:7  },
  { id:'pakistan',    x:638, y:237, text:'PAKISTAN',     size:7  },
  { id:'afghanistan', x:625, y:217, text:'AFG.',         size:7  },
  { id:'gulf',        x:579, y:279, text:'EAU',          size:6  },
  { id:'egypt',       x:506, y:265, text:'ÉGYPTE',       size:7  },
];

// ── Couleurs selon relation ───────────────────────────────────────────────────
function relColor(rel, alpha) {
  const a = alpha||0.75;
  if (rel === null) return `rgba(100,90,70,${a})`; // neutre/inconnu
  if (rel >= 60)  return `rgba(40,160,90,${a})`;   // allié fort
  if (rel >= 30)  return `rgba(80,190,120,${a})`;  // allié
  if (rel >= 5)   return `rgba(160,200,100,${a})`; // ami
  if (rel >= -10) return `rgba(200,168,70,${a})`;  // neutre
  if (rel >= -30) return `rgba(220,130,40,${a})`;  // froid
  if (rel >= -60) return `rgba(210,80,40,${a})`;   // hostile
  return `rgba(190,30,30,${a})`;                    // ennemi
}

function conquestColor(type) {
  switch(type) {
    case 'satellite':  return 'rgba(80,180,255,0.8)';
    case 'war':        return 'rgba(220,50,50,0.85)';
    case 'proxy':      return 'rgba(160,60,200,0.75)';
    case 'alliance':   return 'rgba(40,200,120,0.8)';
    case 'influence':  return 'rgba(120,200,80,0.7)';
    default:           return null;
  }
}

// ── Événements historiques contextuels par année ──────────────────────────────
function getYearContext(year) {
  if (year < 1980) return { era:'Révolution', label:'L\'Empire du Shah (avant 1979)', icon:'👑', color:'#9b59b6' };
  if (year < 1989) return { era:'Guerre Iran-Irak', label:'Guerre avec l\'Irak 1980-88', icon:'⚔️', color:'#e74c3c' };
  if (year < 1997) return { era:'Reconstruction', label:'Reconstruction post-guerre', icon:'🏗️', color:'#e67e22' };
  if (year < 2003) return { era:'Khatami', label:'Réformes & Dialogue', icon:'🕊️', color:'#3498db' };
  if (year < 2009) return { era:'Ahmadinejad', label:'Confrontation nucléaire', icon:'☢️', color:'#e74c3c' };
  if (year < 2013) return { era:'Sanctions', label:'Pression internationale', icon:'📉', color:'#95a5a6' };
  if (year < 2016) return { era:'JCPOA', label:'Accord nucléaire', icon:'🤝', color:'#2ecc71' };
  if (year < 2019) return { era:'Trump', label:'Retrait américain du JCPOA', icon:'💥', color:'#e74c3c' };
  if (year < 2022) return { era:'Pression Max', label:'Sanctions maximales USA', icon:'🔒', color:'#95a5a6' };
  if (year < 2024) return { era:'Post-Mahsa', label:'Révolte populaire', icon:'✊', color:'#9b59b6' };
  return { era:'Aujourd\'hui', label:'Crise régionale ouverte', icon:'🔥', color:'#e74c3c' };
}

// ── Conquêtes/Influences selon les focuses accomplis ──────────────────────────
function getConquestOverlays() {
  if (typeof G === 'undefined' || !G || !G.completedFocuses) return [];
  const cf = G.completedFocuses;
  const overlays = [];

  // Iraq satellite
  if (cf.includes('war_karbala_operation')) {
    overlays.push({ region:'iraq', type:'satellite', label:'État satellite', icon:'🇮🇷' });
  } else if (cf.includes('war_iraq_influence')) {
    overlays.push({ region:'iraq', type:'influence', label:'Zone d\'influence', icon:'🕌' });
  }
  // Syrie
  if (cf.includes('war_syria_intervention')) {
    overlays.push({ region:'syria', type:'proxy', label:'Intervention CGRI', icon:'⚔️' });
  }
  // Liban/Hezbollah
  if (cf.includes('war_lebanon_front')) {
    overlays.push({ region:'lebanon', type:'war', label:'Front ouvert', icon:'💣' });
  }
  // Yemen
  if (cf.includes('war_yemen_houthis')) {
    overlays.push({ region:'yemen', type:'proxy', label:'Front Houthis', icon:'🚀' });
  }
  // Guerre Arabie Saoudite
  if (cf.includes('war_saudi_war')) {
    overlays.push({ region:'saudi', type:'war', label:'Guerre en cours', icon:'🔥' });
  }
  // Guerre Israël
  if (cf.includes('war_attack_israel') || cf.includes('war_lebanon_front')) {
    overlays.push({ region:'israel', type:'war', label:'Conflit ouvert', icon:'💥' });
  }
  // Alliance Israël (Shah)
  if (cf.includes('war_israel_alliance')) {
    overlays.push({ region:'israel', type:'alliance', label:'Alliance secrète', icon:'🤝' });
  }
  // Détroit d'Ormuz
  if (cf.includes('war_strait_close')) {
    overlays.push({ region:'gulf', type:'war', label:'Détroit fermé', icon:'⚓' });
  } else if (cf.includes('war_gulf_mines')) {
    overlays.push({ region:'gulf', type:'war', label:'Mines navales', icon:'💣' });
  }
  // Contrôle Golfe Persique (Shah)
  if (cf.includes('war_persian_gulf_control')) {
    overlays.push({ region:'gulf', type:'satellite', label:'Contrôle impérial', icon:'👑' });
  }
  return overlays;
}

// ── Génération du SVG de la carte ────────────────────────────────────────────
function buildMapSVG() {
  const rels = (typeof G !== 'undefined' && G && G.relations) ? G.relations : {};
  const year = (typeof G !== 'undefined' && G) ? (G.year||1979) : 1979;
  const conquests = getConquestOverlays();
  const conquestMap = {};
  conquests.forEach(c => { conquestMap[c.region] = c; });

  // Mapping region -> relation value
  const regionRel = {};
  Object.entries(KEY_TO_REGIONS).forEach(([key, regions]) => {
    regions.forEach(r => { regionRel[r] = rels[key] !== undefined ? rels[key] : null; });
  });

  let pathsHTML = '';

  // Fond océan
  pathsHTML += `<rect width="1000" height="500" fill="#1a2a3a"/>`;

  // Continents de fond (très simplifié, couleur neutre)
  const CONTINENTS = [
    // Amérique du Nord
    'M 40 80 L 320 70 L 340 160 L 310 200 L 250 220 L 180 230 L 120 210 L 70 180 L 45 140 Z',
    // Amérique du Sud
    'M 180 240 L 280 230 L 310 260 L 320 320 L 300 380 L 260 420 L 210 430 L 180 390 L 165 340 L 160 280 Z',
    // Europe
    'M 430 80 L 540 70 L 555 120 L 540 155 L 510 165 L 470 160 L 440 145 L 420 115 Z',
    // Afrique
    'M 460 175 L 570 165 L 590 200 L 590 260 L 570 330 L 540 390 L 500 420 L 460 400 L 440 350 L 440 280 L 450 220 Z',
    // Asie du sud/est
    'M 640 160 L 870 140 L 920 180 L 910 240 L 880 290 L 840 320 L 780 340 L 720 330 L 680 290 L 660 240 L 645 200 Z',
    // Australie
    'M 760 330 L 870 310 L 910 340 L 900 390 L 860 420 L 790 415 L 750 385 L 745 350 Z',
  ];
  CONTINENTS.forEach(d => {
    pathsHTML += `<path d="${d}" fill="rgba(40,50,35,0.9)" stroke="rgba(80,100,60,0.4)" stroke-width="0.5"/>`;
  });

  // Pays avec couleur relation
  const allRegions = Object.keys(COUNTRY_PATHS);
  allRegions.forEach(rid => {
    if (rid === 'iran') return; // Iran dessiné séparément
    const d = COUNTRY_PATHS[rid];
    const conquest = conquestMap[rid];
    let fill, stroke;
    if (conquest) {
      fill = conquestColor(conquest.type);
      stroke = 'rgba(255,255,255,0.6)';
    } else {
      const rel = regionRel[rid];
      fill = relColor(rel, 0.7);
      stroke = 'rgba(201,168,76,0.25)';
    }
    pathsHTML += `<path id="rgn-${rid}" d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="0.8" class="map-region" data-rid="${rid}"/>`;
  });

  // Iran — mis en évidence
  const iranD = COUNTRY_PATHS.iran;
  pathsHTML += `<path id="rgn-iran" d="${iranD}" fill="rgba(201,168,76,0.85)" stroke="rgba(255,220,80,0.9)" stroke-width="1.5" class="map-region map-iran"/>`;

  // Annotations de conquêtes
  conquests.forEach(c => {
    // Trouver centre approximatif du pays
    const lbl = LABELS.find(l => l.id === c.region);
    if (!lbl) return;
    pathsHTML += `<text x="${lbl.x}" y="${lbl.y - 8}" text-anchor="middle" font-size="9" fill="white" font-family="sans-serif">${c.icon}</text>`;
  });

  // Étiquettes
  LABELS.forEach(l => {
    const size = l.size || 8;
    const weight = l.bold ? 'bold' : 'normal';
    const isIran = l.id === 'iran';
    const color = isIran ? '#ffe080' : 'rgba(220,210,180,0.9)';
    pathsHTML += `<text x="${l.x}" y="${l.y}" text-anchor="middle" font-size="${size}" font-weight="${weight}" fill="${color}" font-family="'Cinzel',serif" pointer-events="none" style="text-shadow:0 1px 2px rgba(0,0,0,0.8)">${l.text}</text>`;
  });

  // Étoile sur Téhéran
  pathsHTML += `<circle cx="588" cy="242" r="3" fill="#ffe080" stroke="#c9a84c" stroke-width="0.8" opacity="0.9"/>`;
  pathsHTML += `<text x="594" y="240" font-size="7" fill="#ffe080" font-family="sans-serif" opacity="0.8">Téhéran</text>`;

  return pathsHTML;
}

// ── Construction de la légende de relations ───────────────────────────────────
function buildMapLegend() {
  const rels = (typeof G !== 'undefined' && G && G.relations) ? G.relations : {};
  const year = (typeof G !== 'undefined' && G) ? (G.year||1979) : 1979;
  const ctx = getYearContext(year);
  const conquests = getConquestOverlays();

  const countries = [
    {key:'usa',         label:'États-Unis',      flag:'🇺🇸'},
    {key:'russia',      label:'Russie',           flag:'🇷🇺'},
    {key:'china',       label:'Chine',            flag:'🇨🇳'},
    {key:'europe',      label:'Europe',           flag:'🇪🇺'},
    {key:'israel',      label:'Israël',           flag:'🇮🇱'},
    {key:'saudiArabia', label:'Arabie Saoudite',  flag:'🇸🇦'},
    {key:'hezbollah',   label:'Hezbollah',        flag:'💣'},
    {key:'iraq',        label:'Irak',             flag:'🇮🇶'},
  ];

  let rows = '';
  countries.forEach(c => {
    const rel = rels[c.key] !== undefined ? rels[c.key] : null;
    const color = relColor(rel, 1);
    const relText = rel === null ? '—' : (rel > 0 ? '+' + rel : '' + rel);
    rows += `
      <div style="display:flex;align-items:center;gap:6px;margin-bottom:5px;padding:3px 5px;border-radius:3px;background:rgba(0,0,0,0.2)">
        <div style="width:10px;height:10px;border-radius:2px;background:${color};flex-shrink:0"></div>
        <span style="font-size:11px;flex:1;color:#d5c9a8">${c.flag} ${c.label}</span>
        <span style="font-size:11px;font-weight:bold;color:${color}">${relText}</span>
      </div>`;
  });

  let conquestRows = '';
  if (conquests.length > 0) {
    conquestRows = `<div style="margin-top:8px;border-top:1px solid rgba(201,168,76,0.2);padding-top:6px">
      <div style="font-family:'Cinzel',serif;font-size:9px;color:#8a7a5a;letter-spacing:1px;margin-bottom:5px">OPÉRATIONS ACTIVES</div>`;
    conquests.forEach(c => {
      const color = conquestColor(c.type);
      conquestRows += `<div style="display:flex;align-items:center;gap:5px;margin-bottom:4px">
        <div style="width:10px;height:10px;border-radius:2px;background:${color};flex-shrink:0"></div>
        <span style="font-size:10px;color:#d5c9a8">${c.icon} ${c.label}</span>
      </div>`;
    });
    conquestRows += `</div>`;
  }

  return `
    <div style="font-family:'Cinzel',serif;font-size:9px;color:#8a7a5a;letter-spacing:1px;margin-bottom:6px">RELATIONS DIPLOMATIQUES</div>
    <div style="margin-bottom:8px;padding:5px 7px;background:rgba(${ctx.color.replace('#','').match(/../g).map(h=>parseInt(h,16)).join(',')},0.15);border-left:3px solid ${ctx.color};border-radius:2px">
      <div style="font-size:10px;color:${ctx.color};font-weight:bold">${ctx.icon} ${ctx.era} — ${year}</div>
      <div style="font-size:9px;color:#8a7a5a;margin-top:2px">${ctx.label}</div>
    </div>
    ${rows}
    ${conquestRows}
  `;
}

// ── Injection de la carte dans l'onglet diplomatie ────────────────────────────
function injectWorldMap() {
  const mapView = document.getElementById('map-view');
  if (!mapView || document.getElementById('world-map-container')) return;

  mapView.innerHTML = '';
  mapView.style.cssText = 'flex:1;position:relative;overflow:hidden;background:#0d1a26;display:flex;flex-direction:column;';

  // Layout: image + légende côte à côte
  const mainDiv = document.createElement('div');
  mainDiv.style.cssText = 'flex:1;display:flex;overflow:hidden;position:relative;';
  mapView.appendChild(mainDiv);

  // Zone image
  const imgWrapper = document.createElement('div');
  imgWrapper.id = 'world-map-container';
  imgWrapper.style.cssText = 'flex:1;position:relative;overflow:hidden;background:#0d1520;';
  mainDiv.appendChild(imgWrapper);

  const img = document.createElement('img');
  img.id = 'world-map-img';
  img.src = 'assets/images/map-moyen-orient.png';
  img.alt = 'Carte Moyen-Orient';
  img.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block;';
  imgWrapper.appendChild(img);

  // Overlays badges pays (positionnés en % comme dans renderMap)
  const overlayDiv = document.createElement('div');
  overlayDiv.id = 'world-map-overlays';
  overlayDiv.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;';
  imgWrapper.appendChild(overlayDiv);

  // Panneau légende
  const legendDiv = document.createElement('div');
  legendDiv.id = 'map-legend-panel';
  legendDiv.style.cssText = 'width:175px;min-width:175px;overflow-y:auto;padding:8px;background:rgba(0,0,0,0.35);border-left:1px solid rgba(201,168,76,0.15);flex-shrink:0;font-size:11px;';
  mainDiv.appendChild(legendDiv);

  updateWorldMap();
}

function updateWorldMap() {
  const overlayDiv = document.getElementById('world-map-overlays');
  const legendDiv = document.getElementById('map-legend-panel');
  if (!overlayDiv && !legendDiv) return;

  const rels = (typeof G !== 'undefined' && G && G.relations) ? G.relations : {};

  // Badges pays
  if (overlayDiv) {
    overlayDiv.innerHTML = '';
    const countries = [
      { key:'usa',         name:'USA',          pct:[8,85],  emoji:'🇺🇸' },
      { key:'russia',      name:'Russie',        pct:[38,3],  emoji:'🇷🇺' },
      { key:'china',       name:'Chine',         pct:[88,20], emoji:'🇨🇳' },
      { key:'israel',      name:'Israël',        pct:[17,47], emoji:'🇮🇱' },
      { key:'saudiArabia', name:'A.Saoudite',    pct:[27,72], emoji:'🇸🇦' },
      { key:'iraq',        name:'Irak',          pct:[23,42], emoji:'🇮🇶' },
      { key:'europe',      name:'Europe',        pct:[5,12],  emoji:'🇪🇺' },
      { key:'hezbollah',   name:'Hezbollah',     pct:[20,38], emoji:'💣' },
    ];
    countries.forEach(c => {
      const rel = rels[c.key] !== undefined ? rels[c.key] : 0;
      const isAlly = rel >= 20;
      const isHostile = rel < -10;
      const color = isAlly ? 'rgba(82,183,136,0.9)' : isHostile ? 'rgba(231,76,60,0.9)' : 'rgba(180,160,100,0.8)';
      const border = isAlly ? '#52b788' : isHostile ? '#e74c3c' : '#c9a84c';
      const dot = document.createElement('div');
      dot.style.cssText = `position:absolute;left:${c.pct[0]}%;top:${c.pct[1]}%;transform:translate(-50%,-50%);
        background:${color};border:2px solid ${border};border-radius:4px;
        padding:3px 6px;font-size:10px;cursor:pointer;white-space:nowrap;
        font-family:'Cinzel',serif;letter-spacing:0.5px;pointer-events:auto;
        box-shadow:0 2px 8px rgba(0,0,0,0.6);transition:transform 0.15s;z-index:10`;
      dot.innerHTML = `${c.emoji} <span style="color:#f0e8d0">${rel>0?'+':''}${rel}</span>`;
      dot.title = c.name + ' : ' + rel;
      dot.addEventListener('mouseenter', () => dot.style.transform = 'translate(-50%,-50%) scale(1.15)');
      dot.addEventListener('mouseleave', () => dot.style.transform = 'translate(-50%,-50%) scale(1)');
      dot.addEventListener('click', () => { if (typeof showDiplomacyAction === 'function') showDiplomacyAction(c.key, c.name); });
      overlayDiv.appendChild(dot);
    });
  }

  // Légende
  if (legendDiv) legendDiv.innerHTML = buildMapLegend();
}

// ── Hook sur renderDiplomacyRelations ─────────────────────────────────────────
(function hookDiplomacyMap() {
  if (typeof renderDiplomacyRelations !== 'function') {
    setTimeout(hookDiplomacyMap, 600);
    return;
  }
  const _orig = renderDiplomacyRelations;
  window.renderDiplomacyRelations = function() {
    // Appel original pour mettre à jour le panel "diplomacy-relations-list" (déjà dans la barre gauche)
    _orig.apply(this, arguments);
    // Injecter la carte si pas encore là
    if (!document.getElementById('world-map-container')) {
      injectWorldMap();
    }
    // Mettre à jour la carte SVG et la légende
    updateWorldMap();
    // Mettre à jour la légende
    const legendDiv = document.getElementById('map-legend-panel');
    if (legendDiv) legendDiv.innerHTML = buildMapLegend();
  };
  console.log('[MapModule] renderDiplomacyRelations hooked');
})();

// ── Hook sur switchTab pour init carte ────────────────────────────────────────
(function hookSwitchTab() {
  if (typeof switchTab !== 'function') { setTimeout(hookSwitchTab, 600); return; }
  const _orig = switchTab;
  window.switchTab = function(tab) {
    _orig.apply(this, arguments);
    if (tab === 'diplomacy') {
      setTimeout(() => {
        if (!document.getElementById('world-map-container')) injectWorldMap();
        else updateWorldMap();
      }, 50);
    }
  };
})();

// ── CSS supplémentaire ────────────────────────────────────────────────────────
const mapStyle = document.createElement('style');
mapStyle.textContent = `
  #world-map-svg { transition: none; }
  .map-region { cursor: pointer; transition: filter 0.15s; }
  .map-iran { filter: drop-shadow(0 0 4px rgba(201,168,76,0.6)); }
  #map-view { display: flex !important; flex-direction: column !important; }
  #map-zoom-in:hover, #map-zoom-out:hover, #map-reset:hover {
    background: rgba(201,168,76,0.3) !important;
    color: #ffe080 !important;
  }
`;
document.head.appendChild(mapStyle);

console.log('[MapModule] Carte mondiale chargée');

})(); // fin IIFE module carte
