
// ============================================================
// GAME STATE
// ============================================================
let G = {};

// ============================================================
// IMAGES — Photos Wikipedia & drapeaux flagcdn.com
// ============================================================
/*__LEADER_IMAGES_START__*/
const LEADER_IMAGES = {

  khomeini: './assets/images/khomeini.jpeg',
  khamenei: './assets/images/khamenei.jpeg',
  mosaddegh: './assets/images/mosaddegh.jpeg',
  pezeshkian: './assets/images/pezeshkian.jpeg',
  raisi: './assets/images/raisi.jpeg',
  ahmadinejad: './assets/images/ahmadinejad.jpeg',
  rouhani: './assets/images/rouhani.jpeg',
  pahlaviReza: './assets/images/pahlaviReza.png',
  rafsanjani: './assets/images/rafsanjani.jpeg',
  khatami: './assets/images/khatami.jpeg',
  shahArmad: './assets/images/shahArmad.jpeg',
  shahPM: './assets/images/shahPM.jpeg',
  bazargan: './assets/images/bazargan.jpeg',
  banisadr: './assets/images/banisadr.jpeg',
  repLeader: './assets/images/repLeader.svg',
  socLeader: './assets/images/socLeader.svg',
  tudeh: './assets/images/tudeh.svg',
  nooriala: './assets/images/nooriala.svg',
  larijani: './assets/images/larijani.jpeg',
  jalili: './assets/images/jalili.jpeg',
  zanganeh: './assets/images/zanganeh.jpeg',
  montazeri: './assets/images/montazeri.jpeg',
  shahbanu: './assets/images/shahbanu.jpeg',
  mousavi: './assets/images/mousavi.jpeg',
  socLeader2: './assets/images/socLeader2.jpeg',
  imanPahlavi: './assets/images/imanPahlavi.png',
  mesbahYazdi: './assets/images/mesbahYazdi.jpeg',
  khameneiResistance: './assets/images/khameneiResistance.jpeg',
  mousaviCentrist: './assets/images/mousaviCentrist.jpeg',
  mousaviPostUSA: './assets/images/mousaviPostUSA.jpeg',
  omidvar:    './assets/images/omidvar.png',
  madani:     './assets/images/madani.png',
  esmaeilion: './assets/images/esmaeilion.png',
  mojtaba:    './assets/images/mojtaba.png',
  khameneiPostUSA: './assets/images/khameneiPostUSA.jpeg',
};
const LEADERS = {

  // ═══ THÉOCRATIE / AYA PATH ═══════════════════════════════
  khomeini: {
    id:'khomeini', name:'Ruhollah Khomeini',
    title:'Guide Suprême, Fondateur de la République Islamique',
    ideology:'ideo-theocrat', ideologyLabel:'Théocrate Islamiste',
    portrait:'👳',
    traits:[{label:'Charisme révolutionnaire',pos:true},{label:'Intransigeant',pos:false},{label:'Anti-Occidental',pos:false},{label:'Autorité absolue',pos:true}],
    paths:['aya'], // only logical for aya path
    bornYear:1902, deathYear:1989,
    note:'Fondateur de la République Islamique. Décédé juin 1989.'
  },
  khamenei: {
    id:'khamenei', name:'Ali Khamenei',
    title:'Guide Suprême de la Révolution',
    ideology:'ideo-theocrat', ideologyLabel:'Islamiste Conservateur',
    portrait:'🧕',
    traits:[{label:'Pragmatique',pos:true},{label:'Idéologue',pos:false},{label:'Survivaliste',pos:true},{label:'Anti-USA',pos:false}],
    paths:['aya'],
    bornYear:1939, deathYear:null,
    note:'Guide Suprême depuis juin 1989. Encore en vie en 2024.'
  },
  rafsanjani: {
    id:'rafsanjani', name:'Akbar Hachemi Rafsandjani',
    title:'Président de la République Islamique',
    ideology:'ideo-theocrat', ideologyLabel:'Pragmatique Islamiste',
    portrait:'🎩',
    traits:[{label:'Pragmatique',pos:true},{label:'Technocrate',pos:true},{label:'Corruptible',pos:false}],
    paths:['aya'],
    bornYear:1934, deathYear:2017,
    note:'Président 1989–1997. Décédé janvier 2017.'
  },
  khatami: {
    id:'khatami', name:'Mohammad Khatami',
    title:'Président Réformiste',
    ideology:'ideo-democrat', ideologyLabel:'Réformiste Libéral',
    portrait:'🤵',
    traits:[{label:'Dialoguiste',pos:true},{label:'Bridé par les conservateurs',pos:false},{label:'Pro-Société civile',pos:true}],
    paths:['aya','dem'],
    bornYear:1943, deathYear:null,
    note:'Président 1997–2005. Encore en vie en 2024.'
  },
  ahmadinejad: {
    id:'ahmadinejad', name:'Mahmoud Ahmadinejad',
    title:'Président de la République',
    ideology:'ideo-theocrat', ideologyLabel:'Nationaliste Populiste',
    portrait:'👨‍💼',
    traits:[{label:'Populiste',pos:true},{label:'Provocateur',pos:false},{label:'Pro-Nucléaire',pos:null},{label:'Anti-Israël',pos:false}],
    paths:['aya'],
    bornYear:1956, deathYear:null,
    note:'Président 2005–2013. Encore en vie en 2024.'
  },
  rouhani: {
    id:'rouhani', name:'Hassan Rouhani',
    title:'Président Modéré',
    ideology:'ideo-democrat', ideologyLabel:'Réformiste Modéré',
    portrait:'👨‍⚖️',
    traits:[{label:'Diplomate',pos:true},{label:'Modéré',pos:true},{label:'Pro-Accord nucléaire',pos:true}],
    paths:['aya','dem','techno'],
    bornYear:1948, deathYear:null,
    note:"President 2013-2021. Architecte potentiel de la technocratie iranienne."
  },
  raisi: {
    id:'raisi', name:'Ebrahim Raïssi',
    title:'Président de la République',
    ideology:'ideo-theocrat', ideologyLabel:'Ultra-Conservateur',
    portrait:'🧔',
    traits:[{label:'Ultra-Conservateur',pos:false},{label:'Anti-Réforme',pos:false},{label:'Proche de Khamenei',pos:null}],
    paths:['aya'],
    bornYear:1960, deathYear:2024,
    note:"Président 2021–2024. Mort dans un crash d'hélicoptère mai 2024."
  },
  pezeshkian: {
    id:'pezeshkian', name:'Masoud Pezeshkian',
    title:'Président de la République',
    ideology:'ideo-democrat', ideologyLabel:'Réformiste Pro-Occidental',
    portrait:'👨‍⚕️',
    traits:[{label:'Réformiste',pos:true},{label:'Pro-Accord',pos:true},{label:'Modéré',pos:true}],
    paths:['aya','dem'],
    bornYear:1954, deathYear:null,
    note:'Président depuis juillet 2024. Successeur de Raïssi.'
  },

  // ═══ MONARCHIE / SHAH PATH ═══════════════════════════════
  pahlaviReza: {
    id:'pahlaviReza', name:'Reza Pahlavi II',
    title:"Shah d'Iran",
    ideology:'ideo-monarchist', ideologyLabel:'Monarchiste Constitutionnel',
    portrait:'👑',
    traits:[{label:'Pro-Occidental',pos:true},{label:'Modernisateur',pos:true},{label:'Légitimité contestée',pos:false},{label:'En exil depuis 1979',pos:null}],
    paths:['shah'],
    bornYear:1960, deathYear:null,
    note:'Fils du Shah. Né 1960. En exil aux USA. Jamais au pouvoir.'
  },
  shahArmad: {
    id:'shahArmad', name:'Ali-Reza Pahlavi',
    title:"Prince Héritier",
    ideology:'ideo-monarchist', ideologyLabel:'Monarchiste Libéral',
    portrait:'🤴',
    traits:[{label:'Moderne',pos:true},{label:'Pro-Démocratie',pos:true},{label:'Peu connu',pos:false}],
    paths:['shah'],
    bornYear:1966, deathYear:2011,
    note:'Frère de Reza Pahlavi II. Mort par suicide janvier 2011.'
  },
  shahPM: {
    id:'shahPM', name:'Shapour Bakhtiar',
    title:"Premier Ministre du Shah",
    ideology:'ideo-monarchist', ideologyLabel:'Monarchiste Libéral',
    portrait:'🎖️',
    traits:[{label:'Libéral',pos:true},{label:'Courageux',pos:true},{label:'Isolé',pos:false}],
    paths:['shah'],
    bornYear:1914, deathYear:1991,
    note:'Dernier PM du Shah. Assassiné à Paris en août 1991 par des agents iraniens.'
  },

  // ═══ DÉMOCRATIE / DEM PATH ═══════════════════════════════
  mosaddegh: {
    id:'mosaddegh', name:'Mohammad Mosaddegh',
    title:'Premier Ministre Démocratique',
    ideology:'ideo-democrat', ideologyLabel:'Nationaliste Démocratique',
    portrait:'👴',
    traits:[{label:'Incorruptible',pos:true},{label:'Nationaliste',pos:true},{label:'Vulnérable au coup',pos:false},{label:'Légendaire',pos:true}],
    paths:['dem','rep'],
    bornYear:1882, deathYear:1967,
    note:'PM 1951–1953. Renversé par le coup CIA. Décédé en résidence surveillée mars 1967.'
  },
  bazargan: {
    id:'bazargan', name:'Mehdi Bazargan',
    title:'Premier Ministre Provisoire',
    ideology:'ideo-democrat', ideologyLabel:'Libéral Islamique',
    portrait:'🕊️',
    traits:[{label:'Modéré',pos:true},{label:'Pro-Démocratie',pos:true},{label:'Marginal après 1979',pos:false}],
    paths:['dem'],
    bornYear:1907, deathYear:1995,
    note:'Premier PM de la révolution. Démissionne en novembre 1979. Décédé janvier 1995.'
  },
  banisadr: {
    id:'banisadr', name:'Abolhassan Bani-Sadr',
    title:'Président de la République',
    ideology:'ideo-democrat', ideologyLabel:'Nationaliste Libéral',
    portrait:'🏛️',
    traits:[{label:'Anti-Théocratie',pos:true},{label:'En exil',pos:false},{label:'Indépendant',pos:true}],
    paths:['dem'],
    bornYear:1933, deathYear:2021,
    note:"1er Président élu d'Iran. Destitué en 1981. Décédé en exil octobre 2021."
  },

  // ═══ CHEMIN RÉPUBLICAIN / REP PATH ═══════════════════════
  repLeader: {
    id:'repLeader', name:'Mehdi Bazargan II',
    title:'Président de la IIe République',
    ideology:'ideo-democrat', ideologyLabel:'Républicain Libéral',
    portrait:'🏛️',
    traits:[{label:'Démocrate',pos:true},{label:'Pro-Occidental',pos:true},{label:'Laïc',pos:true}],
    paths:['rep'],
    bornYear:1955, deathYear:null,
    note:'Leader fictif de la République démocratique iranienne.'
  },

  // ═══ SOCIALISME / SOC PATH ════════════════════════════════
  socLeader: {
    id:'socLeader', name:'Dr. Ali Shariati',
    title:'Président du Conseil Révolutionnaire',
    ideology:'ideo-socialist', ideologyLabel:'Social-Islamiste',
    portrait:'✊',
    traits:[{label:'Intellectuel',pos:true},{label:'Anti-Impérialiste',pos:true},{label:'Fragile',pos:false}],
    paths:['soc'],
    bornYear:1933, deathYear:1977,
    note:'Ali Shariati : théologien révolutionnaire, mort en 1977. Ici figure fictive représentative.'
  },

  // ═══ COMMUNISME / COM PATH ════════════════════════════════
  tudehLeader: {
    id:'tudeh', name:'Iraj Eskandari',
    title:'Secrétaire Général du Parti Toudeh',
    ideology:'ideo-communist', ideologyLabel:'Communiste Marxiste-Léniniste',
    portrait:'⭐',
    traits:[{label:'Idéologue',pos:null},{label:'Pro-URSS',pos:false},{label:'Organisateur',pos:true}],
    paths:['com'],
    bornYear:1907, deathYear:1985,
    note:`Secrétaire Général Toudeh 1978-1984. Décédé Leipzig 1985.`,
  },
  nooriala: {
    id:'nooriala', name:'Ali-Asghar Haj Seyyed Javadi',
    title:'Secrétaire Général du Parti Populaire',
    ideology:'ideo-communist', ideologyLabel:'Socialiste Post-Soviétique',
    portrait:'☭',
    traits:[{label:'Indépendant de Moscou',pos:true},{label:'Réformiste',pos:true},{label:'Marginal',pos:false}],
    paths:['com'],
    bornYear:1926, deathYear:2013,
    note:"Figure représentative du communisme iranien post-1991, indépendant de l'URSS."
  },
  // ═══ LEADERS AYA SUPPLÉMENTAIRES ════════════════════════════
  montazeri: {
    id:'montazeri', name:'Hossein-Ali Montazeri',
    title:'Grand Ayatollah Dissident',
    ideology:'ideo-theocrat', ideologyLabel:'Théocrate Réformiste',
    portrait:'🧓',
    traits:[{label:'Critique du régime',pos:true},{label:'Juriste islamique',pos:true},{label:'Marginalisé',pos:false}],
    paths:['aya','dem'],
    bornYear:1922, deathYear:2009,
    note:"Successeur désigné de Khomeini puis écarté. Décédé décembre 2009."
  },
  larijani: {
    id:'larijani', name:'Ali Larijani',
    title:'Président du Parlement',
    ideology:'ideo-theocrat', ideologyLabel:'Conservateur Pragmatique',
    portrait:'🏛',
    traits:[{label:'Pragmatique',pos:true},{label:'Conservateur',pos:null},{label:'Négociateur',pos:true}],
    paths:['aya'],
    bornYear:1958, deathYear:null,
    note:"Président du Parlement 2008-2020."
  },
  jalili: {
    id:'jalili', name:'Saïd Jalili',
    title:'Secrétaire du Conseil Suprême de Sécurité Nationale',
    ideology:'ideo-theocrat', ideologyLabel:'Ultra-Conservateur Nucléaire',
    portrait:'☢',
    traits:[{label:'Inflexible',pos:false},{label:'Pro-Nucléaire',pos:null},{label:'Loyaliste',pos:true}],
    paths:['aya'],
    bornYear:1965, deathYear:null,
    note:"Négociateur nucléaire intransigeant."
  },
  zanganeh: {
    id:'zanganeh', name:'Bijan Zanganeh',
    title:'Ministre du Pétrole',
    ideology:'ideo-democrat', ideologyLabel:'Technocrate Réformiste',
    portrait:'🛢',
    traits:[{label:'Technocrate',pos:true},{label:'Pro-Accord',pos:true},{label:'Expérimenté',pos:true}],
    paths:['aya','dem'],
    bornYear:1952, deathYear:null,
    note:"Ministre du Pétrole sous Rafsanjani, Khatami et Rouhani."
  },

  // ═══ LEADERS SHAH SUPPLÉMENTAIRES ═══════════════════════════
  shahbanu: {
    id:'shahbanu', name:'Farah Pahlavi',
    title:"Impératrice Régente d'Iran",
    ideology:'ideo-monarchist', ideologyLabel:'Autoritaire Monarchiste',
    portrait:'👸',
    traits:[
      {label:'Dame de Fer',pos:true},
      {label:'Authorité naturelle',pos:true},
      {label:'Modernisatrice',pos:true},
      {label:'Intraitable',pos:null},
      {label:'Légitimité dynastique',pos:true}
    ],
    paths:['shah'],
    bornYear:1938, deathYear:null,
    note:"Impératrice d'Iran, veuve du dernier Shah. Malgré son âge, incarne la fermeté et la continuité dynastique. Successeure désignée : Iman Pahlavi."
  },
  roozbeh: {
    id:'roozbeh', name:'Dariush Homayoun',
    title:'Premier Ministre de la Monarchie Restaurée',
    ideology:'ideo-monarchist', ideologyLabel:'Libéral Monarchiste',
    portrait:'🖊',
    traits:[{label:'Libéral',pos:true},{label:'Modernisateur',pos:true},{label:'Peu connu',pos:false}],
    paths:['shah'],
    bornYear:1932, deathYear:2011,
    note:"Diaspora monarchiste libérale. Décédé 2011."
  },

  // ═══ LEADERS DEM/REP SUPPLÉMENTAIRES ════════════════════════
  mousavi: {
    id:'mousavi', name:'Mir-Hossein Moussavi',
    title:'Leader du Mouvement Vert',
    ideology:'ideo-democrat', ideologyLabel:'Réformiste Islamique',
    portrait:'🟢',
    traits:[{label:'Leader du Mouvement Vert',pos:true},{label:'Incorruptible',pos:true},{label:'Assigné à résidence',pos:false}],
    paths:['dem','aya'],
    bornYear:1942, deathYear:null,
    note:"PM 1981-1989, candidat réformiste 2009. Assigné à résidence depuis 2011."
  },
  sotoudeh: {
    id:'sotoudeh', name:'Nasrin Sotoudeh',
    title:'Avocate et Militante des Droits Humains',
    ideology:'ideo-democrat', ideologyLabel:'Libérale des Droits Humains',
    portrait:'⚖',
    traits:[{label:'Droits humains',pos:true},{label:'Courageuse',pos:true},{label:'Emprisonnée',pos:false}],
    paths:['dem','rep'],
    bornYear:1963, deathYear:null,
    note:"Prix Sakharov 2012. Symbole de l'opposition intérieure."
  },
  alinejad: {
    id:'alinejad', name:'Masih Alinejad',
    title:'Leader du Mouvement Femme Vie Liberté',
    ideology:'ideo-democrat', ideologyLabel:'Féministe Démocratique',
    portrait:'🕊',
    traits:[{label:'Féministe',pos:true},{label:'Diaspora',pos:null},{label:'Charismatique',pos:true}],
    paths:['dem','rep'],
    bornYear:1976, deathYear:null,
    note:"Journaliste et militante, figure du mouvement Femme Vie Liberté (2022)."
  },
  repLeader2: {
    id:'repLeader2', name:'Ahmad Sadeghi',
    title:'Président de la IIe République',
    ideology:'ideo-democrat', ideologyLabel:'Républicain Social',
    portrait:'🏛',
    traits:[{label:'Démocrate social',pos:true},{label:'Laïc',pos:true},{label:'Économiste',pos:true}],
    paths:['rep'],
    bornYear:1968, deathYear:null,
    note:"Leader fictif — successeur républicain."
  },

  // ═══ LEADERS SOC/COM SUPPLÉMENTAIRES ════════════════════════
  fadaiyan: {
    id:'fadaiyan', name:'Ashraf Dehghani',
    title:'Leader des Fadaïyin du Peuple',
    ideology:'ideo-communist', ideologyLabel:'Guérillero Marxiste',
    portrait:'⭐',
    traits:[{label:'Révolutionnaire',pos:true},{label:'Inflexible',pos:false},{label:'Anti-régime',pos:true}],
    paths:['com','soc'],
    bornYear:1949, deathYear:null,
    note:"Leader des Fadaïyin du Peuple, organisation marxiste-léniniste."
  },
  socLeader2: {
    id:'socLeader2', name:'Maryam Radjavi',
    title:"Présidente du Conseil National de la Résistance Iranienne",
    ideology:'ideo-socialist', ideologyLabel:'Socialiste-Démocrate Féministe',
    portrait:'🌹',
    traits:[
      {label:'Révolution des femmes',pos:true},
      {label:'Socialiste démocratique',pos:true},
      {label:'Anti-théocratie',pos:true},
      {label:'Charismatique',pos:true},
      {label:'Controversée en Occident',pos:false}
    ],
    paths:['soc','rep','dem'],
    bornYear:1953, deathYear:null,
    note:"Présidente du CNRI/OMPI. Figure de proue de la résistance iranienne en exil. Défend un Iran laïc, démocratique et socialiste dirigé par les femmes."
  },

  // IMAN PAHLAVI
  imanPahlavi: {
    id:'imanPahlavi', name:'Iman Pahlavi',
    title:'Princesse Héritière, Successeure du Shah',
    ideology:'ideo-monarchist', ideologyLabel:'Monarchiste Libérale Moderniste',
    portrait:'👑',
    traits:[{label:'Nouvelle génération',pos:true},{label:'Pro-Démocratie',pos:true},{label:'Diaspora',pos:null},{label:'Charismatique',pos:true}],
    paths:['shah','dem'],
    bornYear:1992, deathYear:null,
    note:"Petite-fille de Farah Pahlavi. Représente la monarchie constitutionnelle moderne."
  },

  // ─── POST-INTERVENTION : Leaders émergents ──────────────────
  khameneiResistance: {
    id:'khameneiResistance', name:'Ali Khamenei — La Résistance',
    title:'Guide Suprême de la Résistance — Héros National',
    ideology:'ideo-theocrat', ideologyLabel:'Nationaliste Révolutionnaire',
    portrait:'✊',
    traits:[
      {label:'Résistant légendaire', pos:true},
      {label:'Charisme révolutionnaire', pos:true},
      {label:'Anti-impérialisme absolu', pos:null},
      {label:'Guérillero de Dieu', pos:null},
      {label:'Intransigeance sacrée', pos:false}
    ],
    bornYear:1939, deathYear:null,
    note:"Khamenei transfiguré par la guerre contre l'occupant. Le symbole vivant de la résistance iranienne."
  },

  mousaviCentrist: {
    id:'mousaviCentrist', name:'Mir-Hossein Moussavi — Le Réformateur',
    title:'Premier Ministre de la Transition Nationale',
    ideology:'ideo-moderate', ideologyLabel:'Centriste Réformiste',
    portrait:'⚖️',
    traits:[
      {label:'Architecte de compromis', pos:true},
      {label:'Crédibilité internationale', pos:true},
      {label:'Économiste pragmatique', pos:true},
      {label:'Fragile politiquement', pos:false},
      {label:'Consensus builder', pos:null}
    ],
    bornYear:1941, deathYear:null,
    note:"Moussavi sorti des limbes politiques par la crise post-intervention. Choix naturel de la reconstruction autonome."
  },

  // ─── PATH PAYDARI ─────────────────────────────────────────
  mesbahYazdi: {
    id:'mesbahYazdi', name:'Grand Ayatollah Mesbah Yazdi',
    title:'Guide Suprême du Front Paydari — Le Crocodile de Qom',
    ideology:'ideo-theocrat', ideologyLabel:'Ultra-Théocrate Apocalyptique',
    portrait:'🐊',
    traits:[
      {label:'Ultra-Conservateur', pos:false},
      {label:'Théologien de la Terreur', pos:false},
      {label:'Bombe = Obligation Divine', pos:null},
      {label:'Charisme Fanatique', pos:null},
      {label:'Isolationnisme Absolu', pos:false}
    ],
    bornYear:1934, deathYear:null,
    note:"Le Crocodile de Qom. Mesbah Yazdi est la figure la plus radicale du clergé iranien. Dans cette timeline alternative, il prend le pouvoir après la consolidation théocratique absolue."
  },

  // ─── POST-USA LEADERS RENFORCÉS ───────────────────────────
  khameneiPostUSA: {
    id:'khameneiPostUSA', name:'Ali Khamenei — Le Libérateur',
    title:'Guide Suprême — Père de la Nation Ressuscitée',
    ideology:'ideo-theocrat', ideologyLabel:'Nationaliste Révolutionnaire Triomphant',
    portrait:'✊',
    traits:[
      {label:'Héros National Absolu', pos:true},
      {label:'Légitimité Historique', pos:true},
      {label:'Stratège de la Résistance', pos:true},
      {label:'Pragmatisme Post-Guerre', pos:null},
      {label:'Autorité incontestée', pos:null}
    ],
    bornYear:1939, deathYear:null,
    note:"Khamenei après la victoire contre l'occupation américaine. Son image a transcendé la politique : il est devenu le symbole de la survie iranienne. Chaque mur porte son portrait."
  },

  mousaviPostUSA: {
    id:'mousaviPostUSA', name:'Mir-Hossein Moussavi — Le Bâtisseur',
    title:'Premier Ministre de la Reconstruction — Architecte du Renouveau',
    ideology:'ideo-moderate', ideologyLabel:'Réformiste Pragmatique',
    portrait:'🏗️',
    traits:[
      {label:'Économiste de crise', pos:true},
      {label:'Consensus National', pos:true},
      {label:'Réformes Graduelles', pos:true},
      {label:'Crédibilité internationale', pos:true},
      {label:'Indépendance stratégique', pos:null}
    ],
    bornYear:1941, deathYear:null,
    note:"Moussavi après la réconciliation nationale. Technocrate pragmatique à la tête d'un gouvernement d'union, il reconstruit l'Iran sur des bases nouvelles sans renier son histoire."
  },
  // ═══ Nouveaux leaders: Omidvar (com), Madani (soc), Esmaeilion (rep) ═══
  omidvar: {
    id:'omidvar', name:'Mohammad Omidvar', portrait:'☭',
    title:'Secrétaire Général du Parti Tudeh',
    ideology:'com', ideologyLabel:'Marxiste-Léniniste',
    bio:"Militant communiste clandestin depuis 1979, Omidvar a survécu aux purges de la République Islamique et reforgé le Parti Tudeh dans l'ombre. Théoricien du marxisme persan, il prône une révolution prolétarienne sans compromis.",
    stats:{charisma:65, military:40, economy:72, diplomacy:48},
    bonuses:{factions_communists:20, factions_bazaaris:-15, economy:5},
    startingPP:16
  },
  madani: {
    id:'madani', name:'Saeed Madani', portrait:'✊',
    title:'Dirigeant du Mouvement Travailliste Iranien',
    ideology:'soc', ideologyLabel:'Social-Démocrate',
    bio:"Sociologue et syndicaliste, Madani a organisé les travailleurs iraniens depuis des années. Sa vision d'un Iran social-démocrate laïc, alliant justice sociale et libertés civiles, en fait une alternative crédible à la théocratie et au marxisme radical.",
    stats:{charisma:75, military:30, economy:68, diplomacy:72},
    bonuses:{popularity:15, factions_reformists:20, relations_europe:10},
    startingPP:18
  },
  esmaeilion: {
    id:'esmaeilion', name:'Hamed Esmaeilion', portrait:'🏛️',
    title:'Président de la République Iranienne en Exil',
    ideology:'rep', ideologyLabel:'Républicain Libéral',
    bio:"Médecin canadien d'origine iranienne, Esmaeilion a perdu sa famille dans l'attentat du vol PS752. Devenu le visage de la justice pour les victimes du régime, il représente la diaspora et incarne le rêve d'une République démocratique laïque.",
    stats:{charisma:82, military:20, economy:65, diplomacy:85},
    bonuses:{legitimacy:15, relations_usa:20, relations_europe:20, popularity:10},
    startingPP:20
  },
  // ═══ Mojtaba Khamenei — Successeur du Guide Suprême ═══
  mojtaba: {
    id:'mojtaba', name:'Mojtaba Khamenei', portrait:'🕌',
    title:'Successeur Désigné du Guide Suprême',
    ideology:'ideo-theocrat', ideologyLabel:'Islamiste Radical',
    bio:"Fils cadet d'Ali Khamenei, Mojtaba est l'homme de l'ombre du régime. Formé à Qom, il commande les unités spéciales des Gardiens de la Révolution et a coordonné la répression des manifestations de 2009 et 2022. Sa désignation comme successeur est un secret de polichinelle à Téhéran — une monarchie islamique déguisée en théocratie.",
    stats:{charisma:45, military:70, economy:40, diplomacy:25},
    bonuses:{factions_revolutionaries:25, factions_clergy:15, stability:10, legitimacy:-10},
    startingPP:18,
    birthYear:1969
  },

  gouvernementTransition: {
    id:'gouvernementTransition',
    name:'Gouvernement de Transition',
    title:'Exécutif Collégial de Crise — Combler le Vide',
    ideology:'ideo-moderate',
    ideologyLabel:'Gouvernement de transition',
    portrait:'🏛',
    traits:[
      {label:'Légitimité provisoire',pos:false},
      {label:'Consensus institutionnel',pos:true},
      {label:'Neutre idéologiquement',pos:true},
      {label:'Fragile sans soutien populaire',pos:false}
    ],
    paths:['aya','paydari','shah','dem','rep','soc','com'],
    stats:{charisma:30, military:35, economy:40, diplomacy:35},
    bonuses:{stability:-5, legitimacy:-8},
    startingPP:20, birthYear:0,
    note:"Gouvernement collegial d'urgence. Son seul objectif : combler le vide et preparer une succession legitime."
  },


};


const FOCUSES = {
  // ── ROOT ────────────────────────────────────────────────────
  root_consolidate: { id:'root_consolidate', branch:'root', path:null, title:'Consolider le Pouvoir', desc:"Les premières semaines du nouveau régime sont cruciales. Les loyautés se testent, les clans s\'affrontent dans les couloirs du pouvoir. Asseoir votre autorité avant que vos rivaux ne s\'organisent.", cost:3, requires:[], effects:{stability:10,legitimacy:5,pp:15}, effectsText:['+10 Stabilite','+5 Legitimite','+15 PP'] },
  root_economy:     { id:'root_economy',     branch:'root', path:null, title:'Réformes Économiques',  desc:"Le rial s\'effondre. Les bazaaris réclament la stabilité. Sans revenus pétroliers, l\'État ne peut ni payer l\'armée ni subventionner le pain. L\'urgence économique est totale.", cost:4, requires:['root_consolidate'], effects:{economy:15,popularity:8}, effectsText:['+15 Economie','+8 Popularite'] },

  // ── ARBRE ECONOMIQUE (commun, accessible depuis root) ────────
  eco_oil_ministry:    { id:'eco_oil_ministry',    branch:'eco', path:null, title:'Ministere du Petrole', desc:"Refondre le ministere du petrole. Planification de la production, quotas OPEP, contrats a long terme.", cost:4, requires:['root_economy'], effects:{economy:12,pp:8,factions_bazaaris:10}, effectsText:['+12 Economie','+8 PP','+10 Bazaaris'] },
  eco_nationalize_oil: { id:'eco_nationalize_oil', branch:'eco', path:null, title:'Nationalisation Petroliere', desc:"Expulser les compagnies etrangeres. L\'Iran reprend le controle total de son or noir.", cost:5, requires:['eco_oil_ministry'], effects:{economy:20,relations_usa:-20,relations_europe:-10,factions_nationalists:20}, effectsText:['+20 Economie','-20 USA','-10 Europe','+20 Nationalistes'] },
  eco_bazar_reform:    { id:'eco_bazar_reform',    branch:'eco', path:null, title:'Reforme du Grand Bazar', desc:"Moderniser le reseau commercial du bazar. Credit, assurances, acces aux marches internationaux.", cost:4, requires:['eco_oil_ministry'], effects:{economy:10,factions_bazaaris:25,popularity:8}, effectsText:['+10 Economie','+25 Bazaaris','+8 Popularite'] },
  eco_industrialise:   { id:'eco_industrialise',   branch:'eco', path:null, title:"Plan d\'Industrialisation", desc:"Construire des acieries, usines automobiles, raffineries. Diversifier au-dela du petrole.", cost:6, requires:['eco_nationalize_oil'], effects:{economy:18,military:5,factions_communists:10,relations_china:10}, effectsText:['+18 Economie','+5 Militaire','+10 Communistes','+10 Chine'] },
  eco_china_belt:      { id:'eco_china_belt',      branch:'eco', path:null, title:'Route de la Soie Persane', desc:"Adherer au projet chinois Belt and Road. Des milliards d'investissements en echange d'acces aux ports et ressources.", cost:5, requires:['eco_industrialise'], effects:{economy:22,relations_china:30,relations_usa:-10,factions_bazaaris:15}, effectsText:['+22 Economie','+30 Chine','-10 USA','+15 Bazaaris'] },
  eco_russia_energy:   { id:'eco_russia_energy',   branch:'eco', path:null, title:'Accord Energetique Russo-Iranien', desc:"Pipeline Nord-Sud, echanges de gaz, refineries communes. L\'Iran et la Russie s'associent pour contrer l\'Occident.", cost:5, requires:['eco_nationalize_oil'], effects:{economy:15,relations_russia:25,nuclear_pressure:-8,relations_europe:-10}, effectsText:['+15 Economie','+25 Russie','-8 Pression Nuc.'] },
  eco_sanctions_bust:  { id:'eco_sanctions_bust',  branch:'eco', path:null, title:'Contournement des Sanctions', desc:"Reseau de societes ecrans en Turquie, Emirats, Malaisie. Exporter le petrole via des tankers fantomes.", cost:5, requires:['eco_russia_energy'], effects:{economy:18,factions_bazaaris:10}, effectsText:['+18 Economie','+10 Bazaaris'] },
  eco_welfare_state:   { id:'eco_welfare_state',   branch:'eco', path:null, title:'Etat Providence', desc:"Subventions massives : pain, carburant, sante, logement. Le peuple mange, le regime survit.", cost:5, requires:['eco_bazar_reform'], effects:{popularity:20,economy:-8,stability:10,factions_revolutionaries:15}, effectsText:['+20 Popularite','-8 Economie','+10 Stabilite','+15 Rev.'] },

  // ── ARBRE MILITAIRE (commun, accessible depuis root) ─────────
  mil_conscription:   { id:'mil_conscription',   branch:'mil', path:null, title:'Service Militaire Obligatoire', desc:"Leve en masse. Un million d'hommes sous les drapeaux. La puissance brute avant la technique.", cost:4, requires:['root_consolidate'], effects:{military:15,economy:-5,popularity:-8,factions_revolutionaries:10}, effectsText:['+15 Militaire','-5 Economie','-8 Popularite'] },
  mil_irgc_expand:    { id:'mil_irgc_expand',    branch:'mil', path:null, title:'Expansion des Gardiens', desc:"Tripler les effectifs des Gardiens de la Revolution. Une armee dans l\'armee, loyale au Guide.", cost:5, requires:['mil_conscription'], effects:{military:20,stability:10,factions_military:20,pp:8}, effectsText:['+20 Militaire','+10 Stabilite','+20 Armée','+8 PP'] },
  mil_missiles:       { id:'mil_missiles',       branch:'mil', path:null, title:'Programme Balistique', desc:"Developper des missiles Shahab, Sajjil, Fateh. La portee iranienne s'etend de Kaboul a Tel Aviv.", cost:6, requires:['mil_irgc_expand'], effects:{military:20,nuclear_program:15,relations_israel:-15,relations_usa:-10}, effectsText:['+20 Militaire','+15 Prog.Nuc.','-15 Israel','-10 USA'] },
  mil_drone_force:    { id:'mil_drone_force',    branch:'mil', path:null, title:'Force de Drones Kamikazes', desc:"Produire des milliers de Shahed-136. Les drones iraniens changent l\'equation militaire au Moyen-Orient.", cost:5, requires:['mil_irgc_expand'], effects:{military:15,relations_russia:10,relations_ukraine:-20}, effectsText:['+15 Militaire','+10 Russie','-20 Relations Ukraine'] },
  mil_navy_gulf:      { id:'mil_navy_gulf',      branch:'mil', path:null, title:'Marine du Golfe Persique', desc:"Fortifier le detroit d'Ormuz. Des canonniers rapides, des sous-marins, des mines. Personne ne passe sans notre accord.", cost:5, requires:['mil_conscription'], effects:{military:15,stability:5,relations_usa:-5}, effectsText:['+15 Militaire','+5 Stabilite','-5 USA'] },
  mil_cyber_unit:     { id:'mil_cyber_unit',     branch:'mil', path:null, title:'Cybercommandement', desc:"Creer une unite de cyberguerre d'elite. Infiltrer les reseaux ennemis, saboter les infrastructures critiques.", cost:5, requires:['mil_irgc_expand'], effects:{military:10,stability:8,relations_usa:-8,relations_israel:-8}, effectsText:['+10 Militaire','+8 Stabilite','-8 USA','-8 Israel'] },
  mil_proxy_network:  { id:'mil_proxy_network',  branch:'mil', path:null, title:'Reseau de Proxies Regionaux', desc:"Coordonner Hezbollah, Hamas, Houthis, milices irakiennes. La guerre a distance — l\'Iran frappe sans etre frappe.", cost:6, requires:['mil_drone_force','mil_cyber_unit'], effects:{military:12,relations_hezbollah:25,relations_iraq:15,relations_israel:-20,nuclear_pressure:-5}, effectsText:['+12 Militaire','+25 Hezbollah','+15 Irak','-20 Israel','-5 Pression'] },

  // ── ARBRE DES GUERRES ────────────────────────────────────────
  war_threaten_gulf:  { id:'war_threaten_gulf',  branch:'war', path:null, title:'Bloquer Ormuz', desc:"Menacer de fermer le detroit d'Ormuz. 30% du petrole mondial passe par ici — une arme economique de destruction massive.", cost:4, requires:['mil_navy_gulf'], effects:{economy:10,military:5,relations_usa:-25,relations_europe:-15,stability:-5}, effectsText:['+10 Economie','-25 USA','-15 Europe','-5 Stabilite'] },
  war_attack_israel:  { id:'war_attack_israel',  branch:'war', path:null, title:'Operation Promesse Vraie', desc:"Lancer une frappe de drones et missiles directement depuis le territoire iranien sur Israel. Inedite et devastatrice.", cost:7, requires:['mil_missiles','mil_drone_force'], effects:{military:-10,stability:-15,relations_israel:-40,relations_usa:-20,popularity:20,factions_revolutionaries:25,nuclear_pressure:20}, effectsText:['-10 Mil.','Guerre avec Israel','+20 Popularite','+20 Pression'] },
  war_iraq_influence: { id:'war_iraq_influence', branch:'war', path:null, title:"Domination de l\'Irak", desc:"Les milices pro-iraniennes prennent le controle de Baghdad. L'Irak devient un Etat satellite de facto.", cost:6, requires:['mil_proxy_network'], effects:{relations_iraq:35,military:8,stability:5,relations_usa:-15,relations_europe:-10}, effectsText:['+35 Irak','+8 Militaire','-15 USA','-10 Europe'] },
  war_yemen_houthis:  { id:'war_yemen_houthis',  branch:'war', path:null, title:'Front Houthis au Yemen', desc:"Armer et coordonner les Houthis. Bloquer la mer Rouge, frapper les Emirats et l\'Arabie Saoudite.", cost:5, requires:['mil_proxy_network'], effects:{relations_saudiArabia:-20,military:5,relations_hezbollah:15,relations_russia:5}, effectsText:['-20 Arabie S.','+5 Militaire','+15 Hezbollah'] },
  war_cyber_sabotage: { id:'war_cyber_sabotage', branch:'war', path:null, title:'Stuxnet en Sens Inverse', desc:"Cibler les infrastructures critiques israeliennes et americaines — centrales, reseaux electriques, systemes bancaires.", cost:5, requires:['mil_cyber_unit'], effects:{military:5,relations_israel:-15,relations_usa:-15,nuclear_pressure:10}, effectsText:['+5 Militaire','-15 Israel','-15 USA','+10 Pression'] },
  war_saudi_war:      { id:'war_saudi_war',      branch:'war', path:null, title:'Guerre par Procuration — Riyad', desc:"Lancer une offensive coordonnee proxies+drones sur les champs petroliferes saoudiens. Faire plier la monarchie wahhabite.", cost:8, requires:['war_yemen_houthis','mil_drone_force'], effects:{economy:10,military:-5,stability:-10,relations_saudiArabia:-50,relations_russia:10}, effectsText:['+10 Economie','-5 Militaire','Guerre avec Arabie S.','+10 Russie'] },

  // ── ECO AVANCÉ ──────────────────────────────────────────────
  eco_tech_sector:     { id:'eco_tech_sector',     branch:'eco', path:null, title:'Silicon Téhéran', desc:"Développer un hub technologique national : startups, IA, logiciels de défense. L\'Iran technologique.", cost:5, requires:['eco_industrialise'], effects:{economy:15,military:5,factions_reformists:15,popularity:10}, effectsText:['+15 Economie','+5 Militaire','+15 Reformistes','+10 Popularite'] },
  eco_nuclear_civil:   { id:'eco_nuclear_civil',   branch:'eco', path:null, title:'Nucléaire Civil — Energie', desc:"Construire 8 centrales nucléaires civiles. L\'Iran indépendant énergétiquement. Couverture diplomatique idéale.", cost:6, requires:['eco_industrialise'], effects:{economy:18,nuclear_program:20,relations_russia:15,nuclear_pressure:5}, effectsText:['+18 Economie','+20 Prog.Nuc.','couverture diplomatique'] },
  eco_defense_industry:{ id:'eco_defense_industry',branch:'eco', path:null, title:"Industrie d\'Armement Nationale", desc:"Fabriquer en Iran : chars Karrar, avions Kowsar, drones Shahed. Autonomie totale. Exportation vers la Russie et Venezuela.", cost:6, requires:['eco_industrialise','mil_missiles'], effects:{economy:20,military:15,relations_russia:10,relations_china:10}, effectsText:['+20 Economie','+15 Militaire','+10 Russie'] },
  eco_tourism:         { id:'eco_tourism',         branch:'eco', path:null, title:'Tourisme Culturel — Persépolis', desc:"Ouvrir l\'Iran au tourisme mondial. Persépolis, Ispahan, Chiraz. Devises étrangères et soft power persan.", cost:4, requires:['eco_bazar_reform'], effects:{economy:12,relations_europe:15,popularity:12,religiosity:-5}, effectsText:['+12 Economie','+15 Europe','+12 Popularite'] },
  eco_gas_north:       { id:'eco_gas_north',       branch:'eco', path:null, title:"Gazoduc Vers l\'Inde", desc:"Construire le pipeline IPI : Iran-Pakistan-Inde. 25 ans de contrats gaziers garantis. Pivot géopolitique vers l'Asie.", cost:7, requires:['eco_russia_energy'], effects:{economy:25,relations_russia:5,relations_india:20,relations_usa:-15}, effectsText:['+25 Economie','+20 Inde','-15 USA'] },
  eco_crypto_sanctions:{ id:'eco_crypto_sanctions',branch:'eco', path:null, title:"Cryptoéconomie de l\'Ombre", desc:"Utiliser le Bitcoin et les monnaies numériques pour contourner SWIFT. Les sanctions deviennent poreuses.", cost:5, requires:['eco_sanctions_bust'], effects:{economy:15,factions_bazaaris:20,relations_usa:-5}, effectsText:['+15 Economie','+20 Bazaaris','-5 USA'] },
  eco_food_sovereign:  { id:'eco_food_sovereign',  branch:'eco', path:null, title:'Souveraineté Alimentaire', desc:"Développer l\'agriculture irriguée, les silos, les réserves stratégiques. Plus jamais dépendant des importations.", cost:5, requires:['eco_welfare_state'], effects:{economy:10,popularity:18,stability:12,factions_revolutionaries:8}, effectsText:['+10 Economie','+18 Popularite','+12 Stabilite'] },

  // ── MIL AVANCÉ ──────────────────────────────────────────────
  mil_air_defense:     { id:'mil_air_defense',     branch:'mil', path:null, title:'Bouclier Aérien S-300+', desc:"Déployer des systèmes de défense anti-aérienne russes S-300 et iraniens Bavar-373 sur tout le territoire.", cost:6, requires:['mil_missiles'], effects:{military:20,nuclear_pressure:-15,stability:10,relations_russia:15}, effectsText:['+20 Militaire','-15 Pression Nuc.','+10 Stabilite'] },
  mil_submarine:       { id:'mil_submarine',       branch:'mil', path:null, title:'Flotte Sous-Marine du Golfe', desc:"3 sous-marins Ghadir peuvent fermer le détroit d'Ormuz en 24h. La terreur silencieuse du Golfe Persique.", cost:6, requires:['mil_navy_gulf'], effects:{military:20,stability:8,relations_usa:-15,relations_europe:-10}, effectsText:['+20 Militaire','+8 Stabilite','-15 USA'] },
  mil_space_program:   { id:'mil_space_program',   branch:'mil', path:null, title:'Programme Spatial Militaire', desc:"Lancer des satellites espions iraniens. Surveiller Israël, les bases US, les flottes ennemies en temps réel.", cost:7, requires:['mil_cyber_unit','mil_missiles'], effects:{military:15,nuclear_program:10,stability:5,relations_usa:-20}, effectsText:['+15 Militaire','+10 Prog.Nuc.','-20 USA'] },
  mil_wmd_deterrence:  { id:'mil_wmd_deterrence',  branch:'mil', path:null, title:'Dissuasion Chimique', desc:"Développer des capacités de dissuasion chimique tactique. Interdit par les traités, mais qui contrôle vraiment ?", cost:6, requires:['mil_irgc_expand'], effects:{military:15,stability:5,relations_europe:-20,nuclear_pressure:10,factions_revolutionaries:20}, effectsText:['+15 Militaire','-20 Europe','+10 Pression'] },
  mil_elite_forces:    { id:'mil_elite_forces',    branch:'mil', path:null, title:'Forces Spéciales Saberin', desc:"Entraîner 10 000 soldats d'élite Saberin aux opérations clandestines, sabotage, assassinats ciblés.", cost:5, requires:['mil_proxy_network'], effects:{military:15,stability:8,factions_military:15,pp:10}, effectsText:['+15 Militaire','+8 Stabilite','+15 Armee'] },

  // ── MILITAIRE CHEMIN AYATOLLAH — Jihad et Résistance ─────
  aya_mil_martyrdom:    { id:'aya_mil_martyrdom',    branch:'mil', path:'aya', title:'Doctrine du Martyre', desc:"Former des soldats prêts au sacrifice suprême. La foi remplace la peur. Les Bassidji chargent sur les mines.", cost:4, requires:['mil_conscription','aya_sharia'], effects:{military:20,factions_revolutionaries:25,factions_clergy:15,legitimacy:10,economy:-5}, effectsText:['+20 Militaire','+25 Révolutionnaires','+15 Clergé','+10 Légitimité'] },
  aya_mil_holy_war:     { id:'aya_mil_holy_war',     branch:'mil', path:'aya', title:'Djihad Offensif', desc:"Proclamer le djihad contre les États sionistes et impérialistes. Les recrues affluent de tout le monde chiite.", cost:5, requires:['aya_mil_martyrdom'], effects:{military:25,factions_revolutionaries:20,relations_hezbollah:20,relations_usa:-20,relations_israel:-20}, effectsText:['+25 Militaire','+20 Hézbollah','-20 USA','-20 Israël'] },
  aya_mil_shia_crescent:{ id:'aya_mil_shia_crescent',branch:'mil', path:'aya', title:'Croissant Chiite Armé', desc:"Unifier militairement les milices chiites d'Irak, Liban, Yémen, Syrie sous commandement IRGC-Qods.", cost:6, requires:['aya_mil_holy_war','aya_quds_force'], effects:{military:20,relations_hezbollah:25,relations_iraq:25,stability:10,nuclear_pressure:-5}, effectsText:['+20 Militaire','+25 Hézbollah','+25 Irak','+10 Stabilité'] },

  // ── MILITAIRE CHEMIN SHAH — Empire et Puissance Régionale ─
  shah_mil_imperial_army:{ id:'shah_mil_imperial_army',branch:'mil', path:'shah', title:'Armée Impériale Modernisée', desc:"Réformer l\'armée sur le modèle occidental. Officiers formés à West Point, Sandhurst, Saint-Cyr. F-14 Tomcat.", cost:5, requires:['mil_conscription','shah_western_alliance'], effects:{military:25,relations_usa:10,relations_europe:10,factions_royalists:20,legitimacy:10}, effectsText:['+25 Militaire','+10 USA','+10 Europe','+20 Royalistes','+10 Légitimité'] },
  shah_mil_superpower:  { id:'shah_mil_superpower',  branch:'mil', path:'shah', title:'Quatrième Puissance Mondiale', desc:"L\'Iran achète les armes les plus avancées au monde. F-16, chars Abrams, frégates. L\'ambition de Pahlavi II.", cost:7, requires:['shah_mil_imperial_army','shah_gulf_hegemon'], effects:{military:35,relations_usa:20,economy:-10,legitimacy:20,factions_royalists:25}, effectsText:['+35 Militaire','+20 USA','-10 Économie','+20 Légitimité'] },
  shah_mil_nato_link:   { id:'shah_mil_nato_link',   branch:'mil', path:'shah', title:'Coopération OTAN-Iran', desc:"L\'Iran obtient le statut de partenaire privilégié de l\'OTAN. Exercices conjoints, renseignement partagé.", cost:5, requires:['shah_mil_imperial_army','shah_cento_pact'], effects:{military:20,relations_usa:25,relations_europe:20,stability:10,relations_russia:-25}, effectsText:['+20 Militaire','+25 USA','+20 Europe','-25 Russie'] },

  // ── MILITAIRE CHEMIN COMMUNISTE — Armée Populaire ─────────
  com_mil_red_army:     { id:'com_mil_red_army',     branch:'mil', path:'com', title:'Armée Rouge Islamique', desc:"Refondre l\'armée sur le modèle de l\'APL chinoise : commissaires politiques, soldats-ouvriers, idéologie marxiste.", cost:5, requires:['mil_conscription','com_persian_soviet'], effects:{military:20,factions_communists:20,factions_military:-10,stability:10,economy:-5}, effectsText:['+20 Militaire','+20 Communistes','-10 Armée (loyauté)','+10 Stabilité'] },
  com_mil_union:        { id:'com_mil_union',        branch:'mil', path:'com', title:'Union Militaire Communiste Moyen-Orient', desc:"Former un pacte militaire avec l\'Irak socialiste, la Syrie baasiste, le Yémen du Sud. Une OTCO arabe.", cost:7, requires:['com_mil_red_army','com_export_revolution'], effects:{military:25,relations_iraq:30,stability:15,relations_usa:-25,relations_europe:-15}, effectsText:['+25 Militaire','+30 Irak','+15 Stabilité','-25 USA','-15 Europe'] },
  com_mil_nukes_people: { id:'com_mil_nukes_people', branch:'mil', path:'com', title:'La Bombe du Peuple', desc:"Développer l\'arme nucléaire sous une doctrine marxiste : la bombe appartient au prolétariat mondial.", cost:7, requires:['com_mil_red_army','com_nuclear_doctrine'], effects:{nuclear_program:35,nuclear_enrichment:25,military:15,relations_usa:-30,nuclear_pressure:20}, effectsText:['+35 Programme Nuc.','+25 Enrichissement','+15 Militaire','-30 USA'] },

  // ── MILITAIRE CHEMIN SOCIALISTE — Défense Progressiste ─────
  soc_mil_peoples_guard:{ id:'soc_mil_peoples_guard',branch:'mil', path:'soc', title:'Garde Populaire Démocratique', desc:"Une armée de citoyens-soldats, sous contrôle parlementaire. Défense territoriale, non offensive.", cost:4, requires:['mil_conscription','soc_workers_party'], effects:{military:15,legitimacy:15,factions_reformists:15,factions_communists:10,stability:5}, effectsText:['+15 Militaire','+15 Légitimité','+15 Réformistes','+10 Communistes'] },
  soc_mil_nonaligned:   { id:'soc_mil_nonaligned',   branch:'mil', path:'soc', title:'Non-Alignement Armé', desc:"L\'Iran socialiste refuse les blocs. Membre fondateur d'une nouvelle organisation de défense du Sud global.", cost:5, requires:['soc_mil_peoples_guard'], effects:{military:15,legitimacy:25,relations_russia:10,relations_china:10,relations_usa:-5,relations_europe:5}, effectsText:['+15 Militaire','+25 Légitimité','+10 Russie','+10 Chine'] },

  mil_warbonds:
          { id:'mil_warbonds',        branch:'mil', path:null, title:'Bons de Guerre — Mobilisation', desc:"Émettre des obligations de défense nationale. Financer l\'armée par le peuple — et souder la nation contre l\'ennemi.", cost:4, requires:['mil_conscription'], effects:{military:8,economy:-5,pp:12,popularity:10,factions_revolutionaries:15}, effectsText:['+8 Militaire','-5 Economie','+12 PP','+10 Popularite'] },

  // ── WAR AVANCÉ ──────────────────────────────────────────────
  war_syria_intervention:{ id:'war_syria_intervention', branch:'war', path:null, title:'Intervention en Syrie', desc:"Envoyer les Gardiens soutenir Assad. Maintenir la route terrestre vers le Liban. L\'arc chiite passe par Damas.", cost:6, requires:['mil_proxy_network'], effects:{military:-5,stability:-5,relations_hezbollah:20,relations_russia:15,relations_usa:-10,relations_europe:-15}, effectsText:['-5 Militaire','Arc chiite consolidé','-10 USA'] },
  war_lebanon_front:   { id:'war_lebanon_front',   branch:'war', path:null, title:'Front Libanais — Guerre Ouverte', desc:"Ordonner au Hezbollah de lancer une offensive totale sur Israël depuis le Nord. 100 000 roquettes stockées.", cost:7, requires:['war_syria_intervention','mil_proxy_network'], effects:{military:-8,stability:-10,relations_hezbollah:15,relations_israel:-30,relations_usa:-20,popularity:15}, effectsText:['Guerre avec Israel','+15 Popularite Interne','-20 USA'] },
  war_gulf_mines:      { id:'war_gulf_mines',      branch:'war', path:null, title:"Minage du Détroit d\'Ormuz", desc:"Poser secrètement des mines dans le détroit. Le prix du pétrole s'envole. L'économie mondiale tremble.", cost:5, requires:['mil_submarine'], effects:{economy:15,relations_usa:-30,relations_europe:-20,stability:-8,military:5}, effectsText:['+15 Economie (petrole)','-30 USA','-20 Europe','-8 Stabilite'] },
  war_nuclear_test:    { id:'war_nuclear_test',    branch:'war', path:null, title:'Test Nucléaire — Désert de Lout', desc:"Faire exploser une bombe dans le désert de Lout. Franchir le Rubicon nucléaire. Aucun retour en arrière.", cost:9, requires:['mil_air_defense','mil_wmd_deterrence'], effects:{military:20,nuclear_pressure:40,nuclear_warheads:1,relations_usa:-40,relations_europe:-30,popularity:25,legitimacy:20}, effectsText:['BOMBE !!! +20 Militaire','+1 Ogive','+40 Pression','+25 Popularite'] },
  war_strait_close:    { id:'war_strait_close',    branch:'war', path:null, title:"Fermeture du Détroit d\'Ormuz", desc:"Fermer officiellement le détroit d'Ormuz à tout trafic. Acte de guerre économique mondial. Jeu de poker ultime.", cost:8, requires:['war_gulf_mines','mil_submarine'], effects:{economy:20,military:-15,stability:-15,relations_usa:-40,relations_europe:-35,popularity:20}, effectsText:['+20 Economie','-40 USA','-35 Europe','Risque de Guerre'] },
  war_karbala_operation:{ id:'war_karbala_operation', branch:'war', path:null, title:'Opération Karbala — Bagdad', desc:"Prendre le contrôle direct de Bagdad via les milices. Placer un premier ministre iranien de facto à la tête de l\'Irak.", cost:8, requires:['war_iraq_influence','mil_elite_forces'], effects:{military:5,relations_iraq:40,stability:-10,relations_usa:-25,relations_europe:-15,factions_revolutionaries:20}, effectsText:['+40 Irak','Contrôle de Bagdad','-25 USA'] },


  // ── CHEMIN DU SHAH ──────────────────────────────────────────
  shah_restore_order:   { id:'shah_restore_order',   branch:'shah', path:'shah', pathTrigger:'shah', leaderChange:'pahlaviReza', title:"Restauration de l'Ordre", desc:"Mettre fin au chaos revolutionnaire. La garde imperiale reprend position.", cost:4, requires:[], effects:{stability:15,religiosity:-10,relations_usa:20,factions_royalists:25}, effectsText:['+15 Stabilite','-10 Religiosite','+20 USA','+25 Royalistes'] },
  shah_contact_pahlavi: { id:'shah_contact_pahlavi', branch:'shah', path:'shah', title:'Contact avec Reza Pahlavi', desc:"Etablir des lignes de communication secretes avec Reza Pahlavi II en exil.", cost:5, requires:['shah_restore_order'], effects:{stability:5,relations_usa:30,economy:10}, effectsText:['+5 Stabilite','+30 USA','+10 Economie'] },
  shah_referendum:      { id:'shah_referendum',      branch:'shah', path:'shah', title:'Referendum Monarchique', desc:"Organiser un referendum sur le retour de la monarchie constitutionnelle.", cost:6, requires:['shah_restore_order'], effects:{legitimacy:20,stability:-10,popularity:15}, effectsText:['+20 Legitimite','-10 Stabilite','+15 Popularite'] },
  shah_western_alliance:{ id:'shah_western_alliance',branch:'shah', path:'shah', title:'Alliance Occidentale', desc:"Signer des accords de defense avec les Etats-Unis et l\'OTAN.", cost:5, requires:['shah_contact_pahlavi'], effects:{military:20,relations_usa:25,relations_europe:15,factions_clergy:-15}, effectsText:['+20 Militaire','+25 USA','+15 Europe','-15 Clerge'] },
  shah_modernisation:   { id:'shah_modernisation',   branch:'shah', path:'shah', title:'Revolution Blanche 2.0', desc:"Relancer la modernisation : education des femmes, industrialisation, secularisation.", cost:6, requires:['shah_referendum'], effects:{economy:20,religiosity:-20,popularity:15,relations_europe:20,factions_clergy:-25}, effectsText:['+20 Economie','-20 Religiosite','+15 Pop.','+20 Europe','-25 Clerge'] },
  shah_oil_wealth:      { id:'shah_oil_wealth',      branch:'shah', path:'shah', title:'Consortium Petrolier Imperial', desc:"Renogocier les contrats petroliers avec les compagnies occidentales.", cost:4, requires:['shah_western_alliance'], effects:{economy:25,relations_usa:15,relations_europe:10,factions_bazaaris:20}, effectsText:['+25 Economie','+15 USA','+10 Europe','+20 Bazaaris'] },
  shah_imperial_guard:  { id:'shah_imperial_guard',  branch:'shah', path:'shah', title:'Garde Imperiale Restauree', desc:"Reconstituer la SAVAK et les forces d'elite. Securiser le trone.", cost:5, requires:['shah_western_alliance'], effects:{military:15,stability:10,factions_clergy:-10,factions_revolutionaries:-20}, effectsText:['+15 Militaire','+10 Stabilite','-10 Clerge','-20 Rev.'] },
  shah_savak_net:       { id:'shah_savak_net',       branch:'shah', path:'shah', title:'Reseau SAVAK International', desc:"Etendre les services secrets imperiaux. Surveiller, infiltrer, neutraliser les opposants en Iran et en diaspora.", cost:5, requires:['shah_imperial_guard'], effects:{stability:15,legitimacy:-5,relations_europe:-10,factions_royalists:15}, effectsText:['+15 Stabilite','-5 Legitimite','-10 Europe','+15 Royalistes'] },
  shah_iso_programme:   { id:'shah_iso_programme',   branch:'shah', path:'shah', title:'Programme Spatial Iranien', desc:"Lancer des satellites avec l\'aide americaine. L\'Iran shah devient une puissance spatiale regionale.", cost:6, requires:['shah_modernisation','shah_oil_wealth'], effects:{economy:10,military:10,legitimacy:15,relations_usa:10}, effectsText:['+10 Economie','+10 Militaire','+15 Legitimite','+10 USA'] },
  shah_return_shah:     { id:'shah_return_shah',     branch:'shah', path:'shah', isChoicePoint:'shah', title:'Le Retour du Shah', desc:"Reza Pahlavi II revient a Teheran. La monarchie constitutionnelle est proclamee. Mais le chemin continue.", cost:8, requires:['shah_contact_pahlavi','shah_modernisation'], effects:{legitimacy:25,stability:20,relations_usa:40,religiosity:-25,factions_clergy:-30}, effectsText:['+25 Legitimite','+20 Stabilite','+40 USA','-25 Religiosite','-30 Clerge'] },
  shah_imperial_iran:   { id:'shah_imperial_iran',   branch:'shah', path:'shah', title:'Empire Iranien Neo-Achemenide', desc:"L\'Iran imperial devient la puissance dominante du Golfe, modele pour tout le Moyen-Orient moderate. Apogee de la monarchie.", cost:8, requires:['shah_return_shah','shah_iso_programme'], effects:{legitimacy:25,economy:20,military:15,popularity:15,relations_usa:20}, effectsText:['+25 Legitimite','+20 Economie','+15 Militaire','+15 Pop.'] },

  // ── CHEMIN DE L'AYATOLLAH ────────────────────────────────────
  aya_sharia:              { id:'aya_sharia',              branch:'aya', path:'aya', pathTrigger:'aya', title:'Promulgation de la Charia', desc:"Inscrire la loi islamique comme fondement absolu de l\'Etat. Velayat-e Faqih.", cost:3, requires:[], effects:{religiosity:15,legitimacy:10,stability:10,relations_usa:-20,factions_clergy:20}, effectsText:['+15 Religiosite','+10 Legitimite','-20 USA','+20 Clerge'] },
  aya_revolutionary_guards:{ id:'aya_revolutionary_guards',branch:'aya', path:'aya', title:'Corps des Gardiens', desc:"Institutionnaliser les Gardiens de la Revolution comme garde pretorienne du regime.", cost:4, requires:['aya_sharia'], effects:{military:20,stability:10,pp:10}, effectsText:['+20 Militaire','+10 Stabilite','+10 PP'] },
  aya_export_revolution:   { id:'aya_export_revolution',   branch:'aya', path:'aya', title:'Exporter la Revolution', desc:"Soutenir les mouvements islamistes : Hezbollah, Hamas, milices en Irak.", cost:5, requires:['aya_sharia'], effects:{relations_israel:-15,relations_usa:-20,relations_hezbollah:20,stability:-5}, effectsText:['-15 Israel','-20 USA','+20 Hezbollah','-5 Stabilite'] },
  aya_purge_dissidents:    { id:'aya_purge_dissidents',    branch:'aya', path:'aya', title:'Purge des Dissidents', desc:"Eliminer systematiquement les opposants. Consolider la theocratie sans opposition.", cost:4, requires:['aya_revolutionary_guards'], effects:{stability:15,legitimacy:-5,factions_revolutionaries:20,factions_reformists:-25,relations_europe:-15}, effectsText:['+15 Stabilite','-5 Legitimite','+20 Rev.','-25 Reform.'] },
  aya_quds_force:          { id:'aya_quds_force',          branch:'aya', path:'aya', title:'Force Qods', desc:"Creer l\'unite d'elite secrete de Soleimani. Operations exterieures permanentes.", cost:5, requires:['aya_export_revolution','aya_purge_dissidents'], effects:{military:15,relations_hezbollah:15,relations_iraq:20,relations_israel:-10,stability:5}, effectsText:['+15 Militaire','+15 Hezbollah','+20 Irak','-10 Israel'] },
  aya_nuclear:             { id:'aya_nuclear',             branch:'aya', path:'aya', title:'Bouclier Nucleaire', desc:"Lancer le programme nucleaire. La bombe comme assurance-vie ultime du regime.", cost:6, requires:['aya_revolutionary_guards'], effects:{nuclear_program:30,nuclear_enrichment:25,relations_usa:-25,relations_israel:-20}, effectsText:['+30 Prog.Nuc.','+25 Enrichis.','-25 USA','-20 Israel'] },
  aya_resistance_economy:  { id:'aya_resistance_economy',  branch:'aya', path:'aya', title:"Economie de Resistance", desc:"Contourner les sanctions via Russie, Chine, Coree du Nord. Autarcie assumee.", cost:5, requires:['aya_purge_dissidents'], effects:{economy:15,relations_russia:20,relations_china:20,nuclear_pressure:-10}, effectsText:['+15 Economie','+20 Russie','+20 Chine','-10 Pression'] },
  aya_arc_chiite:          { id:'aya_arc_chiite',          branch:'aya', path:'aya', title:'Arc Chiite Regional', desc:"Alliance Irak-Syrie-Liban sous influence iranienne. L\'Iran domine la region.", cost:6, requires:['aya_quds_force'], effects:{military:10,relations_iraq:25,relations_hezbollah:20,stability:10,legitimacy:15}, effectsText:['+10 Militaire','+25 Irak','+20 Hezbollah','+10 Stabilite'] },
  aya_khamenei_doctrine:   { id:'aya_khamenei_doctrine',   branch:'aya', path:'aya', title:'Doctrine Khamenei', desc:"Codifier la strategie de resistance : ni Est ni Ouest, Islam seul. L\'ideologie du regime est immortelle.", cost:5, requires:['aya_arc_chiite','aya_resistance_economy'], effects:{legitimacy:20,religiosity:15,stability:10,factions_clergy:20,factions_reformists:-10}, effectsText:['+20 Legitimite','+15 Religiosite','+10 Stabilite','+20 Clerge'] },
  aya_supreme_power:       { id:'aya_supreme_power',       branch:'aya', path:'aya', isChoicePoint:'aya', title:'Suprematie Theocratique', desc:"L\'Iran, coeur rayonnant de l\'Islam chiite. L\'hegemonie est atteinte — mais le jeu continue.", cost:7, requires:['aya_nuclear','aya_arc_chiite'], effects:{stability:20,military:15,legitimacy:20,pp:25}, effectsText:['+20 Stabilite','+15 Militaire','+20 Legitimite','+25 PP'] },

  // ── CHEMIN DEMOCRATIQUE ──────────────────────────────────────
  dem_elections:    { id:'dem_elections',    branch:'dem', path:'dem', pathTrigger:'dem', title:'Elections Libres', desc:"Organiser les premieres elections vraiment libres depuis la revolution.", cost:5, requires:[], effects:{legitimacy:20,popularity:25,stability:-5,religiosity:-10,factions_reformists:20}, effectsText:['+20 Legitimite','+25 Popularite','-5 Stabilite','-10 Religiosite'] },
  dem_civil_society:{ id:'dem_civil_society',branch:'dem', path:'dem', title:'Societe Civile', desc:"Liberaliser les associations, syndicats, ONG. Pluralite politique reelle.", cost:4, requires:['dem_elections'], effects:{legitimacy:10,popularity:10,stability:5}, effectsText:['+10 Legitimite','+10 Popularite','+5 Stabilite'] },
  dem_free_press:   { id:'dem_free_press',   branch:'dem', path:'dem', title:'Liberte de la Presse', desc:"Abolir la censure. La transparence comme outil de legitimite.", cost:3, requires:['dem_elections'], effects:{legitimacy:15,popularity:10,stability:-5,religiosity:-5}, effectsText:['+15 Legitimite','+10 Popularite','-5 Stabilite'] },
  dem_secular_state:{ id:'dem_secular_state',branch:'dem', path:'dem', title:'Etat Laic', desc:"Separer religion et Etat. Un Iran moderne inspire de la France.", cost:6, requires:['dem_civil_society'], effects:{religiosity:-25,legitimacy:10,popularity:15,relations_usa:25,relations_europe:30,factions_clergy:-20}, effectsText:['-25 Religiosite','+10 Legitimite','+15 Pop.','+25 USA','+30 Europe'] },
  dem_new_republic: { id:'dem_new_republic', branch:'dem', path:'dem', isChoicePoint:'rep', leaderChange:'mosaddegh', title:'La IIe Republique', desc:"Proclamer la Republique democratique. Constitution, droits fondamentaux, alternance. La voie socialiste reste ouverte.", cost:7, requires:['dem_civil_society','dem_free_press'], effects:{legitimacy:30,popularity:20,economy:15,relations_usa:30,relations_europe:25}, effectsText:['+30 Legitimite','+20 Popularite','+15 Economie','+30 USA','+25 Europe'] },
  dem_eu_partnership:{ id:'dem_eu_partnership',branch:'dem', path:'dem', title:'Partenariat Union Europeenne', desc:"Accords commerciaux, visa, cooperation universitaire. L\'Iran s'integre dans l\'espace europeen.", cost:5, requires:['dem_new_republic'], effects:{economy:20,relations_europe:30,legitimacy:10,factions_reformists:15}, effectsText:['+20 Economie','+30 Europe','+10 Legitimite','+15 Reformistes'] },
  dem_nato_dialog:   { id:'dem_nato_dialog',  branch:'dem', path:'dem', title:"Dialogue avec l\'OTAN", desc:"Negocier un statut de partenaire non-membre de l'OTAN. Securite collective sans adhesion formelle.", cost:6, requires:['dem_eu_partnership'], effects:{military:15,relations_usa:25,relations_europe:15,relations_russia:-15,factions_nationalists:-10}, effectsText:['+15 Militaire','+25 USA','+15 Europe','-15 Russie'] },

  // ── CHEMIN SOCIALISTE ────────────────────────────────────────

  // ── NOUVEAUX FOCUSES SHAH ─────────────────────────────────
  shah_nuclear_deal:    { id:'shah_nuclear_deal',    branch:'shah', path:'shah', title:'Accord Nucléaire avec Washington', desc:"En échange du soutien américain, l\'Iran renonce au nucléaire militaire. Compensé par un programme civil gigantesque.", cost:4, requires:['shah_western_alliance'], effects:{nuclear_pressure:-30,economy:15,relations_usa:20,relations_europe:15,nuclear_program:-20}, effectsText:['-30 Pression Nuc.','+15 Économie','+20 USA','-20 Programme'] },
  shah_persian_culture: { id:'shah_persian_culture', branch:'shah', path:'shah', title:'Renaissance Culturelle Persane', desc:"Réinvestir dans l\'identité iranienne pré-islamique : Persepolis, Nowruz, le zoroastrisme comme patrimoine. Un nationalisme laïc.", cost:4, requires:['shah_referendum'], effects:{legitimacy:20,religiosity:-15,popularity:15,relations_europe:10,factions_nationalists:25}, effectsText:['+20 Légitimité','-15 Religiosité','+15 Popularité','+25 Nationalistes'] },
  shah_secret_service:  { id:'shah_secret_service',  branch:'shah', path:'shah', title:'SAVAK — Main de Fer', desc:"La SAVAK infiltre toutes les organisations. Islamistes, communistes, libéraux — tous fichés, certains arrêtés.", cost:5, requires:['shah_imperial_guard'], effects:{stability:20,factions_clergy:-15,factions_nationalists:-10,factions_communists:-20,relations_europe:-15}, effectsText:['+20 Stabilité','-15 Clergé','-20 Communistes','-15 Europe'] },
  shah_gulf_hegemon:    { id:'shah_gulf_hegemon',    branch:'shah', path:'shah', title:'Gendarme du Golfe', desc:"Nixon propose à l\'Iran de jouer le rôle de puissance stabilisatrice du Golfe. Des milliards d'armements américains.", cost:6, requires:['shah_western_alliance'], effects:{military:30,relations_usa:20,economy:10,relations_europe:15,factions_nationalists:20}, effectsText:['+30 Militaire','+20 USA','+10 Économie','+20 Nationalistes'] },
  shah_women_rights:    { id:'shah_women_rights',    branch:'shah', path:'shah', title:"Révolution des Droits des Femmes", desc:"Droit de vote, accès aux universités, avocates et juges. L'Iran du Shah est un pionnier régional.", cost:4, requires:['shah_modernisation'], effects:{popularity:20,religiosity:-20,relations_europe:20,factions_clergy:-25,factions_reformists:20}, effectsText:['+20 Popularité','-20 Religiosité','+20 Europe','-25 Clergé','+20 Réformistes'] },
  shah_cento_pact:      { id:'shah_cento_pact',      branch:'shah', path:'shah', title:'Pacte CENTO Renforcé', desc:"Réactiver le pacte de Bagdad sous forme modernisée. Alliance militaire Iran-Turquie-Pakistan contre l\'URSS.", cost:5, requires:['shah_gulf_hegemon'], effects:{military:20,relations_usa:15,stability:10,factions_nationalists:15,relations_russia:-20}, effectsText:['+20 Militaire','+15 USA','+10 Stabilité','-20 Russie'] },

  // ── NOUVEAUX FOCUSES AYA ──────────────────────────────────
  aya_friday_prayer:    { id:'aya_friday_prayer',    branch:'aya', path:'aya', title:'Prêche du Vendredi Unifié', desc:"Centraliser les prières du vendredi sous contrôle de l\'État. Chaque imam lit le sermon approuvé par le Guide.", cost:3, requires:['aya_sharia'], effects:{religiosity:15,stability:10,factions_clergy:20,legitimacy:10,popularity:5}, effectsText:['+15 Religiosité','+10 Stabilité','+20 Clergé','+10 Légitimité'] },
  aya_mahdi_doctrine:   { id:'aya_mahdi_doctrine',   branch:'aya', path:'aya', title:'Doctrine du Mahdi', desc:"Développer une théologie politique : l\'Iran prépare le retour du Mahdi. La Révolution est un acte eschatologique.", cost:5, requires:['aya_friday_prayer'], effects:{religiosity:20,legitimacy:15,factions_clergy:25,factions_revolutionaries:20,relations_europe:-10}, effectsText:['+20 Religiosité','+15 Légitimité','+25 Clergé','+20 Révolutionnaires'] },
  aya_basij:            { id:'aya_basij',            branch:'aya', path:'aya', title:'Les Bassidji — Milice du Peuple', desc:"Mobiliser des millions de volontaires religieux. Force supplétive du régime, présente dans chaque ville.", cost:4, requires:['aya_revolutionary_guards'], effects:{military:15,stability:15,factions_revolutionaries:25,popularity:10,religiosity:10}, effectsText:['+15 Militaire','+15 Stabilité','+25 Révolutionnaires','+10 Popularité'] },
  aya_cultural_revolution:{ id:'aya_cultural_revolution',branch:'aya', path:'aya', title:'Révolution Culturelle Islamique', desc:"Islamiser les universités, purger les professeurs laïcs. La jeunesse sera formée dans la foi révolutionnaire.", cost:5, requires:['aya_purge_dissidents'], effects:{religiosity:25,factions_clergy:20,factions_reformists:-30,legitimacy:10,stability:5}, effectsText:['+25 Religiosité','+20 Clergé','-30 Réformistes','+10 Légitimité'] },
  aya_iran_contra:      { id:'aya_iran_contra',      branch:'aya', path:'aya', title:"L'Iran-Contra — Double Jeu", desc:"Vendre secrètement des armes aux États-Unis tout en maintenant la rhétorique anti-américaine. Pragmatisme cynique.", cost:5, requires:['aya_arc_chiite'], effects:{economy:20,military:10,relations_usa:5,pp:15,legitimacy:-10}, effectsText:['+20 Économie','+10 Militaire','+5 USA','+15 PP','-10 Légitimité'] },

  // ── NOUVEAUX FOCUSES DEM ─────────────────────────────────
  dem_constitution:     { id:'dem_constitution',     branch:'dem', path:'dem', title:'Constitution Démocratique', desc:"Rédiger et ratifier une constitution qui sépare pouvoirs, garantit droits fondamentaux et instaure un président élu.", cost:5, requires:['dem_civil_society','dem_free_press'], effects:{legitimacy:25,popularity:15,stability:10,factions_reformists:20,factions_clergy:-10}, effectsText:['+25 Légitimité','+15 Popularité','+10 Stabilité','+20 Réformistes','-10 Clergé'] },
  dem_diaspora:         { id:'dem_diaspora',         branch:'dem', path:'dem', title:'Retour de la Diaspora', desc:"Inviter les Iraniens de l\'étranger — ingénieurs, médecins, entrepreneurs — à rentrer bâtir le nouvel Iran.", cost:4, requires:['dem_constitution'], effects:{economy:20,popularity:15,legitimacy:10,relations_usa:10,relations_europe:15}, effectsText:['+20 Économie','+15 Popularité','+10 Légitimité','+10 USA','+15 Europe'] },
  dem_truth_commission: { id:'dem_truth_commission', branch:'dem', path:'dem', title:'Commission Vérité et Réconciliation', desc:"Juger symboliquement les crimes de la Révolution et du Shah. Réconcilier les Iraniens autour d'un récit commun.", cost:4, requires:['dem_secular_state'], effects:{legitimacy:20,stability:10,factions_reformists:25,factions_revolutionaries:-20,relations_europe:15}, effectsText:['+20 Légitimité','+10 Stabilité','+25 Réformistes','-20 Révolutionnaires','+15 Europe'] },
  dem_reform_judiciary: { id:'dem_reform_judiciary', branch:'dem', path:'dem', title:'Réforme de la Justice', desc:"Indépendance du judiciaire, abolition des tribunaux révolutionnaires, jury populaire. L\'état de droit, enfin.", cost:5, requires:['dem_constitution'], effects:{legitimacy:25,popularity:10,stability:5,factions_clergy:-15,factions_reformists:20}, effectsText:['+25 Légitimité','+10 Popularité','+5 Stabilité','-15 Clergé','+20 Réformistes'] },
  dem_green_energy:     { id:'dem_green_energy',     branch:'dem', path:'dem', title:'Transition Énergétique', desc:"Développer solaire, éolien, géothermie. Réduire la dépendance au pétrole et les émissions. L\'Iran vert.", cost:5, requires:['dem_eu_partnership'], effects:{economy:15,relations_europe:25,popularity:15,religiosity:-5,nuclear_pressure:-10}, effectsText:['+15 Économie','+25 Europe','+15 Popularité','-10 Pression Nucléaire'] },

  soc_workers_party:
    { id:'soc_workers_party',  branch:'soc', path:'soc', pathTrigger:'soc', title:'Parti des Travailleurs', desc:"Permettre au mouvement ouvrier de s'organiser librement. Nationalisation des industries.", cost:4, requires:['dem_new_republic'], effects:{factions_communists:20,economy:5,relations_russia:15,factions_bazaaris:-15}, effectsText:['+20 Communistes','+5 Economie','+15 Russie','-15 Bazaaris'] },
  soc_nationalisation:{ id:'soc_nationalisation', branch:'soc', path:'soc', title:'Nationalisation Totale', desc:"Nationaliser petrole, banques, grandes industries. L\'Etat prend les commandes.", cost:5, requires:['soc_workers_party'], effects:{economy:20,relations_usa:-30,relations_europe:-15,factions_bazaaris:-20,factions_communists:30}, effectsText:['+20 Economie','-30 USA','-15 Europe','-20 Bazaaris','+30 Communistes'] },
  soc_land_reform:    { id:'soc_land_reform',    branch:'soc', path:'soc', title:'Reforme Agraire', desc:"Redistribuer les terres des grands proprietaires aux paysans. La revolution dans les campagnes.", cost:5, requires:['soc_workers_party'], effects:{popularity:20,factions_communists:15,economy:8,factions_bazaaris:-10,stability:-5}, effectsText:['+20 Popularite','+15 Communistes','+8 Economie','-10 Bazaaris'] },
  soc_ussr_alliance:  { id:'soc_ussr_alliance',  branch:'soc', path:'soc', title:'Alliance avec Moscou', desc:"Traite d'amitie et de cooperation avec l\'URSS/Russie. Protection nucleaire, armes, conseil politique.", cost:6, requires:['soc_nationalisation'], effects:{military:20,relations_russia:35,relations_usa:-35,nuclear_pressure:-15,economy:10}, effectsText:['+20 Militaire','+35 Russie','-35 USA','-15 Pression Nuc.'] },
  soc_red_revolution: { id:'soc_red_revolution',  branch:'soc', path:'soc', pathTrigger:'com', isChoicePoint:'com', leaderChange:'tudeh', title:"Le Proletariat!", desc:"La revolution socialiste avance. L'Iran declare officiellement sa voie marxiste-islamique. Mais le jeu continue.", cost:8, requires:['soc_nationalisation','soc_land_reform'], effects:{legitimacy:15,economy:25,factions_communists:40,relations_russia:30,relations_china:25,relations_usa:-50}, effectsText:['+15 Legitimite','+25 Economie','+40 Communistes','+30 Russie','+25 Chine','-50 USA'] },

  // ── CHEMIN COMMUNISTE (apres red_revolution) ─────────────────

  // ── Mojtaba Khamenei focus
  aya_mojtaba_succession: {
    id:'aya_mojtaba_succession', branch:'aya', path:'aya', leaderChange:'mojtaba',
    title:'La Succession — Mojtaba Khamenei',
    desc:"Ali Khamenei désigne officiellement son fils Mojtaba comme successeur. La République Islamique devient de facto une monarchie théocratique héréditaire. Les durs approuvent. Les réformistes sont horrifiés. L'Occident est stupéfait.",
    cost:6, requires:['aya_khamenei_doctrine'],
    effects:{factions_revolutionaries:30, factions_clergy:20, factions_reformists:-25, legitimacy:10, stability:5},
    effectsText:['+30 Révolutionnaires','+20 Clergé','-25 Réformistes','👤 Mojtaba prend le pouvoir']
  },
  // ════ Extra Dem focuses ════
  dem_tech_revolution:  { id:'dem_tech_revolution',  branch:'dem', path:'dem', title:'Révolution Tech — Silicon Persia', desc:"Créer un écosystème de startups à Téhéran. Capital-risque américain et européen bienvenu. L'Iran devient le hub tech du Moyen-Orient.", cost:5, requires:['dem_secular_state'], effects:{economy:25,popularity:20,legitimacy:10,relations_usa:15,relations_europe:15}, effectsText:['+25 Économie','+20 Popularité','🚀 Silicon Persia'] },
  dem_oil_privatize:    { id:'dem_oil_privatize',    branch:'dem', path:'dem', title:'Privatisation du Pétrole', desc:"Mettre fin au monopole d'État sur le pétrole. Des compagnies internationales reviennent. L'économie redémarre — mais la souveraineté énergétique part avec.", cost:6, requires:['dem_market_reform'], effects:{economy:30,legitimacy:-10,factions_nationalists:-25,relations_usa:20,relations_europe:25}, effectsText:['+30 Économie','-25 Nationalistes','⚠ Controverse'] },
  dem_women_rights:     { id:'dem_women_rights',     branch:'dem', path:'dem', title:'Droits des Femmes — Réforme Constitutionnelle', desc:"Inscrire l'égalité dans la constitution. Droit au divorce, à la garde des enfants, à la présidence. Un signal civilisationnel fort.", cost:4, requires:['dem_secular_state'], effects:{popularity:25,legitimacy:15,factions_reformists:20,factions_clergy:-20,relations_europe:20}, effectsText:['+25 Popularité','+20 Réformistes','-20 Clergé'] },
  dem_anti_corruption:  { id:'dem_anti_corruption',  branch:'dem', path:'dem', title:'Commission Anti-Corruption', desc:"Juger les mollahs corrompus et les officiers véreux. Populaire mais dangereux — certains ont des armées privées.", cost:5, requires:['dem_constitution'], effects:{legitimacy:30,popularity:25,factions_clergy:-15,factions_military:-10,stability:-5,coupThreat:15}, effectsText:['+30 Légitimité','+25 Popularité','⚠ +15 Risque Coup'] },
  dem_nato_bid:         { id:'dem_nato_bid',         branch:'dem', path:'rep', title:"Candidature à l'OTAN", desc:"Demander officiellement le statut de membre de l'OTAN. Garantie de sécurité absolue — mais fin définitive de l'équilibre Est-Ouest.", cost:7, requires:['dem_nato_dialog','rep_secular_constitution'], effects:{military:20,relations_usa:35,relations_europe:25,relations_russia:-30,relations_china:-20,stability:15}, effectsText:['🛡️ Sécurité OTAN','+35 USA','-30 Russie'] },

  // ════ Extra Shah focuses ════
  shah_constitutional_monarchy: { id:'shah_constitutional_monarchy', branch:'shah', path:'shah', title:'Monarchie Constitutionnelle Stricte', desc:"Abolir les pouvoirs arbitraires du Shah. Parlement fort, premier ministre élu, judiciaire indépendant. Une monarchie à l'anglaise.", cost:5, requires:['shah_referendum'], effects:{legitimacy:25,popularity:20,stability:15,factions_royalists:10,factions_reformists:15,relations_europe:20}, effectsText:['+25 Légitimité','+20 Popularité','🇬🇧 Modèle Westminster'] },
  shah_pahlavi_foundation:      { id:'shah_pahlavi_foundation',      branch:'shah', path:'shah', title:'Fondation Pahlavi — Soft Power Culturel', desc:"Restaurer le réseau culturel iranien international. Bourses, musées, expositions de la civilisation persane. L'Iran pré-révolutionnaire comme modèle d'inspiration.", cost:4, requires:['shah_persian_culture'], effects:{legitimacy:15,popularity:15,relations_europe:15,relations_usa:10}, effectsText:['+15 Légitimité','🏛 Rayonnement culturel'] },
  shah_economic_liberalism:     { id:'shah_economic_liberalism',     branch:'shah', path:'shah', title:'Révolution Blanche 2.0 — Libéralisme Économique', desc:"Relancer le programme de modernisation du Shah. Zones économiques spéciales, ouverture aux investissements, agriculture privatisée.", cost:5, requires:['shah_oil_wealth'], effects:{economy:25,popularity:10,factions_royalists:15,factions_bazaaris:20,relations_usa:15}, effectsText:['+25 Économie','+20 Bazaaris','💰 Investissements étrangers'] },
  shah_secret_trials:           { id:'shah_secret_trials',           branch:'shah', path:'shah', title:'Procès des Mollahs', desc:"Juger les leaders islamistes de la révolution. Justice ou vendetta ? Le monde surveille. Khomeini en effigie dans un tribunal que personne ne reconnaîtra.", cost:6, requires:['shah_savak_net'], effects:{legitimacy:20,popularity:30,stability:-15,factions_clergy:-35,relations_europe:-15,coupThreat:10}, effectsText:['+30 Popularité','-35 Clergé','⚠ Risque instabilité'] },
  shah_iman_pahlavi_succession:  { id:'shah_iman_pahlavi_succession', branch:'shah', path:'shah', title:'Succession — Princesse Iman', desc:"Préparer la transition vers Iman Pahlavi. Une génération de rupture : moderne, féministe, diplômée de Harvard. Le Shah dynastique qui plaît à l'Occident.", cost:4, requires:['shah_constitutional_monarchy'], leaderChange:'imanPahlavi', effects:{popularity:20,legitimacy:15,relations_usa:20,relations_europe:25,factions_royalists:10}, effectsText:['👑 Iman Pahlavi','+ Popularité internationale'] },

  // ════ GOUVERNEMENT DE TRANSITION — Combler le Vide ════
  // Ces focuses s'affichent quand G.currentLeader.id === 'gouvernementTransition'
  // Ils débloquent un successeur selon le path actuel

  trans_stabilize: {
    id:'trans_stabilize', branch:'transition', path:null,
    title:"Stabiliser l'Executif", icon:'⚖️',
    desc:"Mettre fin a la paralysie institutionnelle. Ministeres, ordres clairs, l'armee jure fidelite a l'Etat.",
    cost:4, requires:[],
    effects:{stability:15, legitimacy:10, military:5},
    effectsText:['+15 Stabilité','+10 Légitimité','+5 Militaire']
  },
  trans_national_dialog: {
    id:'trans_national_dialog', branch:'transition', path:null,
    title:"Grand Dialogue National", icon:'🗣️',
    desc:"Réunir les factions, les oulémas, les généraux, les réformistes et la société civile autour d'une table. Forger un consensus sur l'avenir de l'Iran.",
    cost:5, requires:['trans_stabilize'],
    effects:{legitimacy:20, popularity:15, stability:5, factions_reformists:10, factions_nationalists:15},
    effectsText:['+20 Légitimité','+15 Popularité','+10 Réformistes']
  },
  trans_emergency_economy: {
    id:'trans_emergency_economy', branch:'transition', path:null,
    title:"Plan d'Urgence Economique", icon:'💰',
    desc:"Débloquer les réserves, suspendre les projets non-essentiels, cibler les subventions. Tenir l'économie le temps de la transition.",
    cost:4, requires:['trans_stabilize'],
    effects:{economy:15, inflation:-10, unemployment:-5, popularity:10},
    effectsText:['+15 Économie','−10 Inflation','−5 Chômage','+10 Popularité']
  },
  trans_constitution_review: {
    id:'trans_constitution_review', branch:'transition', path:null,
    title:"Revision Constitutionnelle d'Urgence", icon:'📜',
    desc:"Convoquer une assemblée constituante provisoire. Clarifier qui détient quoi pendant la transition. Poser les bases légales du régime suivant.",
    cost:6, requires:['trans_national_dialog'],
    effects:{legitimacy:25, stability:10, pp:15},
    effectsText:['+25 Légitimité','+10 Stabilité','+15 PP · Base légale établie']
  },
  trans_succession_vote: {
    id:'trans_succession_vote', branch:'transition', path:null,
    title:"Designer le Successeur - Combler le Vide", icon:'🗳️',
    desc:"L'heure est venue. La transition a préparé le terrain. Un successeur légitime peut maintenant être désigné selon les aspirations profondes de l'Iran.",
    cost:7, requires:['trans_constitution_review','trans_emergency_economy'],
    isChoicePoint:'succession_complete',
    effects:{legitimacy:15, stability:10},
    effectsText:['🔓 Débloque la succession légitime','Ouvre le choix du prochain leader']
  },

  // ════════════════════════════════════════════════════════════
  // PATH TECHNOCRATIE — Iran Technocratique (Rouhani/Zanganeh)
  // Arbre modernisme ultra-avancé : buffs éco/mil/stab élevés
  // mais tensions sociales, populisme et protestations
  // ════════════════════════════════════════════════════════════

  // ── RACINE ───────────────────────────────────────────────
  techno_mandate: {
    id:'techno_mandate', branch:'techno', path:'techno',
    title:'Mandat Technocratique', icon:'⚙️',
    desc:"Rouhani confie les ministères clés aux meilleurs ingénieurs et économistes iraniens. Le gouvernement devient un cabinet d'experts indépendants des factions idéologiques.",
    cost:4, requires:['root_consolidate'],
    isChoicePoint:'techno',
    effects:{legitimacy:15, stability:10, economy:10, pp:5},
    effectsText:['+15 Légitimité','+10 Stabilité','+10 Économie','Ouvre le path Technocratie']
  },

  // ── BRANCHE ÉCONOMIE & TECHNOLOGIE ─────────────────────
  techno_silicon_persia: {
    id:'techno_silicon_persia', branch:'techno', path:'techno',
    title:'Silicon Persia', icon:'💻',
    desc:"Création de la Zone Franche Technologique de Téhéran. Startups, VC iraniens de la diaspora, accélérateurs d'IA. L'Iran devient la Silicon Valley du Moyen-Orient.",
    cost:5, requires:['techno_mandate'],
    effects:{economy:20, unemployment:-15, relations_usa:10, relations_europe:15, popularity:-5, factions_reformists:15, factions_revolutionaries:-10},
    effectsText:['+20 Économie','-15 Chômage','+15 Europe','-5 Pop (fracture sociale)']
  },
  techno_nuclear_civilian: {
    id:'techno_nuclear_civilian', branch:'techno', path:'techno',
    title:'Nucléaire Civil Ultra', icon:'⚛️',
    desc:"Conversion massive du programme nucléaire vers l'énergie civile. 20 réacteurs planifiés. Coopération avec Corée du Sud, France et Russie. L'Iran exporte de l'électricité.",
    cost:6, requires:['techno_mandate'],
    effects:{economy:25, nuclear_pressure:-30, relations_europe:20, relations_usa:15, relations_russia:15, energy:30, military:-5},
    effectsText:['+25 Économie','-30 Pression Nucléaire','+20 Europe','+30 Énergie']
  },
  techno_ai_state: {
    id:'techno_ai_state', branch:'techno', path:'techno',
    title:"Intelligence Artificielle d'État", icon:'🤖',
    desc:"Programme national d'IA : surveillance intelligente des marchés, optimisation des subventions, prédiction des crises sociales. L'État voit tout, anticipe tout — au prix des libertés individuelles.",
    cost:7, requires:['techno_silicon_persia'],
    effects:{economy:30, stability:20, military:15, popularity:-15, factions_reformists:-20, factions_revolutionaries:5},
    effectsText:['+30 Économie','+20 Stabilité','+15 Militaire','-15 Popularité (surveillance)']
  },
  techno_petro_tech: {
    id:'techno_petro_tech', branch:'techno', path:'techno',
    title:'Pétrochimie 4.0', icon:'🏭',
    desc:"Modernisation totale des raffineries avec robotique et IA industrielle. Valeur ajoutée 10x par rapport au brut. L'Iran ne vend plus du pétrole — il vend des produits à haute valeur.",
    cost:6, requires:['techno_nuclear_civilian'],
    effects:{economy:35, oil_revenue:40, sanctions:-10, inflation:-15, unemployment:-10},
    effectsText:['+35 Économie','+40 Revenus Pétroliers','-15 Inflation']
  },
  techno_fintech: {
    id:'techno_fintech', branch:'techno', path:'techno',
    title:'Révolution FinTech & Crypto', icon:'🏦',
    desc:"Lancement du Rial Digital — CBDC iranienne. Contournement des sanctions via blockchain d'État. Système de paiement avec Chine, Russie, Turquie. Les sanctions perdent leur mordant.",
    cost:5, requires:['techno_silicon_persia'],
    effects:{economy:20, sanctions:-25, relations_china:15, relations_russia:10, popularity:-5},
    effectsText:['+20 Économie','-25 Sanctions','Contournement financier actif']
  },

  // ── BRANCHE MILITAIRE TECHNO ────────────────────────────
  techno_drone_swarm: {
    id:'techno_drone_swarm', branch:'techno', path:'techno',
    title:'Essaim de Drones Autonomes', icon:'🚁',
    desc:"L'IRGC Tech Division développe des essaims de drones IA — 10 000 unités autonomes capables de coordination sans opérateur humain. L'armée la plus avancée de la région.",
    cost:6, requires:['techno_ai_state'],
    effects:{military:30, deterrence:25, relations_usa:-15, relations_israel:-20, nuclear_pressure:10},
    effectsText:['+30 Militaire','+25 Dissuasion','-20 Israël (crainte technologique)']
  },
  techno_cyber_supremacy: {
    id:'techno_cyber_supremacy', branch:'techno', path:'techno',
    title:'Suprématie Cyber', icon:'🛡️',
    desc:"Unité 8200 iranienne — corps d'élite de 15 000 hackers d'État. Attaques sur infrastructures adverses, défense totale des systèmes critiques. L'Iran devient puissance cyber de premier rang.",
    cost:7, requires:['techno_ai_state'],
    effects:{military:25, deterrence:30, relations_usa:-20, relations_israel:-25, stability:10},
    effectsText:['+25 Militaire','+30 Dissuasion','Cyber-puissance mondiale']
  },
  techno_space_program: {
    id:'techno_space_program', branch:'techno', path:'techno',
    title:'Programme Spatial Iranien', icon:'🚀',
    desc:"ISA — Iranian Space Agency — sous direction technocratique. Satellites militaires, GPS indépendant, programme de missiles longue portée déguisé en lanceur civil. L'Iran dans les étoiles.",
    cost:8, requires:['techno_drone_swarm'],
    effects:{military:35, deterrence:35, prestige:30, nuclear_pressure:15, relations_usa:-25, relations_europe:-10, economy:10},
    effectsText:['+35 Militaire','+35 Dissuasion','+30 Prestige','Puissance spatiale']
  },
  techno_biotech_defense: {
    id:'techno_biotech_defense', branch:'techno', path:'techno',
    title:'Biotechnologie de Défense', icon:'🧬',
    desc:"Programme classified : vaccins militaires, protection NRBC, détection bioterrorisme. Officiellement civil — réellement dual-use avancé. L'armée est immunisée contre toute arme biologique.",
    cost:7, requires:['techno_cyber_supremacy'],
    effects:{military:20, stability:15, relations_usa:-10, relations_europe:-5, nuclear_pressure:5},
    effectsText:['+20 Militaire','+15 Stabilité','Défense NRBC totale']
  },

  // ── BRANCHE SOCIALE ─────────────────────────────────────
  techno_meritocracy: {
    id:'techno_meritocracy', branch:'techno', path:'techno',
    title:'Méritocratie Nationale', icon:'🎓',
    desc:"Réforme totale de la fonction publique : concours d'État rigoureux, fin du pistonnage révolutionnaire. Les ingénieurs remplacent les mollahs dans les ministères. Mais les perdants sont nombreux.",
    cost:5, requires:['techno_mandate'],
    effects:{stability:15, economy:10, factions_clergy:-20, factions_revolutionaries:-25, factions_reformists:20, factions_nationalists:15, popularity:-8},
    effectsText:['+15 Stabilité','+10 Économie','-25 Révolutionnaires','-20 Clergé']
  },
  techno_universal_income: {
    id:'techno_universal_income', branch:'techno', path:'techno',
    title:'Revenu Universel Technologique', icon:'💳',
    desc:"Dividende pétrolier et technologique versé à chaque citoyen via carte numérique. 500 000 rials par mois. Financé par les gains de la technocratie. Populaire — mais inflationniste.",
    cost:6, requires:['techno_meritocracy','techno_petro_tech'],
    effects:{popularity:25, legitimacy:15, inflation:15, factions_reformists:20, factions_clergy:-5, stability:10},
    effectsText:['+25 Popularité','+15 Légitimité','+15 Inflation','Dividende citoyen']
  },
  techno_education_reform: {
    id:'techno_education_reform', branch:'techno', path:'techno',
    title:"Réforme de l'Éducation STEM", icon:'📚',
    desc:"Refonte totale du curriculum : maths, sciences, informatique au cœur. Suppression des cours d'idéologie islamique obligatoire. Les écoles coraniques perdent leur monopole.",
    cost:5, requires:['techno_meritocracy'],
    effects:{economy:15, stability:5, factions_clergy:-30, factions_revolutionaries:-20, factions_reformists:25, factions_nationalists:10, popularity:10, religiosity:-15},
    effectsText:['+15 Économie','-30 Clergé','-15 Religiosité','Sécularisation éducative']
  },

  // ── BRANCHE DIPLOMATIE TECH ────────────────────────────
  techno_silicon_diplomacy: {
    id:'techno_silicon_diplomacy', branch:'techno', path:'techno',
    title:'Diplomatie Techno-Économique', icon:'🌐',
    desc:"L'Iran redéfinit ses alliances non sur l'idéologie mais sur les intérêts économiques tech. Accord avec UE pour joint-ventures IA, avec Corée pour semiconducteurs, avec Japon pour robotique.",
    cost:6, requires:['techno_silicon_persia','techno_nuclear_civilian'],
    effects:{relations_europe:30, relations_usa:20, sanctions:-20, legitimacy:15, factions_revolutionaries:-15, nuclear_pressure:-20},
    effectsText:['+30 Europe','+20 USA','-20 Sanctions','-20 Pression Nucléaire']
  },
  techno_brics_tech: {
    id:'techno_brics_tech', branch:'techno', path:'techno',
    title:'BRICS Tech — Pôle Numérique', icon:'🔗',
    desc:"L'Iran intègre le réseau BRICS Tech comme hub régional. Cloud souverain partagé, cybersécurité collective, IA de gouvernement. Pékin et Moscou financent, Téhéran héberge.",
    cost:5, requires:['techno_fintech'],
    effects:{relations_china:25, relations_russia:20, economy:20, military:10, relations_usa:-10, relations_europe:-5},
    effectsText:['+25 Chine','+20 Russie','+20 Économie','Hub BRICS Tech']
  },

  // ── VICTOIRE ────────────────────────────────────────────
  techno_iran_2050: {
    id:'techno_iran_2050', branch:'techno', path:'techno',
    title:"Iran 2050 — Vision Technocratique", icon:'🌟',
    desc:"La transformation est complète. L'Iran est la première économie du Moyen-Orient, puissance technologique mondiale, armée ultra-connectée, espace conquis. La technocratie a réussi là où l'idéologie a échoué.",
    cost:10, requires:['techno_universal_income','techno_space_program','techno_silicon_diplomacy','techno_education_reform'],
    isChoicePoint:'victory_techno',
    effects:{economy:50, military:40, stability:30, legitimacy:40, popularity:20},
    effectsText:['🏆 VICTOIRE TECHNOCRATIQUE','Iran puissance mondiale émergente']
  },


  com_tudeh_state:    { id:'com_tudeh_state',    branch:'com', path:'com', title:'Etat du Parti Tudeh', desc:"Le Parti communiste Tudeh devient parti unique. L\'Iran bascule dans le socialisme scientifique.", cost:5, requires:['soc_red_revolution'], effects:{stability:15,legitimacy:10,factions_communists:20,factions_bazaaris:-20,factions_clergy:-15}, effectsText:['+15 Stabilite','+10 Legitimite','+20 Communistes','-20 Bazaaris','-15 Clerge'] },
  com_collectivise:   { id:'com_collectivise',   branch:'com', path:'com', title:'Collectivisation', desc:"Transformer l\'agriculture en kolkhozes. L\'etat planifie toute la production alimentaire.", cost:5, requires:['com_tudeh_state'], effects:{economy:15,popularity:-10,factions_communists:15,stability:-5}, effectsText:['+15 Economie','-10 Popularite','+15 Communistes','-5 Stabilite'] },
  com_no_gods:        { id:'com_no_gods',        branch:'com', path:'com', title:'La Religion, Opium du Peuple', desc:"Campagne officielle d'atheisme d'Etat. Les mosquees deviennent des salles culturelles. Le clerge est dissous.", cost:6, requires:['com_tudeh_state'], effects:{religiosity:-40,factions_clergy:-40,stability:-15,factions_communists:25,relations_russia:10}, effectsText:['-40 Religiosite','-40 Clerge','-15 Stabilite','+25 Communistes','+10 Russie'] },
  com_proletarian_army:{ id:'com_proletarian_army',branch:'com', path:'com', title:'Armee du Peuple', desc:"Refonder l\'armee sur le modele sovietique. Commissaires politiques, officiers du Parti, doctrine marxiste.", cost:5, requires:['com_collectivise'], effects:{military:20,stability:10,factions_communists:15,factions_military:-10}, effectsText:['+20 Militaire','+10 Stabilite','+15 Communistes','-10 Armee'] },
  com_persian_soviet: { id:'com_persian_soviet', branch:'com', path:'com', isChoicePoint:'final_com', title:'Republique Populaire de Perse', desc:"L\'Iran devient officiellement la Republique Populaire Persane. La revolution est consommee. Mais le monde reagit.", cost:8, requires:['com_no_gods','com_proletarian_army'], effects:{legitimacy:20,economy:15,military:15,factions_communists:30,relations_russia:25,relations_usa:-40}, effectsText:['+20 Legitimite','+15 Economie','+15 Militaire','+30 Communistes','+25 Russie','-40 USA'] },

  // ── APPROFONDISSEMENT COMMUNISTE (apres com_persian_soviet) ──
  com_five_year_plan:   { id:'com_five_year_plan',   branch:'com', path:'com', title:'1er Plan Quinquennal', desc:"Planification centralise de l\'economie sur 5 ans. Acier, chimie, petrole, electricite. L\'URSS envoie ses ingenieurs.", cost:5, requires:['com_persian_soviet'], effects:{economy:20,military:5,factions_communists:10,relations_russia:15,factions_bazaaris:-15}, effectsText:['+20 Economie','+5 Militaire','+10 Communistes','+15 Russie','-15 Bazaaris'] },
  com_red_guard:        { id:'com_red_guard',        branch:'com', path:'com', title:'Gardes Rouges Islamiques', desc:"Former des brigades paramilitaires du Parti pour maintenir l\'ordre revolutionnaire. Terreur rouge.", cost:5, requires:['com_persian_soviet'], effects:{stability:15,military:10,factions_communists:15,legitimacy:-10,relations_europe:-15}, effectsText:['+15 Stabilite','+10 Militaire','+15 Communistes','-10 Legitimite','-15 Europe'] },
  com_export_revolution:{ id:'com_export_revolution',branch:'com', path:'com', title:'Exporter la Revolution Rouge', desc:"Financer les partis communistes arabes, kurdes, yemenites. La revolution persane s'etend.", cost:6, requires:['com_five_year_plan'], effects:{military:8,relations_russia:10,relations_iraq:15,relations_usa:-20,stability:-5}, effectsText:['+8 Militaire','+10 Russie','+15 Irak','-20 USA','-5 Stabilite'] },
  com_secret_police:    { id:'com_secret_police',    branch:'com', path:'com', title:'Police Secrete du Peuple', desc:"Creer le SAVAMA rouge — services secrets au service du Parti. Eliminer contre-revolutionnaires et agents CIA.", cost:5, requires:['com_red_guard'], effects:{stability:20,factions_communists:10,factions_reformists:-20,relations_europe:-10,pp:10}, effectsText:['+20 Stabilite','+10 Communistes','-20 Reformistes','-10 Europe','+10 PP'] },
  com_nuclear_doctrine: { id:'com_nuclear_doctrine', branch:'com', path:'com', title:'Doctrine Nucleaire Marxiste', desc:"Accelerer le programme nucleaire sous doctrine de dissuasion anti-imperialiste. Kim Jong-un partage ses plans.", cost:7, requires:['com_five_year_plan'], effects:{nuclear_program:30,nuclear_enrichment:20,relations_russia:15,relations_china:10,relations_usa:-25}, effectsText:['+30 Programme Nuc.','+20 Enrichissement','+15 Russie','+10 Chine','-25 USA'] },
  com_red_international:{ id:'com_red_international',branch:'com', path:'com', title:'Internationale Islamique-Marxiste', desc:"Fondre l\'Islam et le marxisme en une nouvelle ideologie d'exportation. L\'Iran, phare du tiers-monde opprime.", cost:6, requires:['com_export_revolution','com_secret_police'], effects:{legitimacy:20,popularity:10,factions_communists:15,relations_russia:10,relations_china:15,relations_usa:-15}, effectsText:['+20 Legitimite','+10 Popularite','+15 Communistes','+10 Russie','+15 Chine','-15 USA'] },
  com_great_purge:      { id:'com_great_purge',      branch:'com', path:'com', title:'La Grande Epuration', desc:"Purger systematiquement l\'armee, les administrations, les universites. Seul le Parti survit.", cost:6, requires:['com_secret_police'], effects:{stability:20,factions_communists:20,military:-10,economy:-10,relations_europe:-20,legitimacy:-15}, effectsText:['+20 Stabilite','+20 Communistes','-10 Militaire','-10 Economie','-20 Europe'] },
  com_socialist_victory:{ id:'com_socialist_victory',branch:'com', path:'com', isChoicePoint:'victory_com', title:'Consolidation Finale', desc:"La Republique Populaire Persane est consolidee. Le monde s'est adapte. L\'Iran socialiste-islamique dure.", cost:8, requires:['com_red_international','com_nuclear_doctrine'], effects:{legitimacy:25,stability:15,military:20,economy:15,factions_communists:25}, effectsText:['+25 Legitimite','+15 Stabilite','+20 Militaire','+15 Economie','+25 Communistes'] },

  // ── APPROFONDISSEMENT SOCIALISTE (peut s'arreter avant le communisme) ──
  soc_welfare_democracy:{ id:'soc_welfare_democracy',branch:'soc', path:'soc', title:'Social-Democratie Islamique', desc:"Hybride original : elections libres + nationalisations + etat-providence islamique. Le modele scandinave, version perse.", cost:6, requires:['soc_ussr_alliance'], effects:{legitimacy:20,popularity:25,economy:10,factions_reformists:20,factions_communists:-10}, effectsText:['+20 Legitimite','+25 Popularite','+10 Economie','+20 Reformistes','-10 Communistes'] },
  soc_final_victory:    { id:'soc_final_victory',    branch:'soc', path:'soc', isChoicePoint:'victory_soc', title:"L'Iran Social-Democratique", desc:"L'Iran socialiste islamique est stable, prospere, respecte. Une troisieme voie viable entre capitalisme et communisme.", cost:7, requires:['soc_welfare_democracy'], effects:{legitimacy:30,popularity:20,economy:15,factions_communists:10,relations_europe:20}, effectsText:['+30 Legitimite','+20 Popularite','+15 Economie','+10 Communistes','+20 Europe'] },

  // ── EMPIRE PERSE (Shah path, deep tree after imperial_iran) ──
  shah_achaemenid_revival: { id:'shah_achaemenid_revival', branch:'shah', path:'shah', title:"Réveil Achéménide", desc:"Relancer le projet d'identité nationale sur l'héritage perse antique. Cyrus, Darius, Persépolis — l'Iran antérieur à l'Islam.", cost:5, requires:['shah_imperial_iran','shah_persian_culture'], effects:{legitimacy:20,popularity:15,factions_nationalists:25,religiosity:-15,factions_clergy:-10}, effectsText:['+20 Légitimité','+15 Popularité','+25 Nationalistes','-15 Religiosité','-10 Clergé'] },
  shah_persian_league:     { id:'shah_persian_league',     branch:'shah', path:'shah', title:"Ligue des Nations Perses", desc:"Créer une alliance régionale des peuples à héritage perse : Iran, Tadjikistan, Afghanistan, Ouzbékistan. Un empire culturel.", cost:6, requires:['shah_achaemenid_revival'], effects:{legitimacy:15,military:10,relations_usa:10,relations_russia:-5,factions_nationalists:20}, effectsText:['+15 Légitimité','+10 Militaire','+10 USA','+20 Nationalistes'] },
  shah_immortals:          { id:'shah_immortals',          branch:'shah', path:'shah', title:"Garde des Immortels", desc:"Reconstituer l'élite militaire des Immortels achéménides. Une unité d'élite de 10 000 hommes au service du Shah.", cost:5, requires:['shah_mil_imperial_army','shah_achaemenid_revival'], effects:{military:25,stability:15,legitimacy:10,factions_military:20}, effectsText:['+25 Militaire','+15 Stabilité','+10 Légitimité','+20 Armée'] },
  shah_pars_empire:        { id:'shah_pars_empire',        branch:'shah', path:'shah', title:"L'Empire de Pars", desc:"Proclamer formellement l'Iran comme successeur de l'Empire achéménide. Du Nil à l'Indus, la sphère d'influence persane.", cost:7, requires:['shah_persian_league','shah_immortals'], effects:{legitimacy:30,military:15,factions_nationalists:30,relations_usa:20,relations_europe:15,religiosity:-20}, effectsText:['+30 Légitimité','+15 Militaire','+30 Nationalistes','+20 USA','+15 Europe'] },
  shah_imperial_victory:   { id:'shah_imperial_victory',   branch:'shah', path:'shah', isChoicePoint:'victory_shah', title:"Apogée de l'Empire", desc:"L'Iran impérial a restauré sa grandeur millénaire. La monarchie constitutionnelle est stable, prospère et respectée. Le monde reconnait l'Iran comme grande puissance.", cost:8, requires:['shah_pars_empire','shah_mil_superpower'], effects:{legitimacy:35,military:20,economy:20,popularity:20}, effectsText:['+35 Légitimité','+20 Militaire','+20 Économie','+20 Popularité'] },

  // ── MIL PATH-SPECIFIC (Dem/Rep) ──
  dem_peacekeeping:   { id:'dem_peacekeeping',   branch:'mil', path:'dem', title:"Forces de Paix ONU", desc:"L'Iran démocratique contribue aux missions de paix onusiennes. Légitimité internationale et formation militaire.", cost:4, requires:['mil_conscription'], effects:{military:10,legitimacy:20,relations_europe:15,relations_usa:10,factions_military:10}, effectsText:['+10 Militaire','+20 Légitimité','+15 Europe','+10 USA'] },
  rep_border_defense: { id:'rep_border_defense', branch:'mil', path:'rep', title:"Défense des Frontières", desc:"Doctrine défensive pure. Fortifications, surveillance, réponse rapide. L'Iran ne menace personne, mais personne ne passe.", cost:4, requires:['mil_conscription'], effects:{military:15,stability:10,relations_europe:10,factions_military:15}, effectsText:['+15 Militaire','+10 Stabilité','+10 Europe'] },
  dem_intel_reform:   { id:'dem_intel_reform',   branch:'mil', path:'dem', title:"Réforme des Services de Renseignement", desc:"Démocratiser les services secrets. Contrôle parlementaire, fin des exécutions extrajudiciaires, transparence.", cost:5, requires:['dem_peacekeeping'], effects:{stability:10,legitimacy:15,factions_reformists:20,factions_military:-10,relations_europe:15}, effectsText:['+10 Stabilité','+15 Légitimité','+20 Réformistes','-10 Armée'] },

  // ── WAR PATH-SPECIFIC (Shah) ──
  war_persian_gulf_control:{ id:'war_persian_gulf_control', branch:'war', path:'shah', title:"Contrôle du Golfe Persique", desc:"L'Iran impérial impose sa loi sur le Golfe. Les pétroliers paient un droit de passage, les voisins acceptent la tutelle.", cost:6, requires:['shah_gulf_hegemon','mil_navy_gulf'], effects:{economy:20,military:15,relations_saudiArabia:-15,relations_usa:10,legitimacy:15}, effectsText:['+20 Économie','+15 Militaire','-15 Arabie S.','+10 USA'] },
  war_israel_alliance:     { id:'war_israel_alliance',     branch:'war', path:'shah', title:"Alliance Irano-Israélienne", desc:"Le Shah et Israël cooperaient secrètement. Formaliser cette alliance : renseignement partagé, technologie militaire.", cost:5, requires:['shah_western_alliance'], effects:{military:20,relations_israel:40,relations_usa:20,factions_clergy:-20,popularity:-10}, effectsText:['+20 Militaire','+40 Israël','+20 USA','-20 Clergé'] },

  // ── WAR PATH-SPECIFIC (Aya) - extra focuses ──  
  war_aya_proxy_wars:  { id:'war_aya_proxy_wars', branch:'war', path:'aya', title:"Axe de la Résistance — Guerre Totale", desc:"Coordonner une offensive simultanée de tous les proxies : Hezbollah, Hamas, Houthis, milices irakiennes. L'Iran frappe partout sans se montrer.", cost:7, requires:['mil_proxy_network','aya_quds_force'], effects:{military:15,relations_hezbollah:25,stability:-5,nuclear_pressure:10,relations_usa:-15,relations_israel:-20}, effectsText:['+15 Militaire','+25 Hezbollah','-5 Stabilité','-15 USA','-20 Israël'] },

  // ── WAR PATH-SPECIFIC (Com) ──
  war_com_peoples_war: { id:'war_com_peoples_war', branch:'war', path:'com', title:"Guerre Populaire Prolongée", desc:"Doctrine maoïste adaptée à l'Iran. Mobilisation totale du peuple, guérilla urbaine et rurale, résistance à toute invasion.", cost:6, requires:['com_mil_red_army'], effects:{military:20,popularity:15,factions_communists:20,economy:-5,stability:5}, effectsText:['+20 Militaire','+15 Popularité','+20 Communistes','-5 Économie'] },
  war_com_arab_revolution:{ id:'war_com_arab_revolution', branch:'war', path:'com', title:"Révolution Arabe Communiste", desc:"Exporter la révolution marxiste vers l'Irak, le Yémen, l'Égypte. Un front communiste du Golfe à la Méditerranée.", cost:7, requires:['com_mil_union','com_export_revolution'], effects:{military:10,relations_russia:15,relations_china:10,relations_usa:-20,economy:-5,factions_communists:20}, effectsText:['+10 Militaire','+15 Russie','+10 Chine','-20 USA','+20 Communistes'] },


  // ════ REPUBLIQUE DEMOCRATIQUE (path=rep) ════════════════
  rep_stabilize_state:{ id:"rep_stabilize_state", branch:"rep", path:"rep",
    title:"Stabiliser la République", desc:"Consolider les institutions républicaines après la transition démocratique.",
    cost:3, requires:["dem_new_republic"], effects:{stability:15,legitimacy:15,pp:10},
    effectsText:["+15 Stabilité","+15 Légitimité","+10 PP"]},

  rep_secular_army:{ id:"rep_secular_army", branch:"rep", path:"rep",
    title:"Armée Républicaine Laïque", desc:"Dissoudre les IRGC idéologiques. Créer une armée professionnelle apolitique.",
    cost:4, requires:["rep_stabilize_state"], effects:{military:15,factions_military:20,stability:10,religiosity:-15},
    effectsText:["+15 Militaire","+20 Faction Armée","+10 Stabilité","-15 Religiosité"]},

  rep_free_elections:{ id:"rep_free_elections", branch:"rep", path:"rep",
    title:"Élections Libres Pluralistes", desc:"Organiser des élections multipartites sous supervision internationale.",
    cost:4, requires:["rep_stabilize_state"], effects:{legitimacy:25,popularity:15,factions_reformists:20,factions_clergy:-10},
    effectsText:["+25 Légitimité","+15 Popularité","+20 Réformistes","-10 Clergé"]},

  rep_market_economy:{ id:"rep_market_economy", branch:"rep", path:"rep",
    title:"Économie de Marché", desc:"Ouvrir l'économie aux investissements étrangers. Privatiser les entreprises d'État non stratégiques.",
    cost:5, requires:["rep_stabilize_state"], effects:{economy:20,factions_bazaaris:20,relations_europe:15,relations_usa:10},
    effectsText:["+20 Économie","+20 Bazaaris","+15 Europe","+10 USA"]},

  rep_peace_usa:{ id:"rep_peace_usa", branch:"rep", path:"rep",
    title:"Normalisation avec les USA", desc:"Rétablir les relations diplomatiques avec Washington. Lever les sanctions. Un virage historique.",
    cost:6, requires:["rep_free_elections","rep_market_economy"], effects:{relations_usa:40,economy:15,nuclear_pressure:-30,legitimacy:15},
    effectsText:["+40 USA","+15 Économie","-30 Pression Nucléaire","+15 Légitimité"]},

  rep_liberal_media:{ id:"rep_liberal_media", branch:"rep", path:"rep",
    title:"Médias Libres et Indépendants", desc:"Privatiser la radio-télévision. Garantir la liberté de la presse et d'expression.",
    cost:4, requires:["rep_free_elections"], effects:{legitimacy:15,popularity:10,factions_reformists:15,factions_clergy:-15},
    effectsText:["+15 Légitimité","+10 Popularité","+15 Réformistes","-15 Clergé"]},

  rep_peace_israel:{ id:"rep_peace_israel", branch:"rep", path:"rep",
    title:"Traité de Paix avec Israël", desc:"Normalisation des relations irano-israéliennes sur le modèle des Accords d'Abraham.",
    cost:7, requires:["rep_peace_usa"], effects:{relations_israel:50,relations_usa:20,economy:20,factions_revolutionaries:-30,factions_reformists:25},
    effectsText:["+50 Israël","+20 USA","+20 Économie","-30 Révolutionnaires","+25 Réformistes"]},

  rep_nato_observer:{ id:"rep_nato_observer", branch:"rep", path:"rep",
    title:"Observateur OTAN", desc:"Obtenir le statut d'observateur à l'OTAN. Une garantie de sécurité sans précédent pour l'Iran.",
    cost:6, requires:["rep_peace_usa","rep_secular_army"], effects:{military:20,relations_usa:15,relations_europe:20,nuclear_pressure:-20,stability:15},
    effectsText:["+20 Militaire","+15 USA","+20 Europe","-20 Pression Nucléaire","+15 Stabilité"]},

  rep_civil_rights:{ id:"rep_civil_rights", branch:"rep", path:"rep",
    title:"Charte des Droits Civiques", desc:"Inscrire dans la Constitution les droits des femmes, des minorités, la liberté religieuse.",
    cost:5, requires:["rep_free_elections","rep_liberal_media"], effects:{legitimacy:20,popularity:15,factions_reformists:20,relations_europe:25,religiosity:-10},
    effectsText:["+20 Légitimité","+15 Popularité","+20 Réformistes","+25 Europe","-10 Religiosité"]},

  rep_oil_reform:{ id:"rep_oil_reform", branch:"rep", path:"rep",
    title:"Réforme du Pétrole", desc:"Ouvrir le secteur pétrolier aux majors occidentales. Investissements massifs en échange de revenus.",
    cost:5, requires:["rep_market_economy","rep_peace_usa"], effects:{economy:25,relations_usa:10,relations_europe:10,factions_nationalists:-15},
    effectsText:["+25 Économie","+10 USA","+10 Europe","-15 Nationalistes"]},

  rep_tech_hub:{ id:"rep_tech_hub", branch:"rep", path:"rep",
    title:"Hub Technologique du Moyen-Orient", desc:"Faire de Téhéran un pôle tech régional. Rapatrier la diaspora avec incitations fiscales.",
    cost:6, requires:["rep_civil_rights","rep_oil_reform"], effects:{economy:20,popularity:15,legitimacy:10,factions_reformists:10},
    effectsText:["+20 Économie","+15 Popularité","+10 Légitimité","+10 Réformistes"]},

  rep_regional_peace:{ id:"rep_regional_peace", branch:"rep", path:"rep",
    title:"Initiative de Paix Régionale", desc:"Proposer un accord multilatéral incluant Arabie Saoudite, Irak, Émirats. Iran neutre et pacifique.",
    cost:7, requires:["rep_peace_israel","rep_nato_observer"], effects:{relations_saudiArabia:30,relations_iraq:20,legitimacy:25,factions_revolutionaries:-20,relations_europe:15},
    effectsText:["+30 Arabie Saoudite","+20 Irak","+25 Légitimité","-20 Révolutionnaires","+15 Europe"]},

  rep_nuclear_disarm:{ id:"rep_nuclear_disarm", branch:"rep", path:"rep",
    title:"Dénucléarisation Volontaire", desc:"Iran renonce volontairement au programme nucléaire militaire. Garanties de sécurité OTAN en échange.",
    cost:6, requires:["rep_nato_observer"], effects:{nuclear_pressure:-50,relations_usa:25,relations_europe:30,economy:20,legitimacy:20},
    effectsText:["-50 Pression Nucléaire","+25 USA","+30 Europe","+20 Économie","+20 Légitimité"]},

  rep_prosperity:{ id:"rep_prosperity", branch:"rep", path:"rep", isChoicePoint:"victory_rep",
    title:"Décennie de Prospérité", desc:"Le modèle iranien démocratique inspire la région. Économie florissante, paix durable, institutions solides.",
    cost:8, requires:["rep_tech_hub","rep_regional_peace"],
    effects:{economy:20,popularity:20,legitimacy:20,stability:20},
    effectsText:["+20 Économie","+20 Popularité","+20 Légitimité","+20 Stabilité"]},

  // ════ REPUBLIC EXTRA FOCUSES ════════════════════════
  rep_judicial_reform:{ id:"rep_judicial_reform", branch:"rep", path:"rep",
    title:"Réforme Judiciaire", desc:"Indépendance du pouvoir judiciaire. Fin des tribunaux révolutionnaires. Jury populaire.",
    cost:4, requires:["rep_free_elections"],
    effects:{legitimacy:20,stability:10,factions_reformists:15,factions_clergy:-15,relations_europe:10},
    effectsText:["+20 Légitimité","+10 Stabilité","+15 Réformistes","-15 Clergé","+10 Europe"]},

  rep_cultural_federalism:{ id:"rep_cultural_federalism", branch:"rep", path:"rep",
    title:"Fédéralisme Culturel", desc:"Autonomie régionale pour Kurdes, Azéris, Arabes. Langues minoritaires reconnues.",
    cost:4, requires:["rep_civil_rights"],
    effects:{stability:10,legitimacy:15,popularity:12,factions_reformists:15,factions_nationalists:-10},
    effectsText:["+10 Stabilité","+15 Légitimité","+12 Popularité","+15 Réformistes","-10 Nationalistes"]},

  rep_ngo_civil_society:{ id:"rep_ngo_civil_society", branch:"rep", path:"rep",
    title:"Société Civile Forte", desc:"Légaliser les ONG, syndicats libres, associations indépendantes.",
    cost:3, requires:["rep_liberal_media"],
    effects:{legitimacy:12,popularity:10,factions_reformists:20,factions_clergy:-10,stability:5},
    effectsText:["+12 Légitimité","+10 Popularité","+20 Réformistes","-10 Clergé","+5 Stabilité"]},

  rep_professional_army:{ id:"rep_professional_army", branch:"rep", path:"rep",
    title:"Armée Professionnelle", desc:"Réforme de la conscription. Service militaire raccourci. Corps d'officiers dépolitisés.",
    cost:5, requires:["rep_secular_army"],
    effects:{military:20,stability:12,factions_military:25,factions_revolutionaries:-15},
    effectsText:["+20 Militaire","+12 Stabilité","+25 Faction Armée","-15 Révolutionnaires"]},

  rep_antinuclear_treaty:{ id:"rep_antinuclear_treaty", branch:"rep", path:"rep",
    title:"Traité de Non-Prolifération", desc:"Rejoindre le TNP en tant que membre en règle. Fin définitive du programme militaire.",
    cost:5, requires:["rep_nuclear_disarm"],
    effects:{nuclear_pressure:-30,relations_usa:15,relations_europe:20,legitimacy:10,economy:10},
    effectsText:["-30 Pression Nucléaire","+15 USA","+20 Europe","+10 Légitimité","+10 Économie"]},

  rep_active_diplomacy:{ id:"rep_active_diplomacy", branch:"rep", path:"rep",
    title:"Diplomatie Active Régionale", desc:"Iran démocratique médiateur régional. Faciliter la paix Israël-Palestine, Yémen, Liban.",
    cost:6, requires:["rep_regional_peace"],
    effects:{legitimacy:20,relations_europe:15,relations_usa:10,relations_saudiArabia:15,relations_israel:10},
    effectsText:["+20 Légitimité","+15 Europe","+10 USA","+15 Arabie Saoudite","+10 Israël"]},

  rep_education_reform:{ id:"rep_education_reform", branch:"rep", path:"rep",
    title:"Réforme de l'Éducation", desc:"Universités indépendantes. Curricula laïcisés. Partenariats avec MIT, Sorbonne.",
    cost:4, requires:["rep_civil_rights"],
    effects:{economy:8,legitimacy:10,popularity:12,factions_reformists:15,unemployment:-5},
    effectsText:["+8 Économie","+10 Légitimité","+12 Popularité","+15 Réformistes","-5 Chômage"]},
  // ── ARBRE FARAH PAHLAVI (shah path, femme de pouvoir) ───────
  farah_iron_lady:     { id:'farah_iron_lady',     branch:'shah', path:'shah', title:'La Dame de Fer', desc:"Alors que Reza Pahlavi II consolide le trône, Farah Pahlavi s'impose comme régente de facto. Son autorité morale, son réseau international et sa légitimité dynastique en font la vraie pilier du nouveau régime.", cost:3, requires:[], effects:{stability:15,legitimacy:20,factions_royalists:30,popularity:10,pp:20}, effectsText:['+15 Stabilité','+20 Légitimité','+30 Royalistes','+10 Popularité'], leaderChange:'shahbanu' },
  farah_cultural_patronage: { id:'farah_cultural_patronage', branch:'shah', path:'shah', title:'Renaissance Culturelle', desc:"Farah Pahlavi, mécène de toujours, rouvre les musées nationaux, réhabilite les artistes censurés et relance la scène culturelle iranienne. La mémoire persane refleurit après 45 ans d'islamisme.", cost:3, requires:['farah_iron_lady'], effects:{legitimacy:15,popularity:20,relations_europe:15,factions_nationalists:20}, effectsText:['+15 Légitimité','+20 Popularité','+15 Europe','+20 Nationalistes'] },
  farah_diaspora_unity:    { id:'farah_diaspora_unity',    branch:'shah', path:'shah', title:'Appel à la Diaspora', desc:"Farah lance un appel solennel aux 5 millions d'Iraniens en exil. Elle leur offre un retour sans condition, des postes dans le nouveau gouvernement, et la reconstruction d'un Iran qu'ils ont dû fuir.", cost:4, requires:['farah_iron_lady'], effects:{legitimacy:20,stability:10,factions_royalists:20,factions_nationalists:15,pp:15,economy:10}, effectsText:['+20 Légitimité','+10 Stabilité','+20 Royalistes','+10 Économie'] },
  farah_un_tribune:     { id:'farah_un_tribune',     branch:'shah', path:'shah', title:"Discours à l'ONU", desc:"Pour la première fois depuis 1979, une représentante iranienne prend la parole à l'ONU sans jargon islamiste. Farah Pahlavi présente la feuille de route du nouveau régime constitutionnel. Standing ovation.", cost:4, requires:['farah_iron_lady'], effects:{legitimacy:25,relations_europe:20,relations_usa:15,factions_nationalists:15,pp:10}, effectsText:['+25 Légitimité','+20 Europe','+15 USA','+15 Nationalistes'] },
  farah_royal_lobbying: { id:'farah_royal_lobbying', branch:'shah', path:'shah', title:"Réseaux Royaux Européens", desc:"Farah active ses liens personnels avec Windsor, les Bourbons, les Saoud et les Grimaldi. Ces connexions décennales de mondaine ouvrent des portes diplomatiques et économiques que rien d'autre ne peut ouvrir.", cost:4, requires:['farah_un_tribune'], effects:{legitimacy:15,relations_europe:30,relations_saudiArabia:20,stability:10,pp:15}, effectsText:['+15 Légitimité','+30 Europe','+20 Arabie Sao.','+10 Stabilité'] },
  farah_white_house:    { id:'farah_white_house',    branch:'shah', path:'shah', title:"Sommet avec le Président Américain", desc:"Farah Pahlavi est reçue à la Maison Blanche. Les USA reconnaissent officiellement le nouveau régime monarchiste et s'engagent à lever toutes les sanctions héritées de l'ère islamiste.", cost:5, requires:['farah_royal_lobbying','farah_diaspora_unity'], effects:{legitimacy:20,relations_usa:35,military:10,economy:20,factions_royalists:20}, effectsText:['+20 Légitimité','+35 USA','+20 Économie','+10 Militaire'] },
  farah_savak_archive:  { id:'farah_savak_archive',  branch:'shah', path:'shah', title:"Commission Vérité et Réconciliation", desc:"Farah ordonne la publication des archives de l'époque islamiste — prisons secrètes, exécutions, détournements. Elle y joint les archives SAVAK pour montrer la différence. La vérité doit être dite des deux côtés.", cost:3, requires:['farah_iron_lady'], effects:{legitimacy:20,popularity:15,factions_nationalists:20,stability:5,relations_europe:10}, effectsText:['+20 Légitimité','+15 Popularité','+20 Nationalistes','+5 Stabilité'] },
  farah_neda_legacy:    { id:'farah_neda_legacy',    branch:'shah', path:'shah', title:"Mémorial National des Martyrs", desc:"Farah inaugure le Mémorial National dédié à toutes les victimes de la République Islamique — Neda, les Moudjahidines, les Kurdes, les Bahaïs, les communistes. Un geste de réconciliation nationale sans précédent.", cost:3, requires:['farah_savak_archive'], effects:{popularity:25,legitimacy:15,relations_europe:15,factions_reformists:20,religiosity:-10}, effectsText:['+25 Popularité','+15 Légitimité','+20 Réformistes'] },
  farah_womens_charter: { id:'farah_womens_charter', branch:'shah', path:'shah', title:"Charte Constitutionnelle des Femmes", desc:"Farah Pahlavi fait inscrire dans la nouvelle constitution l'égalité absolue homme-femme, le droit à l'éducation, le choix vestimentaire, le droit au divorce et la parité dans les fonctions publiques.", cost:4, requires:['farah_neda_legacy'], effects:{popularity:30,legitimacy:20,relations_europe:20,religiosity:-15,factions_clergy:-15,factions_reformists:25}, effectsText:['+30 Popularité','+20 Légitimité','+25 Réformistes','-15 Religiosité'] },
  farah_persian_fund:   { id:'farah_persian_fund',   branch:'shah', path:'shah', title:"Fonds Souverain Impérial", desc:"Les avoirs iraniens gelés à l'étranger depuis 1979 — plus de 120 milliards de dollars — sont rapatriés. Farah crée le Fonds Souverain Impérial pour financer la reconstruction et les réformes sociales.", cost:5, requires:['farah_cultural_patronage'], effects:{economy:25,popularity:15,legitimacy:15,factions_royalists:15,factions_nationalists:20}, effectsText:['+25 Économie','+15 Popularité','+15 Légitimité','+20 Nationalistes'] },
  farah_resistance_cells:{ id:'farah_resistance_cells', branch:'shah', path:'shah', title:"Démantèlement des Pasdarans Résiduels", desc:"Des cellules IRGC loyales à l'ancien régime opèrent encore dans les provinces. Farah coordonne avec l'armée régulière et les services alliés pour les neutraliser et réintégrer les soldats qui se rendent.", cost:5, requires:['farah_white_house'], effects:{stability:10,factions_royalists:25,factions_nationalists:15,military:10,legitimacy:10}, effectsText:['+10 Stabilité','+25 Royalistes','+15 Nationalistes','+10 Militaire'] },
  farah_iron_court:     { id:'farah_iron_court',     branch:'shah', path:'shah', title:"Le Gouvernement de Transition", desc:"Farah Pahlavi forme un cabinet de transition composé de technocrates, d'exilés rentrés et d'anciens opposants. Un gouvernement de large coalition pour les 2 premières années de la restauration.", cost:4, requires:['farah_cultural_patronage'], effects:{stability:20,legitimacy:20,pp:20,factions_royalists:20,factions_nationalists:10,factions_reformists:10}, effectsText:['+20 Stabilité','+20 Légitimité','+20 PP','+10 Réformistes'] },
  farah_imperial_guard_exile:{ id:'farah_imperial_guard_exile', branch:'shah', path:'shah', title:"Armée Nationale Restaurée", desc:"L'armée impériale est reformée à partir du noyau monarchiste, des déserteurs de l'IRGC et des volontaires rapatriés. Les officiers formés à West Point et Saint-Cyr reprennent leurs grades.", cost:6, requires:['farah_resistance_cells'], effects:{military:25,factions_royalists:25,stability:10,relations_usa:10,legitimacy:15}, effectsText:['+25 Militaire','+25 Royalistes','+15 Légitimité','+10 USA'] },
  farah_iman_succession:   { id:'farah_iman_succession',   branch:'shah', path:'shah', title:"Préparer l'Avenir — Iman Pahlavi", desc:"Farah Pahlavi, en fin de vie politique active, commence à préparer activement sa succession. Elle intègre Iman dans toutes les décisions stratégiques, la présente aux dirigeants mondiaux et construit sa légitimité publique.", cost:4, requires:['farah_diaspora_unity','farah_iron_court'], effects:{legitimacy:25,popularity:20,factions_royalists:15}, effectsText:['+25 Légitimité','+20 Popularité','+15 Royalistes'], leaderChange:'imanPahlavi' },
  farah_triumphant_return:{ id:'farah_triumphant_return', branch:'shah', path:'shah', title:"L'Héritage de Farah", desc:"Farah Pahlavi, après deux années de gouvernance impeccable, est acclamée comme la mère de la restauration. Ses portraits ornent les rues de Téhéran. Elle restera dans l'histoire comme la femme qui a ressuscité l'Iran.", cost:8, requires:['farah_womens_charter','farah_imperial_guard_exile','farah_white_house'], effects:{legitimacy:40,popularity:35,stability:15,factions_royalists:40,factions_reformists:20,relations_usa:15,relations_europe:20}, effectsText:['+40 Légitimité','+35 Popularité','+40 Royalistes','+15 Stabilité'] },

  // ── ARBRE IMAN PAHLAVI — Iran monarchiste constitutionnel ───────────────────────
  iman_new_generation:     { id:'iman_new_generation',     branch:'shah', path:'shah', title:'La Génération Instagram', desc:"Iman Pahlavi, 32 ans, est la première cheffe d'État à gouverner autant depuis les palais que depuis les réseaux sociaux. Sa communication directe, moderne et empathique révolutionne la politique iranienne.", cost:3, requires:[], effects:{popularity:25,legitimacy:15,factions_royalists:15,factions_nationalists:20,factions_reformists:10}, effectsText:['+25 Popularité','+15 Légitimité','+20 Nationalistes'] },
  iman_social_media_revolt:{ id:'iman_social_media_revolt', branch:'shah', path:'shah', title:"Liberté d'Expression Totale", desc:"Iman abolit toute censure sur internet et les médias. Twitter, Instagram et VPN ne sont plus que des souvenirs de l'ère noire. L'Iran rejoint le top 50 mondial de la liberté de la presse.", cost:4, requires:['iman_new_generation'], effects:{popularity:20,legitimacy:15,factions_reformists:25,religiosity:-10,relations_europe:15}, effectsText:['+20 Popularité','+15 Légitimité','+25 Réformistes','-10 Religiosité'] },
  iman_liberal_monarchy:   { id:'iman_liberal_monarchy',   branch:'shah', path:'shah', title:'Constitution Démocratique Monarchiste', desc:"Iman fait adopter une nouvelle constitution : monarchie constitutionnelle parlementaire. Le roi règne, le Parlement gouverne. Un modèle à la scandinave transposé en Perse.", cost:4, requires:['iman_new_generation'], effects:{legitimacy:35,popularity:20,factions_reformists:25,factions_royalists:10,stability:15}, effectsText:['+35 Légitimité','+20 Popularité','+25 Réformistes'] },
  iman_western_coalition:  { id:'iman_western_coalition',  branch:'shah', path:'shah', title:'Accords de Partenariat Stratégique', desc:"Iman Pahlavi signe des accords de coopération économique, militaire et culturelle avec l\'UE, les USA et les pays du Golfe. L\'Iran réintègre pleinement la communauté internationale.", cost:5, requires:['iman_liberal_monarchy'], effects:{relations_usa:30,relations_europe:30,relations_saudiArabia:15,legitimacy:20,economy:20,nuclear_pressure:-20}, effectsText:['+30 USA','+30 Europe','+20 Légitimité','+20 Économie'] },
  iman_secular_charter:    { id:'iman_secular_charter',    branch:'shah', path:'shah', title:"L'Iran Laïc", desc:"Iman proclame la séparation officielle de l'État et de la religion. La charia est abrogée. Les mosquées restent ouvertes — mais elles n'ont plus voix au chapitre constitutionnel.", cost:5, requires:['iman_liberal_monarchy','iman_social_media_revolt'], effects:{legitimacy:30,popularity:25,factions_reformists:30,relations_europe:20,religiosity:-25,factions_clergy:-25}, effectsText:['+30 Légitimité','+25 Popularité','+30 Réformistes','-25 Religiosité'] },
  iman_tehran_march:       { id:'iman_tehran_march',       branch:'shah', path:'shah', title:"L'Iran Nouveau — Apogée", desc:"Sous le règne d'Iman Pahlavi, l'Iran est devenu une démocratie constitutionnelle respectée, alliée de l'Occident, pilier de stabilité. Téhéran accueille le sommet du G20 pour la première fois.", cost:8, requires:['iman_secular_charter','iman_western_coalition'], effects:{stability:25,legitimacy:45,popularity:40,factions_royalists:35,factions_reformists:30,factions_nationalists:30,relations_usa:20,relations_europe:25,economy:20}, effectsText:['+45 Légitimité','+40 Popularité','+35 Royalistes','+25 Stabilité'] },

  // ── ARBRE MARYAM RADJAVI (soc/dem path, féminisme révolutionnaire) ──
  radjavi_femme_vie_liberte: { id:'radjavi_femme_vie_liberte', branch:'soc', path:'soc', title:'Femme, Vie, Liberté', desc:"Radjavi s'empare du slogan du mouvement de 2022 et le transforme en programme politique. L\'Iran au féminin.", cost:3, requires:[], effects:{popularity:30,legitimacy:20,factions_reformists:25,religiosity:-15,factions_revolutionaries:-10}, effectsText:['+30 Popularité','+20 Légitimité','+25 Réformistes','-15 Religiosité'] },
  radjavi_secular_state:    { id:'radjavi_secular_state',    branch:'soc', path:'soc', title:'État Laïc Démocratique', desc:"Proclamer la séparation totale de l\'État et de la religion. Égalité homme-femme inscrite dans la constitution.", cost:4, requires:['radjavi_femme_vie_liberte'], effects:{legitimacy:25,religiosity:-25,factions_clergy:-30,factions_reformists:20,relations_europe:20}, effectsText:['+25 Légitimité','-25 Religiosité','-30 Clergé','+20 Europe'] },
  radjavi_socialist_economy: { id:'radjavi_socialist_economy', branch:'soc', path:'soc', title:'Économie Socialiste Démocratique', desc:"Nationalisation partielle, protection sociale universelle, cogestion ouvrière. L\'Iran devient un État social-démocrate.", cost:5, requires:['radjavi_secular_state'], effects:{economy:15,popularity:20,factions_communists:15,factions_bazaaris:-15,factions_reformists:15}, effectsText:['+15 Économie','+20 Popularité','+15 Communistes','-15 Bazaaris'] },
  radjavi_womens_government: { id:'radjavi_womens_government', branch:'soc', path:'soc', leaderChange:'socLeader2', title:'Gouvernement Paritaire', desc:"50% de femmes à tous les niveaux de gouvernement. Maryam Radjavi prend la tête de ce gouvernement historique. L\'Iran devient un modèle mondial d'égalité.", cost:5, requires:['radjavi_femme_vie_liberte'], effects:{legitimacy:30,popularity:25,relations_europe:25,religiosity:-20,factions_clergy:-25,factions_reformists:25}, effectsText:['+30 Légitimité','+25 Popularité','+25 Europe','👤 Radjavi devient dirigeante'] },
  radjavi_resistance_network: { id:'radjavi_resistance_network', branch:'soc', path:'soc', title:'Réseau de Résistance Intérieure', desc:"Coordonner les cellules de résistance à l\'intérieur de l\'Iran. Des milliers de militants risquent leur vie.", cost:4, requires:['radjavi_secular_state'], effects:{stability:-10,legitimacy:20,popularity:15,factions_reformists:20,factions_revolutionaries:-15}, effectsText:['+20 Légitimité','+15 Popularité','+20 Réformistes','-10 Stabilité'] },
  radjavi_international_tribunal: { id:'radjavi_international_tribunal', branch:'soc', path:'soc', title:'Tribunal Pénal International', desc:"Porter les crimes de la République Islamique devant la CPI. Les dirigeants iraniens sont poursuivis pour crimes contre l\'humanité.", cost:6, requires:['radjavi_resistance_network','radjavi_womens_government'], effects:{legitimacy:35,relations_europe:30,relations_usa:15,nuclear_pressure:-20,factions_clergy:-20}, effectsText:['+35 Légitimité','+30 Europe','+15 USA','-20 Pression Nuc.'] },


  // ═══════════════════════════════════════════════════════════════
  // PATH PAYDARI — Front de la Stabilité / Mesbah Yazdi
  // Ultraconservatisme, isolement total, terreur, nucléaire absolu
  // ═══════════════════════════════════════════════════════════════

  // ─ Point d'entrée ────────────────────────────────────────────
  paydari_rise:          { id:'paydari_rise',          branch:'paydari', path:'aya', pathTrigger:'paydari', leaderChange:'mesbahYazdi',
    title:'Le Front Paydari Prend le Contrôle',
    desc:"Les ultra-conservateurs du Front Paydari éliminent les modérés du cercle de pouvoir. Mesbah Yazdi, le 'Crocodile de Qom', impose sa vision : pureté révolutionnaire absolue, zéro compromis.",
    cost:5, requires:['aya_supreme_power'],
    effects:{stability:10,legitimacy:15,factions_clergy:30,factions_revolutionaries:25,factions_reformists:-40,relations_usa:-20,relations_europe:-20},
    effectsText:['+15 Légitimité','+30 Clergé','+25 Révolutionnaires','-40 Réformistes','-20 USA'] },

  // ─ Branche Idéologique ───────────────────────────────────────
  paydari_pure_doctrine: { id:'paydari_pure_doctrine', branch:'paydari', path:'paydari',
    title:'Doctrine de la Pureté — La Théocratie Radicale',
    desc:"Mesbah Yazdi proclame que tout compromis avec l'Occident est un péché mortel. Le Velayat-e Faqih est désormais interprété dans sa forme la plus absolue : le Guide est infaillible comme un prophète.",
    cost:4, requires:['paydari_rise'],
    effects:{legitimacy:20,religiosity:25,factions_clergy:25,factions_reformists:-30,relations_usa:-15,relations_europe:-10},
    effectsText:['+20 Légitimité','+25 Religiosité','+25 Clergé','-30 Réformistes'] },

  paydari_purge_moderates:{ id:'paydari_purge_moderates', branch:'paydari', path:'paydari',
    title:'Grande Purge des Modérés',
    desc:"Rafsanjani, Rouhani, tous les anciens partisans du dialogue sont arrêtés, jugés pour 'corruption sur terre' et exécutés ou emprisonnés. Le Parlement est dissous. Seul le Conseil des Gardiens gouverne.",
    cost:5, requires:['paydari_pure_doctrine'],
    effects:{stability:15,legitimacy:10,factions_clergy:20,factions_revolutionaries:30,factions_reformists:-50,popularity:-25,relations_europe:-25},
    effectsText:['+30 Révolutionnaires','-50 Réformistes','-25 Popularité','-25 Europe'] },

  paydari_quran_constitution:{ id:'paydari_quran_constitution', branch:'paydari', path:'paydari',
    title:'Le Coran comme Seule Constitution',
    desc:"La constitution de 1979 est abolie. Le Coran devient la loi suprême dans son interprétation la plus littérale selon l'école de Qom. Les droits civils modernes sont effacés d'un trait de plume.",
    cost:6, requires:['paydari_purge_moderates'],
    effects:{religiosity:30,stability:10,legitimacy:15,factions_clergy:30,popularity:-30,relations_europe:-30,relations_usa:-20},
    effectsText:['+30 Religiosité','+30 Clergé','-30 Popularité','-30 Europe'] },

  // ─ Branche Répression ────────────────────────────────────────
  paydari_basij_everywhere:{ id:'paydari_basij_everywhere', branch:'paydari', path:'paydari',
    title:'La Basij dans Chaque Maison',
    desc:"La Basij est restructurée en milice de quartier : un délateur par immeuble, un contrôleur moral par rue. Chaque citoyen est surveillé, évalué, noté. L'Iran devient la première théocratie de surveillance totale.",
    cost:5, requires:['paydari_rise'],
    effects:{stability:20,popularity:-30,factions_revolutionaries:25,factions_reformists:-20,religiosity:15},
    effectsText:['+20 Stabilité','-30 Popularité','+25 Révolutionnaires','+15 Religiosité'] },

  paydari_morality_terror:  { id:'paydari_morality_terror',  branch:'paydari', path:'paydari',
    title:"Police des Mœurs — Terreur Sacrée",
    desc:"La police des mœurs est transformée en force paramilitaire. Port du voile vérifiable par scan facial IA. Toute infraction est passible de flagellation publique. Les exécutions en place publique reprennent tous les vendredis.",
    cost:5, requires:['paydari_basij_everywhere'],
    effects:{stability:15,religiosity:20,popularity:-35,factions_revolutionaries:20,relations_europe:-35,relations_usa:-15},
    effectsText:['+20 Religiosité','+15 Stabilité','-35 Popularité','-35 Europe'] },

  paydari_evin_industrial:  { id:'paydari_evin_industrial',  branch:'paydari', path:'paydari',
    title:'Evin — Prison Industrielle',
    desc:"La prison d'Evin est agrandie à 50 000 places. Des camps de rééducation islamique sont ouverts dans chaque province. Les dissidents, artistes, universitaires et journalistes y entrent pour 'purification spirituelle'.",
    cost:6, requires:['paydari_morality_terror'],
    effects:{stability:20,popularity:-25,factions_reformists:-30,factions_revolutionaries:15,relations_europe:-20,relations_usa:-10},
    effectsText:['+20 Stabilité','-25 Popularité','-30 Réformistes'] },

  paydari_death_squads:     { id:'paydari_death_squads',     branch:'paydari', path:'paydari',
    title:'Escadrons de la Mort — Les Chaînes des Assassinats',
    desc:"Le ministère du Renseignement réactive les 'Chaînes des Assassinats' (Qatl-haye Zanjireh-ee). Intellectuels, opposants en exil, journalistes étrangers — 200 cibles éliminées en 2 ans.",
    cost:7, requires:['paydari_evin_industrial'],
    effects:{stability:15,legitimacy:-10,factions_revolutionaries:20,factions_reformists:-30,relations_europe:-30,relations_usa:-20,popularity:-15},
    effectsText:['+15 Stabilité','+20 Révolutionnaires','-30 Europe','-20 USA'] },

  // ─ Branche Nucléaire / Isolement ─────────────────────────────
  paydari_nuclear_absolute: { id:'paydari_nuclear_absolute', branch:'paydari', path:'paydari',
    title:'La Bombe — Volonté Divine',
    desc:"Mesbah Yazdi déclare que la bombe nucléaire est une obligation religieuse. Toutes les inspections AIEA sont expulsées. L'enrichissement monte à 90%. Le monde est en état de choc.",
    cost:6, requires:['paydari_pure_doctrine'],
    effects:{nuclear_program:30,nuclear_enrichment:30,nuclear_pressure:40,relations_usa:-30,relations_europe:-30,military:15},
    effectsText:['+30 Programme Nuc.','+40 Pression Int.','-30 USA','-30 Europe','+15 Militaire'] },

  paydari_expel_iaea:       { id:'paydari_expel_iaea',       branch:'paydari', path:'paydari',
    title:"Expulsion de l'AIEA — Iran Hors Traité",
    desc:"L'Iran se retire du TNP et expulse tous les inspecteurs de l'AIEA. Le programme nucléaire est désormais entièrement clandestin. Le monde ne peut plus évaluer la menace.",
    cost:6, requires:['paydari_nuclear_absolute'],
    effects:{nuclear_program:25,nuclear_enrichment:20,nuclear_pressure:35,relations_usa:-25,relations_europe:-25,military:10,legitimacy:10},
    effectsText:['+25 Programme Nuc.','+35 Pression Int.','-25 USA','-25 Europe'] },

  paydari_total_isolation:  { id:'paydari_total_isolation',  branch:'paydari', path:'paydari',
    title:'Isolement Total — Économie de Résistance Pure',
    desc:"Mesbah Yazdi ferme tous les ambassades étrangères. Internet est coupé totalement. L'Iran crée une économie entièrement autarcique : chaque province doit s'auto-suffire. La souffrance est présentée comme purification.",
    cost:7, requires:['paydari_expel_iaea','paydari_quran_constitution'],
    effects:{economy:-25,stability:10,religiosity:25,relations_usa:-40,relations_europe:-40,relations_russia:10,relations_china:10,nuclear_pressure:20,popularity:-20},
    effectsText:['+25 Religiosité','-25 Économie','-40 USA','-40 Europe','+20 Pression Nuc.'] },

  // ─ Branche Expansion / Jihad ─────────────────────────────────
  paydari_shia_apocalypse:  { id:'paydari_shia_apocalypse',  branch:'paydari', path:'paydari',
    title:'Doctrine de la Préparation au Mahdi',
    desc:"Mesbah Yazdi prêche que le chaos mondial est nécessaire pour hâter le retour du Mahdi. Les guerres, les crises, les souffrances — tout est voulu par Dieu pour préparer l'apocalypse chiite.",
    cost:5, requires:['paydari_pure_doctrine'],
    effects:{factions_clergy:25,factions_revolutionaries:30,religiosity:20,stability:-10,relations_usa:-15,relations_europe:-10},
    effectsText:['+30 Révolutionnaires','+20 Religiosité','-10 Stabilité'] },

  paydari_export_terror:    { id:'paydari_export_terror',    branch:'paydari', path:'paydari',
    title:"Exportation de la Révolution — Terreur Globale",
    desc:"Le Hezbollah, les Houthis, les milices irakiennes reçoivent un ordre de mobilisation générale. Des cellules dormantes en Europe et aux USA sont activées. L'Iran déclare une guerre asymétrique totale à l'Occident.",
    cost:6, requires:['paydari_shia_apocalypse','paydari_nuclear_absolute'],
    effects:{military:20,relations_hezbollah:30,relations_usa:-35,relations_europe:-35,nuclear_pressure:25,stability:-10,factions_revolutionaries:25},
    effectsText:['+20 Militaire','+30 Hezbollah','-35 USA','-35 Europe','+25 Pression Nuc.'] },

  paydari_final_confrontation:{ id:'paydari_final_confrontation', branch:'paydari', path:'paydari',
    title:'La Grande Confrontation — Armageddon Chiite',
    desc:"Mesbah Yazdi proclame le Jihad final contre Israël, les USA et l'Arabie Saoudite simultanément. L'Iran tire ses premiers missiles nucléaires tactiques. Le monde retient son souffle. C'est l'heure du jugement.",
    cost:9, requires:['paydari_export_terror','paydari_total_isolation','paydari_death_squads'],
    effects:{nuclear_program:20,military:25,factions_revolutionaries:35,stability:-30,relations_usa:-50,relations_europe:-50,relations_israel:-50,popularity:-30},
    effectsText:['⚠ Confrontation Nucléaire Imminente','+35 Révolutionnaires','-50 USA','-50 Europe','-30 Stabilité'] },


  // ═══════════════════════════════════════════════════════════════
  // FOCUSES POST-INTERVENTION AMÉRICAINE
  // Disponibles après G.postUSAIntervention = true
  // ═══════════════════════════════════════════════════════════════

  // ─ Chemin Soumission / Reconstruction ─
  post_usa_marshal_plan:   { id:'post_usa_marshal_plan',   branch:'post_usa', path:null, title:'Plan Marshall Iranien', desc:"Les USA et l\'UE financent la reconstruction de l\'Iran dévasté. En échange : démocratie supervisée, bases militaires US, renonciation au nucléaire à jamais.", cost:5, requires:[], effects:{economy:30,stability:20,relations_usa:25,relations_europe:20,legitimacy:-10,popularity:-15,factions_revolutionaries:-25}, effectsText:['+30 Économie','+20 Stabilité','+25 USA','-15 Popularité','-25 Révolutionnaires'] },
  post_usa_new_constitution: { id:'post_usa_new_constitution', branch:'post_usa', path:null, title:'Constitution Pro-Démocratique', desc:"Sous la supervision américaine, une nouvelle constitution est rédigée : séparation des pouvoirs, élections libres, droits civils. L\'Iran devient une démocratie — sous tutelle.", cost:6, requires:['post_usa_marshal_plan'], effects:{legitimacy:25,popularity:10,relations_usa:20,relations_europe:25,factions_reformists:30,factions_clergy:-30,religiosity:-20}, effectsText:['+25 Légitimité','+30 Réformistes','+20 USA','-30 Clergé'] },
  post_usa_nato_partner:   { id:'post_usa_nato_partner',   branch:'post_usa', path:null, title:'Partenariat OTAN — Bouclier Américain', desc:"L\'Iran devient partenaire privilégié de l\'OTAN. Des bases américaines garantissent la sécurité — et la surveillance. Fin de l\'indépendance stratégique.", cost:6, requires:['post_usa_new_constitution'], effects:{military:20,stability:15,relations_usa:30,relations_europe:20,relations_russia:-25,relations_china:-15,factions_nationalists:-20}, effectsText:['+20 Militaire','+30 USA','+20 Europe','-25 Russie','-20 Nationalistes'] },

  // ─ Chemin Résistance ─
  post_usa_underground:    { id:'post_usa_underground',    branch:'post_usa', path:null, title:'Organisation Clandestine Nationale', desc:"La résistance s'organise en secret : réseaux clandestins, financement occulte, communications cryptées. Inspiré des partisans de la Seconde Guerre mondiale.", cost:4, requires:[], effects:{stability:-5,military:10,factions_revolutionaries:25,relations_russia:10,relations_china:10,legitimacy:10}, effectsText:['+25 Révolutionnaires','+10 Militaire','+10 Russie','+10 Chine','-5 Stabilité'] },
  post_usa_asymmetric_war: { id:'post_usa_asymmetric_war', branch:'post_usa', path:null, title:'Doctrine de Guerre Asymétrique', desc:"Entraîner 100 000 combattants à la guérilla urbaine. Chaque ville devient une forteresse. Les soldats américains paient un prix de sang chaque jour.", cost:5, requires:['post_usa_underground'], effects:{military:20,stability:-10,economy:-15,relations_usa:-20,factions_revolutionaries:30,popularity:15}, effectsText:['+20 Militaire','+30 Révolutionnaires','-15 Économie','-20 USA'] },
  post_usa_proxy_revenge:  { id:'post_usa_proxy_revenge',  branch:'post_usa', path:null, title:'Réseau de Représailles Mondiales', desc:"Des cellules dormantes activées en Europe, Amérique latine, Afrique. Chaque base US au Moyen-Orient devient une cible. L\'Iran saigne mais exporte sa douleur.", cost:6, requires:['post_usa_asymmetric_war'], effects:{military:15,relations_hezbollah:25,relations_usa:-30,nuclear_pressure:15,stability:-10,economy:-10}, effectsText:['+25 Hezbollah','+15 Militaire','-30 USA','+15 Pression Nuc.'] },
  post_usa_expel_forces:   { id:'post_usa_expel_forces',   branch:'post_usa', path:null, leaderChange:'khameneiPostUSA', title:'Expulsion — L\'Iran Libre !', desc:"Après des années de résistance, les forces américaines quittent l\'Iran. Victoire à la Pyrrhus : le pays est ravagé, mais souverain. Khamenei, symbole de la résistance, prend les rênes du pays reconstruit.", cost:8, requires:['post_usa_proxy_revenge'], effects:{legitimacy:40,popularity:35,stability:5,military:10,relations_usa:-20,factions_revolutionaries:40}, effectsText:['+40 Légitimité','+35 Popularité','+40 Révolutionnaires','-20 USA','+5 Stabilité'] },

  // ─ Chemin Équilibre / Reconstruction autonome ─
  post_usa_self_reliance:  { id:'post_usa_self_reliance',  branch:'post_usa', path:null, title:'Autosuffisance Nationale', desc:"Reconstruire sans aide étrangère. Industrie nationale, agriculture, énergie solaire. Difficile, mais souverain. L\'Iran se relève par sa propre force.", cost:5, requires:[], effects:{economy:15,stability:10,legitimacy:15,popularity:10,factions_nationalists:25,relations_usa:-5}, effectsText:['+15 Économie','+10 Stabilité','+15 Légitimité','+25 Nationalistes'] },
  post_usa_reconciliation: { id:'post_usa_reconciliation', branch:'post_usa', path:null, leaderChange:'mousaviPostUSA', title:'Réconciliation Nationale', desc:"Réunir toutes les factions dans un gouvernement d'union nationale. Moussavi prend la tête de la transition. L\'Iran d'après-guerre appartient à tous.", cost:6, requires:['post_usa_self_reliance'], effects:{legitimacy:30,popularity:25,stability:20,factions_revolutionaries:10,factions_reformists:20,factions_nationalists:15,factions_royalists:10}, effectsText:['+30 Légitimité','+25 Popularité','+20 Stabilité','+10 toutes factions'] },

  // ═══ HAMED ESMAEILION — BRANCHE RÉPUBLICAINE ══════════════════════
  rep_esmaeilion_return: {
    id:'rep_esmaeilion_return', branch:'rep', path:'rep', leaderChange:'esmaeilion',
    title:"Le Retour d'Esmaeilion",
    desc:"Hamed Esmaeilion, depuis son exil canadien, rentre à Téhéran sous des millions d'acclamations. La diaspora de 6 millions d'Iraniens rentre en masse. La République a enfin un visage.",
    cost:5, requires:['dem_new_republic'],
    effects:{legitimacy:25,popularity:30,relations_usa:25,relations_europe:25,factions_reformists:20,pp:15},
    effectsText:['+25 Légitimité','+30 Popularité','+25 USA','+25 Europe','👤 Esmaeilion dirige']
  },
  rep_ps752_justice: {
    id:'rep_ps752_justice', branch:'rep', path:'rep',
    title:"Justice pour le PS752",
    desc:"Le gouvernement républicain lance un tribunal international pour juger les responsables du tir sur le vol PS752. 176 victimes. Pour Esmaeilion, c'est personnel — sa femme et sa fille y ont péri.",
    cost:5, requires:['rep_esmaeilion_return'],
    effects:{legitimacy:30,popularity:25,relations_europe:20,relations_usa:20,factions_reformists:15,factions_revolutionaries:-20},
    effectsText:['+30 Légitimité','+25 Popularité','+20 Europe','+20 USA']
  },
  rep_diaspora_wave: {
    id:'rep_diaspora_wave', branch:'rep', path:'rep',
    title:"La Grande Vague de Retour",
    desc:"Des ingénieurs, médecins, entrepreneurs de la diaspora rentrent massivement. Stanford, MIT, Silicon Valley — leur expertise revient en Iran. Le brain drain se renverse enfin.",
    cost:6, requires:['rep_esmaeilion_return'],
    effects:{economy:25,legitimacy:20,relations_usa:15,relations_europe:10,factions_bazaaris:20,popularity:15},
    effectsText:['+25 Économie','+20 Légitimité','+15 USA','+20 Bazaaris']
  },
  rep_tech_hub: {
    id:'rep_tech_hub', branch:'rep', path:'rep',
    title:"L'Iran — Hub Technologique du Moyen-Orient",
    desc:"Avec la diaspora revenue et les sanctions levées, Téhéran devient la Silicon Valley du Moyen-Orient. Startups, fintech, biotech — l'économie du savoir remplace le pétrole.",
    cost:7, requires:['rep_diaspora_wave'],
    effects:{economy:30,legitimacy:20,relations_usa:20,relations_europe:15,popularity:20,factions_bazaaris:25},
    effectsText:['+30 Économie','+20 Légitimité','+20 USA','+25 Bazaaris']
  },
  rep_secular_constitution: {
    id:'rep_secular_constitution', branch:'rep', path:'rep',
    title:"Constitution de la Nouvelle République",
    desc:"Une constitution laïque, démocratique, garantissant les droits des minorités, l'égalité homme-femme, la liberté de conscience. Le rêve de Mossadegh, réalisé 70 ans plus tard.",
    cost:6, requires:['rep_ps752_justice'],
    effects:{legitimacy:35,stability:20,religiosity:-15,factions_clergy:-20,relations_europe:25,popularity:20},
    effectsText:['+35 Légitimité','+20 Stabilité','-15 Religiosité','+25 Europe']
  },
  rep_nato_observer: {
    id:'rep_nato_observer', branch:'rep', path:'rep',
    title:"Observateur OTAN — Partenariat Stratégique",
    desc:"L'Iran républicain obtient le statut d'observateur OTAN. Une révolution géopolitique. L'ancien ennemi de l'Occident devient son partenaire. La Russie tempête.",
    cost:7, requires:['rep_secular_constitution','rep_tech_hub'],
    effects:{military:20,relations_usa:30,relations_europe:25,relations_russia:-30,stability:15,legitimacy:20},
    effectsText:['+20 Militaire','+30 USA','+25 Europe','-30 Russie']
  },
  rep_republic_victory: {
    id:'rep_republic_victory', branch:'rep', path:'rep', isChoicePoint:'victory_rep',
    title:"La République Prospère — Apogée Démocratique",
    desc:"Sous Esmaeilion, l'Iran est devenu la démocratie la plus stable du Moyen-Orient. Partenaire de l'Occident, hub technologique, terre de réconciliation. Le rêve de Mossadegh est réalité.",
    cost:8, requires:['rep_nato_observer'],
    effects:{legitimacy:40,economy:25,stability:25,popularity:30,relations_usa:25,relations_europe:25},
    effectsText:["VICTOIRE RÉPUBLICAINE",'+40 Légitimité','+25 Économie','+30 Popularité']
  },

  // ═══ SAEED MADANI — BRANCHE SOCIALISTE ══════════════════════════════
  soc_madani_rise: {
    id:'soc_madani_rise', branch:'soc', path:'soc', leaderChange:'madani',
    title:"Madani au Pouvoir — La Troisième Voie",
    desc:"Saeed Madani, symbole du mouvement syndical iranien, accède à la direction. Sa vision : ni les mollahs, ni les communistes, ni les monarchistes — une social-démocratie authentiquement iranienne.",
    cost:5, requires:['soc_class_struggle'],
    effects:{popularity:25,legitimacy:20,factions_reformists:25,factions_communists:10,pp:15},
    effectsText:['+25 Popularité','+20 Légitimité','+25 Réformistes','👤 Madani dirige']
  },
  soc_workers_state: {
    id:'soc_workers_state', branch:'soc', path:'soc',
    title:"L'État des Travailleurs",
    desc:"Instaurer des conseils d'usine élus dans toutes les industries nationalisisées. Les travailleurs cogèrent leur entreprise. Un modèle yougoslave adapté à la culture persane.",
    cost:5, requires:['soc_madani_rise'],
    effects:{economy:20,popularity:25,factions_communists:15,factions_bazaaris:-10,stability:10},
    effectsText:['+20 Économie','+25 Popularité','+15 Communistes','-10 Bazaaris']
  },
  soc_healthcare_revolution: {
    id:'soc_healthcare_revolution', branch:'soc', path:'soc',
    title:"Révolution de la Santé Publique",
    desc:"Système de santé universel, gratuit, financé par la nationalisation du pétrole. L'Iran socialiste offre la meilleure espérance de vie du Moyen-Orient. Madani exporte le modèle.",
    cost:6, requires:['soc_madani_rise'],
    effects:{popularity:30,legitimacy:20,economy:-5,relations_europe:15,factions_reformists:20},
    effectsText:['+30 Popularité','+20 Légitimité','-5 Économie','+15 Europe']
  },
  soc_womens_rights: {
    id:'soc_womens_rights', branch:'soc', path:'soc',
    title:"Charte Sociale des Droits",
    desc:"Droit au travail, éducation universelle, protection sociale, droits des femmes pleinement garantis. L'Iran social-démocrate devient un modèle pour le monde arabo-musulman.",
    cost:5, requires:['soc_workers_state'],
    effects:{popularity:25,legitimacy:25,relations_europe:20,religiosity:-15,factions_clergy:-15,factions_reformists:20},
    effectsText:['+25 Popularité','+25 Légitimité','+20 Europe','-15 Religiosité']
  },
  soc_third_way: {
    id:'soc_third_way', branch:'soc', path:'soc',
    title:"L'Internationale Socialiste — Iran Membre",
    desc:"L'Iran socialiste rejoint l'Internationale Socialiste aux côtés des partis scandinaves, français, ibériques. La social-démocratie persane est reconnue mondialement.",
    cost:6, requires:['soc_healthcare_revolution','soc_womens_rights'],
    effects:{legitimacy:25,relations_europe:30,relations_russia:-5,relations_usa:10,factions_reformists:15},
    effectsText:['+25 Légitimité','+30 Europe','+10 USA','+15 Réformistes']
  },
  soc_socialist_victory: {
    id:'soc_socialist_victory', branch:'soc', path:'soc', isChoicePoint:'victory_soc',
    title:"L'Iran Social-Démocrate — Apogée",
    desc:"Sous Madani, l'Iran a fusionné équité sociale, démocratie laïque et héritage persan. Une troisième voie inédite, stable et prospère, qui inspire l'ensemble du monde musulman.",
    cost:8, requires:['soc_third_way'],
    effects:{legitimacy:40,popularity:35,stability:25,economy:15,relations_europe:25},
    effectsText:["VICTOIRE SOCIALISTE",'+40 Légitimité','+35 Popularité','+25 Stabilité']
  },

  // ═══ MOHAMMAD OMIDVAR — BRANCHE COMMUNISTE (politique) ═══════════════
  com_omidvar_power: {
    id:'com_omidvar_power', branch:'com', path:'com', leaderChange:'omidvar',
    title:"Omidvar — Le Vieux Militant au Pouvoir",
    desc:"Mohammad Omidvar, qui a vécu 40 ans dans la clandestinité, sort de l'ombre. Le camarade aux mains calleuses prend les rênes de la République Populaire. L'ère des compromis est terminée.",
    cost:5, requires:['com_tudeh_state'],
    effects:{factions_communists:25,legitimacy:15,stability:10,relations_russia:15,pp:15},
    effectsText:['+25 Communistes','+15 Légitimité','+10 Stabilité','👤 Omidvar dirige']
  },
  com_people_justice: {
    id:'com_people_justice', branch:'com', path:'com',
    title:"Tribunaux Révolutionnaires du Peuple",
    desc:"Omidvar crée des tribunaux populaires pour juger les anciens collaborateurs du régime islamiste, les capitalistes et les contre-révolutionnaires. La révolution dévore ses ennemis.",
    cost:5, requires:['com_omidvar_power'],
    effects:{stability:15,factions_communists:20,legitimacy:-10,relations_europe:-20,factions_reformists:-15},
    effectsText:['+15 Stabilité','+20 Communistes','-10 Légitimité','-20 Europe']
  },
  com_literacy_campaign: {
    id:'com_literacy_campaign', branch:'com', path:'com',
    title:"Campagne d'Alphabétisation Révolutionnaire",
    desc:"À l'image de Cuba en 1961, Omidvar lance une campagne nationale. 100 000 étudiants partent dans les campagnes enseigner à lire et écrire. Le peuple instruit est le peuple libre.",
    cost:5, requires:['com_omidvar_power'],
    effects:{popularity:20,legitimacy:15,economy:5,factions_communists:15,relations_cuba:10},
    effectsText:['+20 Popularité','+15 Légitimité','+5 Économie','+15 Communistes']
  },
  com_anti_imperialism: {
    id:'com_anti_imperialism', branch:'com', path:'com',
    title:"Front Anti-Impérialiste — Coalition Mondiale",
    desc:"Omidvar réunit à Téhéran les mouvements de résistance de Palestine, du Yémen, du Liban, de Syrie, d'Irak. L'Iran communiste devient le quartier général de la résistance anti-USA.",
    cost:6, requires:['com_literacy_campaign','com_people_justice'],
    effects:{relations_russia:20,relations_china:15,relations_usa:-30,military:10,legitimacy:15,factions_communists:20},
    effectsText:['+20 Russie','+15 Chine','-30 USA','+10 Militaire','+20 Communistes']
  },

  // ═══ ARBRE MILITAIRE COMMUNISTE — UNION COMMUNISTE DU MOYEN-ORIENT ═════
  com_mil_red_army_reform: {
    id:'com_mil_red_army_reform', branch:'com', path:'com',
    title:"Armée Rouge Persane — Réforme Totale",
    desc:"L'armée est refondée sur le modèle soviétique. Commissaires politiques dans chaque unité, doctrine marxiste-léniniste, formation en URSS. Une force idéologique autant que militaire.",
    cost:6, requires:['com_proletarian_army'],
    effects:{military:25,stability:10,factions_communists:15,factions_military:-5,relations_russia:15},
    effectsText:['+25 Militaire','+15 Communistes','+15 Russie']
  },
  com_mil_guerrilla_network: {
    id:'com_mil_guerrilla_network', branch:'com', path:'com',
    title:"Réseau de Guérilla Régionale",
    desc:"Former des brigades internationales de guérilla dans tout le Moyen-Orient. Des Fedayin irakiens aux Communistes yéménites — l'Iran entraîne, arme et commande.",
    cost:6, requires:['com_mil_red_army_reform','com_anti_imperialism'],
    effects:{military:20,relations_russia:10,relations_usa:-15,factions_communists:15,stability:-8},
    effectsText:['+20 Militaire','+10 Russie','-15 USA','+15 Communistes']
  },
  com_mil_conquer_iraq: {
    id:'com_mil_conquer_iraq', branch:'com', path:'com',
    title:"Libération de la Mésopotamie",
    desc:"Les communistes irakiens, galvanisés par l'Iran, se soulèvent. L'Armée Rouge Persane entre à Bagdad pour 'libérer les travailleurs irakiens'. La Mésopotamie passe sous drapeau rouge.",
    cost:9, requires:['com_mil_guerrilla_network'],
    effects:{military:-12,legitimacy:20,factions_communists:25,relations_usa:-25,relations_russia:15,stability:-15,economy:-8},
    effectsText:["Conquête rouge de l'Iraq",'+20 Légitimité','+25 Communistes','-25 USA','-15 Stabilité']
  },
  com_mil_conquer_yemen: {
    id:'com_mil_conquer_yemen', branch:'com', path:'com',
    title:"La République Populaire du Yémen Réunifié",
    desc:"Les Houthis, déjà alliés, acceptent la fusion avec l'Iran communiste. Le Yémen devient la 2ème République Populaire de l'Union. L'Arabie Saoudite panique.",
    cost:8, requires:['com_mil_guerrilla_network'],
    effects:{military:-8,legitimacy:15,factions_communists:20,relations_saudiArabia:-30,relations_russia:10,stability:-10,economy:-5},
    effectsText:["Union avec le Yémen",'+15 Légitimité','+20 Communistes','-30 Arabie Saoudite']
  },
  com_mil_conquer_afghanistan: {
    id:'com_mil_conquer_afghanistan', branch:'com', path:'com',
    title:"Soviétisation de l'Afghanistan",
    desc:"L'Afghanistan, déjà fragilisé, est la cible idéale. Les partis communistes locaux sont armés. L'Armée Rouge Persane entre à Kaboul. Le rêve soviétique des années 1980 se réalise enfin.",
    cost:9, requires:['com_mil_red_army_reform'],
    effects:{military:-10,legitimacy:15,factions_communists:25,relations_russia:20,relations_usa:-20,stability:-12,economy:-6},
    effectsText:["Soviétisation Afghanistan",'+15 Légitimité','+25 Communistes','+20 Russie','-12 Stabilité']
  },
  com_mil_red_sea_control: {
    id:'com_mil_red_sea_control', branch:'com', path:'com',
    title:"Contrôle de la Mer Rouge",
    desc:"Avec le Yémen sous contrôle, l'Union Communiste verrouille le détroit de Bab-el-Mandeb. 12% du commerce mondial passe par là. L'Occident dépend de notre bonne volonté.",
    cost:7, requires:['com_mil_conquer_yemen'],
    effects:{military:15,economy:20,relations_usa:-20,relations_europe:-15,relations_russia:15,legitimacy:15},
    effectsText:['+15 Militaire','+20 Économie','-20 USA','-15 Europe','+15 Russie']
  },
  com_mil_union_formation: {
    id:'com_mil_union_formation', branch:'com', path:'com',
    title:"Union Communiste du Moyen-Orient — Proclamation",
    desc:"À Bagdad, capitale commune, Omidvar proclame l'Union Communiste du Moyen-Orient : Iran, Iraq, Yémen. Un bloc de 90 millions de personnes, assis sur 15% des réserves pétrolières mondiales.",
    cost:10, requires:['com_mil_conquer_iraq','com_mil_red_sea_control'],
    effects:{legitimacy:35,military:20,factions_communists:35,economy:10,relations_russia:25,relations_china:20,relations_usa:-35,stability:-5},
    effectsText:["Union Communiste proclamée",'+35 Légitimité','+35 Communistes','+25 Russie','+20 Chine']
  },
  com_mil_red_victory: {
    id:'com_mil_red_victory', branch:'com', path:'com', isChoicePoint:'victory_com',
    title:"La Grande Union Rouge — Victoire Finale",
    desc:"Omidvar est acclamé Secrétaire Général de l'Union Communiste du Moyen-Orient. De la Caspienne à la Mer Rouge, le drapeau rouge flotte. L'URSS est morte ; son héritier est né.",
    cost:10, requires:['com_mil_union_formation','com_socialist_victory'],
    effects:{legitimacy:45,military:25,factions_communists:40,economy:15,relations_russia:30,relations_china:25},
    effectsText:["VICTOIRE COMMUNISTE TOTALE",'+45 Légitimité','+40 Communistes','+30 Russie']
  },

  // ═══ BRANCHE EMPIRE PERSE ═══════════════════════════════════════
  empire_proclamation: {
    id:'empire_proclamation', branch:'shah', path:'shah', pathTrigger:'empire',
    title:"Proclamation de l'Empire de Pars",
    desc:"Reza Pahlavi II monte sur un trône à Persépolis et proclame la restauration de l'Empire Perse. Le monde retient son souffle. 2 500 ans d'histoire réactivés.",
    cost:8, requires:['shah_pars_empire'],
    effects:{legitimacy:35,popularity:25,factions_nationalists:40,military:10,relations_usa:15,relations_russia:-10},
    effectsText:['+35 Légitimité','+25 Popularité','+40 Nationalistes','+10 Militaire']
  },
  empire_court_teheran: {
    id:'empire_court_teheran', branch:'shah', path:'empire',
    title:"La Cour Impériale de Téhéran",
    desc:"Reconstituer une cour impériale : ministres en titre, cérémonial, protocole. Le palais de Niavaran restauré. Un prestige qui attire ambassades et investisseurs.",
    cost:5, requires:['empire_proclamation'],
    effects:{legitimacy:20,economy:10,relations_europe:15,factions_royalists:25},
    effectsText:['+20 Légitimité','+10 Économie','+15 Europe','+25 Royalistes']
  },
  empire_constitution_imperial: {
    id:'empire_constitution_imperial', branch:'shah', path:'empire',
    title:"Constitution Impériale de Pars",
    desc:"Une constitution qui allie monarchie et parlement consultatif. Le Shah règne et gouverne ; des assemblées provinciales représentent les peuples. Modèle hybride inédit.",
    cost:6, requires:['empire_proclamation'],
    effects:{legitimacy:25,stability:15,factions_nationalists:20,factions_reformists:-10},
    effectsText:['+25 Légitimité','+15 Stabilité','+20 Nationalistes']
  },
  empire_provinces_reform: {
    id:'empire_provinces_reform', branch:'shah', path:'empire',
    title:"Satrapies Modernes — Réforme Administrative",
    desc:"L'empire en satrapies modernes. Chaque province garde ses langues et coutumes mais paie tribut à Téhéran. Cyrus avait trouvé la formule.",
    cost:5, requires:['empire_constitution_imperial'],
    effects:{stability:20,legitimacy:15,factions_nationalists:15,economy:10},
    effectsText:['+20 Stabilité','+15 Légitimité','+10 Économie','+15 Nationalistes']
  },
  empire_silk_road: {
    id:'empire_silk_road', branch:'shah', path:'empire',
    title:"La Nouvelle Route de la Soie Impériale",
    desc:"L'Empire relance les routes commerciales millénaires. De Persépolis à Samarcande, de Bagdad à Kaboul — les marchands iraniens dominent la géographie eurasienne.",
    cost:6, requires:['empire_court_teheran'],
    effects:{economy:30,relations_china:15,factions_bazaaris:20,legitimacy:15},
    effectsText:['+30 Économie','+15 Chine','+20 Bazaaris','+15 Légitimité']
  },
  empire_zoroastrian_renaissance: {
    id:'empire_zoroastrian_renaissance', branch:'shah', path:'empire',
    title:"Renaissance Zoroastrienne — La Religion de Cyrus",
    desc:"Le zoroastrisme, religion de Cyrus, est déclaré héritage national. Une révolution spirituelle pour consolider l'identité persane préislamique et légitimer l'empire.",
    cost:5, requires:['empire_constitution_imperial'],
    effects:{legitimacy:20,factions_nationalists:25,religiosity:-20,factions_clergy:-30,popularity:10},
    effectsText:['+20 Légitimité','+25 Nationalistes','-20 Religiosité','-30 Clergé']
  },
  empire_ten_thousand: {
    id:'empire_ten_thousand', branch:'shah', path:'empire',
    title:"Les Dix Mille Immortels — Garde d'Élite",
    desc:"La légendaire garde des Dix Mille Immortels achéménides est reconstituée. Technologie militaire de pointe, entraînement d'élite. La force de frappe de l'empire.",
    cost:7, requires:['empire_proclamation'],
    effects:{military:30,stability:15,legitimacy:20,factions_nationalists:20},
    effectsText:['+30 Militaire','+15 Stabilité','+20 Légitimité','+20 Nationalistes']
  },
  empire_air_supremacy: {
    id:'empire_air_supremacy', branch:'shah', path:'empire',
    title:"Suprématie Aérienne Impériale",
    desc:"La flotte aérienne iranienne — la plus puissante du Moyen-Orient. F-35, drones de combat, défense antimissile. L'espace aérien de l'empire est inviolable.",
    cost:7, requires:['empire_ten_thousand'],
    effects:{military:25,economy:-10,relations_usa:20,legitimacy:10},
    effectsText:['+25 Militaire','-10 Économie','+20 USA','+10 Légitimité']
  },
  empire_naval_dominance: {
    id:'empire_naval_dominance', branch:'shah', path:'empire',
    title:"Marine Impériale — Du Golfe à la Mer d'Oman",
    desc:"L'Empire contrôle le détroit d'Ormuz. Les frégates impériales escortent le pétrole. Le commerce mondial dépend de notre bonne volonté.",
    cost:6, requires:['empire_ten_thousand'],
    effects:{military:20,economy:15,relations_usa:10,legitimacy:15},
    effectsText:['+20 Militaire','+15 Économie','+10 USA','+15 Légitimité']
  },
  empire_conquer_afghanistan: {
    id:'empire_conquer_afghanistan', branch:'shah', path:'empire',
    title:"Réintégration du Khorasan — L'Afghanistan",
    desc:"L'Afghanistan — Khorasan dans la géographie persane — est défaillant. L'armée impériale entre à Kaboul. La population dari-parlante accueille les soldats.",
    cost:9, requires:['empire_ten_thousand','empire_constitution_imperial'],
    effects:{military:-10,legitimacy:15,economy:-5,factions_nationalists:30,relations_usa:-10,relations_russia:-15,stability:-10},
    effectsText:['Conquête du Khorasan','+15 Légitimité','+30 Nationalistes','-10 USA','-10 Stabilité']
  },
  empire_conquer_iraq: {
    id:'empire_conquer_iraq', branch:'shah', path:'empire',
    title:"Mésopotamie Impériale — L'Iraq sous Bannière Persane",
    desc:"Bagdad — jadis Ctésiphon, capitale sassanide — est reprise. Les chiites irakiens sont divisés : certains accueillent, d'autres résistent. La Mésopotamie est à nouveau persane.",
    cost:10, requires:['empire_ten_thousand','empire_air_supremacy'],
    effects:{military:-15,legitimacy:20,economy:-10,factions_nationalists:25,relations_usa:-20,relations_russia:-10,stability:-15},
    effectsText:['Conquête de la Mésopotamie','+20 Légitimité','+25 Nationalistes','-20 USA','-15 Stabilité']
  },
  empire_conquer_caucasus: {
    id:'empire_conquer_caucasus', branch:'shah', path:'empire',
    title:"Le Caucase Réintégré — Arménie et Azerbaïdjan",
    desc:"L'empire propose une protection armée aux républiques caucasiennes. L'Azerbaïdjan et l'Arménie rejoignent la sphère impériale. Moscou est furieux.",
    cost:8, requires:['empire_air_supremacy','empire_naval_dominance'],
    effects:{military:-8,legitimacy:15,factions_nationalists:20,relations_russia:-25,economy:-8,stability:-8},
    effectsText:['Intégration du Caucase','+15 Légitimité','+20 Nationalistes','-25 Russie']
  },
  empire_pax_persica: {
    id:'empire_pax_persica', branch:'shah', path:'empire',
    title:"La Pax Persica — L'Empire en Paix",
    desc:"Après les conquêtes, l'empire s'organise. De Kaboul à Bagdad, du Caucase au Golfe — la Pax Persica fait régner l'ordre. Le monde perse réunifié après 1 400 ans.",
    cost:10, requires:['empire_conquer_afghanistan','empire_silk_road','empire_provinces_reform'],
    effects:{legitimacy:40,economy:20,military:10,factions_nationalists:35,stability:15,popularity:20},
    effectsText:['Pax Persica établie','+40 Légitimité','+20 Économie','+35 Nationalistes','+15 Stabilité']
  },
  empire_great_king: {
    id:'empire_great_king', branch:'shah', path:'empire', isChoicePoint:'victory_shah',
    title:"Shahanshah — Roi des Rois",
    desc:"Reza Pahlavi II, Shahanshah, roi des rois, couronné à Persépolis. L'Empire de Pars rayonne sur 80 millions d'âmes. Cyrus le Grand serait fier.",
    cost:10, requires:['empire_pax_persica','empire_zoroastrian_renaissance'],
    effects:{legitimacy:50,popularity:30,military:20,factions_nationalists:40,economy:15},
    effectsText:['VICTOIRE IMPÉRIALE','+50 Légitimité','+30 Popularité','+40 Nationalistes','+15 Économie']
  }


};



// ============================================================
// SAVE / LOAD SYSTEM
// ============================================================
const SAVE_VERSION = 3;
const MAX_SAVES = 5;

function getSaveKey(slot){ return 'iran_save_' + slot; }

// ── Export save to .json file ──────────────────────────────
function exportSave(slot){
  const raw = _ls.get(getSaveKey(slot));
  if(!raw){ addLog('Aucune sauvegarde dans cet emplacement.','warn'); return; }
  const saveData = JSON.parse(raw);
  const filename = 'iran-save-slot'+slot+'-'+saveData.year+'-'+saveData.leaderName.replace(/[^a-zA-Z0-9]/g,'_')+'.json';
  const blob = new Blob([raw], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  addLog('💾 Sauvegarde exportée : '+filename,'info');
}

// ── Import save from .json file ───────────────────────────
function importSave(slot, callback){
  const input = document.createElement('input');
  input.type = 'file'; input.accept = '.json,application/json';
  input.addEventListener('change', ()=>{
    const file = input.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      try{
        const raw = e.target.result;
        const saveData = JSON.parse(raw);
        if(saveData.v !== SAVE_VERSION){
          addLog('⚠ Version incompatible (v'+saveData.v+' vs v'+SAVE_VERSION+'). Import annulé.','warn');
          if(callback) callback(false); return;
        }
        _ls.set(getSaveKey(slot), raw);
        addLog('📂 Sauvegarde importée dans l\'emplacement '+slot+' : '+saveData.leaderName+' / An '+saveData.year,'success');
        if(callback) callback(true);
      }catch(err){
        addLog('❌ Fichier invalide : '+err.message,'warn');
        if(callback) callback(false);
      }
    };
    reader.readAsText(file);
  });
  document.body.appendChild(input);
  input.click();
  document.body.removeChild(input);
}

// ── Export ALL slots at once ──────────────────────────────
function exportAllSaves(){
  const all = {};
  let count = 0;
  for(let i=0;i<MAX_SAVES;i++){
    const raw = _ls.get(getSaveKey(i));
    if(raw){ all['slot_'+i] = JSON.parse(raw); count++; }
  }
  if(count === 0){ addLog('Aucune sauvegarde à exporter.','warn'); return; }
  const blob = new Blob([JSON.stringify(all,null,2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'iran-saves-backup-'+new Date().toISOString().slice(0,10)+'.json';
  document.body.appendChild(a); a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  addLog('💾 '+count+' sauvegarde(s) exportée(s).','success');
}

// ── Import ALL slots from backup file ────────────────────
function importAllSaves(callback){
  const input = document.createElement('input');
  input.type = 'file'; input.accept = '.json,application/json';
  input.addEventListener('change', ()=>{
    const file = input.files[0]; if(!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      try{
        const all = JSON.parse(e.target.result);
        let count = 0;
        for(const key of Object.keys(all)){
          const m = key.match(/^slot_(\d+)$/);
          if(!m) continue;
          const slot = parseInt(m[1]);
          const saveData = all[key];
          if(saveData.v !== SAVE_VERSION) continue;
          _ls.set(getSaveKey(slot), JSON.stringify(saveData));
          count++;
        }
        addLog('📂 '+count+' sauvegarde(s) importée(s) depuis le fichier.','success');
        if(callback) callback(count);
      }catch(err){
        addLog('❌ Fichier de backup invalide : '+err.message,'warn');
        if(callback) callback(0);
      }
    };
    reader.readAsText(file);
  });
  document.body.appendChild(input); input.click(); document.body.removeChild(input);
}


function saveGame(slot){
  try{
    const saveData = {
      v: SAVE_VERSION,
      ts: Date.now(),
      turn: G.turn, year: G.year, month: G.month,
      snapshot: JSON.stringify(G),
      leaderName: G.currentLeader ? G.currentLeader.name : '?',
      path: G.path,
      pathName: getPathName(G.path),
    };
    _ls.set(getSaveKey(slot), JSON.stringify(saveData));
    return true;
  }catch(e){ console.error('Save failed:', e); return false; }
}

function loadGame(slot){
  try{
    const raw = _ls.get(getSaveKey(slot));
    if(!raw) return false;
    const saveData = JSON.parse(raw);
    if(saveData.v !== SAVE_VERSION){ return 'version_mismatch'; }
    const loaded = JSON.parse(saveData.snapshot);
    // Restore G
    Object.keys(loaded).forEach(k => G[k] = loaded[k]);
    // Restore currentLeader object from LEADERS
    if(G.currentLeader && G.currentLeader.id){
      G.currentLeader = LEADERS[G.currentLeader.id] || G.currentLeader;
    }
    return true;
  }catch(e){ console.error('Load failed:', e); return false; }
}

function getSaveInfo(slot){
  try{
    const raw = _ls.get(getSaveKey(slot));
    if(!raw) return null;
    const d = JSON.parse(raw);
    const ts = new Date(d.ts);
    const dateStr = ts.toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit',year:'2-digit',hour:'2-digit',minute:'2-digit'});
    return { slot, dateStr, turn: d.turn, year: d.year, leaderName: d.leaderName, pathName: d.pathName };
  }catch(e){ return null; }
}

function showSaveLoadPopup(mode){ // mode: 'save' | 'load'
  const overlay = document.getElementById('popup-overlay');
  const box = document.createElement('div');
  box.className = 'popup-box';
  box.style.maxWidth = '480px';

  const isSave = mode === 'save';
  box.innerHTML = `
    <div style="height:3px;background:#c9a84c"></div>
    <div class="popup-header">
      <div class="popup-icon">${isSave ? '💾' : '📂'}</div>
      <div>
        <div class="popup-title">${isSave ? 'Sauvegarder la Partie' : 'Charger une Partie'}</div>
        <div class="popup-subtitle">${isSave ? 'Choisissez un emplacement' : 'Choisissez une sauvegarde'}</div>
      </div>
    </div>
  `;

  const slotsDiv = document.createElement('div');
  slotsDiv.style.cssText = 'padding:12px 16px;display:flex;flex-direction:column;gap:8px';

  for(let s=1; s<=MAX_SAVES; s++){
    const info = getSaveInfo(s);
    const btn = document.createElement('button');
    btn.style.cssText = 'background:rgba(255,255,255,0.03);border:1px solid rgba(201,168,76,0.2);color:#e8e0d0;padding:10px 14px;text-align:left;cursor:pointer;border-radius:2px;font-family:inherit;font-size:12px;display:flex;justify-content:space-between;align-items:center';
    btn.addEventListener('mouseover',()=>btn.style.borderColor='rgba(201,168,76,0.5)');
    btn.addEventListener('mouseout',()=>btn.style.borderColor='rgba(201,168,76,0.2)');

    if(info){
      btn.innerHTML = `
        <div>
          <span style="color:#c9a84c;font-family:Cinzel,serif;font-size:11px">Slot ${s}</span>
          <span style="margin-left:10px;color:rgba(232,224,208,0.6)">${info.pathName||''} — Tour ${info.turn} (${info.year})</span>
        </div>
        <div style="font-size:10px;color:rgba(201,168,76,0.5)">${info.dateStr}</div>
      `;
    } else {
      btn.innerHTML = `<span style="color:#c9a84c;font-family:Cinzel,serif;font-size:11px">Slot ${s}</span><span style="color:rgba(232,224,208,0.3);font-size:11px">— vide —</span>`;
      if(!isSave) btn.style.opacity = '0.4';
    }

    if(isSave || info){
      btn.addEventListener('click', ()=>{
        if(isSave){
          const ok = saveGame(s);
          closePopup();
          if(ok) addLog(`💾 Partie sauvegardée — Slot ${s}.`, 'success');
          else addLog('❌ Sauvegarde échouée.', 'danger');
        } else {
          if(!info) return;
          // Confirm load
          if(!confirm(`Charger le slot ${s} ? La partie en cours ne sera pas sauvegardée automatiquement.`)) return;
          const result = loadGame(s);
          closePopup();
          if(result === true){
            Music.switchTo(Music.trackForPath(G.path));
            renderAll();
            renderPathFlag();
            addLog(`📂 Partie chargée — Slot ${s} (Tour ${G.turn}).`, 'success');
          } else if(result === 'version_mismatch'){
            addLog('❌ Sauvegarde incompatible avec cette version du jeu.', 'danger');
          } else {
            addLog('❌ Chargement échoué.', 'danger');
          }
        }
      });
    }
    slotsDiv.appendChild(btn);
  }

  // Delete slot button (save mode)
  if(isSave){
    const delBtn = document.createElement('button');
    delBtn.style.cssText = 'margin-top:6px;background:rgba(231,76,60,0.05);border:1px solid rgba(231,76,60,0.2);color:rgba(231,76,60,0.6);padding:7px 14px;cursor:pointer;font-size:11px;font-family:inherit;border-radius:2px';
    delBtn.textContent = '🗑 Effacer toutes les sauvegardes';
    delBtn.addEventListener('click',()=>{
      if(!confirm('Effacer toutes les sauvegardes ?')) return;
      for(let s=1;s<=MAX_SAVES;s++) _ls.remove(getSaveKey(s));
      closePopup(); addLog('Toutes les sauvegardes ont été effacées.','warn');
    });
    slotsDiv.appendChild(delBtn);
  }

  box.appendChild(slotsDiv);

  const cancelBtn = document.createElement('button');
  cancelBtn.className = 'choice-btn';
  cancelBtn.innerHTML = '<span class="choice-num">↩</span><div class="choice-text">Annuler</div>';
  cancelBtn.addEventListener('click', closePopup);
  const cDiv = document.createElement('div');
  cDiv.className = 'popup-choices';
  cDiv.appendChild(cancelBtn);
  box.appendChild(cDiv);

  overlay.innerHTML = '';

  // ── Séparateur + boutons Export/Import ──
  const exportRow = document.createElement('div');
  exportRow.style.cssText = 'display:flex;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid rgba(201,168,76,0.15)';

  const btnExport = document.createElement('button');
  btnExport.className = 'choice-btn';
  btnExport.style.cssText = 'flex:1;background:rgba(82,183,136,0.08);border-color:rgba(82,183,136,0.4)';
  btnExport.innerHTML = '<span style="font-size:16px">📤</span><div class="choice-text" style="font-size:11px"><strong style="color:#52b788">Exporter</strong><div style="color:#5a7a5a;font-size:10px">Telecharger .json</div></div>';
  btnExport.addEventListener('click', ()=>{ exportAllSaves(); });

  const btnImport = document.createElement('button');
  btnImport.className = 'choice-btn';
  btnImport.style.cssText = 'flex:1;background:rgba(52,152,219,0.08);border-color:rgba(52,152,219,0.4)';
  btnImport.innerHTML = '<span style="font-size:16px">📥</span><div class="choice-text" style="font-size:11px"><strong style="color:#3498db">Importer</strong><div style="color:#3a5a7a;font-size:10px">Charger depuis fichier</div></div>';
  btnImport.addEventListener('click', ()=>{ importSavesFromFile(); });

  exportRow.appendChild(btnExport);
  exportRow.appendChild(btnImport);
  box.appendChild(exportRow);

  overlay.appendChild(box);
  overlay.classList.remove('hidden');
}

// ============================================================
// FLAGS BY PATH
// ============================================================
const FLAG_IMAGES = {

  aya:     './assets/images/flag_aya.png',
  paydari: './assets/images/flag_paydari.png',
  rep:     './assets/images/flag_rep.png',
  techno:  './assets/images/flag_techno.png',
  soc:     './assets/images/flag_soc.png',
  com:     './assets/images/flag_com.png',
  shah:    './assets/images/flag_shah.png',
  empire:  './assets/images/flag_empire.png',

  // Country flags (CDN — fallback to emoji if blocked)
  usa:         'https://flagcdn.com/w40/us.png',
  russia:      'https://flagcdn.com/w40/ru.png',
  china:       'https://flagcdn.com/w40/cn.png',
  israel:      'https://flagcdn.com/w40/il.png',
  saudiArabia: 'https://flagcdn.com/w40/sa.png',
  europe:      'https://flagcdn.com/w40/eu.png',
  turkey:      'https://flagcdn.com/w40/tr.png',
  iraq:        'https://flagcdn.com/w40/iq.png',
  pakistan:    'https://flagcdn.com/w40/pk.png',
};
function getFlagForPath(path){
  if(!path) return FLAG_IMAGES.aya;
  if(path==='empire') return FLAG_IMAGES.empire;
  if(path==='paydari') return FLAG_IMAGES.paydari;
  if(path==='shah') return FLAG_IMAGES.shah;
  if(path==='dem'||path==='rep') return FLAG_IMAGES.rep;
  if(path==='soc') return FLAG_IMAGES.soc;
  if(path==='com') return FLAG_IMAGES.com;
  if(path==='techno') return FLAG_IMAGES.techno;
  return FLAG_IMAGES.aya;
}

function renderPathFlag(){
  // Only update the flag image/label — the options panel lives in #bottom-left-ui (created at DOMContentLoaded)
  const panel = document.getElementById('path-flag-panel');
  if(!panel) return;
  if(!G || !G.path){
    panel.innerHTML = '';
    return;
  }
  const flagSrc = getFlagForPath(G.path);
  const pathLabel = ({
    aya:'République Islamique', paydari:'Front Paydari', shah:'Iran Impérial', techno:'République Technocratique',
    empire:'Empire de Pars', dem:'République Démocratique', rep:'Nouvelle République',
    soc:'République Sociale', com:'République Populaire'
  })[G.path] || G.path;

  panel.innerHTML =
    '<div style="width:52px;border:1px solid rgba(201,168,76,0.4);border-radius:2px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,0.8)">' +
      '<img src="'+flagSrc+'" style="width:100%;display:block" alt="'+pathLabel+'">' +
    '</div>' +
    '<div style="font-family:Cinzel,serif;font-size:7.5px;color:#c9a84c;letter-spacing:0.3px;text-align:center;max-width:52px;line-height:1.2;text-shadow:0 1px 3px rgba(0,0,0,0.9);margin-top:2px">'+pathLabel+'</div>';
}


const EVENTS_POOL = [
  {
    id:'ev_hostage', title:'Crise des Otages', icon:'🏛️', subtitle:'Ambassade américaine de Téhéran',
    check: ()=> G.year<=1980 && !G.completedFocuses.includes('ev_hostage') && !['shah','dem','rep','techno','empire'].includes(G.path),
    body:'Des étudiants révolutionnaires ont pris d\'assaut l\'ambassade des États-Unis à Téhéran. 66 diplomates américains sont retenus en otage. Jimmy Carter est furieux. Cette crise va définir la relation Iran-USA pour des décennies.',
    choices:[
      {text:'Soutenir les étudiants — l\'Amérique doit répondre de ses crimes', eff:{relations_usa:-40,popularity:20,stability:-10}, log:'L\'Iran soutient la prise d\'otages. La rupture avec Washington est consommée.', type:'neg'},
      {text:'Négocier discrètement — libérer les otages contre des garanties', eff:{relations_usa:10,popularity:-15,legitimacy:5}, log:'Les négociations secrètes débutent. La tension diminue lentement.', type:'pos'},
      {text:'Condamner et ordonner la libération immédiate', eff:{relations_usa:30,popularity:-30,stability:-15,factions_clergy:-20}, log:'Vous condamnez les étudiants. Une partie du clergé se retourne contre vous.', type:'neu'},
    ]
  },
  {
    id:'ev_iraqwar', title:'Invasion Irakienne', icon:'⚔️', subtitle:'Saddam Hussein attaque',
    check: ()=> G.year>=1980 && G.year<=1982 && !G.completedFocuses.includes('ev_iraqwar'),
    body:'Les forces de Saddam Hussein ont envahi le Khuzestan. Des missiles frappent Abadan et Khorramshahr. Le Guide Suprême déclare la guerre sacrée. L\'armée est épuisée par la révolution.',
    choices:[
      {text:'Mobilisation totale — guerre sacrée jusqu\'au bout', eff:{military:15,popularity:20,economy:-20,stability:-5}, log:'La mobilisation générale est décrétée. Des millions d\'Iraniens répondent à l\'appel.', type:'neu'},
      {text:'Résistance défensive et médiation de l\'ONU', eff:{military:5,relations_usa:5,economy:-10}, log:'L\'Iran adopte une posture défensive et appelle à la médiation internationale.', type:'pos'},
    ]
  },
  {
    id:'ev_green', title:'Le Mouvement Vert', icon:'🟢', subtitle:'Protestations à Téhéran — 2009',
    check: ()=> G.year>=2009 && !G.completedFocuses.includes('ev_green') && !['shah','dem','rep','techno','empire'].includes(G.path),
    body:'"Où est mon vote ?" Des millions d\'Iraniens contestent les résultats de l\'élection présidentielle. Mousavi appelle à une révolution de velours. Les Gardiens de la Révolution attendent vos ordres.',
    choices:[
      {text:'Réprimer brutalement — la stabilité avant tout', eff:{stability:10,popularity:-25,legitimacy:-15,relations_europe:-20}, log:'Les Gardiens dispersent brutalement les manifestants.', type:'neg'},
      {text:'Accepter un recomptage des voix', eff:{legitimacy:15,popularity:10,stability:-5}, log:'Un recomptage partiel est accepté. La tension baisse légèrement.', type:'pos'},
      {text:'Annuler l\'élection — nouvelles élections', eff:{legitimacy:25,popularity:20,stability:-20,factions_clergy:-15}, log:'Décision historique : de nouvelles élections sont convoquées.', type:'neu'},
    ]
  },
  {
    id:'ev_nukedeal', title:"Proposition d\'Accord Nucléaire", icon:'☢️', subtitle:'Les P5+1 proposent un accord',
    check: ()=> G.nuclear.program>=50 && !G.completedFocuses.includes('ev_nukedeal'),
    body:'Les P5+1 proposent un accord : l\'Iran gèle son programme nucléaire en échange de la levée des sanctions économiques. Le Guide Suprême vous demande votre avis.',
    choices:[
      {text:'Accepter l\'accord — l\'économie avant la bombe', eff:{economy:25,nuclear_program:-20,nuclear_enrichment:-15,relations_usa:35,relations_europe:30}, log:'L\'accord nucléaire est signé. Les sanctions sont levées.', type:'pos', special:'lift_sanctions'},
      {text:'Refuser — la souveraineté nucléaire est sacrée', eff:{nuclear_program:15,relations_usa:-20,nuclear_pressure:20,popularity:10}, log:'L\'Iran refuse l\'accord. Les sanctions se durcissent.', type:'neg'},
      {text:'Négocier des conditions plus favorables', eff:{economy:10,nuclear_program:-5,relations_usa:15,relations_europe:15}, log:'Un accord partiel est finalement conclu.', type:'neu', special:'partial_sanctions'},
    ]
  },
  {
    id:'ev_soleimani', title:'Assassinat de Soleimani', icon:'💀', subtitle:'Frappe de drone à Bagdad',
    check: ()=> G.year>=2020 && !G.completedFocuses.includes('ev_soleimani') && !['shah','dem','rep','techno','empire'].includes(G.path),
    body:'Le général Qassem Soleimani, chef de la Force Qods, a été assassiné par un drone américain à l\'aéroport de Bagdad sur ordre de Trump. L\'Iran est en deuil. Les Gardiens exigent vengeance.',
    choices:[
      {text:'Frapper des bases américaines en Irak', eff:{military:5,stability:-10,relations_usa:-30,popularity:25}, log:'Des missiles frappent la base américaine d\'Aïn al-Asad.', type:'neg'},
      {text:'Réponse diplomatique devant l\'ONU', eff:{legitimacy:10,relations_usa:-10,relations_europe:5}, log:'L\'Iran porte plainte devant la Cour Internationale de Justice.', type:'pos'},
      {text:'Opérations proxy via le Hezbollah', eff:{military:5,relations_usa:-20,relations_hezbollah:10}, log:'Des opérations coordonnées via le Hezbollah et les milices irakiennes sont lancées.', type:'neu'},
    ]
  },
  {
    id:'ev_coupattempt', title:"Tentative de Coup d\'État", icon:'⚠️', subtitle:'Complot militaire déjoué',
    check: ()=> G.stability<30 && !G.completedFocuses.includes('ev_coupattempt'),
    body:'Les services de renseignement ont déjoué un complot d\'officiers dissidents lié à des puissances étrangères. Les putschistes sont arrêtés. Comment gérez-vous cela ?',
    choices:[
      {text:'Procès public et exécutions', eff:{stability:15,legitimacy:-10,factions_military:-20}, log:'Les putschistes sont jugés et exécutés. Un signal fort.', type:'neg'},
      {text:'Emprisonnement et amnistie partielle', eff:{stability:8,legitimacy:5,factions_military:5}, log:'Une solution mesurée. La plupart sont emprisonnés, quelques-uns graciés.', type:'pos'},
    ]
  },
  {
    id:'ev_oilsanctions', title:'Nouvelles Sanctions Pétrolières', icon:'🛢️', subtitle:"Washington étend l\'embargo",
    check: ()=> G.nuclear.sanctions && !G.completedFocuses.includes('ev_oilsanctions'),
    body:'Les États-Unis étendent les sanctions à tous les acheteurs de pétrole iranien. Les revenus pétroliers chutent de 60%. La population souffre. Que faites-vous ?',
    choices:[
      {text:'Contourner via la Chine et la Russie', eff:{economy:-10,relations_china:15,relations_russia:10}, log:'Des accords discrets avec Pékin et Moscou contournent partiellement l\'embargo.', type:'neu'},
      {text:'Menacer de fermer le détroit d\'Ormuz', eff:{economy:5,relations_usa:-25,military:5,stability:-5}, log:'L\'Iran menace de bloquer le détroit d\'Ormuz. Les marchés paniquent.', type:'neg'},
      {text:'Accord diplomatique d\'urgence', eff:{economy:5,nuclear_program:-10,relations_usa:15}, log:'Des négociations secrètes permettent un allègement partiel.', type:'pos'},
    ]
  },
  {
    id:'ev_mahsa', title:'Mort de Mahsa Amini', icon:'🕯️', subtitle:'Soulèvement Femme, Vie, Liberté',
    check: ()=> G.year>=2022 && !G.completedFocuses.includes('ev_mahsa') && !['shah','dem','rep','techno','empire'].includes(G.path),
    body:'Mahsa Amini, 22 ans, est morte en garde à vue après son arrestation par la police des mœurs. Des protestations sans précédent éclatent dans tout l\'Iran, menées par les femmes et les jeunes.',
    choices:[
      {text:'Réprimer durement', eff:{stability:5,popularity:-30,legitimacy:-20,relations_europe:-25}, log:'La répression est brutale. Des centaines de morts. Le monde condamne.', type:'neg'},
      {text:'Réformes modestes — reconnaître les erreurs', eff:{popularity:10,legitimacy:5,stability:-5,factions_clergy:-10}, log:'Le gouvernement reconnaît des erreurs. Des réformes symboliques annoncées.', type:'pos'},
      {text:'Dissoudre la police des mœurs', eff:{popularity:25,legitimacy:15,religiosity:-15,factions_clergy:-25,stability:-10}, log:'Décision historique : la police des mœurs est dissoute. Le clergé est furieux.', type:'neu'},
    ]
  },
  // ════ MORT DE KHAMENEI 2026 ════════════════════════════════
  {
    id:'ev_khamenei_missile_death_2026',
    title:'Khamenei — Le Guide est Tombé', icon:'💀',
    subtitle:"2026 — Un missile frappe le bunker de commandement",
    check: ()=> G.year>=2026 && !['shah','dem','rep','techno','empire'].includes(G.path)
      && G.currentLeader && G.currentLeader.id==='khamenei'
      && (G.warWithIsrael || G.warWithUSA || !!(G.israelWar && G.israelWar.active))
      && !G.completedFocuses.includes('ev_khamenei_missile_death_2026'),
    body:"C'est la nuit la plus noire de la République Islamique. Un missile de précision — américain, israélien, les deux le nient — frappe le complexe souterrain de commandement au sud de Téhéran. Ali Khamenei, Guide Suprême depuis 1989, est mort sous les décombres.\n\nLe régime est en état de choc. Les Gardiens de la Révolution se déploient dans toute la capitale. Les frontières sont fermées. La succession du Guide Suprême n'a jamais été préparée publiquement. Une crise sans précédent s'ouvre.",
    choices:[
      {text:"Convoquer le Conseil des Experts — succession institutionnelle", effects:{legitimacy:10,stability:5,factions_clergy:20,factions_revolutionaries:10,pp:-10}, log:"Le Conseil des Experts se réunit en urgence. Une succession difficile mais ordonnée s'engage.", type:'pos'},
      {text:"Les Gardiens de la Révolution prennent le contrôle exécutif", effects:{military:20,stability:-10,factions_revolutionaries:35,factions_reformists:-30,legitimacy:-20,relations_usa:-20}, log:"Les IRGC s'emparent du pouvoir. L'Iran entre en régime de guerre totale sous commandement militaire.", type:'neg'},
      {text:"Faire de sa mort un martyre — appel à la résistance nationale", effects:{popularity:20,legitimacy:15,stability:-5,factions_nationalists:25,factions_revolutionaries:20,relations_usa:-10}, log:"Khamenei mort devient un symbole plus puissant que Khamenei vivant. La nation se soude.", type:'neu'},
    ],
    onComplete: function(){
      // Marquer Khamenei mort dynamiquement
      if(LEADERS['khamenei']) LEADERS['khamenei'].deathYear = G.year;
      if(LEADER_DEATHS['khamenei']){
        LEADER_DEATHS['khamenei'].year  = G.year;
        LEADER_DEATHS['khamenei'].month = G.month;
        LEADER_DEATHS['khamenei'].msg   = "Ali Khamenei a été tué par un missile en "+G.year+". L'Iran doit trouver un nouveau Guide.";
        if(!LEADER_DEATHS['khamenei'].successor) LEADER_DEATHS['khamenei'].successor = 'larijani';
      }
      // Déclencher la succession 800ms après fermeture du popup
      setTimeout(()=>{
        const newL = chooseSuccessor('khamenei');
        showLeaderDeathEvent('khamenei', LEADER_DEATHS['khamenei'], newL);
      }, 800);
    }
  },

  // ════ ÉVÉNEMENTS 2023-2025 — Moyen-Orient en feu ═════════════
  {
    id:'ev_2023_gaza_war', title:"Gaza en Feu", icon:'💥',
    subtitle:"7 Octobre 2023 — L'attaque du Hamas",
    check: ()=> G.year>=2023 && G.month>=10 && !G.completedFocuses.includes('ev_2023_gaza_war') && !['shah','dem','rep','techno'].includes(G.path),
    body:"Le Hamas lance l'opération Al-Aqsa Flood. 1200 Israéliens tués en une journée. Israël déclare la guerre totale sur Gaza. 40 000 Palestiniens mourront dans les mois suivants. L'Iran, parrain du Hamas, est sous les projecteurs du monde entier. Comment répondez-vous ?",
    choices:[
      {text:"Soutien total et public — revendiquer la victoire du 7 octobre", effects:{factions_revolutionaries:20,factions_clergy:15,relations_usa:-15,relations_europe:-20,popularity:10,legitimacy:10}, log:"L'Iran revendique la victoire de la résistance. Liesse révolutionnaire. Isolation internationale.", type:'neg'},
      {text:"Soutien discret — ne pas exposer la connexion Hamas-Téhéran", effects:{relations_usa:-8,relations_israel:-10,factions_reformists:-5,military:5}, log:"L'Iran maintient une ambiguïté calculée. Les Gardiens transfèrent discrètement des fonds.", type:'neu'},
      {text:"Prendre ses distances — la priorité est économique", effects:{relations_europe:10,relations_usa:8,legitimacy:-10,factions_revolutionaries:-25,popularity:-15}, log:"Décision audacieuse et risquée. Le camp révolutionnaire gronde contre cette trahison.", type:'pos'},
    ]
  },
  {
    id:'ev_2023_saudi_rapprochement', title:"L'Accord Riyad-Téhéran", icon:'🤝',
    subtitle:"Mars 2023 — La Chine fait le courtier",
    check: ()=> G.year>=2023 && !G.completedFocuses.includes('ev_2023_saudi_rapprochement'),
    body:"Pékin a négocié un accord de normalisation entre l'Iran et l'Arabie Saoudite. Les ambassades vont rouvrir après sept ans de rupture. C'est un coup géopolitique majeur qui marginalise Washington. Mais les méfiances sont profondes. Que faites-vous de cette opportunité ?",
    choices:[
      {text:"Saisir l'occasion — accord commercial et sécuritaire", effects:{relations_china:15,economy:12,stability:8,relations_usa:-10,factions_revolutionaries:-10,factions_nationalists:15}, log:"L'axe Téhéran-Riyad émerge. Washington est furieux. L'économie régionale redémarre.", type:'pos'},
      {text:"Accord de façade — maintenir la pression clandestine au Yémen", effects:{relations_china:8,economy:5,stability:5,military:5}, log:"Diplomatie de surface. Les Houthis continuent. Riyad est méfiant mais joue le jeu.", type:'neu'},
      {text:"Rejeter l'accord — l'Arabie Saoudite est une menace permanente", effects:{factions_revolutionaries:20,relations_china:-10,economy:-8,stability:-5}, log:"La ligne dure s'impose. Pékin est déçu. La fenêtre d'opportunité se referme.", type:'neg'},
    ]
  },
  {
    id:'ev_2024_raisi_death', title:"La Mort de Raïssi", icon:'🚁',
    subtitle:"19 Mai 2024 — Un hélicoptère dans le brouillard",
    check: ()=> G.year>=2024 && G.month>=5 && !G.completedFocuses.includes('ev_2024_raisi_death') && !['shah','dem','rep','techno','empire'].includes(G.path) && G.currentLeader && G.currentLeader.id==='raisi',
    body:"L'hélicoptère du Président Raïssi s'est écrasé dans les montagnes de l'Azerbaïdjan iranien. Il n'y a aucun survivant. Le ministre des Affaires étrangères Hossein Amir-Abdollahian est également mort. Le pays est en état de choc. Une crise de succession s'ouvre en pleine tension régionale.",
    choices:[
      {text:"Organiser des élections rapides — légitimité démocratique", effects:{legitimacy:15,popularity:10,stability:-5,factions_reformists:15,factions_revolutionaries:-10}, log:"Des élections sont convoquées. Pezeshkian, réformiste, remporte le scrutin.", type:'pos'},
      {text:"Khamenei nomme un successeur directement", effects:{legitimacy:5,stability:10,factions_clergy:20,factions_revolutionaries:15,factions_reformists:-20}, log:"La théocratie absorbe la crise. Un loyaliste est nommé sans élection.", type:'neg'},
    ]
  },
  {
    id:'ev_2024_houthi_blockade', title:"Les Houthis bloquent la Mer Rouge", icon:'🚢',
    subtitle:"2024 — L'axe de résistance frappe le commerce mondial",
    check: ()=> G.year>=2024 && !G.completedFocuses.includes('ev_2024_houthi_blockade') && !['shah','dem','rep','techno'].includes(G.path),
    body:"Les Houthis yéménites — vos alliés — lancent des drones et missiles contre les navires commerciaux en mer Rouge. Le commerce mondial est perturbé. Les USA et UK bombardent le Yémen en représailles. L'Iran est accusé de financer l'opération. Comment gérez-vous cette crise ?",
    choices:[
      {text:"Assumer le soutien — l'axe de résistance agit comme un", effects:{factions_revolutionaries:25,relations_usa:-20,relations_europe:-15,military:10,economy:-8,popularity:8}, log:"L'Iran revendique l'axe de résistance. Tensions au maximum. Risque de frappe directe.", type:'neg'},
      {text:"Dossier diplomatique — négocier un arrêt en échange de reconnaissance", effects:{relations_europe:12,relations_china:8,economy:5,legitimacy:12,factions_revolutionaries:-15}, log:"L'Iran joue la carte diplomatique. Gains économiques, perte de crédibilité révolutionnaire.", type:'pos'},
      {text:"Laisser faire — les Houthis agissent de façon autonome", effects:{relations_usa:-8,stability:3,military:3}, log:"Déni plausible maintenu. La situation reste tendue mais gérable.", type:'neu'},
    ]
  },
  {
    id:'ev_2025_nuclear_threshold', title:"Le Seuil Nucléaire", icon:'☢️',
    subtitle:"2025 — L'Iran à quelques semaines de la bombe",
    check: ()=> G.year>=2025 && G.nuclear && G.nuclear.enrichment>=75 && !G.completedFocuses.includes('ev_2025_nuclear_threshold'),
    body:"Les inspecteurs de l'AIEA confirment : l'Iran dispose de suffisamment d'uranium enrichi à 90% pour fabriquer plusieurs bombes nucléaires en quelques semaines. Les USA, Israël et l'Europe sont en état d'alerte maximale. C'est le moment le plus dangereux depuis la crise de Cuba.",
    choices:[
      {text:"Accélérer — assembler la bombe avant que quiconque n'agisse", effects:{nuclear:{warheads:1,enrichment:95},relations_usa:-40,relations_israel:-40,relations_europe:-30,stability:-20,legitimacy:20,factions_revolutionaries:30,factions_nationalists:20}, log:"L'Iran franchit le Rubicon nucléaire. Le monde retient son souffle.", type:'neg'},
      {text:"Négocier depuis la force — échange enrichissement contre levée sanctions", effects:{nuclear:{enrichment:60},relations_usa:20,relations_europe:25,economy:20,legitimacy:10,factions_revolutionaries:-25}, log:"Accord diplomatique historique. L'économie reprend. Les durs crient à la trahison.", type:'pos'},
      {text:"Ambiguïté stratégique — ni assembler ni renoncer", effects:{nuclear:{enrichment:80},relations_usa:-15,stability:5,military:10,legitimacy:5}, log:"L'Iran maintient l'ambiguïté. Tous s'interrogent. Personne ne bouge.", type:'neu'},
    ]
  },

  // ════ POST-USA RECONSTRUCTION EVENTS ════════════════════════
  {
    id:'ev_post_usa_ruins', title:'Téhéran dans les Ruines', icon:'🏚️',
    subtitle:'Le prix de la frappe américaine',
    check: ()=> G.postUSAIntervention && !G.completedFocuses.includes('ev_post_usa_ruins'),
    body:"Les images satellitaires révèlent Téhéran partiellement détruite. Natanz est un cratère. Des millions d'Iraniens fuient vers les campagnes. Les hôpitaux débordent. Le pétrole ne coule plus. C'est le moment le plus sombre de l'Iran moderne. Que faites-vous en premier ?",
    choices:[
      {text:"Déclarer l'état d'urgence national — mobiliser toutes les ressources", effects:{stability:5,popularity:10,legitimacy:8,economy:-5,pp:10}, log:"L'état d'urgence unifie temporairement le pays autour du gouvernement.", type:'pos'},
      {text:"Appeler à l'aide internationale — même les anciens ennemis", effects:{relations_europe:10,relations_russia:5,relations_china:5,economy:8,legitimacy:-5}, log:"L'Iran reçoit une aide humanitaire d'urgence. L'orgueil en prend un coup.", type:'neu'},
      {text:"Mobiliser les Gardiens — reprendre le contrôle militaire d'abord", effects:{stability:10,military:8,factions_revolutionaries:15,popularity:-5,legitimacy:-10}, log:"Les Gardiens quadrillent le pays. L'ordre revient, mais au prix de libertés.", type:'neg'},
    ]
  },
  {
    id:'ev_post_usa_diaspora', title:'La Diaspora de Retour', icon:'🌍',
    subtitle:"5 millions d'Iraniens en exil s'interrogent",
    check: ()=> G.postUSAIntervention && !G.completedFocuses.includes('ev_post_usa_diaspora') && G.completedFocuses.filter(f=>f.startsWith('post_usa_')).length >= 1,
    body:"La catastrophe provoque un effet inattendu : des millions d'Iraniens en diaspora — médecins, ingénieurs, entrepreneurs — envisagent de rentrer. Certains voient une opportunité historique de refonder le pays. D'autres attendent de voir.",
    choices:[
      {text:"Programme de retour massif — passeports, logements, emplois garantis", effects:{economy:12,legitimacy:15,popularity:15,stability:5,factions_reformists:15,pp:8}, log:"La diaspora commence à rentrer. Cerveaux et capitaux affluent.", type:'pos'},
      {text:"Contrôler le retour — sélectionner selon la loyauté", effects:{stability:8,legitimacy:5,factions_nationalists:10}, log:"Un retour maîtrisé, plus lent mais sécurisé politiquement.", type:'neu'},
      {text:"Fermer les portes — la diaspora a trahi en restant à l'étranger", effects:{stability:5,factions_revolutionaries:10,popularity:-10,legitimacy:-8,economy:-5}, log:"La diaspora reste à l'étranger. Une opportunité historique est manquée.", type:'neg'},
    ]
  },
  {
    id:'ev_post_usa_oil_restart', title:'Redémarrage des Puits de Pétrole', icon:'🛢️',
    subtitle:"L'économie de guerre cherche un souffle",
    check: ()=> G.postUSAIntervention && !G.completedFocuses.includes('ev_post_usa_oil_restart') && G.completedFocuses.filter(f=>f.startsWith('post_usa_')).length >= 2,
    body:"Des ingénieurs iraniens, aidés de techniciens russes et chinois, parviennent à relancer 40% de la production pétrolière. C'est insuffisant mais vital. Les premières cargaisons partent vers Pékin à prix cassé. Comment gérez-vous cette ressource ?",
    choices:[
      {text:"Priorité à la reconstruction interne — garder le pétrole pour l'Iran", effects:{economy:10,stability:10,popularity:12,relations_russia:-3,relations_china:-3}, log:"L'Iran utilise son or noir pour se reconstruire. La population approuve.", type:'pos'},
      {text:"Vendre massivement à la Chine et Russie contre du matériel militaire", effects:{economy:15,relations_russia:15,relations_china:20,military:12,stability:-5}, log:"Le pétrole finance le réarmement et la reconstruction militaire.", type:'neu'},
      {text:"Nationalisation totale + prix plancher mondial", effects:{economy:8,legitimacy:15,relations_usa:-10,relations_europe:-8,factions_nationalists:20}, log:"L'Iran revendique sa souveraineté totale sur son pétrole. Tensions diplomatiques.", type:'neg'},
    ]
  },
  {
    id:'ev_post_usa_constitution', title:'Débat sur la Nouvelle Constitution', icon:'📜',
    subtitle:"Quel Iran pour l'après-guerre ?",
    check: ()=> G.postUSAIntervention && !G.completedFocuses.includes('ev_post_usa_constitution') && G.completedFocuses.filter(f=>f.startsWith('post_usa_')).length >= 3,
    body:"Le gouvernement convoque une assemblée constituante. Pour la première fois depuis 1979, tous les courants s'expriment librement : islamistes, nationalistes, libéraux, communistes, royalistes en exil. Chacun veut un Iran différent. Quelle direction ?",
    choices:[
      {text:"Constitution laïque — République moderne à la française", effects:{legitimacy:20,factions_reformists:25,factions_clergy:-30,relations_europe:20,relations_usa:15,religiosity:-15}, log:"Une rupture historique. L'Iran entre dans une nouvelle ère séculière.", type:'pos'},
      {text:"Constitution islamique réformée — Islam et droits civiques garantis", effects:{legitimacy:25,factions_clergy:10,factions_reformists:15,stability:20,popularity:20}, log:"Un compromis ambitieux. L'Islam reste au cœur, mais les droits sont garantis.", type:'neu'},
      {text:"Maintenir la constitution de 1979 avec amendements", effects:{legitimacy:10,stability:25,factions_clergy:20,factions_revolutionaries:15,factions_reformists:-10}, log:"La continuité rassure les conservateurs mais déçoit les réformateurs.", type:'neg'},
    ]
  },
  {
    id:'ev_post_usa_war_crimes', title:'Tribunal des Crimes de Guerre', icon:'⚖️',
    subtitle:"L'Iran demande des comptes à la communauté internationale",
    check: ()=> G.postUSAIntervention && !G.completedFocuses.includes('ev_post_usa_war_crimes') && G.completedFocuses.filter(f=>f.startsWith('post_usa_')).length >= 4,
    body:"Les images des victimes civiles de la frappe américaine font le tour du monde. Des ONG documentent les crimes de guerre. Téhéran peut porter l'affaire devant la CPI. Cela renforcerait la légitimité nationale mais compliquerait toute réconciliation.",
    choices:[
      {text:"Porter plainte à la CPI — justice internationale", effects:{legitimacy:20,relations_europe:10,relations_usa:-15,popularity:20,factions_reformists:15}, log:"L'Iran saisit la CPI. Le monde entier observe le procès.", type:'pos'},
      {text:"Négocier des réparations directement avec Washington", effects:{economy:20,relations_usa:15,legitimacy:10,factions_revolutionaries:-15}, log:"Des milliards de dollars de réparations. Un accord pragmatique mais critiqué.", type:'neu'},
      {text:"Construire un mémorial national — la colère comme ciment identitaire", effects:{legitimacy:15,popularity:25,factions_nationalists:25,factions_revolutionaries:20,relations_usa:-10}, log:"Le traumatisme devient fondateur. La nation se soude autour du souvenir.", type:'neg'},
    ]
  },

  // PATH-SPECIFIC EVENTS
  {
    id:'ev_shah_clergy_revolt', title:'Révolte du Clergé contre le Shah', icon:'🕌', subtitle:'Les mollahs appellent au djihad contre la monarchie',
    check: ()=> G.path==='shah' && G.completedFocuses.includes('shah_restore_order') && G.factions.clergy<30 && !G.completedFocuses.includes('ev_shah_clergy_revolt'),
    body:"Le Grand Ayatollah Montazeri dénonce la monarchie restaurée comme 'impie et vendue aux étrangers'. Des émeutes éclatent dans Qom et Mashhad. Les Gardiens pro-islamistes refusent d'obéir aux ordres royaux.",
    choices:[
      {text:'Emprisonner les leaders religieux dissidents', effects:{stability:10,factions_clergy:-20,relations_europe:-10,factions_royalists:10}, log:"Les mollahs dissidents sont arrêtés. La SAVAK reprend du service.", type:'neg'},
      {text:'Dialogue et concessions symboliques', effects:{factions_clergy:15,stability:-5,legitimacy:5}, log:"Des concessions au clergé maintiennent une paix fragile.", type:'pos'},
      {text:'Laisser faire — la popularité de la monarchie les isolera', effects:{stability:-10,factions_clergy:-5,popularity:-10}, log:"L'agitation religieuse se propage. Le peuple hésite.", type:'neu'},
    ]
  },
  {
    id:'ev_shah_usa_demands', title:"Pressions de Washington", icon:'🦅', subtitle:"Les Américains réclament leur dû",
    check: ()=> G.path==='shah' && G.relations.usa>50 && !G.completedFocuses.includes('ev_shah_usa_demands'),
    body:"L'ambassadeur américain vous convoque : en échange du soutien à la monarchie, Washington exige l'accès aux bases militaires iraniennes, des contrats pétroliers préférentiels, et l'abandon de tout programme nucléaire.",
    choices:[
      {text:"Accepter toutes les conditions — la sécurité avant tout", effects:{relations_usa:30,military:10,factions_nationalists:-25,economy:-5}, log:"L'Iran accepte les bases américaines. Le nationalisme iranien bouillonne.", type:'neg'},
      {text:"Négocier — bases oui, pétrole non", effects:{relations_usa:10,factions_nationalists:-10,economy:5}, log:"Un accord partiel est trouvé. L'Iran garde le contrôle de son pétrole.", type:'pos'},
      {text:"Refuser — l'Iran n'est pas un vassal", effects:{relations_usa:-20,factions_nationalists:20,stability:-5}, log:"Les États-Unis menacent de couper le soutien à la monarchie.", type:'neu'},
    ]
  },
  {
    id:'ev_aya_israel_missiles', title:'Missiles sur Tel Aviv', icon:'🚀', subtitle:"Les Gardiens demandent l\'autorisation de frapper",
    check: ()=> G.path==='aya' && G.completedFocuses.includes('aya_export_revolution') && G.relations.israel<-60 && !G.completedFocuses.includes('ev_aya_israel_missiles'),
    body:"Le commandant des Gardiens vous soumet un plan : lancer 200 missiles balistiques sur Tel Aviv et Haïfa depuis le territoire iranien. Le Hezbollah ouvrirait simultanément un front nord. Une occasion de frapper fort.",
    choices:[
      {text:"Autoriser la frappe — Mort à Israël !", effects:{military:-15,stability:-20,relations_israel:-30,relations_usa:-25,popularity:15,nuclear_pressure:25}, log:"Les missiles iraniens frappent Israël. La région s'embrase.", type:'neg'},
      {text:"Refuser — trop risqué sans la bombe", effects:{factions_revolutionaries:-15,military:5}, log:"L'Iran choisit la prudence stratégique. Les Gardiens sont frustrés.", type:'pos'},
      {text:"Déléguer au Hezbollah seulement", effects:{relations_hezbollah:10,relations_israel:-15,stability:-5,nuclear_pressure:10}, log:"Le Hezbollah ouvre le front sans impliquer directement l'Iran.", type:'neu'},
    ]
  },
  {
    id:'ev_aya_russia_arms', title:"Livraison d'Armes Russes", icon:'🇷🇺', subtitle:'Moscou propose un partenariat militaire',
    check: ()=> G.path==='aya' && G.relations.russia>40 && !G.completedFocuses.includes('ev_aya_russia_arms'),
    body:"Le général Shoigu arrive à Téhéran avec une offre: S-400, drones Shahed avancés, technologie sous-marine, en échange d'une base navale russe dans le Golfe Persique et un accès aux réserves de gaz.",
    choices:[
      {text:"Accepter l'accord complet", effects:{military:25,relations_russia:25,relations_usa:-15,nuclear_pressure:-10,economy:-5}, log:"L'Iran reçoit des S-400. La Russie installe une base à Bandar Abbas.", type:'pos'},
      {text:"Acheter les armes, refuser la base", effects:{military:15,relations_russia:10,economy:-8}, log:"Un accord partiel. La Russie est déçue mais accepte.", type:'neu'},
      {text:"Refuser — l'Iran ne veut pas de bases étrangères", effects:{relations_russia:-10,factions_nationalists:15}, log:"L'indépendance stratégique est maintenue. Les nationalistes applaudissent.", type:'neg'},
    ]
  },
  {
    id:'ev_dem_coup_attempt', title:"Coup d'Etat des Generaux Conservateurs", icon:'⚔️', subtitle:'Les militaires résistent à la démocratisation',
    check: ()=> (G.path==='dem'||G.path==='rep') && G.completedFocuses.includes('dem_civil_society') && G.factions.military<35 && !G.completedFocuses.includes('ev_dem_coup_attempt'),
    body:"Trois généraux des Gardiens ont lancé un putsch. Ils contrôlent la base d'Isfahan et menacent de marcher sur Téhéran si les réformes continuent. Le Parlement démocratique tremble.",
    choices:[
      {text:"Appel au peuple — révolution civique contre les putschistes", effects:{stability:-15,popularity:20,factions_military:-20,legitimacy:10}, log:"Des millions de civils forment un bouclier humain. Le putsch échoue.", type:'pos'},
      {text:"Concessions aux militaires — geler certaines réformes", effects:{stability:10,factions_military:20,legitimacy:-15,factions_reformists:-20}, log:"Les réformes sont suspendues. La démocratie recule.", type:'neg'},
      {text:"Arrestation des généraux par les unités loyalistes", effects:{stability:-5,military:-10,factions_military:-10,legitimacy:15}, log:"Les putschistes sont arrêtés. L'armée est épurée.", type:'neu'},
    ]
  },
  {
    id:'ev_soc_usa_sanctions', title:"Sanctions Américaines sur la République Socialiste", icon:'🇺🇸', subtitle:'Washington décrète un blocus économique',
    check: ()=> (G.path==='soc'||G.path==='com') && !G.completedFocuses.includes('ev_soc_usa_sanctions'),
    body:"Le président américain a décrété des sanctions totales contre l'Iran socialiste. Gel des avoirs, embargo pétrolier, interdiction de toute transaction. L'Europe hésite. La Chine et la Russie offrent leur soutien.",
    choices:[
      {text:"Pivot vers Moscou et Pékin — axe anti-occidental", effects:{relations_russia:25,relations_china:25,economy:-10,relations_usa:-20,nuclear_pressure:-5}, log:"L'Iran socialiste rejoint le bloc eurasiatique.", type:'neu'},
      {text:"Nationaliser tous les actifs américains restants", effects:{economy:10,relations_usa:-30,factions_communists:20,factions_bazaaris:-15}, log:"Les derniers actifs américains sont saisis. Rupture totale.", type:'neg'},
      {text:"Négocier via des intermédiaires — Suisse, Oman", effects:{economy:5,relations_usa:10,legitimacy:10}, log:"Des négociations secrètes débutent à Genève.", type:'pos'},
    ]
  },
  {
    id:'ev_israelstrike', title:'Frappe Israélienne sur Natanz', icon:'✈️', subtitle:"Attaque sur l\'installation nucléaire",
    check: ()=> G.nuclear.program>=65 && G.relations.israel<-80 && !G.completedFocuses.includes('ev_israelstrike'),
    body:'L\'armée de l\'air israélienne a conduit une frappe chirurgicale sur l\'installation nucléaire de Natanz. Des centrifugeuses sont détruites. Tsahal revendique l\'opération.',
    choices:[
      {text:'Réponse militaire directe contre Israël', eff:{military:-10,stability:-15,relations_israel:-20,nuclear_program:-20}, log:'L\'Iran lance des missiles sur Tel Aviv. La région s\'embrase.', type:'neg'},
      {text:'Activer le Hezbollah', eff:{military:5,relations_israel:-15,stability:-5}, log:'Le Hezbollah ouvre un front nord contre Israël depuis le Liban.', type:'neu'},
      {text:'Porter devant l\'ONU', eff:{legitimacy:10,relations_europe:10,nuclear_pressure:-10}, log:'L\'Iran dénonce l\'agression israélienne. Soutien de la Russie et Chine.', type:'pos'},
    ]
  },
  // ── EVENTS APRES FOCUSES IMPORTANTS ──────────────────────────
  {
    id:'ev_after_elections', title:'Premiere Seance du Parlement', icon:'🏛', subtitle:"L\'assemblee democratique se reunit",
    check: ()=> G.completedFocuses.includes('dem_elections') && !G.completedFocuses.includes('ev_after_elections'),
    body:"Les premiers deputes elus librement entrent dans l'hemicycle de Teheran. Reformistes, nationalistes, laics — une assemblee heterogene. Le president doit trancher sur la priorite : economie ou libertes civiles ?",
    choices:[
      {text:'Priorite economique — reformes fiscales urgentes', effects:{economy:15,legitimacy:5,factions_reformists:10}, log:"Le Parlement vote des reformes fiscales en urgence.", type:'pos'},
      {text:'Priorite aux libertes — loi sur la presse libre', effects:{legitimacy:20,popularity:15,stability:-5}, log:"La loi sur la liberte de la presse est votee en premiere lecture.", type:'pos'},
      {text:'Gouverner par decrets presidentiels en attendant', effects:{stability:10,legitimacy:-10,factions_reformists:-15}, log:"Le president contourne le Parlement. Les reformistes grondent.", type:'neg'},
    ]
  },
  {
    id:'ev_after_republic', title:'Crise Constitutionnelle', icon:'⚖️', subtitle:'Les generaux contestent la nouvelle constitution',
    check: ()=> G.completedFocuses.includes('dem_new_republic') && !G.completedFocuses.includes('ev_after_republic'),
    body:"Trois generaux des Gardiens refusent de preter serment a la nouvelle constitution republicaine. Ils se retranchent a Isfahan avec 40 000 hommes. Le premier Parlement est en session d'urgence.",
    choices:[
      {text:'Negocier — garanties aux militaires dans la constitution', effects:{stability:10,factions_military:20,legitimacy:-5}, log:"Un compromis garantit l'autonomie de l'armee. Crise evitee.", type:'neu'},
      {text:'Envoyer des unites loyalistes reduire la rebellion', effects:{stability:-15,military:-10,legitimacy:15,popularity:10}, log:"Les generaux sont arretes. La Republique tient. Mais les cicatrices restent.", type:'pos'},
      {text:'Amnistie generale — pardon et oubli', effects:{stability:5,factions_military:10,legitimacy:-10,factions_reformists:-10}, log:"L'amnistie apaise la crise. Mais les generaux restent puissants.", type:'neg'},
    ]
  },
  {
    id:'ev_after_workers', title:'Grande Greve Nationale', icon:'🔧', subtitle:"Les ouvriers passent a l\'action",
    check: ()=> G.completedFocuses.includes('soc_workers_party') && !G.completedFocuses.includes('ev_after_workers'),
    body:"Deux millions d'ouvriers du petrole, de l'acier, des transports se mettent en greve simultanement. Ils reclament la cogestion, des augmentations de 50%, et la dissolution des milices patronales. L'economie est paralysee.",
    choices:[
      {text:'Acceder aux revendications — la classe ouvriere gouverne', effects:{economy:-10,factions_communists:25,popularity:15,factions_bazaaris:-20}, log:"Les travailleurs obtiennent la cogestion. Les patrons fuient a Dubaï.", type:'pos'},
      {text:'Negocier une augmentation partielle de 20%', effects:{economy:-5,factions_communists:10,popularity:8}, log:"Un accord partiel est signe. La greve s'arrete.", type:'neu'},
      {text:'Envoyer les Gardiens briser les piquets', effects:{stability:5,factions_communists:-20,popularity:-20,factions_military:10}, log:"Repression violente. La greve est brisee. Rancoeur profonde.", type:'neg'},
    ]
  },
  {
    id:'ev_after_nationalisation', title:'Crise des Investisseurs Etrangers', icon:'💷', subtitle:'Wall Street riposte',
    check: ()=> G.completedFocuses.includes('soc_nationalisation') && !G.completedFocuses.includes('ev_after_nationalisation'),
    body:"La nationalisation totale a provoque la fuite des capitaux. Les societes etrangeres portent l'Iran devant les tribunaux internationaux. Le FMI menace de sanctions. La Chine propose un pret massif, mais a des conditions.",
    choices:[
      {text:'Accepter le pret chinois — 40 milliards USD', effects:{economy:20,relations_china:25,relations_usa:-10,factions_nationalists:-15}, log:"La Chine investit massivement. L'Iran devient dependant de Pekin.", type:'neu'},
      {text:"Emettre des obligations d'Etat — financement interne", effects:{economy:8,stability:-5,popularity:-8}, log:"L'Iran se finance seul. Douloureusement, mais independamment.", type:'pos'},
      {text:'Renationaliser partiellement pour rassurer', effects:{economy:5,factions_communists:-15,relations_europe:10}, log:"L'Iran recule partiellement. Les communistes crient a la trahison.", type:'neg'},
    ]
  },
  {
    id:'ev_after_irgc', title:"Les Gardiens dans l\'Ombre du Pouvoir", icon:'⚔️', subtitle:'Qui gouverne vraiment ?',
    check: ()=> G.completedFocuses.includes('aya_revolutionary_guards') && !G.completedFocuses.includes('ev_after_irgc'),
    body:"Le commandant des Gardiens vient vous voir en prive. Les IRGC controlent desormais 40% de l'economie iranienne — ports, construction, telecoms. Il vous soumet un plan : donner aux IRGC un droit de veto sur toute decision strategique.",
    choices:[
      {text:'Accepter — les Gardiens sont le pilier du regime', effects:{military:15,stability:10,factions_military:25,legitimacy:-10,pp:-10}, log:"Les Gardiens obtiennent leur veto. Votre pouvoir est partage.", type:'neg'},
      {text:'Refuser poliment — le Guide Sureme decide seul', effects:{factions_military:-15,legitimacy:10,pp:10,stability:-5}, log:"Les Gardiens sont frustres mais obeissent. Pour l'instant.", type:'pos'},
      {text:'Negocier un partage formalise du pouvoir', effects:{military:5,stability:8,factions_military:10,legitimacy:5}, log:"Un accord tacite partage le pouvoir. Ambiguite institutionnalisee.", type:'neu'},
    ]
  },
  {
    id:'ev_after_nuclear', title:"L'Iran et la Bombe", icon:'☢️', subtitle:"Les services de renseignement occidentaux sonnent l'alarme",
    check: ()=> G.completedFocuses.includes('aya_nuclear') && !G.completedFocuses.includes('ev_after_nuclear'),
    body:"La CIA et le Mossad ont confirme : l'Iran est a 18 mois d'une bombe. Le Conseil de Securite se reunit d'urgence. Les Etats-Unis proposent un ultimatum de 90 jours. La Russie et la Chine ont veto. Votre reponse au monde ?",
    choices:[
      {text:"Braver l'ultimatum — finir la bombe quoi qu'il arrive", effects:{nuclear_program:20,nuclear_enrichment:15,nuclear_pressure:25,relations_usa:-20,popularity:15,factions_revolutionaries:20}, log:"L'Iran defie le monde. La course contre la montre est lancee.", type:'neg'},
      {text:'Accepter des inspections partielles — gagner du temps', effects:{nuclear_pressure:-15,relations_usa:10,nuclear_program:5}, log:"Des inspecteurs arrivent a Natanz. L'Iran joue la montre.", type:'pos'},
      {text:'Annonce theatrale : l\'Iran renonce... officiellement', effects:{nuclear_pressure:-25,relations_usa:20,relations_europe:15,nuclear_program:10}, log:"Declaration publique de renoncement. Le programme continue en secret.", type:'neu'},
    ]
  },
  {
    id:'ev_after_missiles', title:'Test Balistique Shahab-4', icon:'🚀', subtitle:'Le missile touche une cible a 3000 km',
    check: ()=> G.completedFocuses.includes('mil_missiles') && !G.completedFocuses.includes('ev_after_missiles'),
    body:"L'Iran a effectue un test balistique avec succes. Le Shahab-4 a atteint une cible fictive simulant Tel Aviv depuis les montagnes du Zagros. L'OTAN convoque une session d'urgence. Israeliens et Americains exigent une reponse.",
    choices:[
      {text:'Revendiquer fierement — la deterrence est etablie', effects:{military:10,nuclear_pressure:15,relations_usa:-15,relations_israel:-20,popularity:20}, log:"L'Iran celebre. La deterrence balistique est operationnelle.", type:'neg'},
      {text:'Minimiser — test de satellite civil, rien de plus', effects:{nuclear_pressure:5,relations_usa:-5,legitimacy:5}, log:"L'Iran nie la portee militaire. Personne n'est dupe.", type:'pos'},
      {text:'Proposer un moratoire en echange de negociations', effects:{nuclear_pressure:-10,relations_usa:10,relations_europe:15,military:-5}, log:"Un moratoire est annonce. Les negociations reprennent.", type:'neu'},
    ]
  },
  {
    id:'ev_after_arc', title:"L\'Arc de Resistance", icon:'🌙', subtitle:'Le Croissant chiite de Beyrouth a Teheran',
    check: ()=> G.completedFocuses.includes('aya_arc_chiite') && !G.completedFocuses.includes('ev_after_arc'),
    body:"L'arc chiite est consolide. Le Hezbollah, les Hachd al-Chaabi irakiens, les milices syriennes repondent a Teheran. L'Arabie Saoudite et les Emirats paniquent et forment une coalition anti-iranienne. Ils approchent les Americains.",
    choices:[
      {text:'Affronter la coalition saoudo-americaine directement', effects:{military:-10,stability:-15,relations_saudiArabia:-30,nuclear_pressure:15,popularity:20}, log:"L'Iran entre en confrontation directe avec la coalition. La region s'embrase.", type:'neg'},
      {text:'Proposer une conference regionale de securite', effects:{legitimacy:15,relations_europe:10,nuclear_pressure:-10,stability:5}, log:"L'Iran propose le dialogue. Une conference se tient a Geneve.", type:'pos'},
      {text:'Accelerer — intégrer les milices dans une armee unifiée', effects:{military:20,relations_hezbollah:15,relations_iraq:15,stability:-5,nuclear_pressure:10}, log:"Une armée de l'arc chiite unifiée est créée. Force redoutable.", type:'neu'},
    ]
  },
  {
    id:'ev_after_shah_return', title:"L\'Eglise et l\'Etat du Shah", icon:'👑', subtitle:'Le retour de Reza Pahlavi divise le pays',
    check: ()=> G.completedFocuses.includes('shah_return_shah') && !G.completedFocuses.includes('ev_after_shah_return'),
    body:"Le retour du Shah est une realite. Mais une partie de la population reste attachee aux valeurs islamiques. Dans les campagnes, des manifestations de mollahs. Dans les villes, des fetes royalistes. Le pays est divise. Comment integrer la religion dans la monarchie constitutionnelle ?",
    choices:[
      {text:'Monarchie laique dure — zero concession au clerge', effects:{religiosity:-20,factions_clergy:-25,popularity:10,relations_usa:15,stability:-10}, log:"La monarchie affirme sa laicite. Le clerge entre en clandestinite.", type:'neg'},
      {text:'Monarchie constitutionnelle avec islam comme culture', effects:{religiosity:-5,legitimacy:15,stability:10,factions_clergy:5}, log:"Un equilibre delicat est trouve. L'islam est culture, pas loi.", type:'pos'},
      {text:'Appeler a un grand concile national de reconciliation', effects:{legitimacy:20,popularity:15,stability:-5,factions_clergy:10,factions_royalists:10}, log:"Un concile national rassemble clercs, laics, feministes. Dialogue historique.", type:'neu'},
    ]
  },
  {
    id:'ev_after_industrialise', title:'Le Miracle Industriel Iranien', icon:'🏭', subtitle:"L\'Iran devient l\'atelier du Moyen-Orient",
    check: ()=> G.completedFocuses.includes('eco_industrialise') && !G.completedFocuses.includes('ev_after_industrialise'),
    body:"L'usine siderurgique de Mobarakeh tourne a pleine capacite. Iran Khodro sort 500 voitures par jour. Des ingénieurs de Corée, d'Inde, de Chine arrivent en masse. Mais les syndicats reclament leur part du gateau. Et les rivaux regionaux observent avec jalousie.",
    choices:[
      {text:'Partager les profits — dividendes nationaux', effects:{economy:10,popularity:20,factions_communists:15,factions_bazaaris:5}, log:"Un dividende national est distribue. Le peuple soutient l'industrialisation.", type:'pos'},
      {text:'Reinvestir tout dans l\'expansion industrielle', effects:{economy:20,popularity:-5,military:5}, log:"L'Iran reinvestit tout. La croissance est fulgurante mais inegale.", type:'neu'},
      {text:'Exporter les surplus — devenir fournisseur regional', effects:{economy:15,relations_iraq:10,relations_europe:10}, log:"L'Iran exporte vers l'Irak, la Turquie, l'Afrique. Nouveau role economique.", type:'pos'},
    ]
  },
  {
    id:'ev_after_attack_israel', title:'Riposte Israelienne', icon:'✈️', subtitle:'F-35 israeliens franchissent la frontiere',
    check: ()=> G.completedFocuses.includes('war_attack_israel') && !G.completedFocuses.includes('ev_after_attack_israel'),
    body:"Israel a riposte. Des dizaines de F-35 ont frappe des depots d'armes, des installations de missiles et une base IRGC pres d'Isfahan. 200 soldats iraniens sont morts. Le monde retient son souffle. Votre reponse ?",
    choices:[
      {text:'Deuxieme vague de drones — escalade totale', effects:{military:-15,stability:-20,nuclear_pressure:20,relations_usa:-20,popularity:15}, log:"L'Iran lance une deuxieme vague. La region au bord du gouffre.", type:'neg'},
      {text:'Pause strategique — negocier via la Russie', effects:{stability:5,nuclear_pressure:-10,military:5}, log:"Moscou sert d'intermediaire. Une treve fragile est negociee.", type:'pos'},
      {text:'Reponse asymetrique — cyberattaques et proxies', effects:{military:5,relations_hezbollah:10,nuclear_pressure:10,relations_israel:-15}, log:"L'Iran riposte dans l'ombre — Hezbollah, hackers, attentats.", type:'neu'},
    ]
  },

  // ═══ ÉVÉNEMENTS POST-FOCUS IMPORTANTS ═══
  {
    id:'ev_after_oil_nationalized', title:'La Nationalisation Fait Trembler Wall Street', icon:'🛢️', subtitle:'Les marchés pétroliers en ébullition',
    check: ()=> G.completedFocuses.includes('eco_nationalize_oil') && !G.completedFocuses.includes('ev_after_oil_nationalized'),
    body:"L'annonce de la nationalisation totale du pétrole iranien a provoqué une panique sur les marchés. Les compagnies ExxonMobil, Shell et BP menacent de boycott. Les prix du pétrole bondissent de 40%. Washington convoque l'ambassadeur.",
    choices:[
      {text:"Tenir bon — le pétrole appartient au peuple", effects:{economy:15,relations_usa:-20,factions_nationalists:20,popularity:15}, log:"L'Iran résiste aux pressions. Le peuple est fier.", type:'pos'},
      {text:"Proposer une compensation partielle aux compagnies", effects:{economy:5,relations_usa:10,relations_europe:5,factions_nationalists:-10}, log:"Un compromis est trouvé. L'Iran garde la nationalisation mais paie.", type:'neu'},
      {text:"Inviter la Chine à racheter les parts", effects:{economy:20,relations_china:25,relations_usa:-15,factions_bazaaris:10}, log:"CNPC signe. La Chine devient le premier client pétrolier iranien.", type:'neg'},
    ]
  },
  {
    id:'ev_after_industrialise2', title:'Grève des Ouvriers des Aciéries', icon:'🏭', subtitle:'Le prolétariat revendique sa part',
    check: ()=> G.completedFocuses.includes('eco_industrialise') && !G.completedFocuses.includes('ev_after_industrialise2'),
    body:"Les 80 000 ouvriers des nouvelles aciéries d'Ahvaz se mettent en grève. Ils réclament 40% d'augmentation, des droits syndicaux et la participation aux profits. Les Gardiens attendent vos ordres.",
    choices:[
      {text:"Négocier — accorder une hausse de 20%", effects:{economy:-8,popularity:20,factions_communists:15,factions_bazaaris:-5}, log:"Un accord est trouvé. Les ouvriers retournent au travail.", type:'pos'},
      {text:"Réprimer — les Gardiens dispersent la grève", effects:{stability:10,popularity:-20,factions_communists:-15,factions_revolutionaries:-10}, log:"La grève est brisée. Les meneurs sont emprisonnés.", type:'neg'},
      {text:"Accorder la cogestion ouvrière", effects:{economy:-5,factions_communists:30,factions_bazaaris:-20,economy:5}, log:"Les ouvriers co-dirigent les aciéries. Productivité en hausse.", type:'neu'},
    ]
  },
  {
    id:'ev_after_china_deal', title:'Accord Chinois — Contreparties Secrètes', icon:'🇨🇳', subtitle:'Pékin demande plus que prévu',
    check: ()=> G.completedFocuses.includes('eco_china_belt') && !G.completedFocuses.includes('ev_after_china_deal'),
    body:"L'ambassadeur chinois révèle les clauses secrètes du contrat Belt & Road : accès au port de Bandar Abbas pendant 99 ans, droit de veto chinois sur les projets gaziers, et présence de 5000 travailleurs chinois non soumis aux lois iraniennes.",
    choices:[
      {text:"Accepter toutes les clauses — l'argent d'abord", effects:{economy:25,relations_china:20,factions_nationalists:-25,stability:-5}, log:"L'Iran signe. Les nationalistes crient à la trahison.", type:'neg'},
      {text:"Renégocier — no veto, port OK", effects:{economy:15,relations_china:5}, log:"Un accord rééquilibré est conclu après 6 mois de négociations.", type:'pos'},
      {text:"Refuser et chercher d'autres partenaires", effects:{economy:-5,relations_china:-20,factions_nationalists:20}, log:"La Chine est frustrée. L'Iran cherche des alternatives.", type:'neu'},
    ]
  },
  {
    id:'ev_after_nuclear_test', title:'Monde en État de Choc — La Bombe Iranienne', icon:'💥', subtitle:'La communauté internationale réagit',
    check: ()=> G.completedFocuses.includes('war_nuclear_test') && !G.completedFocuses.includes('ev_after_nuclear_test'),
    body:"L'explosion nucléaire iranienne dans le désert de Lout a été détectée par les sismographes du monde entier. L'ONU convoque d'urgence le Conseil de Sécurité. Israël met ses forces en état d'alerte maximale. Biden appelle à Téhéran.",
    choices:[
      {text:"Revendiquer fièrement — déclaration nationale", effects:{military:10,nuclear_pressure:30,popularity:30,relations_usa:-40,relations_europe:-30,legitimacy:15}, log:"L'Iran revendique la bombe. Scènes de liesse à Téhéran.", type:'neg'},
      {text:"Nier — c'était un test géologique", effects:{nuclear_pressure:15,relations_usa:-15,legitimacy:-5}, log:"Personne n'est dupe. Mais la fiction diplomatique tient.", type:'neu'},
      {text:"Proposer des négociations depuis une position de force", effects:{nuclear_pressure:-10,relations_usa:10,economy:5}, log:"L'Iran propose un nouveau traité de non-prolifération. Sur ses termes.", type:'pos'},
    ]
  },
  {
    id:'ev_after_irgc_expand', title:'Les Gardiens Veulent Plus de Pouvoir', icon:'⚔️', subtitle:'Le prétorianisme menace la démocratie',
    check: ()=> (G.completedFocuses.includes('mil_irgc_expand') || G.completedFocuses.includes('aya_revolutionary_guards')) && !G.completedFocuses.includes('ev_after_irgc_expand'),
    body:"Le commandant des Gardiens de la Révolution vous convoque : les IRGC contrôlent maintenant 40% de l'économie iranienne, et ils veulent plus. Ils proposent de 'co-diriger' les ministères de la Défense, du Pétrole et des Renseignements.",
    choices:[
      {text:"Accepter — les IRGC sont le pilier du régime", effects:{military:15,stability:10,factions_military:20,legitimacy:-10,factions_reformists:-20}, log:"Les Gardiens co-dirigent. L'Iran devient un État militaire.", type:'neg'},
      {text:"Refuser catégoriquement — vous êtes le Guide", effects:{stability:-10,factions_military:-20,pp:-15,legitimacy:15}, log:"Les Gardiens sont frustrés. Mais l'autorité civile tient.", type:'pos'},
      {text:"Accord partiel — Pétrole seulement", effects:{economy:10,factions_military:5,legitimacy:-5}, log:"Un compromis précaire est trouvé.", type:'neu'},
    ]
  },
  {
    id:'ev_after_irgc_expand2', title:"Les Gardiens dans l\'Économie", icon:'💼', subtitle:"L\'économie militaire iranienne",
    check: ()=> G.completedFocuses.includes('mil_irgc_expand') && G.completedFocuses.includes('eco_nationalize_oil') && !G.completedFocuses.includes('ev_after_irgc_expand2'),
    body:"Les IRGC viennent de racheter 60% des parts de l'industrie pétrolière. Ils contrôlent aussi les télécoms, la construction et l'import-export. Un empire économique parallèle à l'État.",
    choices:[
      {text:"Légitimer — créer un ministère IRGC-Économie", effects:{economy:10,military:5,factions_military:25,factions_bazaaris:-20,legitimacy:-10}, log:"L'économie des Gardiens est officialisée. Les bazaris protestent.", type:'neg'},
      {text:"Démanteler progressivement — loi anti-monopole", effects:{economy:5,factions_military:-25,stability:-15,legitimacy:10,factions_reformists:15}, log:"La loi passe au Parlement. Les Gardiens menacent de coup d'État.", type:'pos'},
      {text:"Taxer leurs bénéfices pour le budget de l'État", effects:{economy:15,factions_military:-10,pp:10}, log:"Un impôt spécial IRGC est créé. Compromis fragile.", type:'neu'},
    ]
  },
  {
    id:'ev_after_missiles2', title:'Test Balistique Réussi — Réaction Internationale', icon:'🚀', subtitle:'Shahab-5 à portée de Berlin',
    check: ()=> G.completedFocuses.includes('mil_missiles') && !G.completedFocuses.includes('ev_after_missiles2'),
    body:"Le test du missile Shahab-5, d'une portée de 3500 km, a été filmé et diffusé sur Press TV. Il peut atteindre n'importe quelle capitale européenne. L'OTAN convoque une réunion d'urgence.",
    choices:[
      {text:"Fanfaronner — annoncer un missile à 6000 km", effects:{military:5,nuclear_pressure:20,relations_europe:-25,relations_usa:-15,popularity:15}, log:"L'Iran revendique la dissuasion stratégique.", type:'neg'},
      {text:"Rassurer — usage défensif uniquement", effects:{nuclear_pressure:-5,relations_europe:5,relations_usa:5}, log:"La diplomatie joue sur l'ambiguïté.", type:'pos'},
      {text:"Proposer une discussion sur la non-prolifération", effects:{nuclear_pressure:-10,relations_europe:15,legitimacy:10}, log:"L'Europe est surprise par cette main tendue.", type:'neu'},
    ]
  },
  {
    id:'ev_after_quds', title:'Soleimani — Opérations Secrètes Révélées', icon:'🕵️', subtitle:'WikiLeaks publie les câbles diplomatiques',
    check: ()=> G.completedFocuses.includes('aya_quds_force') && !G.completedFocuses.includes('ev_after_quds'),
    body:"WikiLeaks vient de publier 3000 câbles diplomatiques américains prouvant que la Force Qods finance directement le Hamas, les Houthis et des cellules dormantes en Europe. Certains révèlent des tentatives d'assassinat d'ambassadeurs.",
    choices:[
      {text:"Nier tout en bloc — propagande américaine", effects:{legitimacy:5,relations_usa:-15,relations_europe:-10,popularity:5}, log:"L'Iran dément. L'Occident ricane.", type:'neg'},
      {text:"Admettre le soutien aux résistants — pas aux terroristes", effects:{factions_revolutionaries:15,relations_europe:-15,popularity:10}, log:"L'Iran joue sur la sémantique. Tension persistante.", type:'neu'},
      {text:"Rappeler Soleimani — profil bas", effects:{military:-5,factions_revolutionaries:-15,stability:5,relations_europe:5}, log:"La Force Qods se fait discrète. Pour l'instant.", type:'pos'},
    ]
  },
  {
    id:'ev_after_arc_chiite', title:"Arc Chiite — L\'Arabie Saoudite Réagit", icon:'🌙', subtitle:'Riyad mobilise ses alliés sunnites',
    check: ()=> G.completedFocuses.includes('aya_arc_chiite') && !G.completedFocuses.includes('ev_after_arc_chiite'),
    body:"Le roi d'Arabie Saoudite a convoqué un sommet d'urgence de la Ligue Arabe. 12 pays sunnites signent un pacte de défense mutuelle contre l'expansion iranienne. L'Arabie mobilise 500 000 soldats à la frontière yéménite.",
    choices:[
      {text:"Faire monter la pression — exercices militaires", effects:{military:5,stability:-10,relations_saudiArabia:-30,factions_revolutionaries:20,popularity:10}, log:"L'Iran mobilise. Le Golfe est au bord de l'explosion.", type:'neg'},
      {text:"Dialogue secret via Oman", effects:{relations_saudiArabia:15,stability:5,legitimacy:10}, log:"Des négociations secrètes à Mascate réduisent les tensions.", type:'pos'},
      {text:"Continuer l'expansion — ignorer Riyad", effects:{military:5,relations_saudiArabia:-20,stability:-5}, log:"L'Iran avance. L'Arabie Saoudite rage.", type:'neu'},
    ]
  },
  {
    id:'ev_after_air_defense', title:'Bouclier Aérien Testé — Interception Réussie', icon:'🛡️', subtitle:'Les S-300 abattent un drone israélien',
    check: ()=> G.completedFocuses.includes('mil_air_defense') && !G.completedFocuses.includes('ev_after_air_defense'),
    body:"Un drone de reconnaissance israélien F-35 a été abattu au-dessus de Natanz par les systèmes Bavar-373. Israël nie. Les débris sont exposés à la télévision. Le monde réalise que l'Iran est désormais imprenable à l'air.",
    choices:[
      {text:"Conférence de presse mondiale — brandir les débris", effects:{military:5,legitimacy:20,nuclear_pressure:-15,popularity:20,relations_israel:-20}, log:"L'Iran parade. Natanz est vraiment protégé.", type:'pos'},
      {text:"Garder le secret — avantage tactique", effects:{military:8,stability:5,nuclear_pressure:-10}, log:"L'Iran note l'avantage et garde le silence.", type:'neu'},
      {text:"Remettre les débris à l'ONU", effects:{legitimacy:15,relations_europe:10,nuclear_pressure:-20}, log:"Geste diplomatique habile. L'Europe impressionnée.", type:'pos'},
    ]
  },
  {
    id:'ev_after_proxy', title:'Hezbollah Frappe un Pétrolier Saoudien', icon:'💣', subtitle:'Esclade non-contrôlée des proxies',
    check: ()=> G.completedFocuses.includes('mil_proxy_network') && !G.completedFocuses.includes('ev_after_proxy'),
    body:"Le Hezbollah vient d'attaquer un super-pétrolier saoudien dans le détroit d'Ormuz sans votre autorisation explicite. 3 marins morts. L'Arabie Saoudite et les USA exigent des explications. Vos proxies agissent seuls.",
    choices:[
      {text:"Assumer — L'Arabie Saoudite avait provoqué", effects:{factions_revolutionaries:20,relations_saudiArabia:-30,relations_usa:-20,stability:-5,popularity:10}, log:"L'Iran assume. La tension explose.", type:'neg'},
      {text:"Condamner l'attaque — distances du Hezbollah", effects:{relations_hezbollah:-20,relations_saudiArabia:10,relations_usa:5,legitimacy:10}, log:"L'Iran condamne. Le Hezbollah est furieux.", type:'pos'},
      {text:"Négocier des compensations en secret", effects:{relations_saudiArabia:5,economy:-5,legitimacy:5}, log:"Un accord discret est trouvé. La crise est évitée de peu.", type:'neu'},
    ]
  },
  {
    id:'ev_after_shah_savak', title:'La SAVAK Arrête des Dissidents Réformistes', icon:'👁️', subtitle:'Les vieux démons de la police secrète',
    check: ()=> G.completedFocuses.includes('shah_savak_net') && !G.completedFocuses.includes('ev_after_shah_savak'),
    body:"La SAVAK reconstituée vient d'arrêter 400 journalistes, militants et opposants lors d'une nuit de raids. Amnesty International publie un rapport accablant. L'Europe envisage des sanctions.",
    choices:[
      {text:"Assumer — l'ordre avant la liberté", effects:{stability:15,factions_royalists:15,relations_europe:-30,legitimacy:-10,popularity:-15}, log:"Le Shah maintient ses arrestations. L'Europe proteste.", type:'neg'},
      {text:"Libérer les journalistes — garder les 'vrais' ennemis", effects:{relations_europe:10,legitimacy:5,stability:5}, log:"Geste cosmétique qui soulage la pression internationale.", type:'pos'},
      {text:"Dissoudre la SAVAK — créer une nouvelle agence 'civile'", effects:{stability:-5,relations_europe:20,factions_nationalists:10,legitimacy:15}, log:"La SAVAK est reformée. Les habitudes changent lentement.", type:'neu'},
    ]
  },
  {
    id:'ev_after_workers_soc', title:'Comités de Travailleurs Prennent les Usines', icon:'🔴', subtitle:'Révolution par le bas',
    check: ()=> G.completedFocuses.includes('soc_workers_party') && !G.completedFocuses.includes('ev_after_workers_soc'),
    body:"Dans 50 usines iraniennes, les comités ouvriers ont expulsé les directeurs et pris le contrôle de la production. Les bazaaris tremblent. Les bourgeois fuient à Dubaï. C'est le début d'une révolution sociale.",
    choices:[
      {text:"Soutenir — la révolution économique est en marche", effects:{factions_communists:30,factions_bazaaris:-30,economy:5,stability:-10,popularity:15}, log:"L'État soutient les comités ouvriers. L'économie se transforme.", type:'pos'},
      {text:"Encadrer légalement — empêcher les débordements", effects:{factions_communists:10,economy:8,stability:5,factions_bazaaris:-10}, log:"Une loi sur la cogestion est adoptée.", type:'neu'},
      {text:"Envoyer les Gardiens rétablir l'ordre", effects:{stability:15,factions_communists:-30,popularity:-20,factions_revolutionaries:-15}, log:"La révolution par le bas est écrasée.", type:'neg'},
    ]
  },
  {
    id:'ev_after_nationalisation_soc', title:"Les Bazaaris Sabotent l\'Économie", icon:'🏪', subtitle:'Résistance passive des marchands',
    check: ()=> G.completedFocuses.includes('soc_nationalisation') && !G.completedFocuses.includes('ev_after_nationalisation_soc'),
    body:"Les commerçants du Grand Bazar ont fermé leurs échoppes. Grève du zèle. Ils cachent les marchandises, ne payent plus d'impôts, et financent l'opposition libérale. L'économie informelle s'effondre.",
    choices:[
      {text:"Nationaliser le Grand Bazar aussi", effects:{factions_bazaaris:-50,economy:-10,factions_communists:20,stability:-15}, log:"Le Bazar est nationalisé. Combat de rue à Téhéran.", type:'neg'},
      {text:"Offrir des compensations aux petits commerçants", effects:{economy:-10,factions_bazaaris:20,stability:5}, log:"Les petits commerçants reprennent. Les grands sabotent encore.", type:'pos'},
      {text:"Taxe progressive — épargner les petits, frapper les grands", effects:{economy:5,factions_bazaaris:-10,factions_communists:10}, log:"Politique fiscale révolutionnaire adoptée.", type:'neu'},
    ]
  },
  {
    id:'ev_after_red_revolution', title:'Réaction Internationale à la République Populaire', icon:'🌍', subtitle:'Le monde réagit à la révolution iranienne',
    check: ()=> G.completedFocuses.includes('soc_red_revolution') && !G.completedFocuses.includes('ev_after_red_revolution'),
    body:"La proclamation de la République Populaire Iranienne a choqué le monde. La CIA prépare une opération de déstabilisation. La Russie offre une alliance militaire. La Chine propose un partenariat économique total.",
    choices:[
      {text:"Alliance totale avec Moscou — pacte de défense", effects:{military:20,relations_russia:35,relations_usa:-40,nuclear_pressure:-15,stability:10}, log:"L'Iran entre dans la sphère russe. Protection garantie.", type:'neg'},
      {text:"Non-alignement socialiste — autonomie stratégique", effects:{legitimacy:20,factions_communists:20,relations_russia:10,relations_china:10,stability:5}, log:"L'Iran choisit sa propre voie socialiste.", type:'pos'},
      {text:"Ouvrir des négociations avec les USA depuis la gauche", effects:{relations_usa:10,economy:10,legitimacy:10,factions_communists:-10}, log:"La Realpolitik socialiste. Pragmatisme révolutionnaire.", type:'neu'},
    ]
  },
  {
    id:'ev_after_com_state', title:'Chasse aux Espions Contre-Révolutionnaires', icon:'🔍', subtitle:'Paranoïa sécuritaire post-révolutionnaire',
    check: ()=> G.completedFocuses.includes('com_tudeh_state') && !G.completedFocuses.includes('ev_after_com_state'),
    body:"Le Parti Tudeh a lancé une chasse aux 'éléments contre-révolutionnaires' : monarchistes, libéraux, anciens membres du clergé. Des procès de masse sont en préparation. La terreur rouge commence.",
    choices:[
      {text:"Laisser faire — la révolution se protège", effects:{stability:10,factions_communists:20,legitimacy:-20,relations_europe:-30,popularity:-15}, log:"Les procès de masse commencent. Les prisons débordent.", type:'neg'},
      {text:"Limiter aux vrais espions — amnistie pour les autres", effects:{stability:5,factions_communists:5,legitimacy:5,relations_europe:-5}, log:"La terreur reste ciblée. L'État de droit survit à peine.", type:'pos'},
      {text:"Créer un tribunal populaire transparent", effects:{legitimacy:10,factions_communists:10,relations_europe:5,stability:-5}, log:"Les procès sont publics. L'image internationale s'améliore.", type:'neu'},
    ]
  },
  {
    id:'ev_after_election', title:"Les Élections Libres Divisent l\'Iran", icon:'🗳️', subtitle:"La victoire de l\'opposition modérée",
    check: ()=> G.completedFocuses.includes('dem_elections') && !G.completedFocuses.includes('ev_after_election'),
    body:"Contre toute attente, les élections libres ont donné une majorité à une coalition modérée : libéraux, sociaux-démocrates et islamistes réformistes. Le Parlement veut aller vite. Les conservateurs et le clergé résistent.",
    choices:[
      {text:"Soutenir la coalition — réformes constitutionnelles", effects:{legitimacy:20,popularity:15,stability:-10,factions_clergy:-20,factions_reformists:25}, log:"Les réformes avancent malgré l'opposition.", type:'pos'},
      {text:"Jouer les arbitres — ralentir les réformes", effects:{legitimacy:5,stability:10,factions_reformists:-10,factions_clergy:5}, log:"L'Iran avance lentement. Frustrations mais stabilité.", type:'neu'},
      {text:"Annuler et 'reprendre le contrôle'", effects:{legitimacy:-25,stability:15,factions_reformists:-40,relations_europe:-30}, log:"Les résultats sont annulés. Manifestations massives.", type:'neg'},
    ]
  },
  {
    id:'ev_after_purge', title:'Les Révolutionnaires Devenus Trop Puissants', icon:'⚠️', subtitle:'La purge se retourne contre vous',
    check: ()=> G.completedFocuses.includes('aya_purge_dissidents') && !G.completedFocuses.includes('ev_after_purge'),
    body:"La purge des dissidents a consolidé une faction des Gardiens qui se considère désormais au-dessus du Guide lui-même. Leur commandant fait des discours sans votre autorisation. Ils contrôlent les prisons, les exécutions, et les renseignements.",
    choices:[
      {text:"Épurer le chef des Gardiens à son tour", effects:{stability:-15,factions_military:-30,legitimacy:15,pp:-15}, log:"Un coup dur. Les Gardiens se divisent.", type:'pos'},
      {text:"Le promouvoir — acheter sa loyauté", effects:{factions_military:25,military:10,legitimacy:-10,pp:15}, log:"Il est loyal pour l'instant. Pour l'instant.", type:'neg'},
      {text:"Créer une garde personnelle du Guide", effects:{stability:5,pp:10,legitimacy:5,factions_military:-10}, log:"Deux gardes prétoriennes s'observent.", type:'neu'},
    ]
  },
  {
    id:'ev_after_western_alliance', title:'Les Bases Américaines en Iran — Retour du Vietnam', icon:'🦅', subtitle:"L\'opinion iranienne se fracture",
    check: ()=> G.completedFocuses.includes('shah_western_alliance') && !G.completedFocuses.includes('ev_after_western_alliance'),
    body:"Les troupes américaines sont revenues à la base d'Incirlik-Iran. 15 000 soldats, des F-35, des drones Predator. Pour 60% des Iraniens, c'est une humiliation nationale. Pour 40%, c'est la garantie de sécurité. Des bombes explosent à Téhéran.",
    choices:[
      {text:"Réduire le contingent américain — 5000 hommes max", effects:{relations_usa:-10,popularity:15,stability:5,factions_nationalists:20}, log:"L'Iran négocie une présence plus discrète.", type:'pos'},
      {text:"Maintenir la pleine présence — la sécurité prime", effects:{military:15,relations_usa:20,popularity:-20,factions_nationalists:-25,stability:-5}, log:"Les attentats s'intensifient.", type:'neg'},
      {text:"Convertir en base 'conjointe Iran-USA'", effects:{relations_usa:10,military:10,factions_nationalists:-5,popularity:5}, log:"La base devient officiellement iranienne avec conseillers US.", type:'neu'},
    ]
  },
  {
    id:'ev_after_space', title:'Satellite Espion Iranien Détecté par la CIA', icon:'🛸', subtitle:"La course à l\'espace militaire",
    check: ()=> G.completedFocuses.includes('mil_space_program') && !G.completedFocuses.includes('ev_after_space'),
    body:"La CIA a identifié le satellite iranien Nour-3 comme un espion militaire. Il survole les bases US en Irak toutes les 4 heures et les installations nucléaires israéliennes. Washington exige son désarmement.",
    choices:[
      {text:"Refuser — usage civil revendiqué", effects:{military:10,nuclear_pressure:10,relations_usa:-20,legitimacy:5,popularity:10}, log:"L'Iran nie. Le satellite continue de tourner.", type:'neg'},
      {text:"Proposer un accord d'échange de données", effects:{relations_usa:10,military:5,economy:5}, log:"Une transparence partielle réduit les tensions.", type:'pos'},
      {text:"Vendre les données à la Russie", effects:{relations_russia:25,military:10,relations_usa:-30,economy:15}, log:"Les données satellites sont monnayées. Washington furieux.", type:'neu'},
    ]
  },
  {
    id:'ev_after_gulf_mines', title:'Tanker Norvégien Touché par une Mine', icon:'⚓', subtitle:'Incident maritime internationale',
    check: ()=> G.completedFocuses.includes('war_gulf_mines') && !G.completedFocuses.includes('ev_after_gulf_mines'),
    body:"Une mine iranienne a gravement endommagé un tanker pétrolier norvégien. 2 marins blessés. La compagnie d'assurance norvégienne refuse de couvrir. L'UE demande une enquête internationale.",
    choices:[
      {text:"Nier toute responsabilité — mines dérivantes", effects:{economy:5,legitimacy:-15,relations_europe:-20,relations_usa:-10}, log:"L'Iran nie. La crédibilité diminue.", type:'neg'},
      {text:"Payer les réparations — accidents de guerre", effects:{economy:-10,legitimacy:10,relations_europe:5}, log:"L'Iran paie et préserve ses relations.", type:'pos'},
      {text:"Proposer d'escorter les tankers 'amis'", effects:{economy:10,relations_russia:5,relations_china:5,relations_europe:-10}, log:"L'Iran propose un service d'escorte... payant.", type:'neu'},
    ]
  },
  {
    id:'ev_after_karbala', title:"L\'Iran Contrôle Bagdad — La Réaction Kurde", icon:'🏴', subtitle:"Les Kurdes refusent l\'hégémonie iranienne",
    check: ()=> G.completedFocuses.includes('war_karbala_operation') && !G.completedFocuses.includes('ev_after_karbala'),
    body:"Le contrôle iranien de Bagdad a poussé les Kurdes irakiens à proclamer l'indépendance du Kurdistan. Erbil demande le soutien américain. La Turquie menace d'intervenir. Le Moyen-Orient se morcelle.",
    choices:[
      {text:"Soutenir l'indépendance kurde — diviser pour régner", effects:{relations_iraq:15,relations_saudiArabia:-10,factions_nationalists:-15}, log:"L'Iran reconnait le Kurdistan. Calcul géopolitique.", type:'neu'},
      {text:"S'y opposer — l'intégrité de l'Irak est vitale", effects:{relations_iraq:10,military:5,relations_usa:-10,factions_revolutionaries:10}, log:"L'Iran maintient l'Irak uni sous sa tutelle.", type:'neg'},
      {text:"Laisser la Turquie gérer — se retirer", effects:{stability:5,military:5,relations_europe:5,relations_iraq:-15}, log:"L'Iran se retire. La Turquie remplit le vide.", type:'pos'},
    ]
  },
  {
    id:'ev_after_strait_close', title:"La Fermeture d\'Ormuz — Ultimatum Américain", icon:'⛵', subtitle:'La Cinquième Flotte en route',
    check: ()=> G.completedFocuses.includes('war_strait_close') && !G.completedFocuses.includes('ev_after_strait_close'),
    body:"Le porte-avions USS Gerald R. Ford est à 200 km d'Ormuz avec 40 navires de guerre. Le Président américain donne à l'Iran 72 heures pour réouvrir le détroit ou ce sera la guerre. Les marchés pétroliers ont explosé de 200%.",
    choices:[
      {text:"Tenir jusqu'au bout — bluff ou guerre", effects:{military:-20,stability:-20,relations_usa:-40,economy:20,popularity:20,nuclear_pressure:30}, log:"L'Iran tient. La Cinquième Flotte s'approche.", type:'neg'},
      {text:"Rouvrir partiellement — garder la pression", effects:{economy:10,relations_usa:-10,stability:-5,popularity:10}, log:"L'Iran cède en partie. L'économie profite du pic.", type:'pos'},
      {text:"Demander une médiation russe-chinoise", effects:{relations_russia:15,relations_china:15,relations_usa:-5,stability:5,economy:5}, log:"Moscou et Pékin négocient un accord de face-saving.", type:'neu'},
    ]
  },
  // ── ÉVÉNEMENTS ALÉATOIRES CONTEXTUELS ────────────────────────
  {
    id:'ev_rando_election_year', title:'Élection Présidentielle — Campagne Agitée', icon:'🗳️', subtitle:'Les candidats se déchirent sur votre bilan',
    check: ()=> (G.year % 4 === 0) && G.year > 1980 && !G.completedFocuses.includes('ev_rando_election_year'),
    body:"L'élection présidentielle approche. Trois candidats dominent : un conservateur loyal au régime, un réformiste populaire, et un technocrate économique. Chacun promet de corriger vos erreurs.",
    choices:[
      {text:"Soutenir le conservateur loyal", effects:{stability:10,factions_clergy:10,factions_reformists:-20,popularity:-10}, log:"Le conservateur est élu avec 58%. Les réformistes contestent.", type:'neg'},
      {text:"Laisser faire — élection libre", effects:{legitimacy:20,stability:-5,popularity:10,factions_reformists:15}, log:"Le réformiste gagne dans une surprise. L'Iran se renouvelle.", type:'pos'},
      {text:"Soutenir discrètement le technocrate", effects:{economy:10,stability:5,factions_reformists:5,factions_clergy:-5}, log:"Le technocrate est élu. Pragmatisme économique.", type:'neu'},
    ]
  },
  {
    id:'ev_opec_crisis', title:"Crise à l\'OPEP — L\'Arabie Saoudite Inonde le Marché", icon:'🛢️', subtitle:'La guerre des prix du pétrole',
    check: ()=> G.economy > 50 && !G.completedFocuses.includes('ev_opec_crisis'),
    body:"L'Arabie Saoudite a annoncé tripler sa production pour faire chuter les prix du pétrole. Le baril est passé de 90$ à 35$. Les recettes iraniennes s'effondrent. C'est une guerre économique.",
    choices:[
      {text:"Faire de même — guerre des prix totale", effects:{economy:-15,relations_saudiArabia:-20}, log:"La guerre des prix pétrole détruit les deux économies.", type:'neg'},
      {text:"Se tourner vers le gaz — diversifier d'urgence", effects:{economy:-5,relations_russia:10,relations_china:5}, log:"L'Iran pivot vers le gaz naturel liquéfié.", type:'neu'},
      {text:"Appel à l'OPEP pour quotas de production", effects:{economy:5,legitimacy:10,relations_saudiArabia:5}, log:"L'OPEP se réunit. Accord partiel trouvé.", type:'pos'},
    ]
  },
  {
    id:'ev_brain_drain', title:'Exode des Cerveaux', icon:'🎓', subtitle:"Un million d\'Iraniens qualifiés ont fui",
    check: ()=> (G.religiosity > 60 || G.stability < 40) && !G.completedFocuses.includes('ev_brain_drain'),
    body:"Le rapport annuel révèle qu'un million d'Iraniens diplômés ont émigré cette année — ingénieurs, médecins, informaticiens. L'Iran perd son capital humain. Les universités se vident.",
    choices:[
      {text:"Programme de rapatriement — salaires compétitifs", effects:{economy:-10,popularity:10,factions_reformists:15,stability:5}, log:"10 000 professionnels rentrent. La tendance ralentit.", type:'pos'},
      {text:"Empêcher les départs — restriction des visas", effects:{stability:5,relations_europe:-15,popularity:-15,legitimacy:-10}, log:"La fuite des cerveaux ralentit mais la frustration monte.", type:'neg'},
      {text:"Créer des partenariats avec la diaspora", effects:{economy:10,relations_europe:5,factions_reformists:10}, log:"La diaspora investit en Iran depuis l'étranger.", type:'neu'},
    ]
  },


  // ── NOUVEAUX EVENEMENTS POST-FOCUS COM ──────────────────────
  {
    id:'ev_after_five_year_plan', title:'Les Ingenieurs Sovietiques Arrivent', icon:'🔧', subtitle:'Moscou envoie 2000 techniciens',
    check: ()=> G.completedFocuses.includes('com_five_year_plan') && !G.completedFocuses.includes('ev_after_five_year_plan'),
    body:"Deux mille ingenieurs et techniciens soviétiques débarquent à Téhéran. Ils apportent les plans pour dix nouvelles usines. Mais leur presence suscite des frictions : certains Iraniens se sentent colonisés par Moscou, pas libérés.",
    choices:[
      {text:"Accueil triomphal — la solidarité prolétarienne d'abord", effects:{relations_russia:20,economy:15,factions_nationalists:-15,factions_communists:10}, log:"Les techniciens soviétiques sont fêtés. Les usines s'ouvrent.", type:'pos'},
      {text:"Supervision iranienne stricte — nous restons maîtres chez nous", effects:{relations_russia:5,economy:8,factions_nationalists:10,factions_communists:-5}, log:"Une coopération encadrée. L'Iran garde le contrôle.", type:'neu'},
      {text:"Renvoyer la moitié — l'Iran peut se débrouiller seul", effects:{relations_russia:-10,economy:-5,factions_nationalists:20}, log:"Moscou est vexé. Mais l'indépendance est sauvegardée.", type:'neg'},
    ]
  },
  {
    id:'ev_after_red_guard', title:'Les Gardes Rouges Répriment une Mosquée', icon:'🕌', subtitle:'Incident à Ispahan',
    check: ()=> G.completedFocuses.includes('com_red_guard') && !G.completedFocuses.includes('ev_after_red_guard'),
    body:"Des Gardes Rouges ont forcé l'entrée d'une mosquée à Ispahan pour arrêter un imam anti-communiste. La vidéo circule. Le monde islamique est indigné. En Iran, la rue est divisée : révolution ou trahison de l'Islam ?",
    choices:[
      {text:"Soutenir les Gardes — la religion ne peut pas bloquer la révolution", effects:{stability:5,factions_communists:15,factions_clergy:-25,relations_europe:-10,popularity:-15}, log:"Le régime assume. La rupture avec l'Islam est consommée.", type:'neg'},
      {text:"Condamner et sanctionner les Gardes impliqués", effects:{stability:-5,factions_clergy:10,legitimacy:10,factions_communists:-10}, log:"L'incident est condamné. L'équilibre fragile est maintenu.", type:'pos'},
      {text:"Silence officiel — ni confirmer ni démentir", effects:{stability:-3,factions_communists:5,factions_clergy:-10}, log:"Le silence du gouvernement alimente les rumeurs.", type:'neu'},
    ]
  },
  {
    id:'ev_after_great_purge', title:'La Nuit des Généraux Rouges', icon:'🔴', subtitle:"Les purges atteignent le sommet de l\'armée",
    check: ()=> G.completedFocuses.includes('com_great_purge') && !G.completedFocuses.includes('ev_after_great_purge'),
    body:"Trente généraux ont été arrêtés cette nuit. Certains étaient de vrais officiers révolutionnaires depuis 1979. Le Parti dit qu'ils complotaient avec la CIA. L'armée est en état de choc. La défense du pays en souffre.",
    choices:[
      {text:"Procès public télévisé — montrer la traîtrise au peuple", effects:{stability:10,factions_communists:15,military:-20,legitimacy:-5}, log:"Les aveux publics renforcent la peur. Le Parti consolide.", type:'neg'},
      {text:"Procès militaire discret — maintenir la cohésion de l'armée", effects:{stability:5,military:-8,factions_communists:8}, log:"Une purge ciblée. L'armée reste fonctionnelle.", type:'pos'},
      {text:"Libérer les généraux — erreur des services", effects:{stability:-5,military:15,legitimacy:15,factions_communists:-15}, log:"Le Parti reconnaît une erreur. Rare acte de justice.", type:'neu'},
    ]
  },
  {
    id:'ev_after_nuclear_doctrine', title:'Le Test Nucléaire Souterrain', icon:'☢️', subtitle:'Kavir Desert — 5h14 du matin',
    check: ()=> G.completedFocuses.includes('com_nuclear_doctrine') && !G.completedFocuses.includes('ev_after_nuclear_doctrine'),
    body:"Un séisme artificiel de magnitude 5.2 est détecté au désert du Kavir. Les services américains, israéliens et français concluent simultanément : l'Iran vient d'effectuer un test nucléaire souterrain. Le monde retient son souffle.",
    choices:[
      {text:"Revendiquer fièrement — le bouclier anti-impérialiste est opérationnel", effects:{nuclear_program:20,nuclear_enrichment:10,relations_usa:-30,relations_europe:-20,popularity:20,nuclear_pressure:30}, log:"L'Iran annonce sa capacité nucléaire. Le monde tremble.", type:'neg'},
      {text:"Nier catégoriquement — simple test sismique", effects:{nuclear_program:10,nuclear_pressure:10,legitimacy:-5}, log:"L'Iran nie. Personne n'y croit vraiment.", type:'neu'},
      {text:"Laisser l'ambiguïté — ni confirmer ni démentir", effects:{nuclear_program:15,nuclear_pressure:15,military:10}, log:"L'ambiguïté stratégique maximise la dissuasion.", type:'pos'},
    ]
  },
  {
    id:'ev_after_socialist_victory', title:'Reconnaissance Internationale de la RRP', icon:'🌍', subtitle:'La Republique Populaire Persane cherche sa place',
    check: ()=> G.completedFocuses.includes('com_socialist_victory') && !G.completedFocuses.includes('ev_after_socialist_victory'),
    body:"Cinq ans après la proclamation, la Republique Populaire Persane est reconnue par 47 pays. La Russie, la Chine, Cuba, le Venezuela soutiennent. L'Occident maintient ses sanctions. L'économie est stable mais sous pression. L'Iran a survécu.",
    choices:[
      {text:"Ouverture diplomatique avec l'Europe — pragmatisme", effects:{relations_europe:25,economy:15,factions_communists:-10,legitimacy:10}, log:"Des ambassadeurs européens arrivent à Téhéran. Commerce timide.", type:'pos'},
      {text:"Consolider le bloc anti-occidental", effects:{relations_russia:15,relations_china:15,economy:8,military:10}, log:"L'axe Moscou-Pékin-Téhéran se solidifie.", type:'neu'},
      {text:"Demander l'adhésion aux BRICS et à l'OCS", effects:{economy:10,relations_russia:10,relations_china:10,legitimacy:15}, log:"L'Iran rejoint les structures économiques alternatives.", type:'pos'},
    ]
  },

  // ── EVENEMENTS POST-FOCUS SOCIALISTE ──────────────────────
  {
    id:'ev_after_welfare_democracy', title:'Le Parlement Social-Démocrate Vote', icon:'🗳️', subtitle:"Première session de l\'Assemblée Rénovée",
    check: ()=> G.completedFocuses.includes('soc_welfare_democracy') && !G.completedFocuses.includes('ev_after_welfare_democracy'),
    body:"Le premier parlement vraiment pluraliste depuis 1979 tient sa session. Socialistes, islamistes modérés, et réformistes débattent du budget. Un miracle de compromis. Mais l'armée surveille depuis les couloirs.",
    choices:[
      {text:"Renforcer l'indépendance du parlement face à l'armée", effects:{legitimacy:20,factions_reformists:15,factions_military:-15,stability:-5}, log:"Le parlement légifère librement. L'armée gronde.", type:'pos'},
      {text:"Intégrer des représentants militaires au gouvernement", effects:{stability:10,factions_military:15,legitimacy:-5,factions_reformists:-10}, log:"L'armée entre dans le jeu politique. La démocratie est contrainte.", type:'neu'},
      {text:"Dissoudre l'assemblée — trop agitée", effects:{stability:5,legitimacy:-20,factions_communists:-20,factions_reformists:-25,popularity:-15}, log:"Erreur historique : la dissolution scandalise.", type:'neg'},
    ]
  },
  {
    id:'ev_after_soc_victory', title:'Le Modèle Iranien Inspire le Monde', icon:'✊', subtitle:'Téhéran devient une capitale du tiers-mondisme',
    check: ()=> G.completedFocuses.includes('soc_final_victory') && !G.completedFocuses.includes('ev_after_soc_victory'),
    body:"Des délégations du Venezuela, d'Algérie, du Népal et de Bolivie viennent étudier le modèle irano-socialiste. Un hybride unique : Islam + nationalisme + économie dirigée + élections libres. Chavez appelle ça 'la troisième voie parfaite'.",
    choices:[
      {text:"Créer un mouvement international du tiers-mondisme islamique", effects:{legitimacy:20,relations_russia:10,relations_china:10,relations_europe:5,pp:20}, log:"L'Iran devient le phare d'un mouvement mondial.", type:'pos'},
      {text:"Rester discret — la révolution n'a pas besoin d'être exportée", effects:{stability:10,economy:10,factions_nationalists:15}, log:"L'Iran se concentre sur son développement.", type:'neu'},
    ]
  },

  // ── EVENEMENTS POST-FOCUS GUERRE ──────────────────────────
  {
    id:'ev_after_war_saudi', title:"L\'Arabie Saoudite Riposte", icon:'⚔️', subtitle:'Bombardements sur Kharg Island',
    check: ()=> G.completedFocuses.includes('war_saudi_war') && !G.completedFocuses.includes('ev_after_war_saudi'),
    body:"Les forces saoudiennes ont bombardé l'île pétrolière de Kharg. La production iranienne chute de 40%. Les États-Unis soutiennent Riyad. La guerre du Golfe s'emballe. Votre réponse définira la suite.",
    choices:[
      {text:"Contre-attaque totale sur Aramco", effects:{military:-10,economy:-15,relations_usa:-20,stability:-10,popularity:20}, log:"L'Iran frappe Aramco. Les prix du pétrole explosent.", type:'neg'},
      {text:"Demander un cessez-le-feu via l'ONU", effects:{legitimacy:15,economy:5,relations_europe:10,popularity:-10}, log:"L'Iran apparaît modéré. La pression internationale se retourne.", type:'pos'},
      {text:"Miner le détroit d'Ormuz et tenir", effects:{military:5,economy:-5,relations_usa:-15,stability:-5}, log:"L'Iran bloque l'accès au Golfe. Panique sur les marchés.", type:'neu'},
    ]
  },
  {
    id:'ev_after_strait', title:"La Crise d'Ormuz", icon:'🚢', subtitle:'Les tankers refusent de passer',
    check: ()=> G.completedFocuses.includes('war_strait_close') && !G.completedFocuses.includes('ev_after_strait'),
    body:"Le blocus d'Ormuz a duré trois semaines. Le pétrole est à 180$ le baril. Les économies mondiales paniquent. L'OTAN assemble une flotte. Mais la Chine et la Russie bloquent toute résolution ONU contre l'Iran.",
    choices:[
      {text:"Tenir — chaque jour de blocus est une victoire", effects:{economy:15,military:-5,relations_usa:-20,relations_europe:-15,nuclear_pressure:10,stability:-5}, log:"L'Iran résiste. Le coût économique mondial est immense.", type:'neg'},
      {text:"Lever le blocus contre des garanties de sécurité", effects:{economy:-5,relations_usa:15,relations_europe:10,legitimacy:10}, log:"Un accord secret met fin à la crise. L'Iran obtient des concessions.", type:'pos'},
      {text:"Laisser passer les tankers chinois seulement", effects:{relations_china:25,relations_usa:-10,economy:5}, log:"La Chine paie pour son passage. L'Occident est exclu.", type:'neu'},
    ]
  },
  {
    id:'ev_after_cyber', title:'Retaliatory Cyberattack on Iran', icon:'💻', subtitle:'Les serveurs gouvernementaux tombent',
    check: ()=> G.completedFocuses.includes('war_cyber_sabotage') && !G.completedFocuses.includes('ev_after_cyber'),
    body:"En représailles à vos cyberattaques, un virus militaire américain a paralysé 60% des serveurs gouvernementaux iraniens. Les centrales électriques de Téhéran fonctionnent en mode dégradé. La population est furieuse.",
    choices:[
      {text:"Escalade cyber — frapper les infrastructures US en retour", effects:{military:5,relations_usa:-20,stability:-5,economy:-5}, log:"La cyberguerre s'emballe. Les deux camps subissent.", type:'neg'},
      {text:"Isoler les réseaux critiques — défense d'abord", effects:{military:10,stability:5,pp:-10}, log:"L'Iran se dote d'un intranet sécurisé. Coûteux mais efficace.", type:'pos'},
      {text:"Appeler à un traité de cyberpaix à l'ONU", effects:{legitimacy:15,relations_europe:10,relations_usa:5}, log:"Initiative surprenante. L'Iran se pose en victime.", type:'neu'},
    ]
  },

  // ── EVENEMENTS ECONOMIQUES POST-FOCUS ─────────────────────
  {
    id:'ev_after_eco_industrial', title:'La Classe Ouvrière Réclame sa Part', icon:'⚙️', subtitle:'Grèves dans les nouvelles usines',
    check: ()=> G.completedFocuses.includes('eco_industrialise') && !G.completedFocuses.includes('ev_after_eco_industrial'),
    body:"Six mois après l'ouverture des nouvelles usines, les ouvriers font grève. Salaires insuffisants, conditions dangereuses, syndicats interdits. Les capitalistes étrangers qui ont investi menacent de partir.",
    choices:[
      {text:"Légaliser les syndicats et augmenter les salaires", effects:{popularity:20,factions_communists:15,economy:-5,factions_bazaaris:-10}, log:"Les ouvriers obtiennent gains. L'économie absorbe le choc.", type:'pos'},
      {text:"Réprimer — la production ne peut pas s'arrêter", effects:{stability:10,factions_communists:-15,popularity:-15,economy:5}, log:"La grève est brisée. L'amertume reste.", type:'neg'},
      {text:"Arbitrage gouvernemental — hausse modeste et représentation", effects:{popularity:10,factions_communists:5,economy:0,stability:5}, log:"Un compromis difficile mais tenu.", type:'neu'},
    ]
  },
  {
    id:'ev_after_china_silk', title:"Les Investissements Chinois Transforment l\'Iran", icon:'🇨🇳', subtitle:'150 milliards de dollars déployés en 5 ans',
    check: ()=> G.completedFocuses.includes('eco_china_belt') && !G.completedFocuses.includes('ev_after_china_silk'),
    body:"Des ports, des voies ferrées, des zones industrielles entières ont été construits par des ouvriers chinois. L'Iran est devenu un hub logistique crucial. Mais 40% des emplois dans ces zones vont à des travailleurs chinois importés.",
    choices:[
      {text:"Imposer des quotas d'emploi iraniens — 70% minimum", effects:{economy:5,relations_china:-10,factions_nationalists:20,factions_communists:5}, log:"La Chine accepte à contrecœur. L'Iran reprend les rênes.", type:'pos'},
      {text:"Laisser faire — la croissance économique prime", effects:{economy:20,relations_china:15,factions_nationalists:-20,popularity:-5}, log:"L'économie explose mais le ressentiment aussi.", type:'neg'},
      {text:"Négocier un accord de transfert de technologie", effects:{economy:12,relations_china:5,military:5,factions_nationalists:5}, log:"Les Iraniens apprennent les techniques chinoises.", type:'neu'},
    ]
  },



  // ════ EVENEMENTS SHAH ════════════════════════════════════
  {
    id:'ev_after_shah_modernisation', title:'La Révolution Blanche 2.0', icon:'⚪', subtitle:'Les mollahs résistent aux réformes',
    check: ()=> G.completedFocuses.includes('shah_modernisation') && !G.completedFocuses.includes('ev_after_shah_modernisation'),
    body:"Les réformes de modernisation heurtent la résistance des mollahs et des bazaaris traditionnels. Des émeutes éclatent à Qom. Mais la jeunesse téhéranaise manifeste en faveur du Shah.",
    choices:[
      {text:"Tenir ferme — accélérer les réformes malgré tout", effects:{religiosity:-20,factions_clergy:-20,popularity:15,factions_reformists:20,stability:-10}, log:"Le Shah pousse les réformes. La fracture avec le clergé est consommée.", type:'neg'},
      {text:"Dialogue avec les chefs religieux modérés", effects:{religiosity:-5,factions_clergy:10,stability:5,legitimacy:10}, log:"Un compromis fragile est trouvé avec les mollahs réformistes.", type:'pos'},
      {text:"Compenser le clergé avec des subventions aux mosquées", effects:{religiosity:5,factions_clergy:15,economy:-5,stability:10}, log:"L'argent du pétrole achète la paix religieuse.", type:'neu'},
    ]
  },
  {
    id:'ev_after_shah_gulf_hegemon', title:'Le Gendarme du Golfe', icon:'🌊', subtitle:'Les Émirats et Bahreïn cherchent protection',
    check: ()=> G.completedFocuses.includes('shah_gulf_hegemon') && !G.completedFocuses.includes('ev_after_shah_gulf_hegemon'),
    body:"Le Shah propose une pax iranica sur le Golfe Persique. Bahreïn, les Émirats et Oman cherchent une protection contre les ingérences. L'Arabie Saoudite surveille avec méfiance.",
    choices:[
      {text:"Pacte de défense du Golfe sous tutelle iranienne", effects:{military:20,legitimacy:25,relations_usa:15,factions_nationalists:20,relations_saudiArabia:-15}, log:"L'Iran devient le garant de la paix dans le Golfe.", type:'pos'},
      {text:"Relations bilatérales seulement — pas d'alliance formelle", effects:{military:10,legitimacy:10,relations_usa:5}, log:"Accords discrets. L'Iran gagne de l'influence sans formalité.", type:'neu'},
      {text:"Laisser les Américains gérer", effects:{relations_usa:20,legitimacy:-5,factions_nationalists:-15}, log:"L'Iran délègue sa sécurité aux États-Unis. Perte de prestige.", type:'neg'},
    ]
  },
  {
    id:'ev_after_shah_persian_culture', title:"Festival des 2500 Ans de l\'Empire", icon:'🏛', subtitle:'Persépolis accueille le monde entier',
    check: ()=> G.completedFocuses.includes('shah_persian_culture') && !G.completedFocuses.includes('ev_after_shah_persian_culture'),
    body:"Le grandiose festival de Persépolis célèbre 2500 ans d'empire perse. 60 chefs d'État présents. Le monde entier voit un Iran moderne, fier de son héritage pré-islamique. Mais le coût est colossal.",
    choices:[
      {text:"Grand spectacle — l'Iran brille sur la scène mondiale", effects:{legitimacy:25,popularity:-10,economy:-10,relations_europe:20,factions_nationalists:25}, log:"Persépolis illumine. L'identité persane est célébrée au monde.", type:'pos'},
      {text:"Festivités modestes — économiser pour le peuple", effects:{legitimacy:10,popularity:10,economy:0,factions_nationalists:10}, log:"Des célébrations sobres. Le peuple apprécie la sobriété royale.", type:'neu'},
    ]
  },
  {
    id:'ev_after_shah_women_rights', title:"Les Femmes dans l\'Armée et l\'Université", icon:'👩', subtitle:'Une réforme historique',
    check: ()=> G.completedFocuses.includes('shah_women_rights') && !G.completedFocuses.includes('ev_after_shah_women_rights'),
    body:"L'égalité des droits pour les femmes est inscrite dans la Constitution. 30 000 femmes s'inscrivent à l'université. Les premières officières rejoignent l'armée. Mais une partie de la société rurale est choquée.",
    choices:[
      {text:"Célébrer et accélérer — parité dans tous les secteurs", effects:{popularity:20,factions_reformists:25,religiosity:-20,factions_clergy:-20,relations_europe:15}, log:"Les droits des femmes transforment la société iranienne.", type:'pos'},
      {text:"Pace modérée — laisser la société s'adapter", effects:{popularity:10,factions_reformists:10,religiosity:-8,stability:5}, log:"Une réforme progressive. Moins de résistance.", type:'neu'},
    ]
  },
  {
    id:'ev_after_shah_nuclear_deal', title:'Le Dossier Nucléaire Civil du Shah', icon:'⚛️', subtitle:'Washington offre des réacteurs, pas la bombe',
    check: ()=> G.completedFocuses.includes('shah_nuclear_deal') && !G.completedFocuses.includes('ev_after_shah_nuclear_deal'),
    body:"Les États-Unis proposent 8 réacteurs civils et du combustible enrichi sous contrôle AIEA. L'Iran impérial aura de l'électricité nucléaire sans la bombe. Mais certains conseillers veulent l'option nucléaire militaire.",
    choices:[
      {text:"Accepter — l'énergie civile suffit, relations préservées", effects:{economy:20,relations_usa:25,nuclear_program:15,nuclear_pressure:-10}, log:"L'Iran impérial intègre le club du nucléaire civil.", type:'pos'},
      {text:"Négocier discrètement une option militaire latente", effects:{economy:10,relations_usa:5,nuclear_program:30,nuclear_pressure:15}, log:"L'Iran signe mais garde l'ambiguïté stratégique.", type:'neu'},
      {text:"Refuser — l'Iran doit être nucléaire sur ses propres termes", effects:{economy:-5,relations_usa:-15,nuclear_program:20,nuclear_pressure:10}, log:"Le Shah choisit l'indépendance nucléaire.", type:'neg'},
    ]
  },

  // ════ EVENEMENTS AYA ════════════════════════════════════
  {
    id:'ev_after_aya_basij', title:'Les Bassidji Envahissent les Campus', icon:'📚', subtitle:"L\'épuration culturelle commence",
    check: ()=> G.completedFocuses.includes('aya_basij') && !G.completedFocuses.includes('ev_after_aya_basij'),
    body:"Les Bassidji encerclent les universités. Des centaines de professeurs laïques sont forcés de partir. Les étudiants en tenues mixtes sont arrêtés. L'intelligentsia commence à fuir à Paris et Toronto.",
    choices:[
      {text:"Soutenir les Bassidji — l'université doit servir la Révolution", effects:{religiosity:20,factions_clergy:15,factions_communists:-15,factions_reformists:-25,stability:5}, log:"Les universités islamiques naissent des cendres des laïques.", type:'neg'},
      {text:"Limiter les Bassidji — préserver un minimum académique", effects:{religiosity:5,factions_reformists:5,stability:5,legitimacy:10}, log:"Un compromis. L'Imam accepte sous condition.", type:'pos'},
      {text:"Laisser faire — la Providence guidera", effects:{religiosity:15,economy:-5,factions_reformists:-15,factions_communists:-10}, log:"L'exode des cerveaux commence.", type:'neu'},
    ]
  },
  {
    id:'ev_after_aya_friday_prayer', title:'La Prière du Vendredi comme Arme Politique', icon:'🕌', subtitle:'Khomeyni parle, la foule obéit',
    check: ()=> G.completedFocuses.includes('aya_friday_prayer') && !G.completedFocuses.includes('ev_after_aya_friday_prayer'),
    body:"Les prières du vendredi sont devenues des meetings politiques de masse. L'imam annonce la ligne du régime à 5 millions de fidèles simultanément. Mais des imams dissidents commencent à tenir des discours divergents.",
    choices:[
      {text:"Contrôler strictement les imams — un seul message", effects:{stability:15,legitimacy:10,factions_clergy:10,factions_reformists:-10}, log:"L'unité du message religieux est imposée.", type:'neu'},
      {text:"Laisser les imams s'exprimer librement — légitimité organique", effects:{legitimacy:20,factions_clergy:20,stability:-5,popularity:10}, log:"Le débat islamique enrichit la légitimité du régime.", type:'pos'},
    ]
  },
  {
    id:'ev_after_aya_mahdi_doctrine', title:"L'Attente du Mahdi Mobilise les Foules", icon:'🌙', subtitle:"L'eschatologie comme stratégie géopolitique",
    check: ()=> G.completedFocuses.includes('aya_mahdi_doctrine') && !G.completedFocuses.includes('ev_after_aya_mahdi_doctrine'),
    body:"La doctrine du retour imminent du Mahdi galvanise la base révolutionnaire. Des millions d'Iraniens sont prêts au sacrifice ultime. Mais les partenaires russes et chinois s'inquiètent de cet 'irrationalisme'.",
    choices:[
      {text:"Amplifier — la foi est notre arme nucléaire", effects:{factions_revolutionaries:25,military:15,legitimacy:20,relations_russia:-10,relations_china:-5}, log:"L'Iran brandit sa foi comme deterrent psychologique.", type:'neg'},
      {text:"Encadrer doctrinalement — eschatologie d'État contrôlée", effects:{legitimacy:15,factions_clergy:15,stability:10}, log:"La théologie du Mahdi sert l'État sans le déstabiliser.", type:'pos'},
    ]
  },
  {
    id:'ev_after_aya_khamenei_doctrine', title:"La Doctrine Khamenei Imposée à l\'Armée", icon:'⚡', subtitle:'Le Guide suprême au-dessus des généraux',
    check: ()=> G.completedFocuses.includes('aya_khamenei_doctrine') && !G.completedFocuses.includes('ev_after_aya_khamenei_doctrine'),
    body:"Khamenei impose sa doctrine à tous les corps militaires. Les généraux doivent jurer fidélité au Velayat-e Faqih avant la patrie. Certains hauts gradés menacent de démissionner.",
    choices:[
      {text:"Tenir ferme — l'armée sous l'autorité du Guide", effects:{stability:10,legitimacy:15,military:-10,factions_military:-15,factions_clergy:15}, log:"L'armée est subordonnée au Guide. Quelques généraux partent.", type:'neg'},
      {text:"Formule hybride — serment au Guide ET à la Constitution", effects:{stability:10,military:5,factions_military:5,legitimacy:10}, log:"Un équilibre préserve la cohésion militaire.", type:'pos'},
    ]
  },
  {
    id:'ev_after_aya_cultural_revolution', title:'Révolution Culturelle Islamique', icon:'📖', subtitle:'Les livres brûlent, les esprits se ferment',
    check: ()=> G.completedFocuses.includes('aya_cultural_revolution') && !G.completedFocuses.includes('ev_after_aya_cultural_revolution'),
    body:"La révolution culturelle épure les écoles, bibliothèques, médias. Les auteurs non islamiques sont interdits. La culture perse pré-islamique est jugée 'Taghut'. Mais une contre-culture souterraine résiste.",
    choices:[
      {text:"Épuration totale — l'Islam pur ou rien", effects:{religiosity:30,factions_clergy:20,factions_reformists:-30,economy:-8,popularity:-15}, log:"La révolution culturelle consume tout. L'Iran s'isole culturellement.", type:'neg'},
      {text:"Préserver l'héritage perse — l'Islam ET la culture", effects:{religiosity:10,factions_nationalists:15,legitimacy:15,factions_reformists:-5}, log:"Un Islam persan distinctif, riche de son histoire.", type:'pos'},
    ]
  },

  // ════ EVENEMENTS DEMOCRATIE ════════════════════════════════
  {
    id:'ev_after_dem_constitution', title:'La Constitution Démocratique', icon:'📜', subtitle:'Un parlement élu, une justice indépendante',
    check: ()=> G.completedFocuses.includes('dem_constitution') && !G.completedFocuses.includes('ev_after_dem_constitution'),
    body:"La nouvelle Constitution inscrit la séparation des pouvoirs, les droits fondamentaux, et la liberté de conscience. Les constitutionnalistes iraniens de la diaspora pleurent de joie. Mais l'armée veut des garanties.",
    choices:[
      {text:"Constitution pure — aucune clause militaire d'exception", effects:{legitimacy:25,factions_reformists:25,factions_military:-20,relations_europe:20}, log:"Une démocratie sans compromis. Risquée mais authentique.", type:'pos'},
      {text:"Constitution avec clauses de sécurité nationale pour l'armée", effects:{legitimacy:15,factions_military:15,factions_reformists:-5,stability:10}, log:"La démocratie naît avec ses garde-fous militaires.", type:'neu'},
    ]
  },
  {
    id:'ev_after_dem_truth_commission', title:'Commission Vérité et Réconciliation', icon:'⚖️', subtitle:'Juger les crimes de la République Islamique',
    check: ()=> G.completedFocuses.includes('dem_truth_commission') && !G.completedFocuses.includes('ev_after_dem_truth_commission'),
    body:"La commission révèle l'ampleur des exécutions de 1988, des tortures, des disparitions. Des anciens gardiens de la révolution sont nommés. Certains sont encore en poste. La nation est sous le choc.",
    choices:[
      {text:"Poursuites judiciaires — impunité zéro", effects:{legitimacy:25,factions_reformists:30,factions_military:-20,stability:-10,relations_europe:20}, log:"Des procès historiques commencent. Certains militaires résistent.", type:'neg'},
      {text:"Vérité sans procès — amnistie conditionnelle", effects:{legitimacy:15,stability:10,factions_reformists:10,factions_military:5}, log:"Un modèle sud-africain. La réconciliation avant la justice.", type:'pos'},
      {text:"Fermer le dossier — regarder vers l'avenir", effects:{legitimacy:-10,stability:15,factions_reformists:-20,factions_military:15}, log:"L'amnistie générale choque les victimes mais stabilise.", type:'neg'},
    ]
  },
  {
    id:'ev_after_dem_green_energy', title:'Les Renouvelables Irritent les Pétroliers', icon:'☀️', subtitle:'Le lobby du pétrole contre la transition',
    check: ()=> G.completedFocuses.includes('dem_green_energy') && !G.completedFocuses.includes('ev_after_dem_green_energy'),
    body:"Le plan solaire-éolien de l'Iran démocratique menace les intérêts du lobby pétrolier qui finance plusieurs partis. Des sabotages d'installations sont signalés dans le Khuzestan.",
    choices:[
      {text:"Tenir le cap — protéger les sites et accélérer", effects:{economy:10,relations_europe:20,factions_bazaaris:-15,popularity:15,stability:-5}, log:"La transition énergétique avance malgré les résistances.", type:'pos'},
      {text:"Compromis : énergies vertes ET pétrole en parallèle", effects:{economy:15,relations_europe:10,factions_bazaaris:5}, log:"Une transition douce. Les pétroliers sont intégrés.", type:'neu'},
    ]
  },
  {
    id:'ev_after_dem_diaspora', title:'Le Retour de la Diaspora', icon:'✈️', subtitle:"Un million d'Iraniens rentrent en 5 ans",
    check: ()=> G.completedFocuses.includes('dem_diaspora') && !G.completedFocuses.includes('ev_after_dem_diaspora'),
    body:"Un million d'Iraniens de la diaspora — ingénieurs, médecins, entrepreneurs — rentrent en Iran avec leurs capitaux et expertises. Un phénomène unique au Moyen-Orient. Mais l'intégration est difficile.",
    choices:[
      {text:"Programme national d'accueil et d'investissement", effects:{economy:25,legitimacy:20,factions_reformists:20,popularity:15,factions_bazaaris:5}, log:"L'Iran démocratique absorbe son cerveau exilé.", type:'pos'},
      {text:"Accueil sélectif — privilégier les profils stratégiques", effects:{economy:15,military:5,factions_reformists:10,legitimacy:10}, log:"Les experts clés rentrent en priorité.", type:'neu'},
    ]
  },
  {
    id:'ev_after_dem_reform_judiciary', title:'Les Juges Corrompus Résistent', icon:'⚖️', subtitle:'La réforme de la justice se heurte aux clans',
    check: ()=> G.completedFocuses.includes('dem_reform_judiciary') && !G.completedFocuses.includes('ev_after_dem_reform_judiciary'),
    body:"La réforme judiciaire révèle un réseau de juges corrompus liés aux anciens IRGC. 200 dossiers de corruption sont bloqués. Le chef de la Cour suprême refuse de coopérer.",
    choices:[
      {text:"Destituer le chef de la Cour et nommer un réformiste", effects:{legitimacy:20,factions_reformists:20,stability:-10,factions_military:-10}, log:"Le bras de fer judiciaire tourne en faveur de la réforme.", type:'pos'},
      {text:"Négocier — permettre une réforme partielle", effects:{legitimacy:10,stability:5,factions_reformists:5,factions_military:5}, log:"Un accord bancal. La corruption recule lentement.", type:'neu'},
      {text:"Reculer — la stabilité avant la justice", effects:{legitimacy:-10,stability:10,factions_reformists:-20,factions_military:10}, log:"La réforme est abandonnée. La justice reste opaque.", type:'neg'},
    ]
  },



  // ════ EVENEMENTS EMPIRE PERSE ════════════════════════════
  {
    id:'ev_after_shah_achaemenid', title:"Le Retour de l\'Identité Persane", icon:'🏛', subtitle:'Cyrus et Darius dans les manuels scolaires',
    check: ()=> G.completedFocuses.includes('shah_achaemenid_revival') && !G.completedFocuses.includes('ev_after_shah_achaemenid'),
    body:"Les manuels scolaires sont réécrits : l'histoire de Cyrus le Grand, la Charte des Droits de l'Homme de Persépolis, la grandeur achéménide. Une fierté nationale pré-islamique renaît. Mais le clergé gronde : cette glorification du passé jaïl est dangereuse.",
    choices:[
      {text:"Enseigner l'histoire persane intégrale dans toutes les écoles", effects:{legitimacy:20,factions_nationalists:25,religiosity:-20,factions_clergy:-20,popularity:10}, log:"L'identité persane impériale devient le socle national.", type:'pos'},
      {text:"Histoire perse ET islamique — les deux héritages", effects:{legitimacy:15,factions_nationalists:15,religiosity:-5,factions_clergy:-5}, log:"Un Iran biculturel. La synthèse est délicate mais possible.", type:'neu'},
    ]
  },
  {
    id:'ev_after_shah_persian_league', title:'Le Tadjikistan Demande à Rejoindre', icon:'🌐', subtitle:'Douchanbé tourne le dos à Moscou',
    check: ()=> G.completedFocuses.includes('shah_persian_league') && !G.completedFocuses.includes('ev_after_shah_persian_league'),
    body:"Le Tadjikistan, seul pays à majorité persanophone hors Iran, demande à rejoindre officiellement la Ligue des Nations Perses. La Russie est furieuse. Les États-Unis sont intrigués. C'est un moment géopolitique rare.",
    choices:[
      {text:"Accueillir le Tadjikistan — l'empire s'élargit", effects:{legitimacy:25,factions_nationalists:30,relations_russia:-25,relations_usa:5,military:10}, log:"L'Iran et le Tadjikistan scellent leur alliance persane.", type:'pos'},
      {text:"Accord culturel seulement — éviter d'irriter Moscou", effects:{legitimacy:10,factions_nationalists:10,relations_russia:-5}, log:"Une alliance douce. Moscou accepte à contrecœur.", type:'neu'},
    ]
  },
  {
    id:'ev_after_shah_immortals', title:"Les Immortels Défilent à Persépolis", icon:'⚔️', subtitle:"La renaissance d'une légende militaire",
    check: ()=> G.completedFocuses.includes('shah_immortals') && !G.completedFocuses.includes('ev_after_shah_immortals'),
    body:"Le défilé militaire des Immortels à Persépolis est retransmis dans le monde entier. 10 000 soldats d'élite en armure inspirée des bas-reliefs achéménides. Hollywood propose un film. L'armée israélienne demande un programme d'échange.",
    choices:[
      {text:"Déployer les Immortels sur les frontières pour dissuasion", effects:{military:20,stability:15,relations_usa:10,relations_israel:15,factions_nationalists:20}, log:"Les Immortels gardent les frontières. Message clair aux voisins.", type:'pos'},
      {text:"Réserver les Immortels à la protection du Shah et des sites sacrés", effects:{military:10,stability:20,legitimacy:15}, log:"Les Immortels, gardes de l'Empire. Symbole autant que force.", type:'neu'},
    ]
  },
  {
    id:'ev_after_shah_pars_empire', title:"Le Monde Réagit à l\'Empire de Pars", icon:'🌏', subtitle:'Admiration, inquiétude, fascination',
    check: ()=> G.completedFocuses.includes('shah_pars_empire') && !G.completedFocuses.includes('ev_after_shah_pars_empire'),
    body:"La proclamation de l'Empire de Pars a secoué la géopolitique mondiale. L'Arabie Saoudite appelle à une coalition arabe. La Chine propose un partenariat stratégique. Les États-Unis hésitent. Et la Turquie — rivale historique des Perses — réagit violemment.",
    choices:[
      {text:"Rassurer les voisins — l'empire est pacifique", effects:{relations_europe:20,relations_usa:15,relations_saudiArabia:10,legitimacy:10,military:5}, log:"Une diplomatie habile apaise les craintes. L'empire irradie la paix.", type:'pos'},
      {text:"Répondre à la Turquie — la rivalité est ancienne", effects:{military:15,factions_nationalists:20,relations_europe:-10,stability:-5}, log:"Iran et Turquie s'affrontent diplomatiquement. Tension historique.", type:'neg'},
      {text:"Alliance avec la Chine et les BRICS", effects:{relations_china:25,economy:15,relations_usa:-10,military:10}, log:"L'Empire de Pars rejoint le bloc eurasiatique.", type:'neu'},
    ]
  },

  // ════ EVENEMENTS MILITAIRES PATH-SPECIFIC ════════════════
  {
    id:'ev_after_war_aya_proxy', title:"L\'Arc de Résistance Frappe Simultanément", icon:'🌙', subtitle:'Beyrouth, Gaza, Sanaa, Bagdad — en même temps',
    check: ()=> G.completedFocuses.includes('war_aya_proxy_wars') && !G.completedFocuses.includes('ev_after_war_aya_proxy'),
    body:"Pour la première fois dans l'histoire, Hezbollah, Hamas, Houthis et milices irakiennes frappent simultanément à la même heure selon un plan coordonné depuis Téhéran. Le monde est sous le choc. Israël subit des milliers de roquettes en une nuit.",
    choices:[
      {text:"Revendiquer la coordination — montrer la puissance iranienne", effects:{military:15,factions_revolutionaries:30,nuclear_pressure:20,relations_usa:-25,relations_israel:-30,popularity:25}, log:"Téhéran revendique. L'Iran est la puissance dominante de la résistance.", type:'neg'},
      {text:"Nier toute implication — plausible deniability", effects:{military:10,nuclear_pressure:5,legitimacy:5,relations_europe:-5}, log:"L'Iran nie. La dépense reste conçue. L'ambiguïté stratégique préservée.", type:'pos'},
    ]
  },
  {
    id:'ev_after_war_israel_alliance', title:'Coopération Secrète Iran-Israël', icon:'✡️', subtitle:'Le grand paradoxe du Moyen-Orient',
    check: ()=> G.completedFocuses.includes('war_israel_alliance') && !G.completedFocuses.includes('ev_after_war_israel_alliance'),
    body:"L'alliance avec Israël est le secret le mieux gardé du Moyen-Orient impérial. Renseignement partagé, technologie militaire, coopération sur les drones. Mais une fuite dans la presse arabe menace de tout exposer.",
    choices:[
      {text:"Assumer publiquement — Israël est un partenaire naturel", effects:{relations_israel:30,relations_usa:25,factions_clergy:-30,factions_nationalists:-10,popularity:-20}, log:"Le Shah normalise avec Israël. Le monde arabe est scandalisé.", type:'neg'},
      {text:"Démentir et maintenir l'alliance secrète", effects:{relations_israel:15,relations_usa:10,legitimacy:-5}, log:"L'alliance secrète continue. Discrétion absolue.", type:'pos'},
    ]
  },
  {
    id:'ev_after_war_com_peoples', title:"La Guerre du Peuple — Iran vs Coalition", icon:'🔴', subtitle:'La résistance marxiste-islamique se déploie',
    check: ()=> G.completedFocuses.includes('war_com_peoples_war') && !G.completedFocuses.includes('ev_after_war_com_peoples'),
    body:"La Coalition occidentale a lancé une offensive contre la République Populaire Persane. Mais la doctrine de guerre populaire mobilise chaque Iranien. Les villes deviennent des forteresses. La résistance s'organise en cellules.",
    choices:[
      {text:"Résistance totale — chaque citoyen est un soldat", effects:{military:25,stability:-10,economy:-15,factions_communists:25,popularity:20}, log:"L'Iran résiste héroïquement. La guerre populaire déroute l'ennemi.", type:'pos'},
      {text:"Demander une médiation russe-chinoise", effects:{relations_russia:15,relations_china:15,stability:5,military:-5}, log:"Moscou et Pékin négocient un cessez-le-feu. L'Iran en sort moins meurtri.", type:'neu'},
    ]
  },


  // ════ EMPIRE PERSE (SHAH) ═══════════════════════════════
  {
    id:'ev_after_achaemenid', title:"Le Réveil de Cyrus", icon:'🏛', subtitle:'Téhéran redécouvre son passé pré-islamique',
    check: ()=> G.completedFocuses.includes('shah_achaemenid_revival') && !G.completedFocuses.includes('ev_after_achaemenid'),
    body:"Le gouvernement lance une campagne nationale : Cyrus le Grand, pas Mahomet, comme figure fondatrice de l'Iran. Les mosquées protestent. Les nationalistes iranistes exultent. Les historiens débattent. Une fracture identitaire profonde s'ouvre.",
    choices:[
      {text:"Assumer — l'Iran perse avant l'Iran islamique", effects:{legitimacy:20,factions_nationalists:30,factions_clergy:-30,religiosity:-20,relations_europe:10}, log:"L'identité achéménide devient doctrine d'État.", type:'pos'},
      {text:"Hybride — Cyrus ET l'Islam, deux héritages complémentaires", effects:{legitimacy:15,factions_nationalists:15,factions_clergy:-10,stability:5}, log:"Une synthèse subtile. Le Shah navigue entre les deux héritages.", type:'neu'},
      {text:"Reculer — trop de résistance religieuse", effects:{legitimacy:-5,factions_nationalists:-15,stability:10,factions_clergy:5}, log:"La renaissance achéménide est mise en sourdine.", type:'neg'},
    ]
  },
  {
    id:'ev_after_persian_league', title:"Sommet de la Ligue des Nations Perses", icon:'🌍', subtitle:'Téhéran, Douchanbe, Kaboul, Tachkent — un seul empire culturel',
    check: ()=> G.completedFocuses.includes('shah_persian_league') && !G.completedFocuses.includes('ev_after_persian_league'),
    body:"La Ligue des Nations Perses tient son premier sommet à Persépolis. Le Tadjikistan, l'Afghanistan, et l'Ouzbékistan rejoignent l'Iran dans une alliance culturelle et économique. Moscou et Pékin s'inquiètent de cette nouvelle entité géopolitique.",
    choices:[
      {text:"Transformer la Ligue en alliance militaire formelle", effects:{military:20,legitimacy:25,factions_nationalists:20,relations_russia:-20,relations_china:-15,economy:10}, log:"L'Empire de Pars commence à prendre forme militairement.", type:'pos'},
      {text:"Rester sur une union culturelle et économique seulement", effects:{legitimacy:15,economy:20,factions_nationalists:10,relations_russia:-5,relations_china:-5}, log:"Une intégration douce qui n'alarme pas les grandes puissances.", type:'neu'},
    ]
  },
  {
    id:'ev_after_immortals', title:"Les Immortels Défilent à Persépolis", icon:'⚔️', subtitle:'10 000 guerriers en armure achéménide',
    check: ()=> G.completedFocuses.includes('shah_immortals') && !G.completedFocuses.includes('ev_after_immortals'),
    body:"Le défilé militaire montre les 10 000 Immortels en tenue inspirée de l'armée de Xerxès — mais armés des meilleurs équipements américains. CNN, BBC et Al Jazeera couvrent l'événement. L'image de l'Iran change dans le monde entier.",
    choices:[
      {text:"Déployer les Immortels dans la région comme force de dissuasion", effects:{military:15,legitimacy:20,factions_nationalists:25,relations_usa:10,relations_saudiArabia:-10}, log:"Les Immortels patrouillent le Golfe. L'Iran impose sa présence.", type:'pos'},
      {text:"Garder les Immortels comme garde royale de prestige", effects:{military:10,legitimacy:15,stability:10,factions_nationalists:15}, log:"Les Immortels incarnent la pompe impériale. Moins de risque.", type:'neu'},
    ]
  },
  {
    id:'ev_after_pars_empire', title:"L\'Empire de Pars face au monde", icon:'🌐', subtitle:'Une grande puissance régionale est née',
    check: ()=> G.completedFocuses.includes('shah_pars_empire') && !G.completedFocuses.includes('ev_after_pars_empire'),
    body:"L'Iran impérial est reconnu comme puissance dominante du Moyen-Orient. L'ONU débat d'un siège permanent au Conseil de Sécurité pour l'Iran. Mais l'Arabie Saoudite, Israël, et la Turquie forment une coalition anti-iranienne.",
    choices:[
      {text:"Pousser pour le siège permanent à l'ONU", effects:{legitimacy:30,relations_europe:20,relations_usa:15,relations_saudiArabia:-20,factions_nationalists:25}, log:"L'Iran fait sa candidature officielle. La diplomatie s'emballe.", type:'pos'},
      {text:"Consolider d'abord la région avant les ambitions globales", effects:{military:15,economy:15,stability:10,legitimacy:10}, log:"Une montée en puissance méthodique. L'empire se consolide.", type:'neu'},
      {text:"Offrir un pacte de non-agression à la coalition adverse", effects:{legitimacy:15,relations_saudiArabia:15,relations_usa:10,stability:15}, log:"La diplomatie impériale désarme la coalition anti-iranienne.", type:'pos'},
    ]
  },
  {
    id:'ev_after_imperial_victory', title:"L'Apogée de l'Empire Achéménide Restauré", icon:'👑', subtitle:"2500 ans après Cyrus — l'Iran domine à nouveau",
    check: ()=> G.completedFocuses.includes('shah_imperial_victory') && !G.completedFocuses.includes('ev_after_imperial_victory'),
    body:"L'Iran impérial est à son apogée. Reza Pahlavi III règne sur une puissance militaire et économique régionale incontestée. Le Zagros et le Golfe sont sécurisés. La bombe nucléaire civile est maîtrisée. Une ère de 50 ans de stabilité s'annonce.",
    choices:[
      {text:"Proclamer l'ère de Pax Iranica — garantir la paix régionale", effects:{legitimacy:30,popularity:20,military:10,economy:15,relations_europe:25,relations_usa:20}, log:"L'Iran impérial devient le garant de la paix au Moyen-Orient.", type:'pos'},
      {text:"Expansionnisme — reprendre les terres historiques perses", effects:{legitimacy:20,military:25,factions_nationalists:30,stability:-10,relations_usa:-10,relations_europe:-15}, log:"L'empire étend ses frontières. La région tremble.", type:'neg'},
    ]
  },

  // ════ AMÉLIORATION MIL AYA ══════════════════════════════
  {
    id:'ev_after_aya_mil_martyrdom', title:"La Culture du Martyre au Combat", icon:'☪️', subtitle:'Les bassidji demandent des missions suicides',
    check: ()=> G.completedFocuses.includes('aya_mil_martyrdom') && !G.completedFocuses.includes('ev_after_aya_mil_martyrdom'),
    body:"La doctrine du martyre révolutionnaire est intégrée à l'entraînement militaire. Des milliers de volontaires se portent candidats pour des missions à très haut risque. L'efficacité militaire augmente mais les pertes aussi.",
    choices:[
      {text:"Encourager — le martyre est la plus haute noblesse", effects:{military:20,factions_revolutionaries:25,legitimacy:15,stability:-5,relations_europe:-10}, log:"L'armée des martyrs est la plus motivée du monde.", type:'neg'},
      {text:"Encadrer — martyre stratégique, pas de gaspillage de vies", effects:{military:12,factions_revolutionaries:10,legitimacy:10}, log:"Une doctrine équilibrée. L'efficacité sans les excès.", type:'pos'},
    ]
  },
  {
    id:'ev_after_aya_mil_holy_war', title:"Fatwa de Jihad défensif", icon:'⚡', subtitle:'Le Guide déclare la guerre sainte',
    check: ()=> G.completedFocuses.includes('aya_mil_holy_war') && !G.completedFocuses.includes('ev_after_aya_mil_holy_war'),
    body:"La fatwa du Guide Suprême déclare le jihad défensif obligatoire pour tout musulman chiite face aux agressions impérialistes. 3 millions d'hommes supplémentaires s'enrôlent. Les pays sunnites dénoncent une 'militarisation sectaire'.",
    choices:[
      {text:"Mobilisation générale — l'Iran est en état de jihad permanent", effects:{military:30,factions_revolutionaries:30,factions_clergy:20,relations_saudiArabia:-25,relations_europe:-15,stability:-5}, log:"L'Iran devient une nation en armes permanente.", type:'neg'},
      {text:"Jihad ciblé — seulement si l'Iran est directement attaqué", effects:{military:15,legitimacy:20,factions_clergy:15,stability:5}, log:"Une doctrine défensive qui rassure les alliés.", type:'pos'},
    ]
  },

  // ════ AMÉLIORATION MIL COM ════════════════════════════════
  {
    id:'ev_after_com_mil_red_army', title:"L\'Armée Rouge Iranienne Défile", icon:'☭', subtitle:'Les commissaires politiques prennent le commandement',
    check: ()=> G.completedFocuses.includes('com_mil_red_army') && !G.completedFocuses.includes('ev_after_com_mil_red_army'),
    body:"La première armée populaire iranienne défile avec drapeaux rouges et portraits de Marx et de l'Imam. Les généraux professionnels sont remplacés par des commissaires du Parti. L'OTAN qualifie cela de 'transformation alarmante'.",
    choices:[
      {text:"Armée du Parti avant tout — loyauté idéologique totale", effects:{military:15,stability:15,factions_communists:20,factions_military:-20,relations_europe:-20,relations_usa:-15}, log:"L'armée rouge iranienne est née. Redoutable mais polarisante.", type:'neg'},
      {text:"Maintenir un corps d'officiers professionnels sous supervision politique", effects:{military:20,factions_communists:10,factions_military:5,stability:10}, log:"Le meilleur des deux mondes — efficacité et loyauté.", type:'pos'},
    ]
  },
  {
    id:'ev_after_com_mil_union', title:"L\'Union des Forces Progressistes", icon:'🌍', subtitle:'Iran, Yémen, Irak — un front uni',
    check: ()=> G.completedFocuses.includes('com_mil_union') && !G.completedFocuses.includes('ev_after_com_mil_union'),
    body:"L'union des forces armées progressistes du Moyen-Orient se forme. Des conseillers militaires iraniens sont présents en Syrie, au Yémen, en Irak. L'OTAN voit se former un 'arc rouge' de la Méditerranée au Golfe.",
    choices:[
      {text:"Commandement unifié — une armée révolutionnaire régionale", effects:{military:25,relations_iraq:20,relations_russia:15,relations_usa:-25,nuclear_pressure:10}, log:"L'arc rouge unifié défie l'OTAN.", type:'neg'},
      {text:"Coordination sans commandement centralisé", effects:{military:12,relations_iraq:10,relations_russia:10,stability:5}, log:"Une coopération souple. Moins spectaculaire mais plus durable.", type:'neu'},
    ]
  },


  // ════ REPUBLIC PATH EVENTS ══════════════════════════
  {
    id:"ev_rep_usa_deal", title:"Accord Historique avec Washington", icon:"🤝",
    subtitle:"Le Secrétaire d'État américain à Téhéran",
    check: ()=> G.completedFocuses.includes("rep_peace_usa") && !G.completedFocuses.includes("ev_rep_usa_deal"),
    body:"La normalisation irano-américaine est officialisée. Ambassades rouvertes, sanctions levées, investissements annoncés. Les Révolutionnaires manifestent. Le monde est sous le choc de cette réconciliation historique.",
    choices:[
      {text:"Capitaliser — forum d'investissement international à Téhéran", effects:{economy:20,legitimacy:15,factions_reformists:20,factions_revolutionaries:-20,relations_usa:10,relations_europe:15}, log:"Téhéran accueille les multinationales. L'économie décolle.", type:'pos'},
      {text:"Procéder discrètement — ménager les sensibilités", effects:{economy:10,legitimacy:10,stability:10,factions_revolutionaries:-10}, log:"Normalisation discrète. Moins de choc mais plus de durabilité.", type:'neu'},
    ]
  },
  {
    id:"ev_rep_israel_peace", title:"Traité de Paix Irano-Israélien", icon:"🕊️",
    subtitle:"Cérémonie à Genève — le monde retient son souffle",
    check: ()=> G.completedFocuses.includes("rep_peace_israel") && !G.completedFocuses.includes("ev_rep_israel_peace"),
    body:"Le traité est signé. Ambassades mutuelles, commerce direct, coopération tech. À Téhéran, des milliers fêtent. À Qom, le clergé fulmine. Des IRGC dissidents menacent un coup.",
    choices:[
      {text:"Cérémonie publique nationale — faire l'histoire", effects:{legitimacy:25,popularity:15,factions_reformists:25,factions_clergy:-25,factions_revolutionaries:-30,relations_israel:15,relations_usa:15}, log:"L'Iran et Israël en paix. Un séisme géopolitique mondial.", type:'pos'},
      {text:"Neutraliser les IRGC dissidents d'abord", effects:{stability:10,legitimacy:15,military:-5,factions_military:15,factions_revolutionaries:-20}, log:"Les IRGC dissidents sont arrêtés. La paix est sécurisée.", type:'neu'},
    ]
  },
  {
    id:"ev_rep_nato_entry", title:"Invitation OTAN — L'Iran comme observateur", icon:"🛡️",
    subtitle:"Une garantie de sécurité sans précédent",
    check: ()=> G.completedFocuses.includes("rep_nato_observer") && !G.completedFocuses.includes("ev_rep_nato_entry"),
    body:"L'OTAN officialise le statut d'observateur de l'Iran. La Russie est furieuse. La Chine proteste. Mais l'Iran est désormais protégé par le parapluie occidental. Les révolutionnaires crient à la trahison.",
    choices:[
      {text:"Accepter pleinement — déploiements militaires conjoints", effects:{military:25,relations_usa:20,relations_europe:20,nuclear_pressure:-25,relations_russia:-25,relations_china:-15,factions_revolutionaries:-25}, log:"Iran intègre le système de défense occidental.", type:'pos'},
      {text:"Statut d'observateur passif — coopération sans engagement", effects:{military:10,relations_usa:10,relations_europe:15,nuclear_pressure:-15,relations_russia:-10}, log:"Iran observe l'OTAN sans s'engager militairement.", type:'neu'},
    ]
  },
  {
    id:"ev_rep_dissident_irgc", title:"Putsch des IRGC Radicaux", icon:"🎖️",
    subtitle:"Le régime précédent contre-attaque",
    check: ()=> G.completedFocuses.includes("rep_secular_army") && !G.completedFocuses.includes("ev_rep_dissident_irgc") && G.turn>15,
    body:"Des généraux des IRGC refusent la dissolution. Ils occupent la base de Parchin et appellent au jihad contre le gouvernement. L'armée républicaine doit agir — mais ses propres officiers sont divisés.",
    choices:[
      {text:"Assaut militaire — mater la rébellion par la force", effects:{military:-10,stability:-10,factions_revolutionaries:-30,factions_military:15,legitimacy:10}, log:"L'armée républicaine écrase les mutins. Lourdes pertes.", type:'neg'},
      {text:"Négocier — offrir une retraite honorable et une amnistie", effects:{stability:5,legitimacy:5,factions_revolutionaries:-15,factions_military:10,pp:-15}, log:"Amnistie. La crise est évitée. Les IRGC se dissolvent progressivement.", type:'pos'},
      {text:"Bloquer la base — asphyxier économiquement les mutins", effects:{stability:-5,military:5,legitimacy:5,factions_revolutionaries:-20}, log:"Siège pacifique. Les mutins capitulent après 3 semaines.", type:'neu'},
    ]
  },
  {
    id:"ev_rep_economy_boom", title:"Boom Économique — le Pétrole et les Tech", icon:"📈",
    subtitle:"La diaspora revient, les investissements explosent",
    check: ()=> G.completedFocuses.includes("rep_tech_hub") && !G.completedFocuses.includes("ev_rep_economy_boom"),
    body:"L'économie iranienne connaît une croissance de 8% par an. La diaspora rentre en masse avec capital et expertise. Les startups fleurissent à Téhéran. Le chômage chute. Mais l'inégalité augmente.",
    choices:[
      {text:"Politique de redistribution — taxer les nouveaux riches", effects:{economy:-5,popularity:20,legitimacy:15,factions_bazaaris:-10,factions_reformists:10,unemployment:-5}, log:"Redistribution. La classe moyenne profite de la croissance.", type:'pos'},
      {text:"Laisser le marché — croissance maximale", effects:{economy:15,factions_bazaaris:15,popularity:-5,unemployment:-8}, log:"Croissance débridée. Les inégalités augmentent mais tout le monde s'enrichit.", type:'neu'},
    ]
  },


  // ── ÉVÉNEMENTS HISTORIQUES DATÉS ─────────────────────────────
  {
    id:'ev_hist_1980_usa_break', title:'Rupture Diplomatique USA-Iran', icon:'🇺🇸',
    subtitle:'Washington rompt les relations diplomatiques',
    check: ()=> G.year>=1980 && G.year<=1981 && !G.completedFocuses.includes('ev_hist_1980_usa_break'),
    body:"Le 7 avril 1980, les États-Unis rompent leurs relations diplomatiques avec l'Iran et imposent un embargo économique suite à la crise des otages. L'ambassade américaine est définitivement fermée. Comment l'Iran doit-il réagir ?",
    choices:[
      {text:"Assumer la rupture — l'Amérique est notre ennemi", eff:{relations_usa:-20,popularity:15,factions_revolutionaries:20,economy:-10}, log:"L'Iran embrasse la rupture avec Washington. 'Mort à l'Amérique' retentit dans les rues.", type:'neg'},
      {text:"Maintenir des canaux secrets via la Suisse", eff:{relations_usa:5,legitimacy:10,stability:5}, log:"Des contacts indirects sont maintenus via l'ambassade suisse.", type:'pos'},
      {text:"Ignorer — la révolution n'a pas besoin des USA", eff:{relations_usa:-10,factions_nationalists:10}, log:"L'Iran tourne le dos à Washington sans trop s'agiter.", type:'neu'},
    ]
  },
  {
    id:'ev_hist_1981_hostages_freed', title:'Libération des Otages Américains', icon:'🕊️',
    subtitle:'444 jours de crise — accord d\'Alger',
    check: ()=> G.year>=1981 && G.year<=1982 && !G.completedFocuses.includes('ev_hist_1981_hostages_freed'),
    body:"Le 20 janvier 1981, les 52 otages américains sont libérés après 444 jours de captivité. Les accords d'Alger prévoient le gel de 7,9 milliards de dollars d'avoirs iraniens. Reagan vient de prêter serment. Que faire des dividendes diplomatiques ?",
    choices:[
      {text:"Utiliser la libération pour normaliser partiellement", eff:{relations_usa:25,economy:15,legitimacy:10}, log:"L'Iran encaisse les avoirs dégelés. Légère détente avec Washington.", type:'pos'},
      {text:"Rien — c'était notre droit souverain", eff:{relations_usa:-5,factions_revolutionaries:10,popularity:5}, log:"L'Iran minimise la libération. Pas de rapprochement.", type:'neg'},
      {text:"Négocier via Oman le retour des avoirs bloqués", eff:{economy:20,relations_usa:10,legitimacy:5}, log:"Des négociations via Mascate aboutissent à un accord discret.", type:'neu'},
    ]
  },
  {
    id:'ev_hist_1983_beirut_bombing', title:'Attentat de Beyrouth', icon:'💥',
    subtitle:'Les Marines américains tués au Liban',
    check: ()=> G.year>=1983 && G.year<=1984 && G.path==='aya' && !G.completedFocuses.includes('ev_hist_1983_beirut_bombing'),
    body:"Le 23 octobre 1983, un camion piégé tue 241 Marines américains à Beyrouth. Le Hezbollah, soutenu par l'Iran, revendique l'attentat. Reagan menace. L'Iran est pointé du doigt devant le monde entier.",
    choices:[
      {text:"Nier toute implication — nous soutenons la résistance, pas le terrorisme", eff:{relations_usa:-10,legitimacy:5,relations_europe:-10}, log:"L'Iran nie. La CIA n'est pas convaincue.", type:'neu'},
      {text:"Assumer discrètement — un signal aux Américains de quitter la région", eff:{relations_usa:-30,factions_revolutionaries:25,military:5,nuclear_pressure:5}, log:"Le message est reçu. Les USA évacuent le Liban en 1984.", type:'neg'},
      {text:"Condamner l'attentat — prendre distances avec le Hezbollah", eff:{relations_usa:10,relations_europe:10,relations_hezbollah:-20}, log:"Geste de bonne volonté. Peu crédible mais noté.", type:'pos'},
    ]
  },
  {
    id:'ev_hist_1988_ceasefire', title:'Résolution 598 — Cessez-le-Feu Iran-Irak', icon:'🕊️',
    subtitle:'Khomeini boit la coupe empoisonnée',
    check: ()=> G.year>=1988 && G.year<=1989 && !G.completedFocuses.includes('ev_hist_1988_ceasefire'),
    body:"Après 8 ans de guerre, l'ONU propose le cessez-le-feu. Khomeini appelle cela 'boire la coupe empoisonnée'. L'économie est dévastée, 500 000 Iraniens sont morts. Accepter la paix signifie reconnaître l'échec d'envahir Bassora.",
    choices:[
      {text:"Accepter le cessez-le-feu — la paix avant tout", eff:{stability:15,economy:20,popularity:10,military:-10,factions_revolutionaries:-15}, log:"L'Iran accepte la résolution 598. La guerre s'arrête. La reconstruction commence.", type:'pos'},
      {text:"Continuer — la victoire finale est proche", eff:{military:-15,economy:-15,popularity:-20,stability:-10}, log:"L'Iran continue. Les pertes s'accumulent. L'armée s'effondre progressivement.", type:'neg'},
      {text:"Accepter mais dénoncer Saddam à l'ONU", eff:{stability:10,economy:15,legitimacy:15,relations_usa:-5,relations_europe:5}, log:"L'Iran accepte la paix tout en portant plainte contre l'usage d'armes chimiques.", type:'neu'},
    ]
  },
  {
    id:'ev_hist_1991_gulf_war', title:'Guerre du Golfe — Saddam Envahit le Koweït', icon:'🛢️',
    subtitle:'L\'Iran observe la chute de son ennemi',
    check: ()=> G.year>=1991 && G.year<=1992 && !G.completedFocuses.includes('ev_hist_1991_gulf_war'),
    body:"Août 1991 : une coalition menée par les États-Unis écrase Saddam Hussein et libère le Koweït. L'Iran observe, mi-satisfait de voir son ennemi humilié, mi-inquiet de la présence militaire américaine aux portes du Golfe.",
    choices:[
      {text:"Profiter du vide — étendre l'influence en Irak", eff:{relations_iraq:20,military:5,factions_revolutionaries:15,relations_usa:-10}, log:"L'Iran commence discrètement à cultiver ses alliés chiites en Irak.", type:'neu'},
      {text:"Proposer une coopération régionale post-guerre", eff:{legitimacy:15,relations_saudiArabia:10,relations_europe:10,stability:5}, log:"Geste diplomatique. L'Iran propose une conférence de sécurité régionale.", type:'pos'},
      {text:"Dénonciation — les USA s'installent dans la région", eff:{popularity:15,factions_revolutionaries:20,relations_usa:-20}, log:"L'Iran dénonce l'occupation américaine du Golfe. Populaire en interne.", type:'neg'},
    ]
  },
  {
    id:'ev_hist_1995_khatami_election', title:'Surprise Électorale — Khatami Élu', icon:'🗳️',
    subtitle:'Le réformiste bat le candidat du système',
    check: ()=> G.year>=1997 && G.year<=1998 && (G.path==='aya'||G.path==='dem') && !G.completedFocuses.includes('ev_hist_1995_khatami_election'),
    body:"Mai 1997 : Mohammad Khatami remporte l'élection présidentielle avec 70% des voix contre le candidat conservateur. C'est un séisme politique. Les jeunes et les femmes ont voté en masse. Le Conseil des Gardiens est sous le choc.",
    choices:[
      {text:"Soutenir Khatami — le changement dans le système", eff:{popularity:20,legitimacy:25,factions_reformists:25,factions_clergy:-15,relations_europe:10}, log:"La réforme commence. L'Iran s'ouvre timidement.", type:'pos'},
      {text:"Bloquer Khatami — le Conseil des Gardiens veto ses lois", eff:{legitimacy:-15,stability:-10,factions_reformists:-20,factions_clergy:20}, log:"Le système bloque la réforme. La désillusion monte.", type:'neg'},
      {text:"Laisser Khatami gouverner mais limiter son champ d'action", eff:{popularity:10,stability:5,factions_reformists:10,legitimacy:5}, log:"Un équilibre précaire s'établit. La réforme avance lentement.", type:'neu'},
    ]
  },
  {
    id:'ev_hist_2001_sept11', title:'Attentats du 11 Septembre', icon:'🗼',
    subtitle:'Le monde change — et l\'Iran aussi',
    check: ()=> G.year>=2001 && G.year<=2002 && !G.completedFocuses.includes('ev_hist_2001_sept11'),
    body:"Le 11 septembre 2001, Al-Qaïda frappe les États-Unis. L'Iran — ennemi juré des talibans — a une opportunité unique de coopérer avec Washington contre un ennemi commun. Khatami offre ses condoléances. Bush attend votre réponse.",
    choices:[
      {text:"Coopération secrète avec la CIA contre Al-Qaïda", eff:{relations_usa:30,stability:10,nuclear_pressure:-15,factions_revolutionaries:-20}, log:"L'Iran et les USA coopèrent en coulisses en Afghanistan. Détente relative.", type:'pos'},
      {text:"Neutralité — ni soutien ni opposition", eff:{relations_usa:5,legitimacy:10}, log:"L'Iran adopte une posture neutre. Khatami exprime des condoléances.", type:'neu'},
      {text:"Les USA récoltent ce qu'ils ont semé", eff:{relations_usa:-25,popularity:15,factions_revolutionaries:25,nuclear_pressure:5}, log:"L'Iran se réjouit discrètement. Les hardliners gagnent du terrain.", type:'neg'},
    ]
  },
  {
    id:'ev_hist_2002_axis_of_evil', title:'Axe du Mal', icon:'🎯',
    subtitle:'Bush classe l\'Iran avec l\'Irak et la Corée du Nord',
    check: ()=> G.year>=2002 && G.year<=2003 && !G.completedFocuses.includes('ev_hist_2002_axis_of_evil'),
    body:"Janvier 2002 : Bush inclut l'Iran dans son 'Axe du Mal' dans son discours sur l'état de l'Union. C'est un camouflet pour Khatami qui avait tendu la main après le 11 septembre. Les réformateurs sont furieux. Les conservateurs triomphants.",
    choices:[
      {text:"Réponse cinglante — les USA sont l'axe de l'impérialisme", eff:{relations_usa:-20,popularity:20,factions_revolutionaries:20,factions_reformists:-15}, log:"L'Iran contre-attaque rhétoriquement. La détente est enterrée.", type:'neg'},
      {text:"Ignorer et maintenir le dialogue avec l'Europe", eff:{relations_europe:15,legitimacy:10,factions_reformists:10}, log:"L'Iran isole diplomatiquement Bush en se rapprochant de l'Europe.", type:'pos'},
      {text:"Accélérer le programme nucléaire — se préparer au pire", eff:{nuclear_program:15,relations_usa:-10,nuclear_pressure:15,military:5}, log:"L'Iran tire les leçons de l'Irak : seule la bombe protège.", type:'neu'},
    ]
  },
  {
    id:'ev_hist_2003_iraq_invasion', title:'Invasion de l\'Irak', icon:'⚔️',
    subtitle:'Saddam tombe — l\'Iran change de voisin',
    check: ()=> G.year>=2003 && G.year<=2004 && !G.completedFocuses.includes('ev_hist_2003_iraq_invasion'),
    body:"Mars 2003 : les USA envahissent l'Irak et renversent Saddam Hussein. Le pire ennemi de l'Iran disparaît. Mais 150 000 soldats américains sont désormais aux frontières iraniennes. L'Irak post-Saddam est une page blanche.",
    choices:[
      {text:"Investir massivement dans l'Irak chiite post-Saddam", eff:{relations_iraq:30,military:10,relations_usa:-15,factions_revolutionaries:15}, log:"L'Iran finance partis chiites, milices et reconstruction. L'Irak devient une zone d'influence.", type:'neg'},
      {text:"Proposer une conférence régionale de stabilisation", eff:{legitimacy:20,relations_europe:15,relations_usa:5,stability:5}, log:"Geste diplomatique. L'Iran veut un voisinage stable.", type:'pos'},
      {text:"Armer les insurgés irakiens contre les Américains", eff:{relations_usa:-30,military:5,relations_hezbollah:10,nuclear_pressure:10}, log:"L'Iran alimente discrètement la résistance anti-américaine en Irak.", type:'neu'},
    ]
  },
  {
    id:'ev_hist_2006_hamas_election', title:'Hamas Remporte les Élections en Palestine', icon:'🇵🇸',
    subtitle:'L\'Iran soutient le nouveau gouvernement',
    check: ()=> G.year>=2006 && G.year<=2007 && !G.completedFocuses.includes('ev_hist_2006_hamas_election'),
    body:"Janvier 2006 : Hamas remporte les élections législatives palestiniennes. L'Occident refuse de reconnaître le résultat. L'Iran, principal bailleur de Hamas, triomphe. Une opportunité d'étendre son influence.",
    choices:[
      {text:"Soutien financier et militaire massif à Hamas", eff:{relations_israel:-20,factions_revolutionaries:20,nuclear_pressure:8,relations_usa:-15,military:5}, log:"L'Iran envoie armes et millions. Hamas devient le bras armé de Téhéran à Gaza.", type:'neg'},
      {text:"Soutien diplomatique — légitimer Hamas à l'ONU", eff:{legitimacy:15,relations_europe:-10,relations_usa:-10}, log:"L'Iran milite pour la reconnaissance de Hamas. Isolement occidental.", type:'neu'},
      {text:"Modérer — encourager Hamas à négocier", eff:{legitimacy:10,relations_europe:5,relations_israel:-5}, log:"L'Iran pousse Hamas vers la négociation. Résultat mitigé.", type:'pos'},
    ]
  },
  {
    id:'ev_hist_2007_irgc_terrorist', title:'Les IRGC Classés Organisation Terroriste par Washington', icon:'🚫',
    subtitle:'Première fois qu\'une armée régulière est sanctionnée',
    check: ()=> G.year>=2007 && G.year<=2008 && !G.completedFocuses.includes('ev_hist_2007_irgc_terrorist'),
    body:"Octobre 2007 : l'administration Bush désigne les Gardiens de la Révolution comme organisation terroriste — une première mondiale. Des sanctions visent leurs avoirs. 125 000 soldats des IRGC sont techniquement 'terroristes'.",
    choices:[
      {text:"Riposter — classer la CIA comme organisation criminelle", eff:{relations_usa:-20,popularity:20,factions_revolutionaries:20,factions_military:15}, log:"L'Iran réciprocise. La guerre des mots s'intensifie.", type:'neg'},
      {text:"Contourner via des entreprises écrans", eff:{economy:-5,military:5,nuclear_pressure:5}, log:"Les IRGC restructurent leurs avoirs. Les sanctions mordent mais pas fatalement.", type:'neu'},
      {text:"Chercher un dialogue via Oman et la Suisse", eff:{relations_usa:10,legitimacy:10,nuclear_pressure:-5}, log:"Des signaux discrets parviennent à Washington. Réponse froide mais pas nulle.", type:'pos'},
    ]
  },
  {
    id:'ev_hist_2009_green_movement', title:'Naissance du Mouvement Vert', icon:'🟢',
    subtitle:'Moussavi contre Ahmadinejad — fraude ou démocratie ?',
    check: ()=> G.year>=2009 && G.year<=2010 && !G.completedFocuses.includes('ev_hist_2009_green_movement'),
    body:"Juin 2009 : la réélection d'Ahmadinejad soulève des accusations massives de fraude. Des millions d'Iraniens portent du vert dans les rues. 'Où est mon vote ?' résonne dans tout le pays. Moussavi est en résidence surveillée.",
    choices:[
      {text:"Écraser le mouvement — la stabilité avant tout", eff:{stability:10,popularity:-30,legitimacy:-25,relations_europe:-30,factions_reformists:-30}, log:"La Basij charge. Des centaines d'arrestations. Neda Agha-Soltan est tuée.", type:'neg'},
      {text:"Recompter les voix — geste de bonne foi", eff:{legitimacy:20,stability:-10,factions_reformists:20,factions_clergy:-10}, log:"Un recomptage partiel est ordonné. La tension baisse légèrement.", type:'pos'},
      {text:"Annuler et nouvelles élections dans 6 mois", eff:{legitimacy:30,popularity:20,stability:-25,factions_clergy:-20,factions_revolutionaries:-20}, log:"Décision historique. Les nouvelles élections se tiennent dans la controverse.", type:'neu'},
    ]
  },
  {
    id:'ev_hist_2010_stuxnet', title:'Stuxnet — Le Premier Cyberarme d\'État', icon:'💻',
    subtitle:'Les centrifugeuses de Natanz s\'autodétruisent',
    check: ()=> G.year>=2010 && G.year<=2011 && G.nuclear.program>=20 && !G.completedFocuses.includes('ev_hist_2010_stuxnet'),
    body:"Été 2010 : un virus informatique sophistiqué — Stuxnet — a détruit 1000 centrifugeuses à Natanz. La CIA et le Mossad sont responsables. Setback majeur pour le programme nucléaire. Il faut 2 ans pour se remettre.",
    choices:[
      {text:"Reconstruire en urgence — accélérer le programme", eff:{nuclear_program:-15,nuclear_pressure:15,economy:-10,military:5}, log:"L'Iran reconstruit Natanz. Le programme reprend malgré le retard.", type:'neg'},
      {text:"Développer nos propres capacités cyber offensives", eff:{nuclear_program:-10,military:10,relations_usa:-10,nuclear_pressure:5}, log:"L'Iran crée une unité cyber de riposte. Stuxnet est la leçon.", type:'neu'},
      {text:"Porter plainte à l'ONU — acte de guerre", eff:{legitimacy:15,relations_europe:5,nuclear_pressure:-5,nuclear_program:-10}, log:"L'Iran dénonce officiellement l'attaque. La communauté internationale note.", type:'pos'},
    ]
  },
  {
    id:'ev_hist_2011_arab_spring', title:'Printemps Arabe', icon:'🌸',
    subtitle:'Ben Ali, Moubarak, Kadhafi tombent',
    check: ()=> G.year>=2011 && G.year<=2012 && !G.completedFocuses.includes('ev_hist_2011_arab_spring'),
    body:"2011 : la Tunisie, l'Égypte et la Libye vivent des révolutions. En Syrie, une guerre civile commence. L'Iran y voit à la fois une opportunité et un danger. Si les peuples arabes se soulèvent, pourquoi pas les Iraniens ?",
    choices:[
      {text:"Soutenir Assad coûte que coûte en Syrie", eff:{relations_saudiArabia:-20,military:10,factions_revolutionaries:15,relations_europe:-20,stability:-5}, log:"L'Iran envoie IRGC en Syrie. Assad survit. La guerre dure.", type:'neg'},
      {text:"Célébrer les révolutions — l'islam politique triomphe", eff:{popularity:15,legitimacy:10,factions_revolutionaries:15,relations_usa:-10}, log:"L'Iran revendique l'inspiration idéologique du Printemps Arabe.", type:'neu'},
      {text:"S'inquiéter — des révolutions peuvent arriver en Iran aussi", eff:{stability:10,legitimacy:5,factions_reformists:-5,factions_clergy:10}, log:"L'Iran surveille ses propres opposants avec plus d'attention.", type:'pos'},
    ]
  },
  {
    id:'ev_hist_2012_sanctions_swift', title:'Exclusion du Système SWIFT', icon:'🏦',
    subtitle:'L\'Iran coupé du système financier mondial',
    check: ()=> G.year>=2012 && G.year<=2013 && !G.completedFocuses.includes('ev_hist_2012_sanctions_swift'),
    body:"Mars 2012 : l'Iran est exclu du réseau interbancaire SWIFT. Les exportations pétrolières s'effondrent de 50%. Le rial perd 80% de sa valeur. Les familles iraniennes ne peuvent plus recevoir d'argent de la diaspora.",
    choices:[
      {text:"Créer un système de paiement alternatif avec la Russie et la Chine", eff:{economy:-15,relations_russia:20,relations_china:20,nuclear_pressure:5}, log:"Un réseau de paiement alternatif émerge. Insuffisant mais vital.", type:'neu'},
      {text:"Accélérer les négociations nucléaires pour lever les sanctions", eff:{economy:-10,nuclear_program:-10,relations_usa:10,relations_europe:10,nuclear_pressure:-15}, log:"L'Iran revient à la table. Les sanctions commencent à mordre.", type:'pos'},
      {text:"Résister — l'économie de résistance s'adapte", eff:{economy:-20,popularity:-20,military:5,factions_revolutionaries:10}, log:"L'Iran se replie sur lui-même. La souffrance est réelle mais la résistance tient.", type:'neg'},
    ]
  },
  {
    id:'ev_hist_2013_jcpoa_start', title:'Début des Négociations JCPOA', icon:'🤝',
    subtitle:'Rouhani appelle Obama — premier contact depuis 1979',
    check: ()=> G.year>=2013 && G.year<=2014 && !G.completedFocuses.includes('ev_hist_2013_jcpoa_start'),
    body:"Septembre 2013 : Hassan Rouhani appelle Barack Obama — premier contact direct entre présidents iranien et américain depuis la révolution de 1979. Rouhani propose un accord sur le nucléaire contre la levée des sanctions.",
    choices:[
      {text:"Négocier sérieusement — la priorité économique", eff:{relations_usa:25,relations_europe:20,economy:10,nuclear_program:-10,nuclear_pressure:-20,factions_reformists:20,factions_revolutionaries:-15}, log:"Les négociations débutent à Genève. L'espoir d'un accord grandit.", type:'pos'},
      {text:"Simuler la négociation — gagner du temps pour le programme", eff:{relations_usa:5,nuclear_program:5,nuclear_pressure:-5}, log:"L'Iran négocie en façade. Le programme continue discrètement.", type:'neg'},
      {text:"Exiger des garanties totales avant tout compromis", eff:{relations_usa:-5,legitimacy:10,nuclear_pressure:-5,factions_revolutionaries:5}, log:"L'Iran pose des conditions difficiles. Les négociations s'enlisent.", type:'neu'},
    ]
  },
  {
    id:'ev_hist_2015_jcpoa_signed', title:'Accord de Vienne — JCPOA Signé', icon:'📜',
    subtitle:'Victoire diplomatique historique',
    check: ()=> G.year>=2015 && G.year<=2016 && !G.completedFocuses.includes('ev_hist_2015_jcpoa_signed'),
    body:"14 juillet 2015 : l'accord nucléaire JCPOA est signé à Vienne entre l'Iran et les P5+1. L'Iran gèle son enrichissement à 3,67%, limite ses centrifugeuses, accepte les inspections AIEA. En échange : levée des sanctions et 150 milliards de dollars débloqués.",
    choices:[
      {text:"Accepter pleinement — priorité à l'économie iranienne", eff:{economy:30,relations_usa:35,relations_europe:30,nuclear_program:-25,nuclear_enrichment:-20,nuclear_pressure:-40,popularity:20,factions_reformists:25}, log:"L'accord est signé. Les sanctions sont levées. L'Iran réintègre l'économie mondiale.", type:'pos'},
      {text:"Signer mais préserver les capacités militaires IRGC", eff:{economy:20,relations_usa:15,nuclear_program:-15,military:5,factions_revolutionaries:5,nuclear_pressure:-20}, log:"Signature partielle. Les IRGC gardent leurs activités régionales.", type:'neu'},
      {text:"Refuser — la souveraineté nucléaire est non négociable", eff:{nuclear_program:10,nuclear_pressure:25,relations_usa:-20,economy:-10,factions_revolutionaries:25}, log:"L'Iran refuse. Les sanctions se durcissent. La bombe reste l'horizon.", type:'neg'},
    ]
  },
  {
    id:'ev_hist_2018_trump_withdrawal', title:'Trump Se Retire du JCPOA', icon:'🇺🇸',
    subtitle:'Maximum Pressure — sanctions records',
    check: ()=> G.year>=2018 && G.year<=2019 && !G.completedFocuses.includes('ev_hist_2018_trump_withdrawal'),
    body:"8 mai 2018 : Donald Trump annonce le retrait américain du JCPOA et le rétablissement de toutes les sanctions contre l'Iran. La politique de 'Maximum Pressure' commence. Les exportations pétrolières s'effondrent à 300 000 barils/jour.",
    choices:[
      {text:"Reprendre le programme nucléaire — l'accord est mort", eff:{nuclear_program:20,nuclear_enrichment:15,nuclear_pressure:20,relations_usa:-25,economy:-15,factions_revolutionaries:20}, log:"L'Iran sort du JCPOA et reprend l'enrichissement. La crise est ouverte.", type:'neg'},
      {text:"Maintenir l'accord avec l'Europe — isoler Trump", eff:{relations_europe:20,economy:-5,nuclear_pressure:-5,legitimacy:15}, log:"L'Iran reste dans le JCPOA avec les Européens. Mécanique diplomatique complexe.", type:'pos'},
      {text:"Pression symétrique — menacer de fermer Ormuz", eff:{economy:5,relations_usa:-30,military:5,nuclear_pressure:15,stability:-5}, log:"L'Iran contre-attaque économiquement. Les marchés pétroliers paniquent.", type:'neu'},
    ]
  },
  {
    id:'ev_hist_2019_tanker_war', title:'Guerre des Pétroliers dans le Golfe', icon:'🛥️',
    subtitle:'Attaques mystérieuses sur des tankers',
    check: ()=> G.year>=2019 && G.year<=2020 && !G.completedFocuses.includes('ev_hist_2019_tanker_war'),
    body:"Été 2019 : plusieurs pétroliers sont attaqués dans le Golfe d'Oman. Les USA accusent l'Iran. Un drone américain est abattu par un missile iranien. Trump ordonne une frappe puis l'annule. La tension est à son comble.",
    choices:[
      {text:"Assumer l'abattage du drone — démonstration de force", eff:{military:10,relations_usa:-20,popularity:15,nuclear_pressure:10,stability:-5}, log:"L'Iran affirme sa maîtrise des airs du Golfe. Le monde est sous tension.", type:'neg'},
      {text:"Nier les attaques sur les pétroliers mais garder le drone", eff:{military:5,relations_usa:-10,nuclear_pressure:5}, log:"L'Iran conserve l'ambiguïté. La guerre froide continue.", type:'neu'},
      {text:"Proposer une désescalade via Oman", eff:{relations_usa:10,legitimacy:15,nuclear_pressure:-10,stability:5}, log:"Un canal de communication discret s'ouvre via Mascate.", type:'pos'},
    ]
  },
  {
    id:'ev_hist_2021_jcpoa_revival', title:'Négociations de Vienne — Retour au JCPOA ?', icon:'🔄',
    subtitle:'Biden veut sauver l\'accord nucléaire',
    check: ()=> G.year>=2021 && G.year<=2022 && !G.completedFocuses.includes('ev_hist_2021_jcpoa_revival'),
    body:"2021 : Biden veut relancer le JCPOA. Des négociations s'ouvrent à Vienne entre Iran et P5+1. L'Iran exige que les sanctions soient levées AVANT tout retour à la conformité. Les USA veulent l'inverse. Raïssi est nouvellement élu.",
    choices:[
      {text:"Accord d'abord — levée simultanée et coordonnée", eff:{economy:20,relations_usa:20,relations_europe:20,nuclear_program:-20,nuclear_pressure:-25,factions_reformists:20}, log:"Un accord 'retour pour retour' est finalement signé. Soulagement économique.", type:'pos'},
      {text:"Durcir les conditions — enrichissement à 60% acquis", eff:{nuclear_program:15,nuclear_enrichment:20,nuclear_pressure:20,relations_usa:-15,economy:-5}, log:"L'Iran maintient 60% d'enrichissement comme acquis non négociable.", type:'neg'},
      {text:"Négocier par étapes — mesures de confiance mutuelles", eff:{economy:10,relations_usa:10,nuclear_pressure:-10,legitimacy:10}, log:"Un accord par étapes est exploré. Lent mais moins risqué.", type:'neu'},
    ]
  },
  {
    id:'ev_hist_2022_mahsa_amini', title:'Mort de Mahsa Amini — Femme Vie Liberté', icon:'🕯️',
    subtitle:'Le plus grand soulèvement depuis 2009',
    check: ()=> G.year>=2022 && G.year<=2023 && !G.completedFocuses.includes('ev_hist_2022_mahsa_amini') && !G.completedFocuses.includes('ev_mahsa'),
    body:"16 septembre 2022 : Mahsa Amini, 22 ans, meurt en garde à vue après son arrestation par la police des mœurs. Des manifestations éclatent dans tout l'Iran. 'Femme, Vie, Liberté' résonne dans 160 villes. Les forces de sécurité tuent des centaines de manifestants.",
    choices:[
      {text:"Réprimer brutalement — 500+ morts, 20 000 arrestations", eff:{stability:5,popularity:-35,legitimacy:-30,relations_europe:-35,factions_reformists:-35,factions_revolutionaries:10}, log:"La répression est sanglante. Le monde condamne. Le régime tient mais est profondément blessé.", type:'neg'},
      {text:"Dissoudre la police des mœurs et promettre des réformes", eff:{popularity:25,legitimacy:20,religiosity:-15,factions_clergy:-20,stability:-10,factions_reformists:20}, log:"La Gasht-e Ershad est officiellement dissoute. Premier pas significatif.", type:'pos'},
      {text:"Réforme cosmétique — libérer des prisonniers, promettre un dialogue", eff:{popularity:5,legitimacy:5,stability:-5,factions_reformists:5}, log:"Gestes insuffisants. Les manifestations continuent mais s'essoufflent.", type:'neu'},
    ]
  },
  {
    id:'ev_hist_2023_iran_saudi_deal', title:'Accord de Réconciliation Iran-Arabie Saoudite', icon:'🤝',
    subtitle:'La Chine joue les médiateurs — surprise diplomatique',
    check: ()=> G.year>=2023 && G.year<=2024 && !G.completedFocuses.includes('ev_hist_2023_iran_saudi_deal'),
    body:"Mars 2023 : la Chine annonce un accord de normalisation entre l'Iran et l'Arabie Saoudite après 7 ans de rupture diplomatique. Les ambassades rouvrent. Le Yémen peut-être stabilisé. Washington est pris de court.",
    choices:[
      {text:"Embrasser la réconciliation — intégration régionale", eff:{relations_saudiArabia:40,relations_china:20,stability:15,economy:10,factions_revolutionaries:-10}, log:"L'Iran et l'Arabie Saoudite rouvrent leurs ambassades. Fin de la guerre froide du Golfe.", type:'pos'},
      {text:"Réconciliation de façade — l'expansion chiite continue", eff:{relations_saudiArabia:15,relations_china:15,military:5,factions_revolutionaries:10}, log:"L'Iran signe mais maintient ses proxies. Paix froide.", type:'neu'},
      {text:"Refuser — trahison envers le Hezbollah et les Houthis", eff:{relations_hezbollah:15,relations_saudiArabia:-10,factions_revolutionaries:20,stability:-5}, log:"Les hardliners sabotent l'accord. La tension reprend.", type:'neg'},
    ]
  },
  {
    id:'ev_hist_2023_hamas_attack', title:'Attaque du 7 Octobre — Hamas vs Israël', icon:'🚀',
    subtitle:'Le Moyen-Orient s\'embrase à nouveau',
    check: ()=> G.year>=2023 && G.year<=2024 && !G.completedFocuses.includes('ev_hist_2023_hamas_attack'),
    body:"7 octobre 2023 : Hamas lance une attaque surprise en Israël, tuant 1 200 personnes et prenant 250 otages. Israël déclare la guerre à Gaza. L'Iran — bailleur historique de Hamas — est dans une position délicate : soutenir ouvertement risque de déclencher une guerre régionale.",
    choices:[
      {text:"Soutien total — déclaration de solidarité avec la résistance", eff:{relations_israel:-30,relations_usa:-25,factions_revolutionaries:30,nuclear_pressure:20,stability:-10,popularity:15}, log:"L'Iran célèbre l'attaque. Le risque d'escalade avec Israël est maximal.", type:'neg'},
      {text:"Soutien discret — pas d'implication directe déclarée", eff:{relations_israel:-15,relations_hezbollah:10,nuclear_pressure:10,factions_revolutionaries:15}, log:"L'Iran soutient mais maintient l'ambiguïté. La Force Qods coordonne.", type:'neu'},
      {text:"Appeler à un cessez-le-feu via l'ONU — protéger les civils", eff:{legitimacy:20,relations_europe:10,relations_usa:-5,factions_revolutionaries:-10}, log:"L'Iran joue la carte humanitaire. Image internationale améliorée.", type:'pos'},
    ]
  },
  {
    id:'ev_hist_2024_iran_israel_direct', title:'Frappe Directe Iran-Israël', icon:'💥',
    subtitle:'Première attaque directe d\'un État sur Israël',
    check: ()=> G.year>=2024 && !G.completedFocuses.includes('ev_hist_2024_iran_israel_direct'),
    body:"Avril 2024 : l'Iran lance une attaque directe sur Israël avec 300 drones et missiles en réponse à une frappe israélienne sur son consulat à Damas. 99% sont interceptés. C'est la première attaque directe Iran-Israël de l'histoire. Le monde retient son souffle.",
    choices:[
      {text:"Revendiquer victoire — 'la résistance a répondu'", eff:{military:5,relations_israel:-25,factions_revolutionaries:25,nuclear_pressure:15,stability:-5,popularity:15}, log:"L'Iran se félicite. Rhétorique de victoire malgré l'échec militaire.", type:'neg'},
      {text:"Présenter ça comme un signal limité — désescalade voulue", eff:{relations_europe:5,legitimacy:15,nuclear_pressure:-5,stability:5}, log:"L'Iran communique sur le caractère délibérément limité de la frappe.", type:'pos'},
      {text:"Menacer d'une deuxième vague si Israël riposte", eff:{military:10,relations_israel:-30,relations_usa:-20,nuclear_pressure:25,stability:-15}, log:"L'Iran met Israël en garde. La région est au bord du précipice.", type:'neu'},
    ]
  },

  // ── ÉVÉNEMENTS FARAH PAHLAVI ──────────────────────────────
  {
    id:'ev_farah_interview', title:'Farah Pahlavi sur la Scène Mondiale', icon:'📺',
    subtitle:"L'Impératrice parle à CNN, BBC, Al-Jazeera",
    check: ()=> G.currentLeader && G.currentLeader.id==='shahbanu' && !G.completedFocuses.includes('ev_farah_interview'),
    body:"Farah Pahlavi, 86 ans, accorde des interviews simultanées à CNN, BBC et Al-Jazeera. Sa prestance, sa mémoire vive et sa vision d'un Iran libre frappent les esprits du monde entier. Elle n'est plus une figure du passé — elle est une force du présent.",
    choices:[
      {text:"Discours sur la souffrance des femmes iraniennes", effects:{popularity:20,legitimacy:25,relations_europe:15,factions_royalists:20,religiosity:-10}, log:"Farah émeut le monde. L'Impératrice reprend les devants.", type:'pos'},
      {text:"Appel à une coalition internationale pour soutenir la résistance", effects:{legitimacy:20,relations_usa:15,relations_europe:20,factions_nationalists:15}, log:"Le monde écoute. L'Iran revient au cœur de l'agenda diplomatique.", type:'pos'},
      {text:"Garder un profil bas — la discrétion renforce l'autorité", effects:{stability:10,factions_royalists:15,legitimacy:8}, log:"L'Impératrice agit dans l'ombre. Son mystère impressionne.", type:'neu'},
    ]
  },
  {
    id:'ev_farah_iman_handover', title:'La Passation Impériale', icon:'👑',
    subtitle:'Farah transmet le flambeau à Iman Pahlavi',
    check: ()=> G.completedFocuses.includes('farah_iman_succession') && !G.completedFocuses.includes('ev_farah_iman_handover'),
    body:"Dans une cérémonie émouvante diffusée en direct depuis Washington, Farah Pahlavi remet officiellement les responsabilités dynastiques à sa petite-fille Iman. La jeune femme de 32 ans reçoit le sceau impérial sous les caméras du monde entier.",
    choices:[
      {text:"Cérémonie grandiose — signal fort envoyé à l'Iran", effects:{legitimacy:30,popularity:25,factions_royalists:30,relations_usa:10,relations_europe:10}, log:"La transmission dynastique fait le tour du monde. Iman Pahlavi entre dans l'Histoire.", type:'pos'},
      {text:"Cérémonie sobre — la nouvelle génération sans ostentation", effects:{legitimacy:15,popularity:12,factions_royalists:12,factions_nationalists:15}, log:"Iman s'impose avec humilité. Les républicains ne sont pas froissés.", type:'neu'},
    ]
  },
  // ── ÉVÉNEMENTS MARYAM RADJAVI ────────────────────────────
  {
    id:'ev_radjavi_paris_summit', title:'Sommet de Villepinte — Le CNRI au Monde', icon:'🗼',
    subtitle:'100 000 personnes, parlementaires du monde entier',
    check: ()=> G.currentLeader && G.currentLeader.id==='socLeader2' && !G.completedFocuses.includes('ev_radjavi_paris_summit'),
    body:"Le Conseil National de la Résistance Iranienne rassemble 100 000 personnes à Villepinte. Des membres du Congrès américain, des parlementaires européens, d'anciens chefs d'État y prennent la parole. Maryam Radjavi donne le discours de sa vie.",
    choices:[
      {text:"Discours radical — appel à la révolution immédiate", effects:{popularity:25,legitimacy:15,factions_reformists:20,stability:-5}, log:"Radjavi enflamme la diaspora. La résistance est galvanisée.", type:'pos'},
      {text:"Présenter un programme de transition en 10 points", effects:{legitimacy:35,relations_europe:25,relations_usa:20,factions_reformists:25}, log:"Un programme crédible et détaillé impressionne la communauté internationale.", type:'pos'},
      {text:"Jouer la carte humanitaire — témoignages des victimes", effects:{legitimacy:20,relations_europe:30,nuclear_pressure:-10,popularity:15}, log:"L'émotion transcende les clivages. L'Iran humanitaire prime sur l'Iran nucléaire.", type:'neu'},
    ]
  },
  {
    id:'ev_radjavi_womens_uprising', title:'Soulèvement des Femmes Iraniennes', icon:'✊',
    subtitle:'Le mouvement prend une ampleur historique',
    check: ()=> G.completedFocuses.includes('radjavi_femme_vie_liberte') && !G.completedFocuses.includes('ev_radjavi_womens_uprising'),
    body:"Dans 60 villes iraniennes, des femmes retirent simultanément leur hijab en résistance ouverte. La police des mœurs est submergée. Des milliers d'arrestations, mais le mouvement grossit chaque jour. Radjavi coordonne depuis Paris.",
    choices:[
      {text:"Soutien maximal — financement et communications sécurisées", effects:{popularity:25,legitimacy:20,stability:-12,factions_reformists:30,religiosity:-20}, log:"Le soutien de Radjavi galvanise le mouvement. L'Iran tremble sur ses bases.", type:'pos'},
      {text:"Coordonner avec des ONG pour documenter la répression", effects:{legitimacy:25,relations_europe:25,nuclear_pressure:-15,relations_usa:10}, log:"La documentation mondiale de la répression isole davantage le régime.", type:'neu'},
      {text:"Proclamer symboliquement la République des Femmes d'Iran depuis Paris", effects:{legitimacy:30,popularity:22,relations_europe:20,factions_reformists:20}, log:"Geste symbolique fort. L'histoire retiendra ce moment.", type:'pos'},
    ]
  },


  // ── ÉVÉNEMENT NARRATIF : Farah prend les rênes après Reza II ─
  {
    id:'ev_farah_takes_over', title:'Le Shah Délègue — Farah au Premier Plan', icon:'👸',
    subtitle:"Reza Pahlavi II confie la transition à l'Impératrice",
    check: ()=> G.completedFocuses.includes('shah_return_shah') && !G.completedFocuses.includes('ev_farah_takes_over') && LEADERS['shahbanu'] && isLeaderAlive('shahbanu'),
    body:"Reza Pahlavi II, Shah d'Iran restauré, se retrouve face à une réalité inattendue : gouverner un pays de 90 millions d'habitants traumatisé par 45 ans de théocratie exige plus qu'une légitimité dynastique. Il se tourne vers sa mère, Farah Pahlavi, 87 ans, figure universellement respectée, pour prendre la tête de la transition. 'Je règne, elle gouverne' — une formule qui rappelle les meilleures monarchies constitutionnelles. Le monde entier applaudit cette décision d'humilité et de sagesse.",
    choices:[
      {text:"Accepter — Farah devient Régente de Transition", effects:{legitimacy:25,stability:15,popularity:20,factions_royalists:25,relations_europe:15,relations_usa:10}, log:"Farah Pahlavi est officiellement désignée Régente. L'Iran a sa Dame de Fer.", type:'pos', leaderSwitch:'shahbanu'},
      {text:"Reza II garde le pouvoir opérationnel — Farah est conseillère", effects:{legitimacy:10,stability:10,factions_royalists:15}, log:"Reza II gouverne avec Farah comme conseillère principale. Choix plus traditionnel.", type:'neu'},
    ]
  },


  // ═══ PAYDARI EVENTS ═══════════════════════════════════════════
  {
    id:'ev_paydari_purge_reformists',
    title:'Épuration — Les Réformistes Hors du Jeu',
    icon:'⚡', subtitle:'Front Paydari consolide le pouvoir',
    check: ()=> G.path==='paydari' && G.completedFocuses.includes('paydari_rise') && !G.completedFocuses.includes('ev_paydari_purge_reformists'),
    body:'Mesbah Yazdi a ordonné la disqualification de 4 200 candidats réformistes. Le Conseil des Gardiens a validé en 48h. Le parlement sera monochrome — islamiste pur. Que faire de l\'opposition qui proteste ?',
    choices:[
      {text:'Arrestations préventives — silence forcé', effects:{stability:10,factions_revolutionaries:20,factions_reformists:-30,popularity:-15,legitimacy:-10,relations_europe:-15}, log:'Les chefs réformistes sont arrêtés. Le parlement est acquis.', type:'neg'},
      {text:'Laisser protester — le résultat est acquis de toute façon', effects:{stability:-5,factions_reformists:-15,legitimacy:5,popularity:-5}, log:'Les protestataires s\'épuisent. Le parlement reste islamiste.', type:'neu'},
      {text:'Offrir des postes symboliques — cooptation des modérés', effects:{stability:5,factions_reformists:-5,factions_clergy:10,legitimacy:5}, log:'Quelques modérés acceptent des maroquins. Le régime s\'élargit cosmétiquement.', type:'pos'},
    ]
  },
  {
    id:'ev_paydari_student_revolt',
    title:'L\'Université se Soulève',
    icon:'📚', subtitle:'Résistance académique au totalitarisme religieux',
    check: ()=> G.path==='paydari' && G.year>=1990 && G.popularity<45 && !G.completedFocuses.includes('ev_paydari_student_revolt'),
    body:'Les étudiants de l\'Université de Téhéran ont brûlé les manuels révisés en place publique. 40 000 manifestants. Les Bassidji font face. Le monde regarde. Comment répondre à cette génération qui refuse l\'Iran de Yazdi ?',
    choices:[
      {text:'Fermer les universités — épuration complète des facultés', effects:{popularity:-20,stability:15,factions_revolutionaries:15,economy:-10,factions_reformists:-20}, log:'Les universités rouvrent expurgées. La fuite des cerveaux s\'accélère.', type:'neg'},
      {text:'Négocier un compromis sur les programmes', effects:{popularity:5,stability:5,factions_reformists:-5}, log:'Un accord minimal est trouvé. La tension retombe.', type:'neu'},
      {text:'Laisser les Bassidji réprimer — ligne dure', effects:{stability:10,factions_revolutionaries:20,popularity:-25,legitimacy:-15,relations_europe:-20}, log:'La répression est brutale. Des images font le tour du monde.', type:'neg'},
    ]
  },
  {
    id:'ev_paydari_velayat_absolute',
    title:'La Tutelle Absolue — Théocratie Totale',
    icon:'🌙', subtitle:'Mesbah Yazdi réécrit la constitution',
    check: ()=> G.path==='paydari' && G.religiosity>=70 && G.completedFocuses.includes('paydari_rise') && !G.completedFocuses.includes('ev_paydari_velayat_absolute'),
    body:'"La souveraineté appartient à Dieu seul, pas au peuple." Yazdi propose de supprimer les élections — remplacées par des nominations cléricales. C\'est la fin de toute prétention démocratique.',
    choices:[
      {text:'Adopter — l\'Iran devient théocratie pure', effects:{religiosity:20,factions_clergy:30,factions_revolutionaries:20,legitimacy:15,popularity:-25,factions_reformists:-40,relations_europe:-25,relations_usa:-15}, log:'L\'Iran est officiellement une théocratie absolue. L\'Occident horrifié.', type:'neg'},
      {text:'Refuser — maintenir une façade élective minimale', effects:{factions_clergy:-10,factions_reformists:5,stability:5}, log:'La constitution reste inchangée. Yazdi est dépité.', type:'pos'},
      {text:'Compromis — élections locales seulement', effects:{factions_clergy:15,legitimacy:5,factions_reformists:-10}, log:'Un hybride théo-démocratique fragile est maintenu.', type:'neu'},
    ]
  },
  {
    id:'ev_paydari_isis_opportunity',
    title:'Daesh Frappe l\'Iran',
    icon:'☠️', subtitle:'L\'ennemi sunnite montre ses crocs',
    check: ()=> G.path==='paydari' && G.year>=2014 && G.year<=2018 && !G.completedFocuses.includes('ev_paydari_isis_opportunity'),
    body:'Des attaques de Daesh à Téhéran — 18 morts au Parlement. Paradoxalement, cette attaque renforce Yazdi : "L\'ennemi sunnite montre pourquoi nous devons être intransigeants." Comment exploiter ce moment ?',
    choices:[
      {text:'Intervention militaire en Syrie et Irak — écraser Daesh', effects:{military:10,factions_revolutionaries:15,economy:-8,stability:-5,relations_russia:15}, log:'Les IRGC et Qods entrent en masse contre Daesh. Victoires militaires.', type:'pos'},
      {text:'Instrumentaliser pour justifier plus de répression interne', effects:{stability:15,factions_revolutionaries:20,popularity:-10,legitimacy:-5,factions_reformists:-15}, log:'Yazdi utilise Daesh pour légitimer le totalitarisme intérieur.', type:'neg'},
      {text:'Coopération tactique antiterroriste avec l\'Occident', effects:{relations_usa:15,relations_europe:15,stability:10,factions_revolutionaries:-15}, log:'Un rapprochement tactique improbable avec Washington contre Daesh.', type:'neu'},
    ]
  },
  {
    id:'ev_paydari_women_decree',
    title:'Le Décret sur les Femmes',
    icon:'🧕', subtitle:'Pire que l\'Arabie Saoudite d\'avant 2018',
    check: ()=> G.path==='paydari' && G.religiosity>=65 && !G.completedFocuses.includes('ev_paydari_women_decree'),
    body:'Nouveau décret : les femmes ne peuvent plus travailler sans autorisation de leur mari, ni sortir sans accompagnateur. La rue s\'embrase dans toutes les grandes villes.',
    choices:[
      {text:'Appliquer intégralement — Bassidji partout', effects:{religiosity:20,factions_clergy:20,factions_revolutionaries:10,popularity:-30,stability:-15,relations_europe:-30,relations_usa:-20}, log:'L\'Iran entre dans l\'âge des ténèbres. Exode massif des femmes éduquées.', type:'neg'},
      {text:'Appliquer partiellement — hidjab renforcé seulement', effects:{religiosity:10,factions_clergy:10,popularity:-15,stability:-5}, log:'Un compromis que personne ne trouve satisfaisant.', type:'neu'},
      {text:'Retirer le décret — trop extrême même pour le régime', effects:{factions_clergy:-15,popularity:10,stability:5,legitimacy:5}, log:'Reculade rare de Yazdi. Les pragmatiques du régime soulagés.', type:'pos'},
    ]
  },
  {
    id:'ev_paydari_succession_crisis',
    title:'La Crise de Succession de Yazdi',
    icon:'⚰️', subtitle:'L\'ayatollah vieillit — qui après ?',
    check: ()=> G.path==='paydari' && G.year>=2018 && !G.completedFocuses.includes('ev_paydari_succession_crisis'),
    body:'Mesbah Yazdi a 83 ans. Sa santé décline. Le Front Paydari se déchire entre "ultras" et "pragmatiques".',
    choices:[
      {text:'Soutenir les ultras — révolution permanente', effects:{factions_revolutionaries:25,factions_clergy:15,stability:-10,popularity:-15}, log:'Les ultras prennent le dessus. L\'Iran s\'enfonce dans le radicalisme.', type:'neg'},
      {text:'Soutenir les pragmatiques — institutionnaliser Paydari', effects:{stability:10,factions_clergy:10,factions_revolutionaries:-10,legitimacy:10}, log:'Paydari se transforme en parti politique institutionnel.', type:'pos'},
      {text:'Rester neutre — laisser le Front trouver son équilibre', effects:{stability:5}, log:'L\'équilibre interne se maintient. La succession reste ouverte.', type:'neu'},
    ]
  },

  // ═══ SHAH EVENTS ══════════════════════════════════════════════
  {
    id:'ev_shah_white_revolution2',
    title:'La Deuxième Révolution Blanche',
    icon:'⚪', subtitle:'Reza II relance la modernisation',
    check: ()=> G.path==='shah' && G.completedFocuses.includes('shah_modernisation') && !G.completedFocuses.includes('ev_shah_white_revolution2'),
    body:'Reza II annonce 50 milliards de dollars d\'investissements : énergie solaire, universités mixtes, réforme agraire complète. Le peuple applaudit. Le clergé s\'alarme. Les États-Unis envoient des félicitations.',
    choices:[
      {text:'Commencer par l\'éducation et les femmes', effects:{popularity:15,economy:10,religiosity:-15,factions_reformists:20,factions_clergy:-20,relations_usa:10}, log:'La réforme scolaire mixte est révolutionnaire. Le clergé entre en résistance.', type:'pos'},
      {text:'Commencer par l\'économie et les infrastructures', effects:{economy:20,popularity:10,factions_bazaaris:15,stability:10}, log:'Les grands chantiers créent de l\'emploi. Le pays se construit.', type:'pos'},
      {text:'Commencer par l\'armée et la sécurité', effects:{military:15,stability:15,factions_nationalists:15,popularity:5}, log:'L\'armée modernisée garantit la stabilité. La réforme viendra après.', type:'neu'},
    ]
  },
  {
    id:'ev_shah_oil_boom',
    title:'L\'Or Noir du Shah',
    icon:'🛢️', subtitle:'Les revenus pétroliers explosent',
    check: ()=> G.path==='shah' && G.completedFocuses.includes('shah_oil_wealth') && !G.completedFocuses.includes('ev_shah_oil_boom'),
    body:'Le prix du pétrole a triplé. L\'Iran engrange des milliards. Mais la manne crée aussi une inflation et une inégalité explosive. Que faire de cet argent ?',
    choices:[
      {text:'Investir massivement dans l\'industrie et l\'emploi', effects:{economy:25,popularity:15,factions_bazaaris:10,inflation:10}, log:'L\'industrialisation rapide crée de l\'emploi mais aussi de l\'inflation.', type:'pos'},
      {text:'Acheter des armes — devenir la gendarmerie du Golfe', effects:{military:30,economy:10,relations_usa:20,factions_nationalists:20}, log:'L\'Iran devient la puissance militaire dominante du Golfe.', type:'pos'},
      {text:'Redistribuer directement aux familles', effects:{popularity:25,economy:10,inflation:15,factions_clergy:5}, log:'Chaque famille iranienne reçoit un chèque. La popularité explose.', type:'pos'},
    ]
  },
  {
    id:'ev_shah_israel_peace',
    title:'Iran-Israël — Paix Officielle',
    icon:'🕊️', subtitle:'Deux puissances régionales se reconnaissent',
    check: ()=> G.path==='shah' && (G.relations.israel||0)>30 && G.year>=1995 && !G.completedFocuses.includes('ev_shah_israel_peace'),
    body:'L\'Iran impérial et Israël ont toujours eu des relations discrètes. Reza II propose une normalisation complète — ambassades, accords commerciaux, coopération militaire.',
    choices:[
      {text:'Paix complète — ambassades et accords commerciaux', effects:{relations_israel:40,relations_usa:25,relations_europe:20,factions_nationalists:-10,economy:15}, log:'Traité de paix historique Iran-Israël. Séisme géopolitique mondial.', type:'pos'},
      {text:'Normalisation économique sans relations diplomatiques', effects:{relations_israel:20,economy:10,relations_usa:10}, log:'Un commerce florissant sans reconnaissance formelle.', type:'neu'},
      {text:'Refuser — trop de friction interne', effects:{relations_israel:5,factions_nationalists:10,popularity:5}, log:'Le Shah maintient une position ambiguë vis-à-vis d\'Israël.', type:'neg'},
    ]
  },
  {
    id:'ev_shah_religious_opposition',
    title:'Le Clergé Contre-Attaque',
    icon:'☪️', subtitle:'Khomeini en exil mobilise contre la monarchie',
    check: ()=> G.path==='shah' && G.religiosity<40 && G.factions && G.factions.clergy<30 && !G.completedFocuses.includes('ev_shah_religious_opposition'),
    body:'De Najaf puis de Paris, des cassettes circulent. "Le Shah est un agent de l\'impérialisme américain." Dans les mosquées, des hommes pleurent et jurent de renverser le régime.',
    choices:[
      {text:'SAVAK — neutraliser la menace à la source', effects:{stability:10,factions_clergy:-15,factions_revolutionaries:-20,legitimacy:-10,relations_europe:-10}, log:'La SAVAK traque les réseaux khomeinistes. Quelques leaders arrêtés.', type:'neu'},
      {text:'Dialogue — concessions religieuses pour diviser l\'opposition', effects:{factions_clergy:15,stability:5,factions_reformists:-5,religiosity:5}, log:'Des concessions attirent certains clercs modérés. Les radicaux restent hostiles.', type:'pos'},
      {text:'Accélérer la modernisation — rendre le message khomeiniste obsolète', effects:{economy:10,popularity:10,religiosity:-10,factions_reformists:15,factions_clergy:-10}, log:'La modernisation rend la révolution islamiste moins attrayante pour la classe moyenne.', type:'pos'},
    ]
  },
  {
    id:'ev_shah_gulf_dominance',
    title:'Le Golfe — Lac Iranien',
    icon:'⚓', subtitle:'L\'Iran domine sa sphère d\'influence',
    check: ()=> G.path==='shah' && G.military>=60 && G.completedFocuses.includes('shah_gulf_hegemon') && !G.completedFocuses.includes('ev_shah_gulf_dominance'),
    body:'L\'Iran contrôle le détroit d\'Ormuz, a des bases aux Émirats restitués, et sa marine patrouille le Golfe. Un empire régional prend forme.',
    choices:[
      {text:'Formaliser la Pax Iranica — traité de sécurité régionale', effects:{relations_saudiArabia:20,military:10,legitimacy:15,economy:15,relations_usa:10}, log:'L\'Iran devient l\'architecte de la sécurité du Golfe. Prestige maximal.', type:'pos'},
      {text:'Militariser davantage — montrer la force', effects:{military:20,relations_saudiArabia:-15,factions_nationalists:20,economy:-5}, log:'L\'Iran impose sa suprématie militaire. L\'Arabie s\'inquiète.', type:'neu'},
      {text:'Commerce avant tout — routes pétrolières contre accords commerciaux', effects:{economy:20,relations_saudiArabia:10,relations_china:10,relations_usa:5}, log:'Le pétrole du Golfe coule sous garantie iranienne.', type:'pos'},
    ]
  },

  // ═══ COMMUNISTE / SOCIALISTE ══════════════════════════════════
  {
    id:'ev_com_usa_blockade',
    title:'Le Blocus Américain',
    icon:'🚢', subtitle:'Washington isole la République Populaire',
    check: ()=> (G.path==='com'||G.path==='soc') && G.relations.usa<-60 && !G.completedFocuses.includes('ev_com_usa_blockade'),
    body:'Les États-Unis ont déclaré un embargo total. La VIIe Flotte patrouille le Golfe. Aucun pétrolier ne peut sortir. L\'économie s\'étrangle. Moscou et Pékin proposent leur aide — avec des conditions.',
    choices:[
      {text:'Aide soviétique — pétrole contre équipement militaire', effects:{economy:10,relations_russia:25,military:15,factions_communists:20,factions_nationalists:-20}, log:'Iran entre dans l\'orbite soviétique. L\'URSS installe des conseillers.', type:'neu'},
      {text:'Voie chinoise — accord économique sans dépendance politique', effects:{economy:15,relations_china:25,factions_communists:10}, log:'La Chine devient le partenaire principal. Indépendance préservée.', type:'pos'},
      {text:'Autarcie révolutionnaire — l\'Iran se suffit à lui-même', effects:{economy:-10,factions_communists:20,factions_bazaaris:-20,popularity:-10}, log:'Glorieuse sur le papier, douloureuse dans les faits.', type:'neg'},
    ]
  },
  {
    id:'ev_com_workers_soviet',
    title:'Les Soviets Ouvriers de Téhéran',
    icon:'☭', subtitle:'Autogestion ou chaos économique ?',
    check: ()=> G.path==='com' && G.completedFocuses.includes('soc_nationalisation') && !G.completedFocuses.includes('ev_com_workers_soviet'),
    body:'Les ouvriers des usines nationalisées ont formé des soviets et refusent les gestionnaires nommés par l\'État. Le Parti Tudeh est divisé entre orthodoxes et libertaires.',
    choices:[
      {text:'Soutenir les soviets ouvriers — autogestion réelle', effects:{factions_communists:30,economy:-10,stability:-10,popularity:15}, log:'Autogestion chaotique mais enthousiasme révolutionnaire.', type:'neu'},
      {text:'Discipline d\'État — planification centrale', effects:{economy:10,stability:10,factions_communists:-10,popularity:-5}, log:'L\'État planifie. La production se stabilise. L\'enthousiasme retombe.', type:'pos'},
      {text:'Hybride — soviets pour décider, État pour planifier', effects:{economy:5,factions_communists:15,stability:5}, log:'Un équilibre instable mais fonctionnel est trouvé.', type:'pos'},
    ]
  },
  {
    id:'ev_com_kgb_advisors',
    title:'Les Conseillers du KGB à Téhéran',
    icon:'🔴', subtitle:'L\'URSS offre son expertise en sécurité',
    check: ()=> G.path==='com' && G.relations.russia>=50 && !G.completedFocuses.includes('ev_com_kgb_advisors'),
    body:'Moscou propose d\'envoyer 200 conseillers pour réorganiser les services de renseignement. Très efficace — mais l\'URSS aura accès aux secrets d\'État iraniens.',
    choices:[
      {text:'Accepter — l\'expertise soviétique est précieuse', effects:{military:15,stability:15,factions_communists:15,relations_russia:10,factions_nationalists:-20}, log:'Le KGB arrive. L\'Iran communiste a une Stasi efficace.', type:'neu'},
      {text:'Refuser — l\'Iran restera souverain', effects:{relations_russia:-5,factions_communists:-5,factions_nationalists:15}, log:'L\'Iran développe ses propres services. Plus lent, plus indépendant.', type:'pos'},
      {text:'Formation seulement — pas d\'intégration', effects:{military:8,stability:8,relations_russia:5}, log:'Un compromis. Les Soviétiques forment sans diriger.', type:'pos'},
    ]
  },
  {
    id:'ev_soc_land_crisis',
    title:'La Crise Agraire',
    icon:'🌾', subtitle:'La réforme agraire crée de nouveaux appétits',
    check: ()=> (G.path==='soc'||G.path==='com') && G.completedFocuses.includes('soc_land_reform') && !G.completedFocuses.includes('ev_soc_land_crisis'),
    body:'La réforme agraire a donné des terres — mais pas d\'eau, ni d\'outils, ni de crédit. Une sécheresse frappe le Khuzestan. Urgence alimentaire.',
    choices:[
      {text:'Plan d\'urgence — crédits, tracteurs, irrigation', effects:{economy:-10,popularity:20,factions_communists:15}, log:'L\'État mobilise tout. Coûteux mais la famine est évitée.', type:'pos'},
      {text:'Collectivisation — fermes collectives style soviétique', effects:{economy:-5,factions_communists:20,popularity:-10,factions_bazaaris:-10}, log:'Kolkhozes iraniens. La production se stabilise lentement.', type:'neu'},
      {text:'Laisser le marché gérer — vente partielle autorisée', effects:{economy:5,factions_bazaaris:10,factions_communists:-15,popularity:-5}, log:'Le marché crée des inégalités. L\'esprit de la réforme est trahi.', type:'neg'},
    ]
  },
  {
    id:'ev_soc_diaspora_capital',
    title:'La Diaspora Revient — Avec des Dollars',
    icon:'✈️', subtitle:'Les Iraniens de l\'étranger veulent investir',
    check: ()=> (G.path==='soc'||G.path==='dem'||G.path==='rep') && G.relations.usa>0 && G.year>=1990 && !G.completedFocuses.includes('ev_soc_diaspora_capital'),
    body:'Depuis Los Angeles et Toronto, des Iraniens proposent de rapatrier capitaux et expertise. La condition : liberté économique et garanties juridiques.',
    choices:[
      {text:'Programme de retour massif — zones économiques franches', effects:{economy:20,popularity:15,factions_bazaaris:15,factions_reformists:10}, log:'La diaspora rentre. L\'économie bénéficie d\'un afflux de compétences.', type:'pos'},
      {text:'Accueil conditionnel — vetting politique', effects:{economy:10,stability:5,factions_reformists:5}, log:'Un retour contrôlé. Moins spectaculaire mais plus sûr politiquement.', type:'neu'},
      {text:'Méfiance — la diaspora est infiltrée par la CIA', effects:{factions_revolutionaries:10,stability:5,economy:-5}, log:'La paranoïa écarte des compétences précieuses.', type:'neg'},
    ]
  },
  {
    id:'ev_soc_women_revolution',
    title:'La Révolution des Femmes Iraniennes',
    icon:'✊', subtitle:'La moitié du peuple exige sa place',
    check: ()=> (G.path==='soc'||G.path==='dem'||G.path==='rep') && !G.completedFocuses.includes('ev_soc_women_revolution') && G.year>=1985,
    body:'Des millions de femmes descendent dans les rues : droit au divorce, garde des enfants, liberté vestimentaire. Ce mouvement dépasse toutes les factions politiques.',
    choices:[
      {text:'Réforme totale — égalité juridique complète', effects:{popularity:25,factions_reformists:25,legitimacy:20,religiosity:-15,factions_clergy:-20,relations_europe:20,relations_usa:15}, log:'L\'Iran devient champion de l\'égalité femmes-hommes dans la région.', type:'pos'},
      {text:'Réformes progressives — avancées sans rupture', effects:{popularity:12,factions_reformists:12,legitimacy:10,religiosity:-5,factions_clergy:-8}, log:'Des réformes concrètes. Plus lent mais plus durable politiquement.', type:'neu'},
      {text:'Conserver le cadre islamique — réformes à la marge', effects:{factions_clergy:10,religiosity:5,popularity:-10,factions_reformists:-15}, log:'Le régime déçoit le mouvement des femmes.', type:'neg'},
    ]
  },

  // ═══ ÉCONOMIE ═════════════════════════════════════════════════
  {
    id:'ev_eco_brain_drain_crisis',
    title:'L\'Exode des Cerveaux',
    icon:'🧠', subtitle:'Les meilleurs partent, l\'Iran vieillit',
    check: ()=> G.unemployment>=35 && G.economy<45 && !G.completedFocuses.includes('ev_eco_brain_drain_crisis'),
    body:'150 000 Iraniens diplômés quittent le pays chaque année. L\'Iran a le plus fort taux de fuite des cerveaux au monde. Dans 10 ans, qui fera tourner les hôpitaux et les industries ?',
    choices:[
      {text:'Programme de rétention — salaires doublés pour les scientifiques', effects:{economy:-8,unemployment:-3,popularity:10}, log:'Des mesures d\'urgence ralentissent l\'exode. Coûteux mais nécessaire.', type:'pos'},
      {text:'Ouvrir les universités aux étrangers', effects:{economy:-5,legitimacy:10,relations_europe:10}, log:'Des milliers d\'étudiants étrangers arrivent. L\'université se repeuple.', type:'neu'},
      {text:'Laisser partir — ils enverront des remises de l\'étranger', effects:{economy:5,unemployment:-2,popularity:-5}, log:'Les remises compensent partiellement. Mais l\'Iran s\'appauvrit en compétences.', type:'neg'},
    ]
  },
  {
    id:'ev_eco_opec_power',
    title:'L\'Iran Préside l\'OPEP',
    icon:'🛢️', subtitle:'Le pouvoir pétrolier au service de la diplomatie',
    check: ()=> G.completedFocuses.includes('eco_oil_ministry') && G.year>=1985 && !G.completedFocuses.includes('ev_eco_opec_power'),
    body:'L\'Iran prend la présidence tournante de l\'OPEP. Réduire la production pour faire monter les prix, ou inonder le marché pour affaiblir les concurrents ?',
    choices:[
      {text:'Réduire — prix hauts, recettes maximales', effects:{economy:20,relations_saudiArabia:-10,relations_russia:10,relations_usa:-10}, log:'Les prix explosent. L\'Iran engrange. Les Occidentaux tempêtent.', type:'pos'},
      {text:'Production normale — stabilité et relations préservées', effects:{economy:8,relations_saudiArabia:5,relations_usa:5}, log:'L\'Iran joue la modération. Crédibilité internationale renforcée.', type:'neu'},
      {text:'Production maximale — punir Riyad par les prix bas', effects:{economy:5,relations_saudiArabia:-20,relations_usa:10}, log:'Le pétrole bon marché frappe l\'Arabie. Victoire à court terme.', type:'neu'},
    ]
  },
  {
    id:'ev_eco_earthquake',
    title:'Le Séisme de Bam',
    icon:'🌍', subtitle:'26 000 morts — le monde propose son aide',
    check: ()=> G.year>=2003 && G.year<=2005 && !G.completedFocuses.includes('ev_eco_earthquake'),
    body:'Le séisme de Bam a détruit une ville entière. 26 000 morts, 100 000 sans-abri. Des dizaines de pays proposent de l\'aide — y compris les États-Unis. C\'est une opportunité diplomatique unique.',
    choices:[
      {text:'Accepter toute aide — humanitaire d\'abord', effects:{popularity:10,legitimacy:10,relations_usa:15,relations_europe:15,factions_revolutionaries:-10}, log:'L\'aide internationale arrive massivement. Diplomatie humanitaire réussie.', type:'pos'},
      {text:'Accepter l\'aide de tous sauf les USA', effects:{popularity:8,legitimacy:5,relations_usa:-5,relations_europe:10}, log:'L\'aide européenne et asiatique arrive. Les USA sont éconduits.', type:'neu'},
      {text:'Gérer seul — refuser l\'ingérence', effects:{popularity:-5,legitimacy:-5,stability:-10,factions_revolutionaries:15}, log:'La reconstruction est longue et douloureuse.', type:'neg'},
    ]
  },
  {
    id:'ev_eco_rial_collapse',
    title:'L\'Effondrement du Rial',
    icon:'💸', subtitle:'La monnaie perd 80% en un an',
    check: ()=> G.inflation>=60 && G.nuclear.sanctions && !G.completedFocuses.includes('ev_eco_rial_collapse'),
    body:'Ce qui coûtait 10 000 rials coûte désormais 80 000. Les épargnes s\'évaporent. La classe moyenne est anéantie. Des émeutes de la faim éclatent à Mashhad et Ahvaz.',
    choices:[
      {text:'Réforme monétaire — nouveau rial, mesures d\'urgence', effects:{economy:10,stability:5,inflation:-15,factions_bazaaris:5}, log:'La réforme stabilise la chute. La confiance revient lentement.', type:'pos'},
      {text:'Contrôle des changes — prix fixes imposés', effects:{stability:10,economy:-5,inflation:-5,factions_bazaaris:-15}, log:'Les contrôles stoppent la spéculation mais paralysent le marché.', type:'neu'},
      {text:'Laisser le marché trouver son niveau', effects:{economy:-10,inflation:10,stability:-15,popularity:-20}, log:'L\'effondrement continue. Les émeutes s\'aggravent.', type:'neg'},
    ]
  },
  {
    id:'ev_eco_petro_yuan',
    title:'Le Pétro-Yuan — Iran Quitte le Dollar',
    icon:'💴', subtitle:'Téhéran rejoint l\'axe anti-dollar',
    check: ()=> G.relations.china>=50 && G.nuclear.sanctions && !G.completedFocuses.includes('ev_eco_petro_yuan'),
    body:'La Chine propose d\'acheter 100% du pétrole iranien en yuans — contournant totalement SWIFT et les sanctions. Mais cela lie l\'Iran à Pékin de façon permanente.',
    choices:[
      {text:'Accepter — le yuan libère l\'Iran des sanctions', effects:{economy:20,relations_china:20,relations_usa:-15,factions_bazaaris:10,factions_nationalists:-10}, log:'Le pétro-yuan est un succès. L\'économie respire. Iran dans l\'orbite chinoise.', type:'pos'},
      {text:'Négocier — yuan pour la Chine, crypto pour les autres', effects:{economy:12,relations_china:10,factions_bazaaris:8}, log:'Un système hybride qui maximise la flexibilité iranienne.', type:'pos'},
      {text:'Refuser — préserver la souveraineté financière', effects:{relations_china:-5,economy:-5}, log:'L\'Iran garde son indépendance financière. Au prix d\'une opportunité ratée.', type:'neg'},
    ]
  },

  // ═══ MILITAIRE ════════════════════════════════════════════════
  {
    id:'ev_mil_drone_war',
    title:'La Guerre des Drones — Iran vs Israël',
    icon:'🚁', subtitle:'Le ciel devient un champ de bataille invisible',
    check: ()=> G.completedFocuses.includes('mil_drone_force') && (G.relations.israel||0)<-40 && !G.completedFocuses.includes('ev_mil_drone_war'),
    body:'L\'Iran a lancé 300 drones Shahed sur Israël en représailles à une frappe sur le consulat iranien à Damas. Israël en a intercepté 99%. Mais la démonstration est faite : Iran peut saturer les défenses.',
    choices:[
      {text:'Escalade — deuxième vague plus sophistiquée', effects:{military:5,factions_revolutionaries:15,relations_usa:-20,relations_israel:-20,stability:-10,economy:-8}, log:'La deuxième vague. La région est au bord du gouffre.', type:'neg'},
      {text:'S\'arrêter — le message est passé', effects:{military:5,factions_revolutionaries:10,stability:5,relations_usa:-5}, log:'Iran déclare victoire symbolique et s\'arrête. Sagesse stratégique.', type:'pos'},
      {text:'Utiliser les proxies — Hamas, Hezbollah', effects:{factions_revolutionaries:20,military:5,relations_israel:-15,economy:-5,stability:-5}, log:'Les proxies remplacent les forces iraniennes. Guerre indirecte.', type:'neu'},
    ]
  },
  {
    id:'ev_mil_irgc_coup_attempt',
    title:'Les IRGC contre le Gouvernement',
    icon:'⚔️', subtitle:'L\'armée dans l\'État, l\'État contre lui-même',
    check: ()=> G.factions && G.factions.revolutionaries>=70 && G.stability<40 && !G.completedFocuses.includes('ev_mil_irgc_coup_attempt'),
    body:'Des généraux des Gardiens, frustrés par la politique "trop modérée", ont mis Téhéran en alerte. Des chars ont quitté leurs casernes. Le commandant exige le retrait des négociations avec l\'Occident.',
    choices:[
      {text:'Négocier — concessions sur la politique étrangère', effects:{factions_revolutionaries:20,relations_usa:-15,relations_europe:-10,military:10,stability:10}, log:'Le gouvernement cède. Les IRGC reprennent leurs casernes en position de force.', type:'neu'},
      {text:'Contre-coup — destituer les généraux rebelles', effects:{military:-10,stability:-15,factions_revolutionaries:-20,legitimacy:10,popularity:10}, log:'Les généraux sont arrêtés. L\'armée purifiée mais affaiblie.', type:'pos'},
      {text:'Se soumettre — laisser les IRGC prendre le pouvoir', effects:{factions_revolutionaries:30,military:20,legitimacy:-25,popularity:-20,stability:15}, log:'Les IRGC gouvernent de facto. L\'Iran militarisé à l\'extrême.', type:'neg'},
    ]
  },
  {
    id:'ev_mil_nuclear_sabotage',
    title:'Stuxnet II — Sabotage de Natanz',
    icon:'💻', subtitle:'Un ver informatique détruit 1000 centrifugeuses',
    check: ()=> G.nuclear.enrichment>=40 && !G.completedFocuses.includes('ev_mil_nuclear_sabotage') && G.year>=2005,
    body:'Le ver informatique le plus sophistiqué jamais créé a détruit 1 000 centrifugeuses à Natanz. Israël et les USA sont les suspects. Le programme recule de 2 ans.',
    choices:[
      {text:'Reconstruire en isolé — réseaux air-gap totaux', effects:{nuclear_enrichment:-15,nuclear_program:-10,economy:-8,military:5}, log:'Reconstruction sécurisée. Le programme recule mais devient inattaquable.', type:'neu'},
      {text:'Représailles cyber — frapper Israël et l\'Arabie Saoudite', effects:{nuclear_enrichment:-10,military:10,relations_israel:-15,relations_usa:-10}, log:'L\'Iran riposte dans le cyberespace. La guerre des codes s\'embrase.', type:'neg'},
      {text:'Accepter l\'inspection AIEA — montrer bonne foi', effects:{nuclear_enrichment:-15,nuclear_pressure:-20,relations_usa:10,relations_europe:10}, log:'L\'Iran joue la transparence. La pression internationale baisse.', type:'pos'},
    ]
  },
  {
    id:'ev_mil_hezbollah_war',
    title:'Hezbollah — La Guerre des 33 Jours',
    icon:'🚀', subtitle:'Iran vs Israël par proxies interposés',
    check: ()=> G.completedFocuses.includes('aya_quds_force') && (G.relations.hezbollah||0)>=60 && !G.completedFocuses.includes('ev_mil_hezbollah_war'),
    body:'Hezbollah a lancé 4 000 roquettes sur le nord d\'Israël. L\'Iran a financé et armé les combattants. La guerre s\'est terminée sans vainqueur clair — mais Iran a montré que le Hezbollah est une armée.',
    choices:[
      {text:'Doubler le soutien — réarmer massivement', effects:{factions_revolutionaries:20,military:10,relations_israel:-20,relations_usa:-15,economy:-8}, log:'Hezbollah reçoit des missiles de précision. La prochaine guerre sera différente.', type:'neg'},
      {text:'Maintenir le soutien existant', effects:{factions_revolutionaries:10,military:5}, log:'L\'équilibre est maintenu. La guerre froide avec Israël continue.', type:'neu'},
      {text:'Négocier à travers l\'ONU — pause stratégique', effects:{legitimacy:10,relations_europe:10,relations_usa:5,factions_revolutionaries:-10}, log:'Iran opte pour la diplomatie. Les IRGC sont déçus.', type:'pos'},
    ]
  },


  // ═══ ATMOSPHÈRE & QUOTIDIEN ═══════════════════════════════════
  {
    id:'ev_atmos_nowruz_crisis',
    title:'Nowruz sous les Sanctions — Fête Amère',
    icon:'🌸', subtitle:'Le Nouvel An Iranien dans la tourmente',
    check: ()=> G.nuclear.sanctions && G.month===3 && G.year>=1983 && !G.completedFocuses.includes('ev_atmos_nowruz_crisis'),
    body:'Le 21 mars — Nowruz, le Nouvel An perse, symbole de renouveau. Mais cette année, les étals du bazar sont à moitié vides. Les familles comptent leurs rials. Les enfants reçoivent moins que l\'an dernier. La fête existe encore — mais elle sonne creux. Le gouvernement doit agir.',
    choices:[
      {text:'Subventions d\'urgence — prix du pain et riz bloqués', effects:{economy:-5,popularity:15,inflation:5}, log:'Les subventions maintiennent la paix sociale pendant la fête. Coûteux mais nécessaire.', type:'pos'},
      {text:'Discours patriotique — Nowruz comme acte de résistance', effects:{factions_revolutionaries:10,popularity:5,legitimacy:5}, log:'Le gouvernement instrumentalise la fête. La propagande fonctionne partiellement.', type:'neu'},
      {text:'Ne rien faire — le peuple doit comprendre le contexte', effects:{popularity:-10,stability:-5}, log:'L\'indifférence du gouvernement est ressentie comme une trahison.', type:'neg'},
    ]
  },
  {
    id:'ev_atmos_tehran_smog',
    title:'Téhéran Irrespirable — La Crise Environnementale',
    icon:'🌫️', subtitle:'La capitale suffoque',
    check: ()=> G.year>=1990 && G.economy>40 && !G.completedFocuses.includes('ev_atmos_tehran_smog'),
    body:'Les écoles ferment. Les hôpitaux sont débordés. Les montagnes enneigées qui entourent Téhéran ont disparu dans un voile de pollution marron. 14 millions d\'habitants respirent du poison. C\'est une catastrophe sanitaire et politique.',
    choices:[
      {text:'Plan d\'urgence — voitures impaires/paires, fermetures d\'usines', effects:{popularity:5,economy:-5,stability:5}, log:'Mesures d\'urgence. La pollution baisse temporairement.', type:'neu'},
      {text:'Investir dans les transports en commun et l\'électrification', effects:{economy:-10,popularity:10,legitimacy:10}, log:'Plan ambitieux à long terme. La population apprécie l\'engagement.', type:'pos'},
      {text:'Nier le problème — blâmer les pays voisins', effects:{legitimacy:-10,popularity:-8,relations_europe:-5}, log:'Le déni est coûteux politiquement. La catastrophe continue.', type:'neg'},
    ]
  },
  {
    id:'ev_atmos_brain_drain_wave',
    title:'La Vague d\'Émigration — L\'Iran Se Vide',
    icon:'✈️', subtitle:'Une génération choisit l\'exil',
    check: ()=> (G.economy<40 || (G.nuclear.sanctions && G.sanctionTurns>12)) && G.year>=1990 && !G.completedFocuses.includes('ev_atmos_brain_drain_wave'),
    body:'En un an, 250 000 Iraniens — médecins, ingénieurs, artistes — ont demandé un visa pour le Canada, l\'Allemagne, ou la Turquie. Les aéroports de Téhéran ressemblent à des salles de deuil. Ceux qui partent pleurent ceux qui restent.',
    choices:[
      {text:'Programme de retour attractif — triple le salaire des experts', effects:{economy:-8,unemployment:-3,legitimacy:5}, log:'Quelques centaines acceptent de revenir. La saignée ralentit légèrement.', type:'pos'},
      {text:'Restreindre les départs — visa de sortie obligatoire', effects:{stability:-10,legitimacy:-15,relations_europe:-20,popularity:-15,factions_reformists:-20}, log:'L\'Iran devient une prison. La pression internationale est immense.', type:'neg'},
      {text:'Accepter la réalité — les remises de la diaspora aident l\'économie', effects:{economy:5,popularity:-5}, log:'Un pragmatisme douloureux. L\'exode continue mais les transferts d\'argent arrivent.', type:'neu'},
    ]
  },
  {
    id:'ev_atmos_earthquake_tabriz',
    title:'Séisme de Tabriz — Urgence Nationale',
    icon:'🏚️', subtitle:'La ville azérie s\'effondre',
    check: ()=> G.year>=1990 && !G.completedFocuses.includes('ev_atmos_earthquake_tabriz') && G.completedFocuses.includes('ev_eco_earthquake'),
    body:'Un séisme de magnitude 6.5 frappe la région de Tabriz. 8 000 morts. Des quartiers entiers rasés. La minorité azérie du nord-ouest est particulièrement touchée. Des questions sur la qualité de construction surgissent — corruption, normes ignorées.',
    choices:[
      {text:'Mobilisation nationale complète — armée, IRGC, volontaires', effects:{stability:5,popularity:10,factions_revolutionaries:5,economy:-5}, log:'La réponse est exemplaire. L\'unité nationale dans la catastrophe.', type:'pos'},
      {text:'Enquête sur la corruption dans la construction', effects:{legitimacy:10,stability:-5,factions_clergy:-5,factions_bazaaris:-10}, log:'L\'enquête révèle des malversations. Des têtes tombent. La justice est rendue.', type:'pos'},
      {text:'Minimiser — gérer discrètement pour éviter l\'embarras', effects:{popularity:-10,legitimacy:-10,factions_nationalists:-10}, log:'La gestion opaque est dénoncée. La minorité azérie se sent abandonnée.', type:'neg'},
    ]
  },
  {
    id:'ev_atmos_artists_arrested',
    title:'Les Artistes Emprisonnés — La Culture sous les Verrous',
    icon:'🎭', subtitle:'Réalisateurs, musiciens, poètes arrêtés',
    check: ()=> G.religiosity>=55 && G.year>=1985 && !G.completedFocuses.includes('ev_atmos_artists_arrested'),
    body:'Le réalisateur le plus célèbre d\'Iran est arrêté pour "diffusion de contenu contre-révolutionnaire". Une compositrice primée à Cannes est interdite de voyager. Un poète de 70 ans attend en prison depuis 8 mois sans inculpation. L\'UNESCO proteste.',
    choices:[
      {text:'Libérer les artistes — le soft power culturel est précieux', effects:{legitimacy:10,relations_europe:15,factions_reformists:15,factions_revolutionaries:-10,popularity:10}, log:'Libération sous pression internationale. L\'Iran retrouve une voix culturelle.', type:'pos'},
      {text:'Maintenir les arrestations — la révolution protège ses valeurs', effects:{factions_revolutionaries:15,factions_clergy:10,legitimacy:-10,relations_europe:-20,popularity:-10}, log:'La répression culturelle continue. L\'exode des artistes s\'accélère.', type:'neg'},
      {text:'Procès équitable — la justice suit son cours', effects:{legitimacy:5,stability:5}, log:'Un compromis fragile. Le procès se termine par des condamnations légères.', type:'neu'},
    ]
  },
  {
    id:'ev_atmos_internet_shutdown',
    title:'Coupure d\'Internet — Contrôle vs Économie',
    icon:'🌐', subtitle:'Le gouvernement coupe les communications',
    check: ()=> G.year>=2009 && G.stability<55 && !G.completedFocuses.includes('ev_atmos_internet_shutdown'),
    body:'Des manifestations se propagent via Telegram et Instagram. Le gouvernement a coupé internet en 2019, 2022 — et menace de le refaire. Les techniciens prévoient qu\'une coupure de 2 semaines coûterait 1 milliard de dollars à l\'économie.',
    choices:[
      {text:'Couper internet — contrôler la narrative', effects:{stability:10,factions_revolutionaries:10,economy:-8,legitimacy:-10,factions_reformists:-15,relations_europe:-10}, log:'Internet coupé. Les manifestations ralentissent. L\'économie saigne.', type:'neg'},
      {text:'Ralentir sans couper — throttling sélectif', effects:{stability:5,economy:-3,factions_reformists:-8}, log:'Le throttling est moins brutal mais moins efficace. Un compromis.', type:'neu'},
      {text:'Laisser internet ouvert — dialoguer avec les manifestants', effects:{legitimacy:15,popularity:10,stability:-10,factions_revolutionaries:-15}, log:'Le dialogue s\'engage. Risqué politiquement mais civiquement courageux.', type:'pos'},
    ]
  },
  {
    id:'ev_atmos_water_crisis',
    title:'La Crise de l\'Eau — L\'Iran Assèche',
    icon:'💧', subtitle:'Les rivières disparaissent, les villes se vident',
    check: ()=> G.year>=2005 && !G.completedFocuses.includes('ev_atmos_water_crisis'),
    body:'Le lac Urmia a perdu 80% de son volume. Le Zayandeh Roud est sec depuis des années. Des villages entiers du Khuzestan sont abandonnés. Des millions d\'agriculteurs migrent vers les villes déjà surpeuplées. La crise de l\'eau menace la stabilité des régions périphériques.',
    choices:[
      {text:'Grand plan hydraulique — barrages, dessalement, irrigation moderne', effects:{economy:-15,legitimacy:15,stability:10,popularity:10}, log:'Plan massif. Coûteux mais indispensable. Les ingénieurs au travail.', type:'pos'},
      {text:'Compenser les agriculteurs — indemnités de délocalisation', effects:{economy:-8,popularity:10,stability:5,unemployment:3}, log:'Les agriculteurs reçoivent des indemnités. Le problème de fond reste entier.', type:'neu'},
      {text:'Blâmer les sécheresses et les sanctions — éviter la responsabilité', effects:{legitimacy:-10,popularity:-5}, log:'Le déni aggrave la méfiance des populations périphériques.', type:'neg'},
    ]
  },
  {
    id:'ev_atmos_religion_youth',
    title:'La Jeunesse Iranienne Se Détourne de l\'Islam',
    icon:'📿', subtitle:'60% des moins de 35 ans ne pratiquent plus',
    check: ()=> G.year>=2010 && G.religiosity<50 && !G.completedFocuses.includes('ev_atmos_religion_youth'),
    body:'Les sondages internes — jamais publiés — montrent que 60% des Iraniens de moins de 35 ans ne font plus le Ramadan, ne prient plus, et ne se considèrent plus musulmans pratiquants. La République Islamique gouverne un peuple qui ne croit plus à sa raison d\'être.',
    choices:[
      {text:'Réprimer — renforcer le contrôle religieux dans les universités', effects:{religiosity:10,factions_clergy:15,factions_revolutionaries:10,popularity:-20,factions_reformists:-20,legitimacy:-10}, log:'La répression religieuse crée des athées plus radicaux. Contre-productif.', type:'neg'},
      {text:'Réformer l\'Islam officiel — un islam plus personnel et moins politique', effects:{religiosity:-5,popularity:15,legitimacy:10,factions_clergy:-15}, log:'Un islam plus humain. La jeunesse réapprend à valoriser la spiritualité sans la politique.', type:'pos'},
      {text:'Ignorer — le régime peut gouverner sans croyants sincères', effects:{stability:5,legitimacy:-5}, log:'Le régime se sécularise de facto. Khomeini se retournerait dans sa tombe.', type:'neu'},
    ]
  },

  // ═══ DIPLOMATIQUES & GÉOPOLITIQUES ══════════════════════════════
  {
    id:'ev_diplo_arab_spring_opportunity',
    title:'Le Printemps Arabe — L\'Iran aux Portes',
    icon:'🌍', subtitle:'Les dictatures tombent — quelle leçon ?',
    check: ()=> G.year>=2011 && G.year<=2013 && !G.completedFocuses.includes('ev_diplo_arab_spring_opportunity'),
    body:'Ben Ali, Moubarak, Kadhafi — les régimes arabes tombent comme des dominos. L\'Iran observe. Téhéran voit deux lectures : l\'Islam politique peut gouverner (opportunité), ou les peuples renversent les régimes corrompus (menace). Quelle politique adopter ?',
    choices:[
      {text:'Soutenir les mouvements islamistes — exporter la révolution', effects:{factions_revolutionaries:15,relations_saudiArabia:-15,relations_usa:-10,legitimacy:10}, log:'Iran soutient les Frères Musulmans en Égypte, les islamistes en Libye. Influence régionale accrue.', type:'neg'},
      {text:'Soutenir discrètement les oppositions — toutes tendances', effects:{legitimacy:5,relations_usa:-5,relations_europe:5}, log:'Iran joue la carte de la démocratie. Message ambigu mais habile.', type:'neu'},
      {text:'Rester neutre — protéger le régime des comparaisons', effects:{stability:10,factions_reformists:-10}, log:'L\'Iran se blinde contre le vent démocratique. Sage à court terme, dangereux à long terme.', type:'pos'},
    ]
  },
  {
    id:'ev_diplo_trump_deal',
    title:'Trump Propose un Deal Surprise',
    icon:'🇺🇸', subtitle:'Un coup de téléphone qui change tout',
    check: ()=> G.year>=2017 && G.year<=2021 && (G.relations.usa||0)>-70 && !G.completedFocuses.includes('ev_diplo_trump_deal'),
    body:'Le président américain — à travers des canaux non officiels — propose une réunion directe avec le dirigeant iranien pour "un deal comme on n\'en a jamais vu". Pas de conditions préalables. Les faucons des deux côtés sont horrifiés. Mais la fenêtre est ouverte.',
    choices:[
      {text:'Accepter — une opportunité historique de normalisation', effects:{relations_usa:30,nuclear_pressure:-20,economy:15,factions_revolutionaries:-30,legitimacy:10}, log:'La réunion secrète a lieu à Oman. Les bases d\'un accord sont posées.', type:'pos'},
      {text:'Refuser — Trump est imprévisible, le deal ne vaut rien', effects:{factions_revolutionaries:20,relations_usa:-5,legitimacy:5}, log:'Iran décline. La méfiance prévaut. L\'occasion est ratée.', type:'neg'},
      {text:'Contre-proposer — oui à des négociations mais via l\'ONU', effects:{relations_usa:10,nuclear_pressure:-10,legitimacy:10}, log:'Iran impose ses conditions. Des discussions s\'engagent timidement.', type:'neu'},
    ]
  },
  {
    id:'ev_diplo_israel_normalization_pressure',
    title:'Les Accords d\'Abraham — L\'Iran Isolé',
    icon:'✡️', subtitle:'Émirats, Bahreïn, Maroc normalisent avec Israël',
    check: ()=> G.year>=2020 && G.year<=2023 && !G.completedFocuses.includes('ev_diplo_israel_normalization_pressure'),
    body:'Les Émirats Arabes Unis, Bahreïn, le Maroc et le Soudan ont normalisé leurs relations avec Israël. L\'axe anti-Iran se consolide. L\'Arabie Saoudite hésite. L\'Iran voit l\'étau se resserrer. Mais l\'ère de "l\'ennemi commun" peut aussi être une opportunité rhétorique.',
    choices:[
      {text:'Accélérer le programme nucléaire — démonstration de force', effects:{nuclear_program:15,nuclear_enrichment:10,nuclear_pressure:20,factions_revolutionaries:15,relations_usa:-15}, log:'Face à l\'isolement, Iran accélère. La bombe comme ultime recours.', type:'neg'},
      {text:'Contre-offensive diplomatique — consolider l\'axe Russie-Chine', effects:{relations_russia:15,relations_china:15,legitimacy:10}, log:'Iran approfondit ses alliances alternatives. L\'Occident n\'est pas le seul monde.', type:'neu'},
      {text:'Chercher la réconciliation avec l\'Arabie Saoudite — diviser l\'axe', effects:{relations_saudiArabia:20,nuclear_pressure:-10,stability:5}, log:'La réconciliation irano-saoudienne surprend tout le monde. L\'axe se fissure.', type:'pos'},
    ]
  },
  {
    id:'ev_diplo_un_security_council',
    title:'Le Conseil de Sécurité — Iran sous les Projecteurs',
    icon:'🌐', subtitle:'New York — le procès du programme nucléaire',
    check: ()=> G.nuclear.program>=50 && G.nuclear.international_pressure>=60 && !G.completedFocuses.includes('ev_diplo_un_security_council'),
    body:'L\'Iran est convoqué devant le Conseil de Sécurité de l\'ONU. L\'ambassadrice américaine brandit des photos satellites de Natanz. Le représentant iranien répond avec des données sur les armes nucléaires israéliennes non déclarées. Le monde regarde.',
    choices:[
      {text:'Défi — brandir la souveraineté et quitter l\'AIEA', effects:{nuclear_enrichment:10,nuclear_pressure:30,factions_revolutionaries:25,relations_usa:-20,relations_europe:-20}, log:'Iran claque la porte. Isolement maximal mais liberté totale.', type:'neg'},
      {text:'Transparence partielle — montrer certaines installations, pas d\'autres', effects:{nuclear_pressure:-15,relations_europe:10,relations_usa:5}, log:'Un geste mesuré. La tension baisse sans vraie concession.', type:'neu'},
      {text:'Demander un traitement équitable — Israël doit aussi déclarer', effects:{legitimacy:15,relations_russia:10,relations_china:10,nuclear_pressure:-5}, log:'L\'argument de la double norme résonne dans les pays du Sud. Score diplomatique.', type:'pos'},
    ]
  },

  // ═══ PERSONNAGES & RÉCITS ═══════════════════════════════════════
  {
    id:'ev_pers_khamenei_letter',
    title:'La Lettre Secrète de Khamenei',
    icon:'📜', subtitle:'Un document intime qui change tout',
    check: ()=> G.currentLeader && G.currentLeader.id==='khamenei' && G.year>=2015 && !G.completedFocuses.includes('ev_pers_khamenei_letter'),
    body:'Des services de renseignement révèlent l\'existence d\'une lettre de Khamenei à son fils Mojtaba : il y reconnaît que "le peuple ne croit plus à la révolution" et que "les IRGC gouvernent plus que nous". La lettre est authentique. Que faire de cette révélation ?',
    choices:[
      {text:'Nier l\'authenticité — désinformation ennemie', effects:{factions_revolutionaries:10,legitimacy:-5,relations_usa:-5,factions_reformists:-10}, log:'Le démenti officiel est peu convaincant. Doutes qui subsistent.', type:'neu'},
      {text:'Utiliser la lettre pour amorcer une réforme interne', effects:{legitimacy:15,factions_reformists:20,factions_revolutionaries:-20,popularity:10}, log:'Moment de vérité institutionnel. La lettre devient acte fondateur d\'une réforme.', type:'pos'},
      {text:'Arrêter ceux qui ont divulgué la lettre', effects:{stability:10,factions_revolutionaries:10,legitimacy:-15,relations_europe:-10}, log:'La répression règle le problème à court terme. La lettre circule quand même.', type:'neg'},
    ]
  },
  {
    id:'ev_pers_irgc_general_defects',
    title:'Le Général qui Trahit — Défection vers Israël',
    icon:'🪖', subtitle:'Un secret militaire perdu',
    check: ()=> G.military>=50 && (G.relations.israel||0)<-30 && G.year>=2010 && !G.completedFocuses.includes('ev_pers_irgc_general_defects'),
    body:'Le général Shapour Roshanzamir, commandant des opérations cyber des IRGC, vient de disparaître. Trois jours plus tard, il réapparaît à Tel Aviv lors d\'une conférence de presse orchestrée par le Mossad. Il détient des plans complets des installations nucléaires.',
    choices:[
      {text:'Exfiltrer ses proches pour les utiliser comme otages', effects:{military:-5,legitimacy:-15,relations_europe:-15,factions_revolutionaries:10,stability:-5}, log:'Opération risquée. Ses enfants sont arrêtés. Tollé international.', type:'neg'},
      {text:'Purger les services secrets — enquête interne massive', effects:{military:-10,stability:-10,factions_revolutionaries:-10,legitimacy:5}, log:'La purge est douloureuse mais nécessaire. Les services se restructurent.', type:'pos'},
      {text:'Minimiser — déclarer que ses informations sont obsolètes', effects:{stability:5,military:-3}, log:'Le discours officiel minimise. La damage est réelle mais limitée publiquement.', type:'neu'},
    ]
  },
  {
    id:'ev_pers_fatwa_novelist',
    title:'La Fatwa contre le Romancier',
    icon:'📖', subtitle:'La littérature comme enjeu politique',
    check: ()=> G.religiosity>=60 && G.path==='aya' && !G.completedFocuses.includes('ev_pers_fatwa_novelist'),
    body:'Un grand romancier iranien — Prix Booker, traduit dans 30 langues — a publié depuis Paris un roman sur "l\'âme vide de la théocratie". Un ayatollah conservateur vient d\'émettre une fatwa pour son exécution. Le monde retient son souffle. Rappel de Rushdie.',
    choices:[
      {text:'Valider la fatwa — la révolution protège ses valeurs', effects:{factions_clergy:20,factions_revolutionaries:15,relations_europe:-30,legitimacy:-15,popularity:-10,relations_usa:-15}, log:'Iran valide la fatwa. Scandale mondial. Rappel des ambassadeurs européens.', type:'neg'},
      {text:'Condamner la fatwa — liberté créatrice dans l\'Islam', effects:{legitimacy:10,relations_europe:20,factions_reformists:20,factions_clergy:-20,factions_revolutionaries:-15}, log:'Acte courageux. L\'ayatollah est marginalisé. L\'Iran montre une autre face.', type:'pos'},
      {text:'Rester neutre — la fatwa est une opinion privée', effects:{stability:5,relations_europe:-5}, log:'L\'ambiguïté ne satisfait personne mais évite l\'escalade.', type:'neu'},
    ]
  },
  {
    id:'ev_pers_woman_athlete',
    title:'L\'Athlète sans Voile — Championne du Monde',
    icon:'🏅', subtitle:'Une Iranienne défie les règles en public',
    check: ()=> G.year>=2010 && !G.completedFocuses.includes('ev_pers_woman_athlete'),
    body:'Elnaz Rekabi, grimpeuse iranienne, a concouru sans voile aux Championnats du Monde à Séoul. Ses photos font le tour du monde. À Téhéran, des femmes manifestent en son honneur. Le gouvernement est pris en étau : punir ou pardonner ?',
    choices:[
      {text:'Arrêter et punir sévèrement — exemple dissuasif', effects:{factions_revolutionaries:15,factions_clergy:15,popularity:-20,legitimacy:-15,relations_europe:-20}, log:'Arrestation médiatisée. Backlash international massif. La jeunesse iranienne est révoltée.', type:'neg'},
      {text:'Fermer les yeux — l\'incident est trop médiatisé pour punir', effects:{factions_reformists:15,popularity:10,factions_clergy:-10,factions_revolutionaries:-5}, log:'L\'impunité de facto ouvre une brèche. D\'autres athlètes osent.', type:'pos'},
      {text:'Poursuivre en justice discrètement — réduire la visibilité', effects:{factions_revolutionaries:5,factions_reformists:-10,relations_europe:-10}, log:'Procédure judiciaire discrète. Condamnation symbolique. La pression internationale reste.', type:'neu'},
    ]
  },
  {
    id:'ev_pers_musician_exile',
    title:'Mohammad Reza Shajarian — La Voix de l\'Iran',
    icon:'🎶', subtitle:'Le plus grand chanteur iranien vivant prend position',
    check: ()=> G.year>=2009 && G.year<=2013 && !G.completedFocuses.includes('ev_pers_musician_exile'),
    body:'Mohammad Reza Shajarian, maître du chant classique persan, a refusé que la radio d\'État diffuse sa musique "tant que le peuple est opprimé". Sa voix est l\'âme de l\'Iran. Son geste de résistance silencieux est plus puissant que mille discours.',
    choices:[
      {text:'Censurer et bannir sa musique officiellement', effects:{factions_revolutionaries:10,factions_clergy:10,popularity:-15,legitimacy:-10,relations_europe:-10}, log:'La censure transforme Shajarian en martyr culturel. Sa musique se répand clandestinement.', type:'neg'},
      {text:'L\'ignorer — ne pas lui donner de tribune', effects:{stability:3,popularity:-5}, log:'Le silence officiel est inconfortable mais limite l\'escalade.', type:'neu'},
      {text:'Dialogue — inviter Shajarian à rencontrer le dirigeant', effects:{legitimacy:15,popularity:15,factions_reformists:20,factions_revolutionaries:-10}, log:'La rencontre est historique. La musique reprend sur les ondes. Réconciliation culturelle.', type:'pos'},
    ]
  },

  // ═══ CRISES INTERNES PROFONDES ══════════════════════════════════
  {
    id:'ev_crisis_ethnic_kurds',
    title:'Le Kurdistan Iranien — Vers l\'Autonomie ?',
    icon:'🏔️', subtitle:'La minorité kurde exige ses droits',
    check: ()=> G.year>=1985 && G.stability<55 && !G.completedFocuses.includes('ev_crisis_ethnic_kurds'),
    body:'Les Kurdes iraniens — 10% de la population — manifestent à Sanandaj, Mahabad, Kermanshah pour l\'enseignement en kurde, des gouverneurs élus, et une autonomie culturelle. L\'armée est en alerte. La Turquie et l\'Irak regardent avec anxiété.',
    choices:[
      {text:'Autonomie culturelle — enseignement kurde, gouverneurs locaux', effects:{stability:10,legitimacy:15,factions_nationalists:-10,popularity:10}, log:'L\'autonomie culturelle désarme la contestation. L\'unité nationale résiste.', type:'pos'},
      {text:'Répression militaire — l\'intégrité territoriale n\'est pas négociable', effects:{military:5,stability:-10,legitimacy:-10,relations_europe:-15,popularity:-10}, log:'La répression est efficace à court terme mais crée des rancœurs durables.', type:'neg'},
      {text:'Négociations discrètes — sans reconnaissance officielle', effects:{stability:5,legitimacy:5}, log:'Un compromis fragile est trouvé dans l\'ombre. La paix est relative.', type:'neu'},
    ]
  },
  {
    id:'ev_crisis_ahvaz_arab',
    title:'Soulèvement à Ahvaz — Les Arabes du Khuzestan',
    icon:'⚓', subtitle:'La province pétrolière se soulève',
    check: ()=> G.economy<40 && G.year>=1990 && !G.completedFocuses.includes('ev_crisis_ahvaz_arab'),
    body:'Le Khuzestan — province arabe qui produit 80% du pétrole iranien — est en ébullition. Chômage à 40%, eau polluée, discrimination. Des attaques contre des installations pétrolières. Des séparatistes arabes reçoivent de l\'aide de Riyad.',
    choices:[
      {text:'Plan de développement massif du Khuzestan — 20 milliards investis', effects:{economy:-15,stability:15,popularity:10,relations_saudiArabia:-5}, log:'L\'investissement massif change la donne. Le chômage baisse. La tension retombe.', type:'pos'},
      {text:'Opération militaire — éradiquer les séparatistes', effects:{military:5,stability:-10,legitimacy:-10,relations_saudiArabia:-10,economy:-5}, log:'La répression militaire règle le problème violemment. La rancœur dure des décennies.', type:'neg'},
      {text:'Dialogue et autonomie administrative', effects:{stability:5,legitimacy:10,factions_nationalists:-10}, log:'Une solution politique fragile mais viable est trouvée.', type:'neu'},
    ]
  },
  {
    id:'ev_crisis_clergy_dissent',
    title:'La Fronde des Grands Ayatollahs',
    icon:'☪️', subtitle:'Qom se retourne contre Téhéran',
    check: ()=> (G.path==='aya'||G.path==='paydari') && G.factions && G.factions.clergy<40 && !G.completedFocuses.includes('ev_crisis_clergy_dissent'),
    body:'Trois Grands Ayatollahs de Qom ont signé une fatwa condamnant l\'exercice du pouvoir temporel par les clercs. "La religion se corrompt au contact du pouvoir." C\'est une bombe théologique. Si Qom se retourne, la légitimité du régime s\'effondre.',
    choices:[
      {text:'Arrêter les ayatollahs dissidents — même s\'ils sont des marjas', effects:{factions_clergy:-20,stability:10,factions_revolutionaries:15,legitimacy:-20,relations_europe:-15}, log:'Arrestation de marjas — scandale sans précédent. L\'islam chiite mondial est choqué.', type:'neg'},
      {text:'Débat théologique public — répondre sur le fond', effects:{legitimacy:15,factions_clergy:10,factions_reformists:10,religiosity:-5}, log:'Iran choisit la confrontation intellectuelle. Le régime défend sa légitimité religieuse.', type:'pos'},
      {text:'Faire pression discrètement — sans arrestations visibles', effects:{factions_clergy:-5,stability:5,legitimacy:-5}, log:'La pression dans l\'ombre fonctionne partiellement. Les ayatollahs se taisent.', type:'neu'},
    ]
  },

,
  {
    id:'ev_atmos_nowruz_crisis',
    title:'Nowruz sous les Sanctions — Fête Amère',
    icon:'🌸', subtitle:'Le Nouvel An Iranien dans la tourmente',
    check: ()=> G.nuclear.sanctions && G.month===3 && G.year>=1983 && !G.completedFocuses.includes('ev_atmos_nowruz_crisis'),
    body:'Le 21 mars — Nowruz, le Nouvel An perse, symbole de renouveau. Mais cette année, les étals du bazar sont à moitié vides. Les familles comptent leurs rials. Les enfants reçoivent moins que l\'an dernier. La fête existe encore — mais elle sonne creux. Le gouvernement doit agir.',
    choices:[
      {text:'Subventions d\'urgence — prix du pain et riz bloqués', effects:{economy:-5,popularity:15,inflation:5}, log:'Les subventions maintiennent la paix sociale pendant la fête. Coûteux mais nécessaire.', type:'pos'},
      {text:'Discours patriotique — Nowruz comme acte de résistance', effects:{factions_revolutionaries:10,popularity:5,legitimacy:5}, log:'Le gouvernement instrumentalise la fête. La propagande fonctionne partiellement.', type:'neu'},
      {text:'Ne rien faire — le peuple doit comprendre le contexte', effects:{popularity:-10,stability:-5}, log:'L\'indifférence du gouvernement est ressentie comme une trahison.', type:'neg'},
    ]
  },
  {
    id:'ev_atmos_tehran_smog',
    title:'Téhéran Irrespirable — La Crise Environnementale',
    icon:'🌫️', subtitle:'La capitale suffoque',
    check: ()=> G.year>=1990 && G.economy>40 && !G.completedFocuses.includes('ev_atmos_tehran_smog'),
    body:'Les écoles ferment. Les hôpitaux sont débordés. Les montagnes enneigées qui entourent Téhéran ont disparu dans un voile de pollution marron. 14 millions d\'habitants respirent du poison. C\'est une catastrophe sanitaire et politique.',
    choices:[
      {text:'Plan d\'urgence — voitures impaires/paires, fermetures d\'usines', effects:{popularity:5,economy:-5,stability:5}, log:'Mesures d\'urgence. La pollution baisse temporairement.', type:'neu'},
      {text:'Investir dans les transports en commun et l\'électrification', effects:{economy:-10,popularity:10,legitimacy:10}, log:'Plan ambitieux à long terme. La population apprécie l\'engagement.', type:'pos'},
      {text:'Nier le problème — blâmer les pays voisins', effects:{legitimacy:-10,popularity:-8,relations_europe:-5}, log:'Le déni est coûteux politiquement. La catastrophe continue.', type:'neg'},
    ]
  },
  {
    id:'ev_atmos_brain_drain_wave',
    title:'La Vague d\'Émigration — L\'Iran Se Vide',
    icon:'✈️', subtitle:'Une génération choisit l\'exil',
    check: ()=> (G.economy<40 || (G.nuclear.sanctions && G.sanctionTurns>12)) && G.year>=1990 && !G.completedFocuses.includes('ev_atmos_brain_drain_wave'),
    body:'En un an, 250 000 Iraniens — médecins, ingénieurs, artistes — ont demandé un visa pour le Canada, l\'Allemagne, ou la Turquie. Les aéroports de Téhéran ressemblent à des salles de deuil. Ceux qui partent pleurent ceux qui restent.',
    choices:[
      {text:'Programme de retour attractif — triple le salaire des experts', effects:{economy:-8,unemployment:-3,legitimacy:5}, log:'Quelques centaines acceptent de revenir. La saignée ralentit légèrement.', type:'pos'},
      {text:'Restreindre les départs — visa de sortie obligatoire', effects:{stability:-10,legitimacy:-15,relations_europe:-20,popularity:-15,factions_reformists:-20}, log:'L\'Iran devient une prison. La pression internationale est immense.', type:'neg'},
      {text:'Accepter la réalité — les remises de la diaspora aident l\'économie', effects:{economy:5,popularity:-5}, log:'Un pragmatisme douloureux. L\'exode continue mais les transferts d\'argent arrivent.', type:'neu'},
    ]
  },
  {
    id:'ev_atmos_earthquake_tabriz',
    title:'Séisme de Tabriz — Urgence Nationale',
    icon:'🏚️', subtitle:'La ville azérie s\'effondre',
    check: ()=> G.year>=1990 && !G.completedFocuses.includes('ev_atmos_earthquake_tabriz') && G.completedFocuses.includes('ev_eco_earthquake'),
    body:'Un séisme de magnitude 6.5 frappe la région de Tabriz. 8 000 morts. Des quartiers entiers rasés. La minorité azérie du nord-ouest est particulièrement touchée. Des questions sur la qualité de construction surgissent — corruption, normes ignorées.',
    choices:[
      {text:'Mobilisation nationale complète — armée, IRGC, volontaires', effects:{stability:5,popularity:10,factions_revolutionaries:5,economy:-5}, log:'La réponse est exemplaire. L\'unité nationale dans la catastrophe.', type:'pos'},
      {text:'Enquête sur la corruption dans la construction', effects:{legitimacy:10,stability:-5,factions_clergy:-5,factions_bazaaris:-10}, log:'L\'enquête révèle des malversations. Des têtes tombent. La justice est rendue.', type:'pos'},
      {text:'Minimiser — gérer discrètement pour éviter l\'embarras', effects:{popularity:-10,legitimacy:-10,factions_nationalists:-10}, log:'La gestion opaque est dénoncée. La minorité azérie se sent abandonnée.', type:'neg'},
    ]
  },
  {
    id:'ev_atmos_artists_arrested',
    title:'Les Artistes Emprisonnés — La Culture sous les Verrous',
    icon:'🎭', subtitle:'Réalisateurs, musiciens, poètes arrêtés',
    check: ()=> G.religiosity>=55 && G.year>=1985 && !G.completedFocuses.includes('ev_atmos_artists_arrested'),
    body:'Le réalisateur le plus célèbre d\'Iran est arrêté pour "diffusion de contenu contre-révolutionnaire". Une compositrice primée à Cannes est interdite de voyager. Un poète de 70 ans attend en prison depuis 8 mois sans inculpation. L\'UNESCO proteste.',
    choices:[
      {text:'Libérer les artistes — le soft power culturel est précieux', effects:{legitimacy:10,relations_europe:15,factions_reformists:15,factions_revolutionaries:-10,popularity:10}, log:'Libération sous pression internationale. L\'Iran retrouve une voix culturelle.', type:'pos'},
      {text:'Maintenir les arrestations — la révolution protège ses valeurs', effects:{factions_revolutionaries:15,factions_clergy:10,legitimacy:-10,relations_europe:-20,popularity:-10}, log:'La répression culturelle continue. L\'exode des artistes s\'accélère.', type:'neg'},
      {text:'Procès équitable — la justice suit son cours', effects:{legitimacy:5,stability:5}, log:'Un compromis fragile. Le procès se termine par des condamnations légères.', type:'neu'},
    ]
  },
  {
    id:'ev_atmos_internet_shutdown',
    title:'Coupure d\'Internet — Contrôle vs Économie',
    icon:'🌐', subtitle:'Le gouvernement coupe les communications',
    check: ()=> G.year>=2009 && G.stability<55 && !G.completedFocuses.includes('ev_atmos_internet_shutdown'),
    body:'Des manifestations se propagent via Telegram et Instagram. Le gouvernement a coupé internet en 2019, 2022 — et menace de le refaire. Les techniciens prévoient qu\'une coupure de 2 semaines coûterait 1 milliard de dollars à l\'économie.',
    choices:[
      {text:'Couper internet — contrôler la narrative', effects:{stability:10,factions_revolutionaries:10,economy:-8,legitimacy:-10,factions_reformists:-15,relations_europe:-10}, log:'Internet coupé. Les manifestations ralentissent. L\'économie saigne.', type:'neg'},
      {text:'Ralentir sans couper — throttling sélectif', effects:{stability:5,economy:-3,factions_reformists:-8}, log:'Le throttling est moins brutal mais moins efficace. Un compromis.', type:'neu'},
      {text:'Laisser internet ouvert — dialoguer avec les manifestants', effects:{legitimacy:15,popularity:10,stability:-10,factions_revolutionaries:-15}, log:'Le dialogue s\'engage. Risqué politiquement mais civiquement courageux.', type:'pos'},
    ]
  },
  {
    id:'ev_atmos_water_crisis',
    title:'La Crise de l\'Eau — L\'Iran Assèche',
    icon:'💧', subtitle:'Les rivières disparaissent, les villes se vident',
    check: ()=> G.year>=2005 && !G.completedFocuses.includes('ev_atmos_water_crisis'),
    body:'Le lac Urmia a perdu 80% de son volume. Le Zayandeh Roud est sec depuis des années. Des villages entiers du Khuzestan sont abandonnés. Des millions d\'agriculteurs migrent vers les villes déjà surpeuplées. La crise de l\'eau menace la stabilité des régions périphériques.',
    choices:[
      {text:'Grand plan hydraulique — barrages, dessalement, irrigation moderne', effects:{economy:-15,legitimacy:15,stability:10,popularity:10}, log:'Plan massif. Coûteux mais indispensable. Les ingénieurs au travail.', type:'pos'},
      {text:'Compenser les agriculteurs — indemnités de délocalisation', effects:{economy:-8,popularity:10,stability:5,unemployment:3}, log:'Les agriculteurs reçoivent des indemnités. Le problème de fond reste entier.', type:'neu'},
      {text:'Blâmer les sécheresses et les sanctions — éviter la responsabilité', effects:{legitimacy:-10,popularity:-5}, log:'Le déni aggrave la méfiance des populations périphériques.', type:'neg'},
    ]
  },
  {
    id:'ev_atmos_religion_youth',
    title:'La Jeunesse Iranienne Se Détourne de l\'Islam',
    icon:'📿', subtitle:'60% des moins de 35 ans ne pratiquent plus',
    check: ()=> G.year>=2010 && G.religiosity<50 && !G.completedFocuses.includes('ev_atmos_religion_youth'),
    body:'Les sondages internes — jamais publiés — montrent que 60% des Iraniens de moins de 35 ans ne font plus le Ramadan, ne prient plus, et ne se considèrent plus musulmans pratiquants. La République Islamique gouverne un peuple qui ne croit plus à sa raison d\'être.',
    choices:[
      {text:'Réprimer — renforcer le contrôle religieux dans les universités', effects:{religiosity:10,factions_clergy:15,factions_revolutionaries:10,popularity:-20,factions_reformists:-20,legitimacy:-10}, log:'La répression religieuse crée des athées plus radicaux. Contre-productif.', type:'neg'},
      {text:'Réformer l\'Islam officiel — un islam plus personnel et moins politique', effects:{religiosity:-5,popularity:15,legitimacy:10,factions_clergy:-15}, log:'Un islam plus humain. La jeunesse réapprend à valoriser la spiritualité sans la politique.', type:'pos'},
      {text:'Ignorer — le régime peut gouverner sans croyants sincères', effects:{stability:5,legitimacy:-5}, log:'Le régime se sécularise de facto. Khomeini se retournerait dans sa tombe.', type:'neu'},
    ]
  },

  // ═══ DIPLOMATIQUES & GÉOPOLITIQUES ══════════════════════════════
  {
    id:'ev_diplo_arab_spring_opportunity',
    title:'Le Printemps Arabe — L\'Iran aux Portes',
    icon:'🌍', subtitle:'Les dictatures tombent — quelle leçon ?',
    check: ()=> G.year>=2011 && G.year<=2013 && !G.completedFocuses.includes('ev_diplo_arab_spring_opportunity'),
    body:'Ben Ali, Moubarak, Kadhafi — les régimes arabes tombent comme des dominos. L\'Iran observe. Téhéran voit deux lectures : l\'Islam politique peut gouverner (opportunité), ou les peuples renversent les régimes corrompus (menace). Quelle politique adopter ?',
    choices:[
      {text:'Soutenir les mouvements islamistes — exporter la révolution', effects:{factions_revolutionaries:15,relations_saudiArabia:-15,relations_usa:-10,legitimacy:10}, log:'Iran soutient les Frères Musulmans en Égypte, les islamistes en Libye. Influence régionale accrue.', type:'neg'},
      {text:'Soutenir discrètement les oppositions — toutes tendances', effects:{legitimacy:5,relations_usa:-5,relations_europe:5}, log:'Iran joue la carte de la démocratie. Message ambigu mais habile.', type:'neu'},
      {text:'Rester neutre — protéger le régime des comparaisons', effects:{stability:10,factions_reformists:-10}, log:'L\'Iran se blinde contre le vent démocratique. Sage à court terme, dangereux à long terme.', type:'pos'},
    ]
  },
  {
    id:'ev_diplo_trump_deal',
    title:'Trump Propose un Deal Surprise',
    icon:'🇺🇸', subtitle:'Un coup de téléphone qui change tout',
    check: ()=> G.year>=2017 && G.year<=2021 && (G.relations.usa||0)>-70 && !G.completedFocuses.includes('ev_diplo_trump_deal'),
    body:'Le président américain — à travers des canaux non officiels — propose une réunion directe avec le dirigeant iranien pour "un deal comme on n\'en a jamais vu". Pas de conditions préalables. Les faucons des deux côtés sont horrifiés. Mais la fenêtre est ouverte.',
    choices:[
      {text:'Accepter — une opportunité historique de normalisation', effects:{relations_usa:30,nuclear_pressure:-20,economy:15,factions_revolutionaries:-30,legitimacy:10}, log:'La réunion secrète a lieu à Oman. Les bases d\'un accord sont posées.', type:'pos'},
      {text:'Refuser — Trump est imprévisible, le deal ne vaut rien', effects:{factions_revolutionaries:20,relations_usa:-5,legitimacy:5}, log:'Iran décline. La méfiance prévaut. L\'occasion est ratée.', type:'neg'},
      {text:'Contre-proposer — oui à des négociations mais via l\'ONU', effects:{relations_usa:10,nuclear_pressure:-10,legitimacy:10}, log:'Iran impose ses conditions. Des discussions s\'engagent timidement.', type:'neu'},
    ]
  },
  {
    id:'ev_diplo_israel_normalization_pressure',
    title:'Les Accords d\'Abraham — L\'Iran Isolé',
    icon:'✡️', subtitle:'Émirats, Bahreïn, Maroc normalisent avec Israël',
    check: ()=> G.year>=2020 && G.year<=2023 && !G.completedFocuses.includes('ev_diplo_israel_normalization_pressure'),
    body:'Les Émirats Arabes Unis, Bahreïn, le Maroc et le Soudan ont normalisé leurs relations avec Israël. L\'axe anti-Iran se consolide. L\'Arabie Saoudite hésite. L\'Iran voit l\'étau se resserrer. Mais l\'ère de "l\'ennemi commun" peut aussi être une opportunité rhétorique.',
    choices:[
      {text:'Accélérer le programme nucléaire — démonstration de force', effects:{nuclear_program:15,nuclear_enrichment:10,nuclear_pressure:20,factions_revolutionaries:15,relations_usa:-15}, log:'Face à l\'isolement, Iran accélère. La bombe comme ultime recours.', type:'neg'},
      {text:'Contre-offensive diplomatique — consolider l\'axe Russie-Chine', effects:{relations_russia:15,relations_china:15,legitimacy:10}, log:'Iran approfondit ses alliances alternatives. L\'Occident n\'est pas le seul monde.', type:'neu'},
      {text:'Chercher la réconciliation avec l\'Arabie Saoudite — diviser l\'axe', effects:{relations_saudiArabia:20,nuclear_pressure:-10,stability:5}, log:'La réconciliation irano-saoudienne surprend tout le monde. L\'axe se fissure.', type:'pos'},
    ]
  },
  {
    id:'ev_diplo_un_security_council',
    title:'Le Conseil de Sécurité — Iran sous les Projecteurs',
    icon:'🌐', subtitle:'New York — le procès du programme nucléaire',
    check: ()=> G.nuclear.program>=50 && G.nuclear.international_pressure>=60 && !G.completedFocuses.includes('ev_diplo_un_security_council'),
    body:'L\'Iran est convoqué devant le Conseil de Sécurité de l\'ONU. L\'ambassadrice américaine brandit des photos satellites de Natanz. Le représentant iranien répond avec des données sur les armes nucléaires israéliennes non déclarées. Le monde regarde.',
    choices:[
      {text:'Défi — brandir la souveraineté et quitter l\'AIEA', effects:{nuclear_enrichment:10,nuclear_pressure:30,factions_revolutionaries:25,relations_usa:-20,relations_europe:-20}, log:'Iran claque la porte. Isolement maximal mais liberté totale.', type:'neg'},
      {text:'Transparence partielle — montrer certaines installations, pas d\'autres', effects:{nuclear_pressure:-15,relations_europe:10,relations_usa:5}, log:'Un geste mesuré. La tension baisse sans vraie concession.', type:'neu'},
      {text:'Demander un traitement équitable — Israël doit aussi déclarer', effects:{legitimacy:15,relations_russia:10,relations_china:10,nuclear_pressure:-5}, log:'L\'argument de la double norme résonne dans les pays du Sud. Score diplomatique.', type:'pos'},
    ]
  },

  // ═══ PERSONNAGES & RÉCITS ═══════════════════════════════════════
  {
    id:'ev_pers_khamenei_letter',
    title:'La Lettre Secrète de Khamenei',
    icon:'📜', subtitle:'Un document intime qui change tout',
    check: ()=> G.currentLeader && G.currentLeader.id==='khamenei' && G.year>=2015 && !G.completedFocuses.includes('ev_pers_khamenei_letter'),
    body:'Des services de renseignement révèlent l\'existence d\'une lettre de Khamenei à son fils Mojtaba : il y reconnaît que "le peuple ne croit plus à la révolution" et que "les IRGC gouvernent plus que nous". La lettre est authentique. Que faire de cette révélation ?',
    choices:[
      {text:'Nier l\'authenticité — désinformation ennemie', effects:{factions_revolutionaries:10,legitimacy:-5,relations_usa:-5,factions_reformists:-10}, log:'Le démenti officiel est peu convaincant. Doutes qui subsistent.', type:'neu'},
      {text:'Utiliser la lettre pour amorcer une réforme interne', effects:{legitimacy:15,factions_reformists:20,factions_revolutionaries:-20,popularity:10}, log:'Moment de vérité institutionnel. La lettre devient acte fondateur d\'une réforme.', type:'pos'},
      {text:'Arrêter ceux qui ont divulgué la lettre', effects:{stability:10,factions_revolutionaries:10,legitimacy:-15,relations_europe:-10}, log:'La répression règle le problème à court terme. La lettre circule quand même.', type:'neg'},
    ]
  },
  {
    id:'ev_pers_irgc_general_defects',
    title:'Le Général qui Trahit — Défection vers Israël',
    icon:'🪖', subtitle:'Un secret militaire perdu',
    check: ()=> G.military>=50 && (G.relations.israel||0)<-30 && G.year>=2010 && !G.completedFocuses.includes('ev_pers_irgc_general_defects'),
    body:'Le général Shapour Roshanzamir, commandant des opérations cyber des IRGC, vient de disparaître. Trois jours plus tard, il réapparaît à Tel Aviv lors d\'une conférence de presse orchestrée par le Mossad. Il détient des plans complets des installations nucléaires.',
    choices:[
      {text:'Exfiltrer ses proches pour les utiliser comme otages', effects:{military:-5,legitimacy:-15,relations_europe:-15,factions_revolutionaries:10,stability:-5}, log:'Opération risquée. Ses enfants sont arrêtés. Tollé international.', type:'neg'},
      {text:'Purger les services secrets — enquête interne massive', effects:{military:-10,stability:-10,factions_revolutionaries:-10,legitimacy:5}, log:'La purge est douloureuse mais nécessaire. Les services se restructurent.', type:'pos'},
      {text:'Minimiser — déclarer que ses informations sont obsolètes', effects:{stability:5,military:-3}, log:'Le discours officiel minimise. La damage est réelle mais limitée publiquement.', type:'neu'},
    ]
  },
  {
    id:'ev_pers_fatwa_novelist',
    title:'La Fatwa contre le Romancier',
    icon:'📖', subtitle:'La littérature comme enjeu politique',
    check: ()=> G.religiosity>=60 && G.path==='aya' && !G.completedFocuses.includes('ev_pers_fatwa_novelist'),
    body:'Un grand romancier iranien — Prix Booker, traduit dans 30 langues — a publié depuis Paris un roman sur "l\'âme vide de la théocratie". Un ayatollah conservateur vient d\'émettre une fatwa pour son exécution. Le monde retient son souffle. Rappel de Rushdie.',
    choices:[
      {text:'Valider la fatwa — la révolution protège ses valeurs', effects:{factions_clergy:20,factions_revolutionaries:15,relations_europe:-30,legitimacy:-15,popularity:-10,relations_usa:-15}, log:'Iran valide la fatwa. Scandale mondial. Rappel des ambassadeurs européens.', type:'neg'},
      {text:'Condamner la fatwa — liberté créatrice dans l\'Islam', effects:{legitimacy:10,relations_europe:20,factions_reformists:20,factions_clergy:-20,factions_revolutionaries:-15}, log:'Acte courageux. L\'ayatollah est marginalisé. L\'Iran montre une autre face.', type:'pos'},
      {text:'Rester neutre — la fatwa est une opinion privée', effects:{stability:5,relations_europe:-5}, log:'L\'ambiguïté ne satisfait personne mais évite l\'escalade.', type:'neu'},
    ]
  },
  {
    id:'ev_pers_woman_athlete',
    title:'L\'Athlète sans Voile — Championne du Monde',
    icon:'🏅', subtitle:'Une Iranienne défie les règles en public',
    check: ()=> G.year>=2010 && !G.completedFocuses.includes('ev_pers_woman_athlete'),
    body:'Elnaz Rekabi, grimpeuse iranienne, a concouru sans voile aux Championnats du Monde à Séoul. Ses photos font le tour du monde. À Téhéran, des femmes manifestent en son honneur. Le gouvernement est pris en étau : punir ou pardonner ?',
    choices:[
      {text:'Arrêter et punir sévèrement — exemple dissuasif', effects:{factions_revolutionaries:15,factions_clergy:15,popularity:-20,legitimacy:-15,relations_europe:-20}, log:'Arrestation médiatisée. Backlash international massif. La jeunesse iranienne est révoltée.', type:'neg'},
      {text:'Fermer les yeux — l\'incident est trop médiatisé pour punir', effects:{factions_reformists:15,popularity:10,factions_clergy:-10,factions_revolutionaries:-5}, log:'L\'impunité de facto ouvre une brèche. D\'autres athlètes osent.', type:'pos'},
      {text:'Poursuivre en justice discrètement — réduire la visibilité', effects:{factions_revolutionaries:5,factions_reformists:-10,relations_europe:-10}, log:'Procédure judiciaire discrète. Condamnation symbolique. La pression internationale reste.', type:'neu'},
    ]
  },
  {
    id:'ev_pers_musician_exile',
    title:'Mohammad Reza Shajarian — La Voix de l\'Iran',
    icon:'🎶', subtitle:'Le plus grand chanteur iranien vivant prend position',
    check: ()=> G.year>=2009 && G.year<=2013 && !G.completedFocuses.includes('ev_pers_musician_exile'),
    body:'Mohammad Reza Shajarian, maître du chant classique persan, a refusé que la radio d\'État diffuse sa musique "tant que le peuple est opprimé". Sa voix est l\'âme de l\'Iran. Son geste de résistance silencieux est plus puissant que mille discours.',
    choices:[
      {text:'Censurer et bannir sa musique officiellement', effects:{factions_revolutionaries:10,factions_clergy:10,popularity:-15,legitimacy:-10,relations_europe:-10}, log:'La censure transforme Shajarian en martyr culturel. Sa musique se répand clandestinement.', type:'neg'},
      {text:'L\'ignorer — ne pas lui donner de tribune', effects:{stability:3,popularity:-5}, log:'Le silence officiel est inconfortable mais limite l\'escalade.', type:'neu'},
      {text:'Dialogue — inviter Shajarian à rencontrer le dirigeant', effects:{legitimacy:15,popularity:15,factions_reformists:20,factions_revolutionaries:-10}, log:'La rencontre est historique. La musique reprend sur les ondes. Réconciliation culturelle.', type:'pos'},
    ]
  },

  // ═══ CRISES INTERNES PROFONDES ══════════════════════════════════
  {
    id:'ev_crisis_ethnic_kurds',
    title:'Le Kurdistan Iranien — Vers l\'Autonomie ?',
    icon:'🏔️', subtitle:'La minorité kurde exige ses droits',
    check: ()=> G.year>=1985 && G.stability<55 && !G.completedFocuses.includes('ev_crisis_ethnic_kurds'),
    body:'Les Kurdes iraniens — 10% de la population — manifestent à Sanandaj, Mahabad, Kermanshah pour l\'enseignement en kurde, des gouverneurs élus, et une autonomie culturelle. L\'armée est en alerte. La Turquie et l\'Irak regardent avec anxiété.',
    choices:[
      {text:'Autonomie culturelle — enseignement kurde, gouverneurs locaux', effects:{stability:10,legitimacy:15,factions_nationalists:-10,popularity:10}, log:'L\'autonomie culturelle désarme la contestation. L\'unité nationale résiste.', type:'pos'},
      {text:'Répression militaire — l\'intégrité territoriale n\'est pas négociable', effects:{military:5,stability:-10,legitimacy:-10,relations_europe:-15,popularity:-10}, log:'La répression est efficace à court terme mais crée des rancœurs durables.', type:'neg'},
      {text:'Négociations discrètes — sans reconnaissance officielle', effects:{stability:5,legitimacy:5}, log:'Un compromis fragile est trouvé dans l\'ombre. La paix est relative.', type:'neu'},
    ]
  },
  {
    id:'ev_crisis_ahvaz_arab',
    title:'Soulèvement à Ahvaz — Les Arabes du Khuzestan',
    icon:'⚓', subtitle:'La province pétrolière se soulève',
    check: ()=> G.economy<40 && G.year>=1990 && !G.completedFocuses.includes('ev_crisis_ahvaz_arab'),
    body:'Le Khuzestan — province arabe qui produit 80% du pétrole iranien — est en ébullition. Chômage à 40%, eau polluée, discrimination. Des attaques contre des installations pétrolières. Des séparatistes arabes reçoivent de l\'aide de Riyad.',
    choices:[
      {text:'Plan de développement massif du Khuzestan — 20 milliards investis', effects:{economy:-15,stability:15,popularity:10,relations_saudiArabia:-5}, log:'L\'investissement massif change la donne. Le chômage baisse. La tension retombe.', type:'pos'},
      {text:'Opération militaire — éradiquer les séparatistes', effects:{military:5,stability:-10,legitimacy:-10,relations_saudiArabia:-10,economy:-5}, log:'La répression militaire règle le problème violemment. La rancœur dure des décennies.', type:'neg'},
      {text:'Dialogue et autonomie administrative', effects:{stability:5,legitimacy:10,factions_nationalists:-10}, log:'Une solution politique fragile mais viable est trouvée.', type:'neu'},
    ]
  },
  {
    id:'ev_crisis_clergy_dissent',
    title:'La Fronde des Grands Ayatollahs',
    icon:'☪️', subtitle:'Qom se retourne contre Téhéran',
    check: ()=> (G.path==='aya'||G.path==='paydari') && G.factions && G.factions.clergy<40 && !G.completedFocuses.includes('ev_crisis_clergy_dissent'),
    body:'Trois Grands Ayatollahs de Qom ont signé une fatwa condamnant l\'exercice du pouvoir temporel par les clercs. "La religion se corrompt au contact du pouvoir." C\'est une bombe théologique. Si Qom se retourne, la légitimité du régime s\'effondre.',
    choices:[
      {text:'Arrêter les ayatollahs dissidents — même s\'ils sont des marjas', effects:{factions_clergy:-20,stability:10,factions_revolutionaries:15,legitimacy:-20,relations_europe:-15}, log:'Arrestation de marjas — scandale sans précédent. L\'islam chiite mondial est choqué.', type:'neg'},
      {text:'Débat théologique public — répondre sur le fond', effects:{legitimacy:15,factions_clergy:10,factions_reformists:10,religiosity:-5}, log:'Iran choisit la confrontation intellectuelle. Le régime défend sa légitimité religieuse.', type:'pos'},
      {text:'Faire pression discrètement — sans arrestations visibles', effects:{factions_clergy:-5,stability:5,legitimacy:-5}, log:'La pression dans l\'ombre fonctionne partiellement. Les ayatollahs se taisent.', type:'neu'},
    ]
  },

,
  {
    id:'ev_empire_world_reaction',
    title:"Le Monde Face à l'Empire Perse",
    icon:'🌍', subtitle:'Les superpuissances choisissent leur camp',
    check: ()=> G.path==='empire' && G.completedFocuses.includes('empire_proclamation') && !G.completedFocuses.includes('ev_empire_world_reaction'),
    body:"La proclamation de l'Empire de Pars à Persépolis a l'effet d'une bombe géopolitique. USA partagés, Moscou tempête, Pékin silencieusement intéressé. L'ONU demande une session d'urgence.",
    choices:[
      {text:"Rassurer l'Occident — l'empire sera pro-occidental", effects:{relations_usa:15,relations_europe:15,factions_nationalists:-10,legitimacy:10}, log:"L'empire accepte l'encadrement occidental. Les tensions se réduisent.", type:'pos'},
      {text:'Jouer la Chine contre les USA', effects:{relations_china:20,relations_russia:10,relations_usa:-10,economy:10,legitimacy:15}, log:"L'empire tisse ses propres alliances. La multipolarité est notre force.", type:'neu'},
      {text:"Défi total — l'empire ne doit de comptes à personne", effects:{factions_nationalists:30,legitimacy:20,relations_usa:-20,relations_europe:-15,nuclear_pressure:15,stability:-10}, log:"Posture souveraniste absolue. Le monde s'adapte ou s'oppose.", type:'neg'},
    ]
  },
  {
    id:'ev_empire_pashtun_resistance',
    title:'La Résistance Pachtoune',
    icon:'⛰️', subtitle:'Le Khorasan ne se rend pas facilement',
    check: ()=> G.completedFocuses.includes('empire_conquer_afghanistan') && !G.completedFocuses.includes('ev_empire_pashtun_resistance'),
    body:"Les Pachtouns résistent à la réintégration. Guérillas dans les montagnes, attentats à Kaboul. Les Tadjiks et Hazaras iranisés coopèrent ; les Pachtouns combattent. Le Pakistan s'inquiète.",
    choices:[
      {text:'Répression militaire — pacification totale', effects:{military:-10,stability:-10,factions_nationalists:15,relations_usa:-15,economy:-5}, log:"Pacification coûteuse. La résistance s'étire dans le temps.", type:'neg'},
      {text:'Autonomie pachtoune — gouverneurs locaux élus', effects:{stability:10,legitimacy:10,factions_nationalists:-5,economy:-5}, log:'Compromis qui réduit la résistance. La pacification est longue mais réelle.', type:'pos'},
      {text:'Influence indirecte sans administration directe', effects:{stability:5,factions_nationalists:-10,economy:5}, log:'Présence indirecte — moins coûteuse mais moins solide.', type:'neu'},
    ]
  },
  {
    id:'ev_empire_usa_ultimatum',
    title:"L'Ultimatum Américain",
    icon:'🇺🇸', subtitle:'Washington exige un arrêt des conquêtes',
    check: ()=> G.path==='empire' && (G.completedFocuses.includes('empire_conquer_iraq')||G.completedFocuses.includes('empire_conquer_afghanistan')) && (G.relations.usa||0)<-20 && !G.completedFocuses.includes('ev_empire_usa_ultimatum'),
    body:'"Retraite immédiate des territoires conquis ou sanctions maximales et présence militaire américaine renforcée dans la région." L\'empire doit choisir.',
    choices:[
      {text:"Refuser — l'empire ne recule pas devant les menaces", effects:{nuclear_pressure:20,relations_usa:-25,factions_nationalists:25,military:5,stability:-10}, log:"L'empire tient. Sanctions américaines déclenchées. La crise s'aggrave.", type:'neg'},
      {text:'Négocier — offrir des garanties économiques aux USA', effects:{relations_usa:15,nuclear_pressure:-10,economy:-5,factions_nationalists:-15}, log:'Concessions économiques. La tension redescend.', type:'pos'},
      {text:'Chercher la médiation chinoise', effects:{relations_china:20,relations_usa:-5,legitimacy:10}, log:'Pékin devient médiateur. Dividende stratégique pour l\'empire.', type:'neu'},
    ]
  },
  {
    id:'ev_empire_culture_bloom',
    title:"Le Siècle d'Or Perse",
    icon:'🌸', subtitle:"L'art et la poésie persane renaissent",
    check: ()=> G.path==='empire' && G.completedFocuses.includes('empire_zoroastrian_renaissance') && !G.completedFocuses.includes('ev_empire_culture_bloom'),
    body:"Des milliers d'artistes convergent vers Persépolis. La langue persane est lingua franca de l'empire. Hafez et Rumi enseignés dans toutes les satrapies. Un nouveau Siècle d'Or.",
    choices:[
      {text:"Académie Impériale Persane — financer massivement les arts", effects:{legitimacy:20,popularity:20,relations_europe:15,factions_nationalists:25,economy:-5}, log:"L'Académie de Pars rayonne. Soft power culturel maximal.", type:'pos'},
      {text:'Classer Persépolis et Pasargades — UNESCO impérial', effects:{legitimacy:15,relations_europe:20,economy:10}, log:"La communauté internationale reconnaît l'héritage perse.", type:'pos'},
      {text:'Imposer le persan dans toutes les satrapies', effects:{legitimacy:10,factions_nationalists:20,stability:-10,relations_europe:-5}, log:"L'uniformisation crée des résistances dans les satrapies non-iranophones.", type:'neg'},
    ]
  },
  {
    id:'ev_empire_iraq_shia_question',
    title:"Les Chiites d'Irak — Alliés ou Sujets ?",
    icon:'☪️', subtitle:"Bagdad à l'heure de la décision",
    check: ()=> G.completedFocuses.includes('empire_conquer_iraq') && !G.completedFocuses.includes('ev_empire_iraq_shia_question'),
    body:"Les chiites irakiens — 60% de la population — sont divisés. Certains voient l'empire perse comme protecteur naturel. D'autres refusent tout joug étranger, même chiite. Najaf et Kerbala sous bannière impériale.",
    choices:[
      {text:"Administration civile irakienne sous supervision impériale", effects:{stability:15,legitimacy:20,factions_clergy:15,economy:-5}, log:"L'Irak garde ses institutions. Stabilité fragile mais réelle.", type:'pos'},
      {text:"Annexion directe — l'Irak devient satrapie de Mésopotamie", effects:{legitimacy:15,factions_nationalists:20,stability:-15,relations_usa:-20,relations_russia:-10}, log:"Annexion totale. Résistance intense mais territoire contrôlé.", type:'neg'},
      {text:"État vassal — gouvernement irakien pro-iranien", effects:{legitimacy:10,stability:5,economy:5,relations_usa:-5}, log:"Un protectorat de facto. Plus souple, moins solide.", type:'neu'},
    ]
  }
,
  // ═══ RÉPUBLIQUE — ESMAEILION ══════════════════════════════════════
  {
    id:'ev_rep_diaspora_return',
    title:"La Vague de la Diaspora",
    icon:'✈️', subtitle:"Téhéran accueille ses enfants perdus",
    check: ()=> G.path==='rep' && G.completedFocuses.includes('rep_esmaeilion_return') && !G.completedFocuses.includes('ev_rep_diaspora_return'),
    body:"Depuis l'aéroport Mehrabad, des vols entiers d'Iraniens de la diaspora atterrissent chaque heure. Ingénieurs, médecins, artistes, entrepreneurs — ils reviennent avec leurs économies, leurs réseaux et leurs larmes. Esmaeilion les accueille personnellement.",
    choices:[
      {text:"Créer un ministère de la Réconciliation pour la diaspora", effects:{legitimacy:20,popularity:25,economy:10,relations_usa:10,relations_europe:10}, log:"Le ministère de la Réconciliation coordonne le retour historique.", type:'pos'},
      {text:"Offrir des incitations fiscales massives aux rapatriés", effects:{economy:20,popularity:15,legitimacy:10}, log:"Les incitations fiscales accélèrent le retour. L'économie redémarre.", type:'pos'},
      {text:"Priorité aux experts — sélectionner par compétences", effects:{economy:25,popularity:-10,legitimacy:5}, log:"Approche méritocratique. Efficace économiquement, mal perçue symboliquement.", type:'neu'},
    ]
  },
  {
    id:'ev_rep_press_freedom',
    title:"La Liberté de la Presse — Symbole de la République",
    icon:'📰', subtitle:"Les kiosques débordent de titres interdits hier",
    check: ()=> G.path==='rep' && G.completedFocuses.includes('rep_secular_constitution') && !G.completedFocuses.includes('ev_rep_press_freedom'),
    body:"Pour la première fois depuis 1979, les Iraniens peuvent acheter des journaux indépendants, regarder des chaînes non censurées, s'exprimer sans crainte. Mais certains médias extrémistes — de gauche comme de droite — utilisent cette liberté pour déstabiliser.",
    choices:[
      {text:"Liberté totale — même les extrêmes ont droit à la parole", effects:{legitimacy:25,stability:-10,relations_europe:20,popularity:15}, log:"La presse libre fleurit, avec ses lumières et ses ombres.", type:'pos'},
      {text:"Cadre légal contre la haine — interdire les appels à la violence", effects:{legitimacy:20,stability:10,relations_europe:15,popularity:10}, log:"Un cadre juridique équilibré. Liberté avec responsabilité.", type:'neu'},
      {text:"Contrôle éditorial temporaire pendant la transition", effects:{legitimacy:-10,stability:15,relations_europe:-15,popularity:-5}, log:"Censure temporaire mal acceptée. L'opposition crie à la trahison.", type:'neg'},
    ]
  },
  {
    id:'ev_rep_israel_normalization',
    title:"Normalisation avec Israël — Décision Historique",
    icon:'🕊️', subtitle:"Téhéran-Tel Aviv : le possible redevient réel",
    check: ()=> G.path==='rep' && G.relations.usa > 20 && G.year >= 2028 && !G.completedFocuses.includes('ev_rep_israel_normalization'),
    body:"Washington presse Esmaeilion de normaliser les relations avec Israël. Ce serait la révolution diplomatique du siècle. Mais en Iran, même les républicains sont divisés. La rue palestinienne regarde.",
    choices:[
      {text:"Normalisation complète — accord de paix avec Israël", effects:{relations_usa:30,relations_europe:20,relations_israel:50,factions_revolutionaries:-25,stability:-15,legitimacy:15}, log:"Accord de paix signé. Révolution géopolitique. Résistance interne.", type:'pos'},
      {text:"Relations diplomatiques sans accord formel", effects:{relations_usa:15,relations_europe:10,relations_israel:20,stability:-5}, log:"Approche graduelle. Canaux ouverts sans engagement total.", type:'neu'},
      {text:"Refus — soutien au droit palestinien d'abord", effects:{relations_usa:-10,factions_reformists:10,popularity:10,legitimacy:-5}, log:"La République refuse la normalisation. Respect intérieur, friction américaine.", type:'neg'},
    ]
  },

  // ═══ SOCIALISME — MADANI ════════════════════════════════════════════
  {
    id:'ev_soc_strike_wave',
    title:"La Grande Vague de Grèves",
    icon:'✊', subtitle:"Les travailleurs prennent leurs droits",
    check: ()=> G.path==='soc' && G.completedFocuses.includes('soc_madani_rise') && !G.completedFocuses.includes('ev_soc_strike_wave'),
    body:"Après des décennies d'oppression, les travailleurs iraniens font entendre leurs voix. Des grèves générales dans le pétrole, les transports, les hôpitaux. Madani, issu de ce mouvement, est pris entre sa base et la nécessité de gouverner.",
    choices:[
      {text:"Satisfaire les revendications — hausses de salaires immédiates", effects:{popularity:25,economy:-10,factions_communists:15,factions_bazaaris:-10,stability:5}, log:"Hausse généralisée des salaires. Populaire mais coûteux.", type:'pos'},
      {text:"Négociation sectorielle — accords au cas par cas", effects:{popularity:10,economy:-5,stability:15,factions_communists:5}, log:"Négociation pragmatique. Calme progressif.", type:'neu'},
      {text:"Appel au retour au travail — priorité à la stabilité", effects:{popularity:-15,stability:20,factions_communists:-10,legitimacy:-5}, log:"Madani cède aux pressions économiques. Sa base est déçue.", type:'neg'},
    ]
  },
  {
    id:'ev_soc_scandinavia_model',
    title:"Le Modèle Nordique — L'Inspiration de Madani",
    icon:'🌍', subtitle:"Stockholm envoi des conseillers à Téhéran",
    check: ()=> G.path==='soc' && G.completedFocuses.includes('soc_third_way') && !G.completedFocuses.includes('ev_soc_scandinavia_model'),
    body:"Les partis sociaux-démocrates suédois, norvégien et danois envoient des délégations à Téhéran. Ils apportent leurs modèles de cogestion, de fiscalité progressive et d'État-providence. Madani veut transplanter le modèle nordique en sol persan.",
    choices:[
      {text:"Adopter intégralement le modèle scandinave", effects:{economy:20,legitimacy:20,relations_europe:25,factions_reformists:15,popularity:15}, log:"L'Iran social-démocrate nordique prend forme. Modèle unique.", type:'pos'},
      {text:"Adapter le modèle à la culture persane et islamique", effects:{economy:15,legitimacy:25,factions_clergy:10,relations_europe:15,popularity:20}, log:"Un modèle hybride qui respecte l'identité nationale.", type:'pos'},
      {text:"Refuser l'ingérence étrangère — inventer notre propre voie", effects:{legitimacy:15,factions_nationalists:20,relations_europe:-10,popularity:10}, log:"Autonomie culturelle assumée. Souveraineté intellectuelle.", type:'neu'},
    ]
  },

  // ═══ COMMUNISME — OMIDVAR ═══════════════════════════════════════════
  {
    id:'ev_com_omidvar_speech',
    title:"Le Discours d'Omidvar — La Révolution Dévore ses Enfants",
    icon:'☭', subtitle:"Le vieux camarade prend la parole",
    check: ()=> G.path==='com' && G.completedFocuses.includes('com_omidvar_power') && !G.completedFocuses.includes('ev_com_omidvar_speech'),
    body:"Omidvar monte sur l'estrade de la place Azadi — rebaptisée place Lénine — et prononce son discours fondateur : 'La révolution n'est pas terminée. Elle ne le sera que lorsque le dernier capitaliste aura rendu son dernier soupir.' La foule délire. L'Occident frissonne.",
    choices:[
      {text:"Durcir le ton — la révolution doit être intransigeante", effects:{factions_communists:25,stability:-10,relations_usa:-20,relations_europe:-15,legitimacy:15}, log:"Le discours radical galvanise les militants. L'Occident coupe ses ambassades.", type:'neg'},
      {text:"Rassurer la gauche modérée — révolution avec un visage humain", effects:{factions_communists:15,factions_reformists:10,stability:10,relations_europe:-5,legitimacy:20}, log:"Omidvar se montre pragmatique. La révolution avance sans terreur.", type:'pos'},
      {text:"Tendre la main à la Chine et à la Russie", effects:{relations_russia:20,relations_china:15,factions_communists:20,relations_usa:-10}, log:"Axe rouge renforcé. La géopolitique communiste s'organise.", type:'neu'},
    ]
  },
  {
    id:'ev_com_red_union_crisis',
    title:"Crise dans l'Union Communiste",
    icon:'⚠️', subtitle:"Les frères de lutte deviennent rivaux",
    check: ()=> G.completedFocuses.includes('com_mil_union_formation') && !G.completedFocuses.includes('ev_com_red_union_crisis'),
    body:"Les gouvernements communistes irakien et yéménite commencent à diverger de Téhéran. L'Iraq revendique plus d'autonomie. Le Yémen est en proie à des tensions tribales. Omidvar doit choisir : centraliser ou fédérer.",
    choices:[
      {text:"Union fédérale avec autonomie — modèle soviétique des républiques", effects:{stability:15,legitimacy:20,factions_communists:15,economy:5}, log:"Fédération solide mais complexe. Les tensions baissent.", type:'pos'},
      {text:"Centralisation totale — Téhéran commande tout", effects:{stability:-10,factions_communists:10,military:10,relations_russia:10,legitimacy:10}, log:"Main de fer. L'Union tient mais les résistances s'accumulent.", type:'neg'},
      {text:"Laisser l'Iraq et le Yémen dans une sphère d'influence souple", effects:{stability:10,economy:10,legitimacy:-5,factions_communists:-5}, log:"Souplesse pragmatique. Moins de prestige, plus de durabilité.", type:'neu'},
    ]
  },
  {
    id:'ev_com_usa_intervention_threat',
    title:"Ultimatum de l'OTAN — La Menace Militaire",
    icon:'🇺🇸', subtitle:"Washington mobilise sa coalition",
    check: ()=> G.path==='com' && G.completedFocuses.includes('com_mil_conquer_iraq') && (G.relations.usa||0) < -40 && !G.completedFocuses.includes('ev_com_usa_intervention_threat'),
    body:"Le Secrétaire d'État américain annonce : 'L'expansion communiste dans la région est une menace directe à la sécurité mondiale.' Des porte-avions se positionnent dans le Golfe. L'OTAN mobilise. Omidvar doit répondre.",
    choices:[
      {text:"Brandir la dissuasion nucléaire — on ne bluff pas", effects:{nuclear_program:20,relations_usa:-15,factions_communists:20,stability:-10,legitimacy:15}, log:"La menace nucléaire fige la coalition. À haut risque.", type:'neg'},
      {text:"Proposition de négociation via Moscou", effects:{relations_russia:20,relations_usa:10,stability:5,factions_communists:-5}, log:"La Russie s'interpose. Crise désamorcée temporairement.", type:'pos'},
      {text:"Mobilisation générale — préparer la résistance", effects:{military:15,stability:-15,factions_communists:20,economy:-10,relations_usa:-10}, log:"L'Iran communiste en état de guerre. Économie sacrifiée sur l'autel de la révolution.", type:'neu'},
    ]
  },

  // ── ÉVÉNEMENTS HISTORIQUES DATÉS ──────────────────────────
  {
    id:'ev_iran_iraq_war', title:'Invasion Irakienne', icon:'⚔️',
    subtitle:'22 septembre 1980 — Saddam attaque',
    check:()=> G.year>=1980 && G.year<=1981 && !G.seenEvents?.includes('ev_iran_iraq_war'),
    body:"Les forces irakiennes de Saddam Hussein franchissent la frontière iranienne. Huit ans de guerre devastatrice commencent. Le monde arabe soutient Bagdad. L'Iran est seul.",
    choices:[
      {text:"Mobilisation totale — défendre la patrie", eff:{military:15,stability:-10,popularity:20,economy:-10}, log:"L'Iran entre en guerre. La nation se mobilise.", type:'neg'},
      {text:"Chercher une médiation internationale rapide", eff:{military:5,relations_usa:10,relations_europe:10,stability:5}, log:"L'Iran tente une sortie diplomatique.", type:'neu'},
      {text:"Lancer une contre-offensive vers Bassora", eff:{military:20,stability:-15,popularity:15,economy:-15,relations_usa:-20}, log:"L'Iran porte la guerre en territoire irakien.", type:'neg'},
    ]
  },
  {
    id:'ev_rushdie', title:'Fatwa contre Rushdie', icon:'📕',
    subtitle:"Février 1989 — L'affaire des Versets Sataniques",
    check:()=> G.year>=1989 && G.year<=1990 && !G.seenEvents?.includes('ev_rushdie') && (G.path==='aya'||G.path==='paydari') && (G.relations?.europe||0)<30,
    body:"Salman Rushdie publie Les Versets Sataniques. Khomeini émet une fatwa appelant à son exécution. L'Europe rappelle ses ambassadeurs. La pression internationale est immense.",
    choices:[
      {text:"Maintenir la fatwa — l'islam ne peut être insulté", eff:{relations_europe:-25,relations_usa:-15,popularity:15,legitimacy:10}, log:"L'Iran maintient la fatwa. Crise diplomatique majeure avec l'Occident.", type:'neg'},
      {text:"Nuancer : la fatwa est religieuse, pas politique", eff:{relations_europe:-10,stability:5}, log:"Tentative de séparation entre politique et religieux.", type:'neu'},
      {text:"Lever discrètement la fatwa pour normaliser les relations", eff:{relations_europe:20,relations_usa:10,legitimacy:-15,popularity:-10}, log:"L'Iran assouplit sa position. Les réformistes se réjouissent.", type:'pos'},
    ]
  },
  {
    id:'ev_reformist_victory', title:'Victoire Réformiste', icon:'🗳️',
    subtitle:'Mai 1997 — Khatami élu avec 70% des voix',
    check:()=> G.year>=1997 && G.year<=1998 && !G.seenEvents?.includes('ev_reformist_victory') && (G.path==='dem'||G.path==='rep'||G.path==='techno'||G.popularity>=60) && !['shah','empire','paydari'].includes(G.path),
    body:"Mohammad Khatami remporte l'élection présidentielle avec une majorité écrasante. Les jeunes et les femmes ont massivement voté. Une vague réformiste déferle sur l'Iran.",
    choices:[
      {text:"Soutenir les réformes — liberté de la presse, société civile", eff:{popularity:20,legitimacy:15,relations_europe:15,stability:-5}, log:"L'Iran s'engage dans une ouverture politique.", type:'pos'},
      {text:"Encadrer les réformes — progresser sans brusquer le système", eff:{popularity:10,legitimacy:8,stability:5}, log:"Réformes prudentes et graduelles.", type:'neu'},
      {text:"Bloquer les réformes via le Conseil des Gardiens", eff:{stability:10,legitimacy:-20,popularity:-15,relations_europe:-10}, log:"Le système bloque les réformes. Déception massive.", type:'neg'},
    ]
  },
  {
    id:'ev_student_uprising_99', title:'Soulèvement Étudiant', icon:'🎓',
    subtitle:'Juillet 1999 — Attaque du dortoir de Téhéran',
    check:()=> G.year>=1999 && G.year<=2000 && !G.seenEvents?.includes('ev_student_uprising_99') && G.stability<60 && !['shah','dem','rep','techno'].includes(G.path),
    body:"Des forces paramilitaires attaquent les dortoirs universitaires. Des milliers d'étudiants descendent dans les rues de Téhéran pendant six jours. La répression est brutale.",
    choices:[
      {text:"Réprimer fermement — l'ordre avant tout", eff:{stability:15,popularity:-20,legitimacy:-15,relations_europe:-15}, log:"La répression brutale éteint le soulèvement mais enflamme les esprits.", type:'neg'},
      {text:"Dialoguer avec les étudiants", eff:{popularity:10,stability:-5,legitimacy:10}, log:"Le gouvernement ouvre un dialogue. Tensions apaisées.", type:'pos'},
      {text:"Laisser les Gardiens de la Révolution agir", eff:{stability:20,military:5,popularity:-25,legitimacy:-20}, log:"Les Pasdaran écrasent le mouvement. La répression choque l'opinion internationale.", type:'neg'},
    ]
  },
  {
    id:'ev_axis_of_evil', title:'Axe du Mal', icon:'🎯',
    subtitle:'Janvier 2002 — Discours de George W. Bush',
    check:()=> G.year>=2002 && G.year<=2003 && !G.seenEvents?.includes('ev_axis_of_evil') && G.path!=='shah' && (G.relations?.usa||0)<40,
    body:"George W. Bush classe l'Iran dans l'«axe du mal» aux côtés de l'Irak et la Corée du Nord. L'invasion de l'Afghanistan a placé des troupes américaines aux deux frontières. La menace est réelle.",
    choices:[
      {text:"Accélérer le programme nucléaire en réponse", eff:{nuclear:15,relations_usa:-20,stability:-5,military:10}, log:"L'Iran accélère son programme nucléaire face à la menace américaine.", type:'neg'},
      {text:"Proposer un grand marchandage via la Suisse", eff:{relations_usa:10,nuclear:-5,legitimacy:5}, log:"Tentative secrète de normalisation. Les néoconservateurs à Washington rejettent l'offre.", type:'neu'},
      {text:"Renforcer les alliances avec la Russie et la Chine", eff:{relations_russia:20,relations_china:15,relations_usa:-10}, log:"L'Iran pivote vers l'Est. Nouveaux partenaires stratégiques.", type:'neu'},
    ]
  },
  {
    id:'ev_green_movement', title:'Mouvement Vert', icon:'💚',
    subtitle:'Juin 2009 — «Où est mon vote ?»',
    check:()=> G.year>=2009 && G.year<=2010 && !G.seenEvents?.includes('ev_green_movement') && G.popularity<55 && !['shah','empire','dem','rep'].includes(G.path),
    body:"La réélection contestée d'Ahmadinejad déclenche les plus grandes manifestations depuis 1979. Des millions de vert dans les rues. Neda Agha-Soltan est abattue. Le monde regarde.",
    choices:[
      {text:"Écraser le mouvement — Khamenei parle, c'est fini", eff:{stability:15,popularity:-25,legitimacy:-20,relations_europe:-20,relations_usa:-15}, log:"Répression massive. Le Mouvement Vert est brisé.", type:'neg'},
      {text:"Reconnaître partiellement les fraudes, organiser un recompte", eff:{legitimacy:10,popularity:5,stability:-10}, log:"Geste politique limité. La contestation persiste.", type:'neu'},
      {text:"Saisir l'occasion pour une réforme constitutionnelle", eff:{legitimacy:25,popularity:20,stability:-20,military:-10}, log:"Les réformistes prennent le dessus. Moment historique.", type:'pos'},
    ]
  },
  {
    id:'ev_stuxnet', title:'Stuxnet', icon:'💻',
    subtitle:'2010 — Cyberattaque sur Natanz',
    check:()=> G.year>=2010 && G.year<=2011 && !G.seenEvents?.includes('ev_stuxnet') && (G.nuclear||0)>20 && !['dem','rep','shah','techno'].includes(G.path) && (G.relations?.usa||0)<30 && (G.relations?.israel||0)<20,
    body:"Un virus informatique sophistiqué — Stuxnet, créé par les USA et Israël — détruit 1000 centrifugeuses à Natanz. Le programme nucléaire recule de deux ans. Une nouvelle forme de guerre commence.",
    choices:[
      {text:"Accélérer la reconstruction et renforcer la cybersécurité", eff:{nuclear:10,economy:-10,military:5}, log:"L'Iran rebondit et renforce ses défenses numériques.", type:'neu'},
      {text:"Riposter par des cyberattaques sur les infrastructures US", eff:{nuclear:5,relations_usa:-20,stability:-5}, log:"L'Iran entre dans la cyberguerre. Escalade dangeureuse.", type:'neg'},
      {text:"Utiliser l'attaque pour justifier l'accélération devant l'ONU", eff:{nuclear:15,legitimacy:10,relations_europe:-5}, log:"L'Iran retourne la situation en plaidoyer international.", type:'neu'},
    ]
  },
  {
    id:'ev_jcpoa_2015', title:'Accord de Vienne (JCPOA)', icon:'🕊️',
    subtitle:'Juillet 2015 — La diplomatie nucléaire',
    check:()=> G.year>=2015 && G.year<=2016 && !G.seenEvents?.includes('ev_jcpoa_2015') && (G.nuclear||0)>10 && G.path!=='shah',
    body:"Après deux ans de négociations intenses, l'Iran et les 5+1 signent le JCPOA. L'Iran limite son enrichissement en échange d'une levée des sanctions. Obama et Rohani s'appellent.",
    choices:[
      {text:"Signer l'accord — l'économie avant tout", eff:{economy:25,relations_usa:20,relations_europe:25,nuclear:-20,legitimacy:10,popularity:15}, log:"L'accord est signé. Les sanctions commencent à être levées.", type:'pos'},
      {text:"Négocier des garanties supplémentaires avant de signer", eff:{economy:10,relations_usa:5,nuclear:-5,legitimacy:5}, log:"L'Iran obtient quelques concessions supplémentaires.", type:'neu'},
      {text:"Refuser — les Américains ne respectent pas leurs accords", eff:{nuclear:10,relations_usa:-20,economy:-10,military:10}, log:"L'Iran rejette l'accord. Les sanctions restent.", type:'neg'},
    ]
  },
  {
    id:'ev_trump_jcpoa_exit', title:'Retrait US du JCPOA', icon:'💥',
    subtitle:"Mai 2018 — Trump déchire l'accord",
    check:()=> G.year>=2018 && G.year<=2019 && !G.seenEvents?.includes('ev_trump_jcpoa_exit') && G.seenEvents?.includes('ev_jcpoa_2015') && G.path!=='shah' && G.path!=='dem' && G.path!=='rep',
    body:"Donald Trump retire unilatéralement les États-Unis du JCPOA malgré les protestations européennes. Les sanctions «maximales» reprennent. Le rial iranien s'effondre. Que faire ?",
    choices:[
      {text:"Rester dans l'accord avec les Européens", eff:{economy:-10,relations_europe:15,nuclear:0,legitimacy:5}, log:"L'Iran maintient ses engagements. Les Européens tentent de compenser.", type:'neu'},
      {text:"Accélérer l'enrichissement en représailles", eff:{nuclear:20,economy:-15,relations_usa:-20,relations_europe:-10,military:10}, log:"L'Iran dépasse les limites du JCPOA. Tension maximale.", type:'neg'},
      {text:"Négocier directement avec Trump via Oman", eff:{economy:5,relations_usa:5,nuclear:-5}, log:"Contacts secrets. Trump envisage un «meilleur accord».", type:'neu'},
    ]
  },
  {
    id:'ev_soleimani', title:'Assassinat de Soleimani', icon:'☠️',
    subtitle:'3 janvier 2020 — Drone américain à Bagdad',
    check:()=> G.year>=2020 && G.year<=2021 && !G.seenEvents?.includes('ev_soleimani') && !['shah','dem','rep','techno'].includes(G.path) && (G.relations?.usa||0)<20,
    body:"Le général Qassem Soleimani, commandant des Quds et architecte de l'influence iranienne au Moyen-Orient, est tué par un drone américain à l'aéroport de Bagdad. L'Iran est en deuil et en colère.",
    choices:[
      {text:"Riposte militaire directe sur des bases US en Irak", eff:{military:10,relations_usa:-30,stability:-10,popularity:20,nuclear:5}, log:"L'Iran tire des missiles sur des bases américaines. Trump recule devant l'escalade.", type:'neg'},
      {text:"Vengeance asymétrique — proxies, cyber, pressions lentes", eff:{military:5,relations_usa:-20,stability:5,popularity:15}, log:"L'Iran promet une vengeance «sévère» sans confrontation directe.", type:'neu'},
      {text:"Saisir l'ONU et dénoncer l'assassinat ciblé", eff:{legitimacy:15,relations_europe:10,relations_usa:-10}, log:"L'Iran porte l'affaire devant la communauté internationale.", type:'pos'},
    ]
  },
  {
    id:'ev_mahsa_amini', title:'Mort de Mahsa Amini', icon:'👩',
    subtitle:'Septembre 2022 — «Femme, Vie, Liberté»',
    check:()=> G.year>=2022 && G.year<=2023 && !G.seenEvents?.includes('ev_mahsa_amini') && (G.path==='aya'||G.path==='paydari') && (G.stability||0)<70,
    body:"Mahsa Amini, 22 ans, meurt après son arrestation par la police des mœurs. Des millions d'Iraniens descendent dans la rue. «Femme, Vie, Liberté» résonne dans tout le pays et dans le monde entier.",
    choices:[
      {text:"Réprimer — l'ordre islamique doit tenir", eff:{stability:10,popularity:-30,legitimacy:-25,relations_europe:-25,relations_usa:-15}, log:"Répression brutale. Des centaines de morts. Le régime tient mais perd toute légitimité.", type:'neg'},
      {text:"Promettre une commission d'enquête", eff:{popularity:-10,legitimacy:-5,stability:0}, log:"Geste symbolique rejeté par la rue. La crise continue.", type:'neu'},
      {text:"Réformer la police des mœurs et assouplir le voile obligatoire", eff:{popularity:20,legitimacy:10,stability:-15,military:-5}, log:"Réforme historique. Les lignes dures dénoncent une capitulation.", type:'pos'},
    ]
  },
];

const RANDOM_EVENTS = [
  {
    title:'Manifestations dans les rues', icon:'✊', subtitle:'Mécontentement populaire',
    body:'Des milliers de manifestants se rassemblent à Téhéran pour protester contre les conditions économiques et les restrictions des libertés.',
    choices:[
      {text:'Disperser pacifiquement et annoncer des réformes', eff:{stability:3,popularity:5,legitimacy:5}, log:'Les manifestations se dispersent après l\'annonce de réformes.', type:'pos'},
      {text:'Intervention des Gardiens de la Révolution', eff:{stability:10,popularity:-20,legitimacy:-10}, log:'Les Gardiens dispersent les manifestants. Tension internationale.', type:'neg'},
      {text:'Ignorer et laisser s\'épuiser', eff:{stability:-5,popularity:-5}, log:'Les manifestations continuent avant de s\'essouffler.', type:'neu'},
    ]
  },
  {
    title:'Découverte de gisements pétroliers', icon:'🛢️', subtitle:'Nouvelle ressource dans le Khuzestan',
    body:'Les géologues ont découvert d\'importants nouveaux gisements pétroliers dans la province du Khuzestan. Ces ressources pourraient transformer l\'économie iranienne.',
    choices:[
      {text:'Exploitation nationale immédiate', eff:{economy:20,pp:15}, log:'L\'exploitation des nouveaux gisements commence.', type:'pos'},
      {text:'Appel à des investisseurs étrangers', eff:{economy:15,relations_europe:10,relations_china:10}, log:'Des consortiums étrangers investissent dans les nouveaux gisements.', type:'neu'},
    ]
  },
  {
    title:'Tremblement de terre', icon:'🌍', subtitle:'Catastrophe naturelle',
    body:'Un séisme de magnitude 6.8 frappe la province de Kirmanshah. Des milliers de personnes sont sans abri. La réponse du gouvernement sera scrutée.',
    choices:[
      {text:'Mobilisation nationale d\'urgence', eff:{popularity:15,economy:-10,pp:-10}, log:'La réponse humanitaire renforce la popularité du gouvernement.', type:'pos'},
      {text:'Appel à l\'aide internationale', eff:{economy:-5,legitimacy:5,relations_europe:5}, log:'L\'aide internationale arrive. La solidarité mondiale est touchante.', type:'neu'},
      {text:'Gestion minimale', eff:{popularity:-20,legitimacy:-10}, log:'La mauvaise gestion scandalise la population.', type:'neg'},
    ]
  },
  {
    title:'Cyber-attaque sur Natanz', icon:'💻', subtitle:'Sabotage informatique Stuxnet',
    body:'Le virus Stuxnet a frappé les centrifugeuses d\'enrichissement à Natanz. 1000 centrifugeuses détruites. On soupçonne une opération conjointe USA-Israël.',
    choices:[
      {text:'Accuser publiquement USA et Israël', eff:{nuclear_program:-15,relations_usa:-20,relations_israel:-15,popularity:10}, log:'L\'Iran dénonce le cyberterrorisme occidental devant l\'ONU.', type:'neu'},
      {text:'Reconstruire discrètement et renforcer la cybersécurité', eff:{nuclear_program:-10,pp:-15,military:5}, log:'Le programme nucléaire reprend après le sabotage.', type:'pos'},
    ]
  },,

  {
    title:"Sécheresse — Crise de l\'Eau", icon:'💧', subtitle:'Le lac Urmia disparaît',
    body:"Une sécheresse historique frappe l'Iran. Le lac Urmia est à 10% de son niveau. Des millions d'agriculteurs ruinés. Les villes rationalisent l'eau. C'est une catastrophe écologique.",
    choices:[
      {text:'Plan national d\'urgence eau', effects:{economy:-10,popularity:5,stability:5,pp:-10}, log:'L\'Iran lance un plan d\'urgence hydraulique.', type:'pos'},
      {text:'Importer de la Turquie', effects:{economy:-8,relations_usa:0}, log:'Des accords d\'importation d\'eau sont signés.', type:'neu'},
      {text:'Ignorer — problème local', effects:{popularity:-15,stability:-5}, log:'La situation empire. Les villes s\'affrontent pour l\'eau.', type:'neg'},
    ]
  },
  {
    title:'Inflation Galopante', icon:'💸', subtitle:"Le rial s\'effondre",
    body:"L'inflation a atteint 80% cette année. Le rial vaut 10 fois moins qu'il y a 5 ans. La classe moyenne est ruinée. Les marchés noirs prolifèrent.",
    choices:[
      {text:'Mesures d\'austérité — couper les subventions', effects:{economy:10,popularity:-25,stability:-10}, log:'L\'austérité provoque des émeutes.', type:'neg'},
      {text:'Planche à billets — subventions maintenues', effects:{economy:-5,popularity:10,stability:5}, log:'L\'inflation continue. Le peuple survit pour l\'instant.', type:'neu'},
      {text:'Accord avec le FMI — réformes structurelles', effects:{economy:15,relations_europe:15,relations_usa:10,factions_revolutionaries:-20}, log:'Le FMI injecte des fonds. Les révolutionnaires crient à la trahison.', type:'pos'},
    ]
  },
  {
    title:'Tremblement de Terre Dévastateur', icon:'🌍', subtitle:'7.8 magnitude — 50 000 morts',
    body:"Un séisme de 7.8 frappe Tabriz. 50 000 morts, 2 millions sans-abri. Les images font le tour du monde. C'est la pire catastrophe naturelle depuis 1990.",
    choices:[
      {text:'Mobilisation nationale totale', effects:{popularity:20,economy:-15,pp:-15,stability:5}, log:'L\'Iran se mobilise. Solidarité nationale.', type:'pos'},
      {text:'Accepter l\'aide internationale', effects:{economy:-5,legitimacy:10,relations_europe:15,relations_usa:10}, log:'L\'aide internationale arrive. Rare moment de réconciliation.', type:'neu'},
      {text:'Gestion minimale — priorité sécurité', effects:{popularity:-25,legitimacy:-15,stability:5}, log:'Le manque de réponse scandalise.', type:'neg'},
    ]
  },
  {
    title:'Épidémie Nationale', icon:'🦠', subtitle:'Virus inconnu frappe les grandes villes',
    body:"Un nouveau virus respiratoire se propage depuis Qom. Les hôpitaux sont saturés. Le régime hésite à révéler les chiffres réels. L'OMS demande des données.",
    choices:[
      {text:'Transparence totale — appel à l\'aide internationale', effects:{legitimacy:15,relations_europe:10,popularity:5,economy:-10}, log:'L\'Iran ouvre ses données. L\'aide arrive.', type:'pos'},
      {text:'Confinement strict', effects:{stability:-5,economy:-15,popularity:-10,legitimacy:5}, log:'Le confinement ralentit le virus mais ravage l\'économie.', type:'neu'},
      {text:'Minimiser et continuer', effects:{popularity:-20,legitimacy:-15,economy:-5}, log:'Le virus se propage. Les morts augmentent.', type:'neg'},
    ]
  },
  {
    title:"Assassinat d\'un Scientifique Nucléaire", icon:'🔬', subtitle:'Mossad frappe encore',
    body:"Le Dr. Mohsen Fakhrizadeh, père du programme nucléaire iranien, a été assassiné dans sa voiture à Absard. Une opération signature du Mossad. Le 5ème scientifique nucléaire éliminé.",
    choices:[
      {text:'Représailles immédiates — attaque sur ambassade israélienne', effects:{relations_israel:-30,relations_usa:-15,stability:-10,military:5,popularity:15}, log:'L\'Iran frappe. La région s\'embrase.', type:'neg'},
      {text:'Opération clandestine — assassin tué en retour', effects:{military:5,relations_israel:-15,stability:-5}, log:'Une opération de la Force Qods élimine un agent Mossad.', type:'neu'},
      {text:'Porter devant la CIJ — campagne diplomatique', effects:{legitimacy:15,relations_europe:10,nuclear_pressure:-5}, log:'L\'Iran saisit la Cour Internationale.', type:'pos'},
    ]
  },
  {
    title:"Sommet des BRICS — L\'Iran Candidat", icon:'🤝', subtitle:'Invitation au club des émergents',
    body:"La Russie et la Chine proposent d'intégrer l'Iran aux BRICS. Accès aux marchés, réseaux bancaires alternatifs à SWIFT, coopération militaire renforcée. L'Occident est exclu de l'équation.",
    choices:[
      {text:'Adhérer pleinement aux BRICS', effects:{economy:15,relations_russia:15,relations_china:15,relations_usa:-20,relations_europe:-10}, log:'L\'Iran rejoint les BRICS. Nouveau pivot géopolitique.', type:'pos'},
      {text:'Adhérer en observateur d\'abord', effects:{economy:8,relations_russia:8,relations_china:8}, log:'Adhésion prudente. L\'Iran préserve ses options.', type:'neu'},
      {text:'Refuser — négocier avec l\'Occident d\'abord', effects:{relations_usa:10,relations_europe:10,relations_russia:-10,relations_china:-10}, log:'L\'Iran surprend en refusant. Négociations avec l\'Ouest.', type:'neg'},
    ]
  },

  // ─── CRISES MID-GAME ────────────────────────────────────
  {
    title:'Sécheresse catastrophique', icon:'🌵', subtitle:'Le lac Urmia a presque disparu',
    body:'La pire sécheresse depuis 50 ans frappe le nord-ouest. Les récoltes sont détruites. Des millions de paysans migrent vers les villes.',
    choices:[
      {text:"Plan d'urgence alimentaire — importer massivement", eff:{economy:-12,popularity:10,stability:5}, log:"Iran importe de la nourriture. Crise gérée.", type:'pos'},
      {text:"Rationner — chaque citoyen reçoit sa part", eff:{economy:-5,popularity:-5,stability:-5}, log:"Rationnement. Mécontentement mais justice.", type:'neu'},
      {text:"Laisser le marché réguler", eff:{economy:0,popularity:-20,stability:-15,factions_communists:15}, log:"La famine frappe les pauvres. Émeutes.", type:'neg'},
    ]
  },
  {
    title:"Fuite des cerveaux", icon:'✈️', subtitle:"500,000 diplômés ont quitté l'Iran",
    body:"Médecins, ingénieurs, scientifiques fuient en masse. Les universités se vident. Le régime hésite entre répression et attractivité.",
    choices:[
      {text:"Programme de retour — salaires compétitifs", eff:{economy:8,legitimacy:10,factions_reformists:15}, log:"Certains reviennent. Signal positif.", type:'pos'},
      {text:"Interdire de partir — confisquer les passeports", eff:{stability:-10,legitimacy:-15,relations_europe:-10}, log:"Scandale international. La fuite s'accélère.", type:'neg'},
      {text:"Ignorer — Iran forme assez de nouveaux diplômés", eff:{economy:-3,military:-2}, log:"La saignée continue.", type:'neu'},
    ]
  },
  {
    title:'Corruption au sommet', icon:'💰', subtitle:'Détournements dans les ministères',
    body:"Des milliards détournés par plusieurs ministres. La population est furieuse. Agir ou couvrir ?",
    choices:[
      {text:'Purge publique — arrestations télévisées', eff:{legitimacy:15,popularity:15,stability:-5,pp:-10}, log:"Iran montre l'exemple.", type:'pos'},
      {text:"Commission d'enquête discrète", eff:{legitimacy:5,stability:5}, log:"Enquête lente. Scandale s'éteint.", type:'neu'},
      {text:"Étouffer l'affaire", eff:{legitimacy:-20,popularity:-15,factions_reformists:-20}, log:"Couverture manifeste. La rue ne pardonne pas.", type:'neg'},
    ]
  },
  {
    title:'Tremblement de terre à Tabriz', icon:'🏚️', subtitle:'7.2 Richter — 40,000 morts',
    body:"Catastrophe dévastatrice. Aide internationale proposée, y compris américaine. Accepter ?",
    choices:[
      {text:'Accepter toute aide — même américaine', eff:{economy:10,popularity:20,legitimacy:10,relations_usa:15}, log:"Iran accepte. Geste d'humanité.", type:'pos'},
      {text:'Accepter seulement les pays amis', eff:{economy:5,popularity:10,relations_russia:5}, log:"Aide russe et chinoise acceptée.", type:'neu'},
      {text:'Refuser — fierté nationale', eff:{economy:-8,popularity:-10,factions_nationalists:10}, log:"Iran refuse. Reconstruction longue.", type:'neg'},
    ]
  },
  {
    title:'Assassinat à Damas', icon:'🎯', subtitle:'Général des IRGC éliminé par Israël',
    body:"Un haut gradé IRGC assassiné à Damas. Pression immense pour riposter. Mais la riposte risque la guerre ouverte.",
    choices:[
      {text:"Riposte directe sur territoire israélien", eff:{military:-8,stability:-10,relations_usa:-20,nuclear_pressure:15,popularity:25}, log:"Iran riposte. Escalade.", type:'neg'},
      {text:"Riposte via proxies — Hezbollah, Houthis", eff:{military:-3,relations_israel:-15,relations_hezbollah:15}, log:"Iran riposte indirectement.", type:'neu'},
      {text:"Réponse diplomatique uniquement", eff:{legitimacy:10,relations_europe:5,nuclear_pressure:-5,popularity:-10}, log:"Iran choisit la diplomatie.", type:'pos'},
    ]
  },
  {
    title:'Effondrement du rial', icon:'📉', subtitle:'Inflation à 80% — marché noir',
    body:"La monnaie iranienne s'effondre. La classe moyenne est ruinée. Les bazaaris spéculent. La rue bout.",
    choices:[
      {text:'Contrôle des changes — taux officiel', eff:{economy:-5,factions_bazaaris:-15,stability:5}, log:"Contrôle du change. Marché noir exacerbé.", type:'neu'},
      {text:'Crédit urgence Russie/Chine', eff:{economy:10,relations_russia:-5,relations_china:-5}, log:"Prêt accordé à taux élevé.", type:'pos'},
      {text:'Lancer une cryptomonnaie nationale', eff:{economy:3,factions_reformists:10}, log:"Crypto-rial lancé. Innovation audacieuse.", type:'neu'},
    ]
  },
  {
    title:'Mouvement des femmes sans voile', icon:'👩', subtitle:"Des millions dans les rues",
    body:"Mouvement spontané se propage à toutes les villes. Les autorités sont dépassées. Le monde regarde.",
    choices:[
      {text:"Réprimer — l'ordre islamique ne cède pas", eff:{stability:5,religiosity:10,legitimacy:-20,popularity:-25,relations_europe:-20}, log:"Répression brutale. Scandale mondial.", type:'neg'},
      {text:'Dialoguer — promettre des réformes', eff:{legitimacy:5,popularity:10,factions_reformists:15,factions_clergy:-10}, log:"Dialogue ouvert. Mouvement se calme.", type:'pos'},
      {text:'Ignorer officiellement', eff:{legitimacy:8,religiosity:-10,factions_reformists:10,factions_clergy:-15}, log:"Une révolution silencieuse s'amorce.", type:'neu'},
    ]
  },
  {
    title:'Cyberattaque sur les centrales', icon:'💻', subtitle:'Virus dans les réseaux électriques',
    body:"Téhéran dans le noir trois jours. Attribution : services américano-israéliens. Comment réagir ?",
    choices:[
      {text:"Riposte cyber sur les infrastructures US", eff:{military:5,relations_usa:-20,stability:-5}, log:"Iran contre-attaque. Escalade digitale.", type:'neg'},
      {text:"Renforcer la cybersécurité avec aide russe/chinoise", eff:{economy:-8,military:8,relations_russia:10}, log:"Bouclier cyber renforcé.", type:'pos'},
      {text:"Accuser publiquement sans riposter", eff:{legitimacy:5,relations_europe:5}, log:"Accusation formelle à l'ONU.", type:'neu'},
    ]
  },

];

const MONTHS_FR = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];

// ============================================================
// HELPERS
// ============================================================
function clamp(v,min=0,max=100){ return Math.max(min,Math.min(max,v)); }
function addLog(text,type){ if(!text)return; G.log.push({date:`${MONTHS_FR[G.month-1]} ${G.year}`, text, type}); }
function getPathName(p){ return {shah:'Le Retour du Shah',aya:"Suivre l'Ayatollah",paydari:"Front Paydari — Pureté Absolue",dem:'Ni Shah ni Mollah',rep:'Nouvelle République',soc:"L'Essor du Socialisme",com:'Révolution Communiste',techno:'Iran Technocratique'}[p]||p||'Indetermine'; }

function applyEffects(eff){
  if(!eff)return;
  const STATS=['stability','legitimacy','popularity','economy','military','religiosity','pp'];
  for(const [k,v] of Object.entries(eff)){
    if(STATS.includes(k)){ G[k]=clamp(G[k]+v); }
    else if(k.startsWith('relations_')){ const r=k.slice(10); if(G.relations[r]!==undefined) G.relations[r]=clamp(G.relations[r]+v,-100,100); }
    else if(k.startsWith('factions_')){ const f=k.slice(9); if(G.factions[f]!==undefined) G.factions[f]=clamp(G.factions[f]+v); }
    else if(k==='nuclear_program'){ G.nuclear.program=clamp(G.nuclear.program+v); }
    else if(k==='nuclear_enrichment'){ G.nuclear.enrichment=clamp(G.nuclear.enrichment+v); }
    else if(k==='nuclear_pressure'){ G.nuclear.international_pressure=clamp(G.nuclear.international_pressure+v); }
    else if(k==='nuclear_warheads'){ G.nuclear.warheads=Math.max(0, (G.nuclear.warheads||0)+v); }
    else if(k==='nuclear_sanctions'){ G.nuclear.sanctions=v; }
    else if(k==='inflation'){ G.inflation=clamp((G.inflation||20)+v,0,200); }
    else if(k==='unemployment'){ G.unemployment=clamp((G.unemployment||20)+v,0,100); }
    else if(k==='coupThreat'){ G.coupThreat=clamp((G.coupThreat||0)+v,0,100); }
  }
}

// ============================================================
// FOCUS TREE LOGIC
// ============================================================
function isFocusAvailable(id){
  const f=FOCUSES[id];
  if(!f) return false;
  if(G.completedFocuses.includes(id)) return false;
  if(G.activeFocus===id) return true;
  // Check all prerequisites completed
  for(const req of f.requires){
    if(!G.completedFocuses.includes(req)) return false;
  }
  // Focuses with no path restriction are always available
  if(!f.path) return true;
  // If player has no path yet, only root/eco/mil/war (path=null) and the initial
  // path-starter focuses (aya_sharia, shah_restore_order, dem_elections) are available
  if(!G.path){
    const starters = ['aya_sharia','shah_restore_order','dem_elections'];
    return starters.includes(id);
  }
  // Same path = always OK
  if(f.path === G.path) return true;
  // Farah/Iman branch: available when current leader is shahbanu or imanPahlavi
  const farahImanFocuses = ['farah_iron_lady','farah_savak_archive','farah_cultural_patronage',
    'farah_un_tribune','farah_neda_legacy','farah_diaspora_unity','farah_royal_lobbying',
    'farah_womens_charter','farah_persian_fund','farah_white_house','farah_resistance_cells',
    'farah_iron_court','farah_imperial_guard_exile','farah_iman_succession','farah_triumphant_return',
    'iman_new_generation','iman_liberal_monarchy','iman_western_coalition','iman_social_media_revolt',
    'iman_secular_charter','iman_tehran_march'];
  if(farahImanFocuses.includes(id)){
    const lid = G.currentLeader && G.currentLeader.id;
    // Focuses Iman bloqués si trop jeune (née 1992, min 30 ans = 2022)
    if(['iman_new_generation','iman_liberal_monarchy','iman_western_coalition','iman_social_media_revolt','iman_secular_charter','iman_tehran_march'].includes(id)){
      if(G.year < 2020) return false;
    }
    // farah_iman_succession bloqué si Iman trop jeune
    if(id==='farah_iman_succession' && G.year < 2020) return false;
  if(id==='shah_iman_pahlavi_succession' && G.year < 2020) return false;
  // General leader age check - imanPahlavi unlock only after 2020
  if(f && f.leaderChange === 'imanPahlavi' && G.year < 2020) return false;
    return (lid==='shahbanu'||lid==='imanPahlavi'||G.path==='shah');
  }
  // Cross-path unlocks
  if(f.path==='soc' && (G.path==='dem'||G.path==='rep'||G.path==='soc')) return true;
  if(f.path==='com' && (G.path==='soc'||G.path==='com')) return true;
  // rep focuses available from dem
  if(f.path==='rep' && (G.path==='rep'||G.path==='dem')) return true;
  // paydari is an aya sub-path
  if(f.path==='paydari' && (G.path==='aya'||G.path==='paydari')) return true;
  // post-USA focuses available regardless of path once intervention triggered
  if(f.branch==='post_usa' && G.postUSAIntervention) return true;
  return false;
}

function clickFocus(id){
  if(isUIBlocked()) return;
  const f=FOCUSES[id];
  if(!f) return;
  if(G.completedFocuses.includes(id)){ showSimpleMessage('Focus complété','Ce focus a déjà été accompli.'); return; }
  if(G.activeFocus && G.activeFocus!==id){
    showConfirmSwitchFocus(id); return;
  }
  if(G.activeFocus===id){ showSimpleMessage('En cours','Ce focus est déjà en cours.'); return; }
  if(!isFocusAvailable(id) && !G.completedFocuses.includes(id)){
    showSimpleMessage("Focus verrouillé","Complétez d'abord les prérequis, ou choisissez le bon chemin politique.");
    return;
  }
  const ppCost=f.cost*5;
  if(G.pp<ppCost){ showSimpleMessage('PP insuffisant',`Il vous faut ${ppCost} PP pour ce focus. Vous en avez ${G.pp}.`); return; }
  showFocusDetail(id);
}

function showWarFocusWarning(id, f){
  const ov=document.getElementById('popup-overlay');
  const box=document.createElement('div');
  box.className='popup-box';
  const eff=f.effects||{};
  // Build consequence list
  const cons=[];
  if(eff.stability<0) cons.push('Stabilité '+eff.stability);
  if(eff.relations_usa<0) cons.push('USA '+eff.relations_usa);
  if(eff.relations_europe<0) cons.push('Europe '+eff.relations_europe);
  if(eff.nuclear_pressure>0) cons.push('⚠ Pression nucléaire +'+eff.nuclear_pressure);
  if(eff.economy<0) cons.push('Économie '+eff.economy);
  const hasAllyConflict=(id.includes('israel')&&G.israelProtected)||(id.includes('usa')&&G.usaProtected);
  box.innerHTML='<div style="height:3px;background:#e74c3c"></div>'+
    '<div class="popup-header"><div class="popup-icon">⚠️</div><div>'+
    '<div class="popup-title">Action Militaire — Confirmation</div>'+
    '<div class="popup-subtitle">'+f.title+'</div></div></div>'+
    '<div class="popup-body">'+f.desc+'</div>'+
    (cons.length?'<div style="margin:12px 16px;padding:10px;background:rgba(231,76,60,0.1);border:1px solid rgba(231,76,60,0.3);font-size:12px;color:#e74c3c">⚠ Conséquences : '+cons.join(' · ')+'</div>':'')+
    (hasAllyConflict?'<div style="margin:0 16px 12px;padding:10px;background:rgba(201,168,76,0.1);border:1px solid rgba(201,168,76,0.3);font-size:12px;color:#c9a84c">🤝 Attention : cela brisera votre alliance actuelle</div>':'');
  const choices=document.createElement('div');
  choices.className='popup-choices';
  const yes=document.createElement('button');
  yes.className='choice-btn';
  yes.innerHTML='<span class="choice-num">⚔</span><div class="choice-text">Confirmer — Lancer le focus militaire</div>';
  yes.addEventListener('click',()=>{ closePopup(); setTimeout(()=>startFocus(id), 50); });
  const no=document.createElement('button');
  no.className='choice-btn';
  no.innerHTML='<span class="choice-num">↩</span><div class="choice-text">Annuler — Choisir une autre approche</div>';
  no.addEventListener('click',closePopup);
  choices.appendChild(yes);
  choices.appendChild(no);
  box.appendChild(choices);
  ov.innerHTML='';
  ov.appendChild(box);
  ov.classList.remove('hidden');
}

function startFocus(id){
  const f=FOCUSES[id];
  if(!f) return;
  if(G.activeFocus===id){ closePopup(); return; } // already running
  G.pp-=f.cost*5;
  G.activeFocus=id;
  G.activeFocusTurns=f.cost;
  try{ SFX.focus_start(); }catch(e){}
  G.activeFocusTotalTurns=f.cost;
  // NOTE: pathTrigger fires at completeFocus, not here
  addLog('Focus lancé : "'+f.title+'"','info');
  closePopup();
  renderAll();
}



// ============================================================
// SOUNDTRACK SYSTEM
// ============================================================
// AUDIO_TRACKS loaded from separate script block

const SFX = {
  // Short SFX generated via Web Audio API — no files needed
  focus_complete: ()=>playSFX([523,659,784], 0.15),
  focus_start:    ()=>playSFX([330,440], 0.08),
  event_popup:    ()=>playSFX([220,277,330], 0.12),
  warning:        ()=>playSFX([180,160,140], 0.1),
  victory:        ()=>playSFX([523,659,784,1047], 0.2),
  leader_death:   ()=>playSFX([150,120,100,80], 0.1),
  war_start:      ()=>playSFX([100,120,90,70], 0.15),
};

let _audioCtx = null;
function getAudioCtx(){ if(!_audioCtx) _audioCtx=new(window.AudioContext||window.webkitAudioContext)(); return _audioCtx; }

function playSFX(freqs, vol){
  try{
    const ctx = getAudioCtx();
    freqs.forEach((freq,i)=>{
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.frequency.value = freq;
      osc.type = 'sine';
      gain.gain.setValueAtTime(vol, ctx.currentTime + i*0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i*0.12 + 0.35);
      osc.start(ctx.currentTime + i*0.12);
      osc.stop(ctx.currentTime + i*0.12 + 0.36);
    });
  }catch(e){}
}

const Music = {
  _audio: null,
  _currentTrack: null,
  _muted: false,
  _volume: 0.35,
  _unlocked: false,
  _pendingTrack: null,

  _getAudio() {
    if (!this._audio) {
      this._audio = new Audio();
      this._audio.loop = true;
      this._audio.volume = this._volume;
    }
    return this._audio;
  },

  unlock() {
    if (this._unlocked) return;
    this._unlocked = true;
    if (this._pendingTrack) {
      this._doPlay(this._pendingTrack);
      this._pendingTrack = null;
    }
  },

  _doPlay(track) {
    const a = this._getAudio();
    const src = AUDIO_TRACKS[track] || AUDIO_TRACKS.aya;
    a.src = src;
    a.volume = 0;
    const p = a.play();
    if (p && p.catch) p.catch(() => { this._pendingTrack = track; });
    let v = 0;
    const step = () => {
      v = Math.min(this._volume, v + 0.025);
      a.volume = v;
      if (v < this._volume) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  },

  play(track) {
    if (this._muted) return;
    if (this._currentTrack === track && this._audio && !this._audio.paused) return;
    this._currentTrack = track;
    if (this._unlocked) {
      this._doPlay(track);
    } else {
      this._pendingTrack = track;
    }
  },

  stop() {
    const a = this._getAudio();
    let v = a.volume;
    const fade = () => {
      v = Math.max(0, v - 0.04);
      a.volume = v;
      if (v > 0) setTimeout(fade, 60);
      else { a.pause(); a.currentTime = 0; this._currentTrack = null; }
    };
    fade();
  },

  switchTo(track) {
    if (this._currentTrack === track) return;
    const wasPlaying = this._audio && !this._audio.paused;
    if (wasPlaying) {
      const a = this._getAudio();
      let v = a.volume;
      const fadeOut = () => {
        v = Math.max(0, v - 0.04);
        a.volume = v;
        if (v > 0) setTimeout(fadeOut, 60);
        else { this.play(track); }
      };
      fadeOut();
    } else {
      this.play(track);
    }
  },

  toggleMute() {
    this._muted = !this._muted;
    const a = this._getAudio();
    if (this._muted) {
      a.pause();
    } else {
      if (this._currentTrack && this._unlocked) this._doPlay(this._currentTrack);
    }
    return this._muted;
  },

  setVolume(v) {
    this._volume = v;
    if (this._audio) this._audio.volume = v;
  },

  trackForPath(path) {
    if (!path) return 'menu';
    if (path === 'aya' || path === 'paydari') return 'aya';
    if (path === 'shah') return 'shah';
    return 'dem';
  },

  updateForGameState() {
    const track = this.trackForPath(G.path);
    this.switchTo(track);
  }
};

// Music control button
function renderMusicControl(){
  const _mc=document.getElementById('music-ctrl'); if(_mc) _mc.textContent=(Music&&Music._muted)?'MUTE SON':'ACTIF SON';
  
}

// ============================================================
// POPUP NARRATIF APRÈS FOCUS — immersion et feedback réel
// ============================================================
const FOCUS_RESULT_NARRATIVES = {
  // ── ROOT ──────────────────────────────────────────────────
  root_consolidate: {
    title:"Le Pouvoir est Consolidé", icon:"🏛️",
    body:"Vos hommes de main sont en place. Les ministères obéissent. Les généraux ont prêté serment. Pour la première fois depuis des semaines, Téhéran respire sous votre autorité.",
    detail: eff => `Stabilité +${eff.stability||0} · Légitimité +${eff.legitimacy||0}`
  },
  root_economy: {
    title:"Premières Réformes Économiques", icon:"💰",
    body:"Les marchés de Téhéran retrouvent un semblant d'ordre. Le rial se stabilise légèrement. Les bazaaris, pragmatiques, attendent de voir si les promesses tiendront.",
    detail: eff => `Économie +${eff.economy||0} · Popularité +${eff.popularity||0}`
  },
  // ── AYA ───────────────────────────────────────────────────
  aya_sharia: {
    title:"La Charia, Loi Fondamentale", icon:"📖",
    body:"Le Majlis vote l'inscription de la loi islamique dans la constitution. Les oulémas de Qom applaudissent. Les femmes sans voile disparaissent des rues. Le clergé tient désormais les tribunaux.",
    detail: eff => `Religiosité +${eff.religiosity||0} · Légitimité +${eff.legitimacy||0} · USA ${eff.relations_usa||0}`
  },
  aya_revolutionary_guards: {
    title:"Les IRGC — État dans l'État", icon:"🪖",
    body:"Les Gardiens de la Révolution reçoivent leur propre budget, leurs propres tribunaux, leurs propres entreprises. Ils ne protègent plus seulement la révolution — ils en sont devenus les propriétaires.",
    detail: eff => `Militaire +${eff.military||0} · Stabilité +${eff.stability||0}`
  },
  aya_export_revolution: {
    title:"La Révolution s'exporte", icon:"🌍",
    body:"Des instructeurs des Gardiens partent pour le Liban, l'Irak, le Yémen. Des millions de dollars transitent via des mosquées. Le Hezbollah reçoit de nouvelles roquettes. Téhéran devient la capitale d'un empire chiite invisible.",
    detail: eff => `Hezbollah +${eff.relations_hezbollah||0} · USA ${eff.relations_usa||0} · Israël ${eff.relations_israel||0}`
  },
  aya_purge_dissidents: {
    title:"La Nuit des Longs Couteaux Islamiques", icon:"🗡️",
    body:"Des centaines d'opposants arrêtés en une semaine. Les prisons se remplissent. Les journalistes disparaissent. Amnesty International publie un rapport accablant — personne à Téhéran ne le lit.",
    detail: eff => `Stabilité +${eff.stability||0} · Réformistes ${eff.factions_reformists||0} · Europe ${eff.relations_europe||0}`
  },
  aya_quds_force: {
    title:"La Force Qods — Bras Armé de l'Ombre", icon:"🕵️",
    body:"Soleimani — ou son successeur — coordonne désormais 100 000 combattants dans sept pays. Iran n'a pas besoin de déclarer la guerre. La guerre vient à ses ennemis sans que Téhéran n'ait tiré un seul coup de feu.",
    detail: eff => `Militaire +${eff.military||0} · Hezbollah +${eff.relations_hezbollah||0}`
  },
  aya_nuclear: {
    title:"Le Programme Nucléaire est Lancé", icon:"☢️",
    body:"Les centrifugeuses tournent à Natanz. Les scientifiques ont reçu leurs ordres. L'AIEA demande des explications. Washington convoque une réunion d'urgence. Vous avez franchi une ligne que rien n'effacera.",
    detail: eff => `Programme Nuc. +${eff.nuclear_program||0} · Enrichissement +${eff.nuclear_enrichment||0} · Pression int. croissante`
  },
  aya_resistance_economy: {
    title:"L'Économie de Résistance", icon:"🔗",
    body:"Des tankers fantômes vendent votre pétrole aux Chinois via Singapour. Les Russes arrivent avec de l'argent cash. L'Iran ne s'effondre pas comme prévu — il s'adapte, il survit, il s'endurci.",
    detail: eff => `Économie +${eff.economy||0} · Russie +${eff.relations_russia||0} · Chine +${eff.relations_china||0}`
  },
  aya_arc_chiite: {
    title:"L'Arc Chiite — de Téhéran à Beyrouth", icon:"🌙",
    body:"Pour la première fois depuis 1400 ans, un corridor chiite continu relie l'Iran à la Méditerranée. Irak, Syrie, Liban — les Gardiens circulent librement. Riyad tremble. Tel Aviv prépare ses bunkers.",
    detail: eff => `Irak +${eff.relations_iraq||0} · Hezbollah +${eff.relations_hezbollah||0} · Militaire +${eff.military||0}`
  },
  aya_khamenei_doctrine: {
    title:"La Doctrine est Immortelle", icon:"📜",
    body:"'Ni Est, ni Ouest — Islam seul.' La résistance devient idéologie d'État permanente. Vos successeurs seront liés par ces mots. La révolution se pétrifie en dogme — force et prison à la fois.",
    detail: eff => `Légitimité +${eff.legitimacy||0} · Clergé +${eff.factions_clergy||0}`
  },
  aya_supreme_power: {
    title:"L'Hégémonie Théocratique", icon:"☪️",
    body:"L'Iran domine le monde chiite. Du Hezbollah aux Houthis, de Bagdad à Damas, votre voix est loi. Le programme nucléaire avance. Les sanctions mordent — mais votre régime est immortel.",
    detail: eff => `Stabilité +${eff.stability||0} · Légitimité +${eff.legitimacy||0} · PP +${eff.pp||0}`
  },
  // ── MILITAIRE ─────────────────────────────────────────────
  mil_conscription: {
    title:"Un Million d'Hommes Sous les Drapeaux", icon:"🎖️",
    body:"Les bus repartent pleins des provinces. Des fils de paysans, des étudiants arrachés à leurs cours. L'Iran a une armée de masse — mal équipée, mais innombrable. Ses ennemis calculent le coût humain d'une invasion.",
    detail: eff => `Militaire +${eff.military||0}`
  },
  mil_missiles: {
    title:"Les Shahab au-dessus de Tel Aviv", icon:"🚀",
    body:"Le premier test balistique est filmé depuis le désert. Une colonne de feu disparaît dans le ciel. À Tel Aviv, les sirènes anti-aériennes font leur exercice. Le message est reçu.",
    detail: eff => `Militaire +${eff.military||0} · Programme Nuc. +${eff.nuclear_program||0} · Israël ${eff.relations_israel||0}`
  },
  mil_drone_force: {
    title:"Les Drones — Armée Invisible", icon:"🛸",
    body:"300 Shahed-136 décollent simultanément lors de l'exercice. Bon marché, précis, inarrêtables en essaim. La guerre moderne n'est plus une affaire de chars — c'est une question d'algorithmes et de métal volant.",
    detail: eff => `Militaire +${eff.military||0}`
  },
  mil_air_defense: {
    title:"Le Bouclier S-300 est Opérationnel", icon:"🛡️",
    body:"Les batteries S-300 russes couvrent désormais l'ensemble du territoire. Les F-35 israéliens devront désormais y réfléchir à deux fois. Votre espace aérien est redevenu souverain.",
    detail: eff => `Militaire +${eff.military||0} · Pression Nuc. ${eff.nuclear_pressure||0}`
  },
  mil_proxy_network: {
    title:"Le Réseau de Proxies — Guerre Partout", icon:"🕸️",
    body:"Hezbollah, Hamas, Houthis, milices irakiennes, Fatemiyoun afghan — tous coordonnés depuis Téhéran. L'Iran peut frapper sans être frappé. Ses ennemis ont un ennemi partout et nulle part.",
    detail: eff => `Militaire +${eff.military||0} · Hezbollah +${eff.relations_hezbollah||0}`
  },
  mil_irgc_expand: {
    title:"Les Gardiens s'étendent", icon:"⚔️",
    body:"Les IRGC ouvrent des bureaux dans 12 provinces. Leurs entreprises emploient 500 000 personnes. Ils construisent des routes, des raffineries, des hôpitaux — et en échange, ils contrôlent tout.",
    detail: eff => `Militaire +${eff.military||0} · Stabilité +${eff.stability||0}`
  },
  mil_wmd_deterrence: {
    title:"La Dissuasion Chimique", icon:"⚗️",
    body:"Les laboratoires sont enterrés à 50 mètres. Les formules sont dans des coffres-forts séparés. L'Occident ne peut pas le prouver. Mais ils le savent. Et cette incertitude vaut une division blindée.",
    detail: eff => `Militaire +${eff.military||0} · Europe ${eff.relations_europe||0}`
  },
  // ── GUERRE ────────────────────────────────────────────────
  war_attack_israel: {
    title:"L'Opération Promesse Vraie — Le Feu Commence", icon:"💥",
    body:"Le ciel au-dessus de Tel Aviv s'illumine à 2h du matin. 300 drones, 100 missiles balistiques, 30 de croisière. L'Iron Dome intercepte 99%. Mais 1% passe. La région est en feu. Rien ne sera jamais comme avant.",
    detail: eff => `Popularité +${eff.popularity||0} — mais Guerre déclenchée`
  },
  war_nuclear_test: {
    title:"L'IRAN A LA BOMBE", icon:"☢️",
    body:"La déflagration illumine le désert de Lout. Le sismographe de l'AIEA enregistre 5.2 sur l'échelle de Richter. Trois heures plus tard, Joe Biden réunit le Conseil de Sécurité Nationale. Kim Jong-un envoie ses félicitations.",
    detail: eff => `+1 Ogive · Pression int. +${eff.nuclear_pressure||0} · Popularité +${eff.popularity||0}`
  },
  war_cyber_sabotage: {
    title:"Stuxnet en Sens Inverse", icon:"💻",
    body:"Le réseau électrique de Haïfa tombe pendant 6 heures. Des données bancaires de Tel Aviv sont exfiltrées. Mossad accuse Téhéran — Téhéran nie avec un grand sourire. La cyberguerre est le premier front invisible.",
    detail: eff => `Israël ${eff.relations_israel||0} · USA ${eff.relations_usa||0}`
  },
  war_aya_proxy_wars: {
    title:"L'Axe de Résistance — Offensive Simultanée", icon:"🔱",
    body:"En 72 heures : Hezbollah tire 3000 roquettes, les Houthis bloquent Bab-el-Mandeb, les milices irakiennes attaquent des bases US. L'Iran ne tire pas un coup. Mais l'Iran est partout.",
    detail: eff => `Hezbollah +${eff.relations_hezbollah||0} · Militaire +${eff.military||0}`
  },
  // ── ÉCONOMIE ──────────────────────────────────────────────
  eco_nationalize_oil: {
    title:"Le Pétrole Appartient au Peuple", icon:"⛽",
    body:"Le ministre du Pétrole annonce la nationalisation complète. Les techniciens étrangers quittent Téhéran en 48h. L'Iran récupère ses puits — et se retrouve seul pour les faire fonctionner. Pour le meilleur et pour le pire.",
    detail: eff => `Économie +${eff.economy||0} · Popularité +${eff.popularity||0}`
  },
  eco_russia_energy: {
    title:"L'Axe Énergétique Russo-Iranien", icon:"🔋",
    body:"Le tuyau qui relie Tabriz à Astrakhan commence à fonctionner. Les Russes paient en roubles — peu importe, c'est mieux que rien. L'Occident grince des dents mais ne peut pas couper ce pipeline.",
    detail: eff => `Économie +${eff.economy||0} · Russie +${eff.relations_russia||0}`
  },
  eco_sanctions_bust: {
    title:"Les Tankers Fantômes", icon:"🚢",
    body:"Un réseau de 400 sociétés écrans dans 30 pays. Des tankers qui coupent leur transpondeur GPS. Du pétrole vendu via Oman, la Malaisie, la Turquie. Le pétrole iranien coule encore — juste avec un drapeau différent.",
    detail: eff => `Économie +${eff.economy||0} · Bazaaris +${eff.factions_bazaaris||0}`
  },
  // ── DEM / REP ─────────────────────────────────────────────
  dem_elections: {
    title:"Les Premières Élections Libres", icon:"🗳️",
    body:"Des files d'attente devant les bureaux de vote depuis l'aube. Des vieillards qui n'avaient jamais voté. Des femmes sans voile dans les bureaux de scrutin. Le monde regarde. L'Iran choisit.",
    detail: eff => `Légitimité +${eff.legitimacy||0} · Popularité +${eff.popularity||0}`
  },
  rep_secular_constitution: {
    title:"La Constitution Laïque est Votée", icon:"📋",
    body:"La République Islamique est morte sur le papier. La nouvelle constitution sépare mosquée et État. Les ayatollahs dénoncent un 'complot sioniste'. La moitié du pays danse dans les rues.",
    detail: eff => `Légitimité +${eff.legitimacy||0} · Religiosity ${eff.religiosity||0}`
  },
  // ── SHAH ──────────────────────────────────────────────────
  shah_restore_order: {
    title:"La Contre-Révolution Commence", icon:"👑",
    body:"Les drapeaux impériaux réapparaissent sur les toits de Téhéran. La garde impériale sort de l'ombre. Pour des millions d'Iraniens en exil, c'est l'annonce qu'ils attendaient depuis 40 ans.",
    detail: eff => `Stabilité +${eff.stability||0} · Royalistes +${eff.factions_royalists||0}`
  },
  farah_iron_lady: {
    title:"La Shahbanu Prend les Rênes", icon:"👸",
    body:"Farah Pahlavi, 84 ans, entre dans la salle de presse internationale. Droite, impériale, les cheveux blancs. 'L'Iran mérite mieux que 40 ans de honte.' Silence dans la salle. Puis les applaudissements.",
    detail: eff => `Légitimité +${eff.legitimacy||0} · Popularité +${eff.popularity||0}`
  },
  farah_iman_succession: {
    title:"Iman Pahlavi — La Relève", icon:"✨",
    body:"Pour la première fois, Farah Pahlavi présente publiquement Iman à ses côtés. 'L'avenir de l'Iran a un visage.' Iman, 28 ans, parle persan, anglais, français. La diaspora verse des larmes devant les écrans.",
    detail: eff => `Légitimité +${eff.legitimacy||0} · Royalistes +${eff.factions_royalists||0}`
  },
  // ── ÉCONOMIE ──────────────────────────────────────────────
  eco_china_belt: {
    title:"La Route de la Soie Nucléaire", icon:"🇨🇳",
    body:"Des dizaines de milliards de yuans arrivent à Téhéran. Les Chinois construisent des autoroutes, des ports, des raffineries — en échange d'un pétrole bradé et d'une loyauté stratégique. L'Iran entre dans l'orbite de Pékin.",
    detail: eff => `Économie +${eff.economy||0} · Chine +${eff.relations_china||0}`
  },
  eco_crypto_sanctions: {
    title:"Le Rial Numérique — Contourner SWIFT", icon:"💻",
    body:"Des fermes de minage dans les montagnes de l'Alborz. Des wallets Bitcoin pour les exportations pétrolières. Les sanctions américaines sont devenues poreuses. Le Trésor américain est furieux — et impuissant.",
    detail: eff => `Économie +${eff.economy||0} · Bazaaris +${eff.factions_bazaaris||0}`
  },
  eco_industrialise: {
    title:"L'Industrialisation — Fordisme Islamique", icon:"🏭",
    body:"Les cheminées d'Esfahan crachent de la fumée pour la première fois depuis des années. Des aciéries, des usines automobiles, des cimenteries. L'Iran commence à fabriquer ce qu'il achetait avant. Lentement. Douloureusement. Mais il fabrique.",
    detail: eff => `Économie +${eff.economy||0} · Chômage réduit`
  },
  eco_tech_sector: {
    title:"La Silicon Valley Persane", icon:"📱",
    body:"Trois mille startups à Téhéran. Des ingénieurs qui lisaient le Coran le matin codent des apps le soir. Malgré les sanctions, l'Iran a produit plus de licornes technologiques que toute la région. Le génie persan s'adapte.",
    detail: eff => `Économie +${eff.economy||0} · Popularité +${eff.popularity||0}`
  },
  eco_defense_industry: {
    title:"Le Complexe Militaro-Industriel Iranien", icon:"⚙️",
    body:"Drones Shahed assemblés à la chaîne. Missiles Fateh produits localement. L'Iran n'a plus besoin d'importer ce qu'il vendait jadis. Ses drones sont moins chers que les F-35 et plus simples à remplacer.",
    detail: eff => `Militaire +${eff.military||0} · Économie +${eff.economy||0}`
  },
  // ── MILITAIRE ─────────────────────────────────────────────
  mil_cyber_unit: {
    title:"Le Cyber-Corps — Guerre Invisible", icon:"🔐",
    body:"L'unité 8200 israélienne a Stuxnet. L'Iran a maintenant APT33, APT34, Charming Kitten. Des dizaines de milliers d'ordinateurs infectés aux USA, en Arabie Saoudite, en Israël. La cyberguerre n'a pas de front.",
    detail: eff => `Militaire +${eff.military||0}`
  },
  // ── AYA ───────────────────────────────────────────────────
  aya_basij: {
    title:"Les Bassidji — Milice du Peuple de Dieu", icon:"👊",
    body:"Deux millions de volontaires enregistrés. Chaque quartier a sa caserne Bassidji. Ils répriment les manifestations, surveillent les voisins, assurent la cohésion sociale par la peur. Le régime a des yeux partout.",
    detail: eff => `Militaire +${eff.military||0} · Révolutionnaires +${eff.factions_revolutionaries||0} · Stabilité +${eff.stability||0}`
  },
  aya_friday_prayer: {
    title:"Les Prêches du Vendredi — Propagande Divine", icon:"🕌",
    body:"Chaque vendredi, 60 000 imams lisent le même sermon approuvé par le Bureau du Guide. La radio relaie. Les écoles répètent. La foi devient politique, et la politique devient foi. Le pouvoir est invisible car il est partout.",
    detail: eff => `Religiosité +${eff.religiosity||0} · Clergé +${eff.factions_clergy||0} · Légitimité +${eff.legitimacy||0}`
  },
  aya_cultural_revolution: {
    title:"La Révolution Culturelle Islamique", icon:"📚",
    body:"Les universités rouvrent épurées. Les professeurs laïcs ont disparu — certains en prison, d'autres en exil. Les manuels ont été récrits. La jeunesse apprendra désormais que la Révolution était inévitable et que Dieu est de notre côté.",
    detail: eff => `Religiosité +${eff.religiosity||0} · Réformistes ${eff.factions_reformists||0}`
  },
  aya_mahdi_doctrine: {
    title:"L'Attente du Mahdi — Politique Eschatologique", icon:"🌙",
    body:"L'Iran ne fait pas seulement de la politique — il prépare le retour du Mahdi. La Révolution est cosmique. Chaque missile, chaque proxy, chaque enrichissement uranifère rapproche la fin de l'ère de l'injustice. Cette foi donne une puissance que les sanctions ne peuvent pas acheter.",
    detail: eff => `Religiosité +${eff.religiosity||0} · Clergé +${eff.factions_clergy||0} · Révolutionnaires +${eff.factions_revolutionaries||0}`
  },
  // ── SHAH ──────────────────────────────────────────────────
  shah_modernisation: {
    title:"La Révolution Blanche — Acte II", icon:"⚪",
    body:"Autoroutes. Universités mixtes. Hôpitaux modernes dans les villages. Le Shah avait commencé en 1963 — vous continuez. L'Iran se sécularise à toute vitesse. Le clergé gronde mais la population apprécie.",
    detail: eff => `Économie +${eff.economy||0} · Popularité +${eff.popularity||0} · Religiosité ${eff.religiosity||0}`
  },
  shah_western_alliance: {
    title:"Le Pilier du Golfe — Alliance Occidentale", icon:"🤝",
    body:"Nixon et Kissinger avaient un plan pour l'Iran comme 'gendarme du Golfe'. Vous le réactivez. Des F-16, des conseillers militaires, des contrats pétroliers. En échange : l'Iran protège les routes du pétrole. Le deal est mutuel — et solide.",
    detail: eff => `USA +${eff.relations_usa||0} · Militaire +${eff.military||0} · Économie +${eff.economy||0}`
  },
  shah_return_shah: {
    title:"Reza Pahlavi II Foule le Sol de Téhéran", icon:"👑",
    body:"L'avion présidentiel atterrit à Mehrabad. La foule — des centaines de milliers — retient son souffle. Reza descend la passerelle. Silence. Puis une vague humaine qui hurle son nom. 44 ans. Aujourd'hui l'histoire reprend son cours.",
    detail: eff => `Légitimité +${eff.legitimacy||0} · Stabilité +${eff.stability||0} · USA +${eff.relations_usa||0}`
  },
  farah_triumphant_return: {
    title:"Le Retour Triomphal — Farah à Téhéran", icon:"👸",
    body:"Farah Pahlavi, 87 ans, entre dans le Palais Niavaran pour la première fois depuis 1979. Elle s'arrête. Regarde les meubles couverts de poussière. Les photos sur les murs. Elle dit simplement : 'Nous sommes revenus.' Dans la salle, tout le monde pleure.",
    detail: eff => `Légitimité +${eff.legitimacy||0} · Popularité +${eff.popularity||0}`
  },
  // ── DÉMOCRATIE ────────────────────────────────────────────
  dem_civil_society: {
    title:"La Société Civile Renaît", icon:"🌱",
    body:"Des centaines d'ONG enregistrées en un an. Des syndicats libres. Une presse indépendante. Des associations de femmes, d'étudiants, de minorités. L'Iran apprend ce qu'il n'a jamais vraiment eu : la citoyenneté.",
    detail: eff => `Légitimité +${eff.legitimacy||0} · Popularité +${eff.popularity||0} · Réformistes +${eff.factions_reformists||0}`
  },
  dem_free_press: {
    title:"La Presse Libre — Le Quatrième Pouvoir", icon:"📰",
    body:"Pour la première fois depuis 1979, un journal critique le gouvernement en première page. Le gouvernement ne ferme pas le journal. C'est peut-être le signe le plus fort que quelque chose a vraiment changé.",
    detail: eff => `Légitimité +${eff.legitimacy||0} · Popularité +${eff.popularity||0}`
  },
  dem_new_republic: {
    title:"La IIe République — L'Iran Démocratique", icon:"🏛️",
    body:"La constitution est votée à 73%. Le Parlement est élu au suffrage universel. Le président est responsable devant les citoyens. Un pays qui a vécu sous le Shah, sous Khomeini, sous les sanctions, choisit aujourd'hui sa propre voie.",
    detail: eff => `Légitimité +${eff.legitimacy||0} · Popularité +${eff.popularity||0} · USA +${eff.relations_usa||0}`
  },
  // ── RÉPUBLICAIN ───────────────────────────────────────────
  rep_peace_usa: {
    title:"La Réconciliation Américano-Iranienne", icon:"🕊️",
    body:"L'ambassade américaine à Téhéran rouvre ses portes — 44 ans après la prise d'otages. Un diplomate américain serre la main d'un diplomate iranien sur le même perron. Les photographes immortalisent l'instant. Le monde n'y croyait plus.",
    detail: eff => `USA +${eff.relations_usa||0} · Économie +${eff.economy||0} · Pression nuc. ${eff.nuclear_pressure||0}`
  },
  rep_nato_observer: {
    title:"L'Iran — Partenaire de l'OTAN", icon:"🛡️",
    body:"Le secrétaire général de l'OTAN accueille l'Iran comme 'partenaire privilégié'. Des exercices militaires conjoints en Méditerranée orientale. Des renseignements partagés. L'impensable est devenu stratégie.",
    detail: eff => `Militaire +${eff.military||0} · USA +${eff.relations_usa||0} · Europe +${eff.relations_europe||0}`
  },
  // ── SOCIALISTE ────────────────────────────────────────────
  soc_workers_party: {
    title:"Le Parti des Travailleurs — La Gauche Prend Sa Place", icon:"✊",
    body:"Le syndicat des enseignants se réunit légalement pour la première fois depuis la Révolution. Les ouvriers de l'acier d'Esfahan élisent leurs délégués. Quelque chose que l'on appelait 'communisme' en 1979 s'appelle maintenant 'démocratie sociale'.",
    detail: eff => `Communistes +${eff.factions_communists||0} · Économie +${eff.economy||0} · Russie +${eff.relations_russia||0}`
  },
  soc_nationalisation: {
    title:"La Grande Nationalisation", icon:"🏗️",
    body:"Les multinationales ont 30 jours pour partir. Les banques sont nationalisées. Le pétrole retourne à l'État — vraiment, cette fois. Les marchés mondiaux plongent. L'Iran n'en a rien à faire. Pour la première fois, l'économie appartient aux Iraniens.",
    detail: eff => `Économie +${eff.economy||0} · Communistes +${eff.factions_communists||0} · Bazaaris ${eff.factions_bazaaris||0}`
  },
  soc_land_reform: {
    title:"La Réforme Agraire — La Terre aux Paysans", icon:"🌾",
    body:"Des millions de paysans reçoivent leurs titres de propriété. Dans les villages du Khuzestan, les fellahs pleurent. Les grands propriétaires terriens — clercs et militaires confondus — crient à la spoliation. L'Iran rural change pour la première fois depuis des siècles.",
    detail: eff => `Popularité +${eff.popularity||0} · Communistes +${eff.factions_communists||0}`
  },
  // ── COMMUNISTE ────────────────────────────────────────────
  com_persian_soviet: {
    title:"La République Populaire de Perse est Proclamée", icon:"☭",
    body:"Le drapeau rouge et vert est hissé sur le Parlement. Le Parti Tudeh — interdit depuis 1953, écrasé depuis 1983 — gouverne Téhéran. Une révolution dans la révolution. L'histoire iranienne n'avait pas prévu ce chapitre.",
    detail: eff => `Légitimité +${eff.legitimacy||0} · Militaire +${eff.military||0} · Communistes +${eff.factions_communists||0}`
  },
  // ── PAYDARI ───────────────────────────────────────────────
  paydari_rise: {
    title:"Mesbah Yazdi — Le Courant de l'Islam Pur", icon:"⚡",
    body:"L'ayatollah Mesbah Yazdi prend la direction. Ses sermons sont sans équivoque : la démocratie est un péché. La légitimité vient de Dieu seul. Les Bassidji l'adorent. Les réformistes tremblent. L'Iran va plus loin à droite que Khomeini lui-même n'avait osé.",
    detail: eff => `Clergé +${eff.factions_clergy||0} · Révolutionnaires +${eff.factions_revolutionaries||0}`
  },
};

function showFocusResultPopup(focusId, effects, quickMode){
  queuePopup(()=>_renderFocusResult(focusId, effects, quickMode));
}
function _renderFocusResult(focusId, effects, quickMode){
  const narrative = FOCUS_RESULT_NARRATIVES[focusId];
  // Build effects summary from actual applied effects
  const effLines = [];
  if(effects){
    if(effects.economy && effects.economy > 0)    effLines.push('<span class="effect-pos">+'+effects.economy+' Économie</span>');
    if(effects.economy && effects.economy < 0)    effLines.push('<span class="effect-neg">'+effects.economy+' Économie</span>');
    if(effects.stability && effects.stability > 0) effLines.push('<span class="effect-pos">+'+effects.stability+' Stabilité</span>');
    if(effects.stability && effects.stability < 0) effLines.push('<span class="effect-neg">'+effects.stability+' Stabilité</span>');
    if(effects.legitimacy && effects.legitimacy > 0) effLines.push('<span class="effect-pos">+'+effects.legitimacy+' Légitimité</span>');
    if(effects.legitimacy && effects.legitimacy < 0) effLines.push('<span class="effect-neg">'+effects.legitimacy+' Légitimité</span>');
    if(effects.popularity && effects.popularity > 0) effLines.push('<span class="effect-pos">+'+effects.popularity+' Popularité</span>');
    if(effects.popularity && effects.popularity < 0) effLines.push('<span class="effect-neg">'+effects.popularity+' Popularité</span>');
    if(effects.military && effects.military !== 0)   effLines.push('<span class="effect-'+(effects.military>0?'pos':'neg')+'">'+(effects.military>0?'+':'')+effects.military+' Militaire</span>');
    if(effects.nuclear_program)  effLines.push('<span class="effect-neu">+'+effects.nuclear_program+' Programme Nuc.</span>');
    if(effects.nuclear_warheads) effLines.push('<span class="effect-neu" style="color:#e74c3c">⚠ +'+effects.nuclear_warheads+' Ogive nucléaire</span>');
    if(effects.relations_usa)    effLines.push('<span class="effect-'+(effects.relations_usa>0?'pos':'neg')+'">'+(effects.relations_usa>0?'+':'')+effects.relations_usa+' USA</span>');
    if(effects.relations_israel) effLines.push('<span class="effect-'+(effects.relations_israel>0?'pos':'neg')+'">'+(effects.relations_israel>0?'+':'')+effects.relations_israel+' Israël</span>');
    if(effects.relations_russia) effLines.push('<span class="effect-pos">+'+effects.relations_russia+' Russie</span>');
    if(effects.relations_china)  effLines.push('<span class="effect-pos">+'+effects.relations_china+' Chine</span>');
    if(effects.relations_hezbollah) effLines.push('<span class="effect-pos">+'+effects.relations_hezbollah+' Hezbollah</span>');
    if(effects.nuclear_pressure) effLines.push('<span class="effect-'+(effects.nuclear_pressure>0?'neg':'pos')+'">'+(effects.nuclear_pressure>0?'+':'')+effects.nuclear_pressure+' Pression Int.</span>');
  }

  const title  = narrative ? narrative.title : 'Focus Accompli';
  const icon   = narrative ? narrative.icon  : '✅';
  const body   = narrative ? narrative.body  : 'Les effets de ce focus ont été appliqués.';

  const ov = document.getElementById('popup-overlay');
  const box = document.createElement('div');
  box.className = 'popup-box';
  box.innerHTML =
    '<div style="height:3px;background:linear-gradient(90deg,#52b788,#c9a84c)"></div>'+
    '<div class="popup-header">'+
      '<div class="popup-icon" style="font-size:28px">'+icon+'</div>'+
      '<div>'+
        '<div class="popup-title">'+title+'</div>'+
        '<div class="popup-subtitle" style="color:#52b788">✅ Focus accompli</div>'+
      '</div>'+
    '</div>'+
    '<div class="popup-body" style="font-size:13px;line-height:1.7;color:#d4c5a9;font-family:Georgia,serif;font-style:italic">'+body+'</div>'+
    (effLines.length ? '<div style="padding:0 16px 12px;display:flex;flex-wrap:wrap;gap:6px" class="choice-effects">'+effLines.join('')+'</div>' : '')+
    '<div class="popup-choices" id="focus-result-btns"></div>';
  ov.innerHTML=''; ov.appendChild(box); ov.classList.remove('hidden');
  const cont = document.getElementById('focus-result-btns');
  const btn = document.createElement('button');
  btn.className='choice-btn';
  btn.innerHTML='<span class="choice-num">→</span><div class="choice-text">Continuer à gouverner</div>';
  if(!quickMode){
    btn.addEventListener('click',()=>{ closePopup(); renderAll(); });
  } else {
    btn.style.display='none'; // hidden in quick mode — auto-closes
    setTimeout(()=>closePopup(), 1200);
  }
  cont.appendChild(btn);
}

function completeFocus(id){
  const f=FOCUSES[id];
  G.completedFocuses.push(id);
  G.activeFocus=null;
  G.activeFocusTurns=0;
  applyEffects(f.effects);
  if(f.pathTrigger){ G.path=f.pathTrigger; Music.switchTo(Music.trackForPath(G.path)); setTimeout(renderPathFlag, 200); }
  // War triggers from focuses
  if(id==='war_attack_israel' && !G.warWithIsrael){ setTimeout(()=>triggerWarWithIsrael(), 1200); }
  if(id==='war_nuclear_test'){ G.nuclear.international_pressure = clamp(G.nuclear.international_pressure+40); }
  if(f.leaderChange && LEADERS[f.leaderChange]){
    let newLid = f.leaderChange;
    // Adapt leader to historical context
    if(newLid==='tudeh' && G.year >= 1991){
      // After USSR collapse, Toudeh ideology shifts - use post-Soviet leader
      newLid = 'nooriala';
    }
    if(newLid==='mosaddegh' && G.year >= 1968){
      // Mosaddegh died 1967 - use Bazargan as democratic symbol
      newLid = 'bazargan';
    }
    // Iman Pahlavi trop jeune (née 1992, min 30 ans pour gouverner)
    if(newLid==='imanPahlavi' && G.year < 2020){
      addLog('⚠ Iman Pahlavi est trop jeune pour gouverner avant 2020. Succession reportée.','warning');
      return;
    }
    // Alt-timeline leaders (Mesbah, Khamenei-R, Moussavi-C) : bypass deathYear check
    const newL = LEADERS[newLid] || LEADERS[f.leaderChange];
    if(newL){
      G.currentLeader = newL;
      G.seenTermEnd = null;
      if(!G.leaderStartYear) G.leaderStartYear={};
      G.leaderStartYear[newL.id] = G.year;
      showLeaderChange(G.currentLeader,'Suite au focus "'+f.title+'", un nouveau dirigeant prend les rênes.');
    }
  }
  addLog('✅ Focus complété : "'+f.title+'"','success');
  try{ SFX.focus_complete(); }catch(e){}
  if(f.isChoicePoint){
    const hasNarr = !!(FOCUS_RESULT_NARRATIVES && FOCUS_RESULT_NARRATIVES[id]);
    if(hasNarr) showFocusResultPopup(id, f.effects, true);
    showPathChoicePopup(f.id, f.isChoicePoint);
  } else {
    showFocusResultPopup(id, f.effects, false);
  }
}

// ============================================================
// RENDER
// ============================================================
function renderAll(){
  renderTopBar();
  renderLeftPanel();
  renderFocusTree();
  renderMap();
  renderPolitics();
  renderNuclear();
  renderEconomy();
  renderActions();
  renderDiplomacyRelations();
  renderMiniRelations();
  renderLog();
}

function renderDiplomacyRelations(){
  const el = document.getElementById('diplomacy-relations');
  if(!el) return;
  const countries = [
    {key:'usa', label:'États-Unis', flag:'🇺🇸'},
    {key:'israel', label:'Israël', flag:'🇮🇱'},
    {key:'russia', label:'Russie', flag:'🇷🇺'},
    {key:'china', label:'Chine', flag:'🇨🇳'},
    {key:'saudiArabia', label:'Arabie Saoudite', flag:'🇸🇦'},
    {key:'europe', label:'Europe', flag:'🇪🇺'},
    {key:'hezbollah', label:'Hezbollah', flag:'💣'},
    {key:'iraq', label:'Irak', flag:'🇮🇶'},
  ];
  el.innerHTML = countries.map(c=>{
    const rel = G.relations[c.key]||0;
    const cap = getIdeologyCap(c.key);
    const pct = Math.round((rel+100)/200*100);
    const capPct = Math.round((cap.cap+100)/200*100);
    const color = rel>40?'#52b788':rel>10?'#c9a84c':rel>-20?'#e67e22':'#e74c3c';
    const atCap = rel >= cap.cap - 3;
    return '<div style="margin-bottom:10px">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px">'+
      '<span style="font-size:12px">'+ c.flag +' '+ c.label +'</span>'+
      '<span style="font-size:12px;color:'+color+'">'+( rel>0?'+':'')+rel+(atCap?' 🚫':'')+
      '<span style="font-size:10px;color:#7a6a52;margin-left:4px">/ '+cap.cap+'</span></span>'+
      '</div>'+
      '<div style="background:rgba(255,255,255,0.05);height:4px;border-radius:2px;position:relative">'+
      '<div style="background:'+color+';height:100%;width:'+pct+'%;border-radius:2px;transition:width 0.3s"></div>'+
      '<div style="position:absolute;top:-2px;width:2px;height:8px;background:rgba(201,168,76,0.5);left:'+capPct+'%"></div>'+
      '</div>'+
      (cap.reason?'<div style="font-size:10px;color:#5a4a32;margin-top:2px;font-style:italic">'+cap.reason.substring(0,60)+'</div>':'')+
    '</div>';
  }).join('');
}

function renderMiniRelations(){
  const el = document.getElementById('mini-relations');
  if(!el) return;
  const top3 = [
    {key:'usa', flag:'🇺🇸'}, {key:'russia', flag:'🇷🇺'}, {key:'israel', flag:'🇮🇱'},
    {key:'saudiArabia', flag:'🇸🇦'}, {key:'china', flag:'🇨🇳'},
  ];
  el.innerHTML = top3.map(c=>{
    const rel = G.relations[c.key]||0;
    const color = rel>30?'#52b788':rel>0?'#c9a84c':rel>-40?'#e67e22':'#e74c3c';
    const furl = FLAG_IMAGES[c.key];
    const fhtml = furl ? '<img src="'+furl+'" style="width:24px;height:16px;object-fit:cover;vertical-align:middle;border:1px solid rgba(255,255,255,0.15)" data-fb="'+c.flag+'" onerror="this.replaceWith(document.createTextNode(this.dataset.fb))">' : c.flag;
    return '<span style="margin-right:8px;display:inline-flex;align-items:center;gap:3px">'+fhtml+' <span style="font-size:11px;color:'+color+'">'+(rel>0?'+':'')+rel+'</span></span>';
  }).join('');
}

function renderTopBar(){
  const stats=[
    {icon:'⚖️',label:'Stabilité',  v:Math.round(G.stability||0),  k:'stability'},
    {icon:'👥',label:'Popularité', v:Math.round(G.popularity||0), k:'popularity'},
    {icon:'⚖',label:'Légitimité', v:Math.round(G.legitimacy||0), k:'legitimacy'},
    {icon:'💰',label:'Économie',   v:Math.round(G.economy||0),    k:'economy'},
    {icon:'⚔️',label:'Militaire',  v:Math.round(G.military||0),   k:'military'},
    {icon:'🕌',label:'Religiosité',v:Math.round(G.religiosity||0),k:'religiosity'},
    {icon:'⚡',label:'P.Pol.',     v:Math.round(G.pp||0),          k:'pp'},
  ];
  const el=document.getElementById('tb-stats'); if(!el) return;
  el.innerHTML='';
  stats.forEach(s=>{
    const color=s.v>=60?'#52b788':s.v>=35?'#c9a84c':'#e74c3c';
    const d=document.createElement('div'); d.className='tb-stat';
    // Sparkline SVG
    const hist = G.statHistory && G.statHistory[s.k];
    let sparkSvg = '';
    if(hist && hist.length > 1){
      const W=36, H=16, pts=hist.slice(-10);
      const mn=Math.min(...pts), mx=Math.max(...pts);
      const range=mx-mn||1;
      const coords=pts.map((v,i)=>{
        const x=Math.round((i/(pts.length-1))*W);
        const y=Math.round(H-((v-mn)/range)*(H-2)-1);
        return x+','+y;
      }).join(' ');
      sparkSvg=`<svg width="${W}" height="${H}" style="display:block;opacity:0.7"><polyline points="${coords}" fill="none" stroke="${color}" stroke-width="1.5"/></svg>`;
    }
    d.innerHTML=`<span class="stat-icon">${s.icon}</span><div><div class="stat-val" style="color:${color}">${s.v}</div><div class="stat-label">${s.label}</div></div><div class="stat-bar"><div class="stat-fill" style="width:${Math.min(100,Math.max(0,s.v))}%;background:${color}"></div></div>${sparkSvg}`;
    el.appendChild(d);
  });
  const tb=document.getElementById('tb-date'); if(tb) tb.textContent=(MONTHS_FR||MONTHS||[])[G.month]+' '+G.year;
  const tl=document.getElementById('tb-leader-name'); if(tl) tl.textContent=G.currentLeader?G.currentLeader.name:'—';
}

function renderLeftPanel(){
  const l=G.currentLeader;
  const portraitEl = document.getElementById('lp-portrait');
  portraitEl.innerHTML = '';
  const wrap = leaderImg(l.id, 52);
  if(wrap){
    portraitEl.appendChild(wrap);
  } else {
    portraitEl.textContent = l.portrait;
  }
  document.getElementById('lp-name').textContent=l.name;
  document.getElementById('lp-title').textContent=l.title;
  document.getElementById('lp-ideology').innerHTML='<span class="'+l.ideology+'">'+l.ideologyLabel+'</span>';

  const tr=document.getElementById('lp-traits');
  tr.innerHTML='';
  (l.traits||[]).forEach(t=>{
    const s=document.createElement('span');
    s.className='trait '+(t.pos===true?'trait-pos':t.pos===false?'trait-neg':'trait-neu');
    s.textContent=t.label;
    tr.appendChild(s);
  });

  const pathClasses={shah:'path-shah',aya:'path-aya',dem:'path-dem',rep:'path-rep',soc:'path-soc',com:'path-com'};
  const pd=document.getElementById('path-display');
  pd.textContent=getPathName(G.path);
  pd.className='path-badge '+(pathClasses[G.path]||'path-neu');

  const fNames={revolutionaries:'Révolutionnaires',clergy:'Clergé',military:'Armée',reformists:'Réformistes',nationalists:'Nationalistes',communists:'Communistes',royalists:'Royalistes',bazaaris:'Bazaaris'};
  const fColors={revolutionaries:'#e67e22',clergy:'#f39c12',military:'#7f8c8d',reformists:'#4a9eda',nationalists:'#52b788',communists:'#e74c3c',royalists:'#9b59b6',bazaaris:'#c9a84c'};
  const fl=document.getElementById('factions-list');
  fl.innerHTML='';
  for(const [k,v] of Object.entries(G.factions)){
    const row=document.createElement('div');
    row.className='faction-row';
    row.innerHTML='<div class="faction-name">'+(fNames[k]||k)+'</div><div class="faction-bar"><div class="faction-fill" style="width:'+v+'%;background:'+(fColors[k]||'#c9a84c')+'"></div></div><div class="faction-pct">'+v+'%</div>';
    fl.appendChild(row);
  }

  const indicators=[
    {label:'Menace de coup',v:G.coupThreat,color:'#e74c3c'},
    {label:'Risque révolution',v:G.revolutionThreat,color:'#e67e22'},
    {label:'Pression US',v:Math.max(0,-G.relations.usa),color:'#4a9eda'},
  ];
  const il=document.getElementById('indicators-list');
  il.innerHTML='';
  indicators.forEach(i=>{
    const row=document.createElement('div');
    row.className='faction-row';
    row.innerHTML='<div class="faction-name" style="font-size:11px">'+i.label+'</div><div class="faction-bar"><div class="faction-fill" style="width:'+i.v+'%;background:'+i.color+'"></div></div><div class="faction-pct">'+i.v+'%</div>';
    il.appendChild(row);
  });

  document.getElementById('sanction-bar').classList.toggle('visible',G.nuclear.sanctions);
  const sanctBarEl = document.getElementById('sanction-bar');
  if(sanctBarEl && G.nuclear.sanctions && G.sanctionTurns > 0){
    const sev = Math.min(12, 3 + Math.floor(G.sanctionTurns / 4));
    sanctBarEl.title = 'Sanctions actives depuis '+G.sanctionTurns+' mois — coût: -'+sev+' économie/mois';
    sanctBarEl.querySelector && sanctBarEl.querySelectorAll('span').forEach(s=>{ if(s.dataset.sanct) s.textContent = 'SANCTIONS (−'+sev+'/mois)'; });
  }
  document.getElementById('nuclear-alert').classList.toggle('visible',G.nuclear.warheads>0||G.nuclear.international_pressure>80);
}

function renderFocusTree(){
  const afb=document.getElementById('active-focus-bar');
  if(G.activeFocus){
    afb.classList.add('visible');
    document.getElementById('afb-name').textContent=FOCUSES[G.activeFocus].title;
    const pct=((G.activeFocusTotalTurns-G.activeFocusTurns)/G.activeFocusTotalTurns*100);
    document.getElementById('afb-fill').style.width=pct+'%';
    document.getElementById('afb-turns').textContent=G.activeFocusTurns+' tour(s) restant(s)';
  } else {
    afb.classList.remove('visible');
  }

  const container=document.getElementById('focus-tree-content');
  container.innerHTML='';

  // Root focuses
  const rootDiv=document.createElement('div');
  rootDiv.style.cssText='display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-bottom:24px;padding-bottom:20px;border-bottom:1px solid rgba(201,168,76,0.15)';
  ['root_consolidate','root_economy'].forEach(id=>{ rootDiv.appendChild(makeFocusNode(id)); });
  container.appendChild(rootDiv);

  // 3 branches
  const branchContainer=document.createElement('div');
  branchContainer.className='focus-branch-container';

  // Eco branch
  const ecoDiv=makeBranch('Economie Nationale','path-eco',
    [['eco_oil_ministry'],['eco_nationalize_oil','eco_bazar_reform'],['eco_industrialise','eco_russia_energy'],['eco_china_belt','eco_sanctions_bust','eco_welfare_state'],['eco_tech_sector','eco_nuclear_civil','eco_tourism'],['eco_defense_industry','eco_gas_north','eco_crypto_sanctions','eco_food_sovereign']]
  );
  branchContainer.appendChild(ecoDiv);

  // Mil branch
  // Dynamic military branch based on current path
  let milLabel, milRows, warLabel, warRows;

  if(G.path==='aya'){
    milLabel = '☪️ Jihad & Résistance';
    milRows = [
      ['mil_conscription'],
      ['mil_irgc_expand','mil_navy_gulf'],
      ['mil_missiles','mil_drone_force','mil_cyber_unit'],
      ['mil_proxy_network','mil_warbonds'],
      ['mil_air_defense','mil_submarine','mil_wmd_deterrence'],
      ['mil_space_program','mil_elite_forces'],
      ['aya_mil_martyrdom'],
      ['aya_mil_holy_war'],
      ['aya_mil_shia_crescent'],
    ];
    warLabel = '⚔️ Opérations de Résistance';
    warRows = [
      ['war_cyber_sabotage','war_threaten_gulf'],
      ['war_attack_israel','war_iraq_influence','war_yemen_houthis'],
      ['war_saudi_war','war_syria_intervention'],
      ['war_lebanon_front','war_gulf_mines','war_karbala_operation'],
      ['war_nuclear_test','war_strait_close'],
      ['war_aya_proxy_wars'],
    ];
  } else if(G.path==='shah'){
    milLabel = '👑 Empire & Puissance Militaire';
    milRows = [
      ['mil_conscription'],
      ['mil_navy_gulf','mil_warbonds'],
      ['mil_missiles','mil_drone_force','mil_cyber_unit'],
      ['mil_air_defense','mil_submarine','mil_wmd_deterrence'],
      ['mil_space_program','mil_elite_forces'],
      ['shah_mil_imperial_army'],
      ['shah_mil_superpower','shah_mil_nato_link'],
    ];
    warLabel = '🏛 Opérations Impériales';
    warRows = [
      ['war_threaten_gulf','war_cyber_sabotage'],
      ['war_israel_alliance','war_persian_gulf_control'],
      ['war_iraq_influence','war_saudi_war'],
      ['war_gulf_mines','war_strait_close'],
      ['war_nuclear_test'],
    ];
  } else if(G.path==='com'){
    milLabel = '☭ Armée du Peuple';
    milRows = [
      ['mil_conscription'],
      ['mil_irgc_expand','mil_navy_gulf'],
      ['mil_missiles','mil_drone_force','mil_cyber_unit'],
      ['mil_proxy_network','mil_warbonds'],
      ['mil_air_defense','mil_wmd_deterrence'],
      ['com_mil_red_army'],
      ['com_mil_union','com_mil_nukes_people'],
    ];
    warLabel = '🔴 Guerres Révolutionnaires';
    warRows = [
      ['war_cyber_sabotage','war_threaten_gulf'],
      ['war_iraq_influence','war_yemen_houthis'],
      ['war_saudi_war','war_syria_intervention'],
      ['war_nuclear_test','war_gulf_mines'],
      ['war_com_peoples_war'],
      ['war_com_arab_revolution'],
    ];
  } else if(G.path==='soc'){
    milLabel = '✊ Défense Progressiste';
    milRows = [
      ['mil_conscription'],
      ['mil_navy_gulf','mil_warbonds'],
      ['mil_missiles','mil_drone_force','mil_cyber_unit'],
      ['mil_air_defense','mil_submarine'],
      ['soc_mil_peoples_guard'],
      ['soc_mil_nonaligned'],
    ];
    warLabel = '🕊️ Opérations Défensives';
    warRows = [
      ['war_cyber_sabotage','war_threaten_gulf'],
      ['war_iraq_influence','war_syria_intervention'],
      ['war_gulf_mines','war_nuclear_test'],
    ];
  } else if(G.path==='dem'||G.path==='rep'){
    milLabel = '🏛 Forces Armées Démocratiques';
    milRows = [
      ['mil_conscription'],
      ['mil_navy_gulf','mil_warbonds'],
      ['mil_missiles','mil_drone_force','mil_cyber_unit'],
      ['mil_air_defense','mil_submarine'],
      ['mil_space_program','mil_elite_forces'],
      ['dem_peacekeeping','rep_border_defense'],
      ['dem_intel_reform'],
    ];
    warLabel = '🌍 Opérations & Maintien de la Paix';
    warRows = [
      ['war_cyber_sabotage','war_threaten_gulf'],
      ['war_iraq_influence'],
      ['war_gulf_mines','war_nuclear_test'],
    ];
  } else {
    milLabel = '⚔️ Forces Armées';
    milRows = [
      ['mil_conscription'],
      ['mil_irgc_expand','mil_navy_gulf'],
      ['mil_missiles','mil_drone_force','mil_cyber_unit'],
      ['mil_proxy_network','mil_warbonds'],
      ['mil_air_defense','mil_submarine','mil_wmd_deterrence'],
      ['mil_space_program','mil_elite_forces'],
    ];
    warLabel = '💥 Opérations de Guerre';
    warRows = [
      ['war_threaten_gulf','war_cyber_sabotage'],
      ['war_attack_israel','war_iraq_influence','war_yemen_houthis'],
      ['war_saudi_war','war_syria_intervention'],
      ['war_lebanon_front','war_gulf_mines','war_karbala_operation'],
      ['war_nuclear_test','war_strait_close'],
    ];
  }

  const milDiv=makeBranch(milLabel,'path-mil', milRows);
  branchContainer.appendChild(milDiv);

  // War branch — dynamic per path
  const warDiv=makeBranch(warLabel,'path-war', warRows);
  branchContainer.appendChild(warDiv);

  // ══════════════════════════════════════════════════════════
  // POST-USA INTERVENTION : arbre filtré selon le choix
  // ══════════════════════════════════════════════════════════
  if(G.postUSAIntervention){
    const ch = G.postUSAInterventionChoice; // 'submit'|'resist'|'negotiate'|'russia_china'

    // ─── Couleurs et labels par choix ───────────────────────
    const choiceMeta = {
      submit:       { color:'#3498db', bg:'rgba(52,152,219,0.12)', border:'rgba(52,152,219,0.4)',  label:'🤝 Protectorat US — Voie Occidentale'         },
      resist:       { color:'#e74c3c', bg:'rgba(231,76,60,0.12)',  border:'rgba(231,76,60,0.5)',   label:'🔥 Résistance Totale — Jihad Anti-Occupant'   },
      negotiate:    { color:'#27ae60', bg:'rgba(39,174,96,0.12)',  border:'rgba(39,174,96,0.4)',   label:'⚖️ Accord de La Haye — Transition Autonome'   },
      russia_china: { color:'#c9a84c', bg:'rgba(201,168,76,0.12)', border:'rgba(201,168,76,0.4)', label:'🧩 Axe Moscou-Pékin-Téhéran'                  },
    };
    const meta = choiceMeta[ch] || choiceMeta.resist;

    // ─── Bandeau d'état ─────────────────────────────────────
    const bannerDiv = document.createElement('div');
    bannerDiv.style.cssText = 'text-align:center;padding:14px 20px;background:'+meta.bg+';border:1px solid '+meta.border+';border-radius:4px;margin-bottom:20px;font-family:Cinzel,serif';
    bannerDiv.innerHTML =
      '<div style="font-size:13px;color:'+meta.color+';letter-spacing:2px;margin-bottom:5px">💥 PHASE POST-FRAPPE AMÉRICAINE</div>'+
      '<div style="font-size:12px;color:#e8d5a3;font-weight:bold;margin-bottom:4px">'+meta.label+'</div>'+
      '<div style="font-size:10px;color:#7a6a52;font-family:Georgia,serif">Seuls les focuses adaptés à votre choix sont disponibles. Certains déblocages progressifs apparaîtront ici.</div>';
    container.appendChild(bannerDiv);

    // ─── Arbre POST-USA filtré selon le choix ───────────────
    const postDiv = document.createElement('div');
    postDiv.style.cssText = 'margin-top:4px';

    // ┌── SUBMIT : Voie Occidentale seulement ─────────────────
    if(ch === 'submit'){
      const subBranch = makeBranch('🤝 Voie Occidentale — Plan Marshall','path-dem',
        [['post_usa_marshal_plan'],['post_usa_new_constitution'],['post_usa_nato_partner']]);
      postDiv.appendChild(subBranch);
      // + branche Eco adaptée (reconstruction sous supervision)
      const ecoPostDiv = document.createElement('div');
      ecoPostDiv.style.cssText = 'margin-top:16px;padding-top:12px;border-top:1px solid rgba(52,152,219,0.2)';
      ecoPostDiv.innerHTML = '<div style="font-family:Cinzel,serif;font-size:9px;color:#3498db;letter-spacing:2px;margin-bottom:10px;text-align:center">📈 RECONSTRUCTION ÉCONOMIQUE — Sous supervision américaine</div>';
      const ecoPostBranch = makeBranch('Économie Libérale','path-dem',
        [['eco_oil_ministry'],['eco_bazar_reform'],['eco_tech_sector'],['eco_tourism']]);
      ecoPostDiv.appendChild(ecoPostBranch);
      postDiv.appendChild(ecoPostDiv);
    }

    // ┌── RESIST : Résistance + Mil asymétrique ───────────────
    else if(ch === 'resist'){
      const resBranch = makeBranch('🔥 Résistance Armée — Jihad National','path-aya',
        [['post_usa_underground'],['post_usa_asymmetric_war'],['post_usa_proxy_revenge'],['post_usa_expel_forces']]);
      postDiv.appendChild(resBranch);
    }

    // ┌── NEGOTIATE : Reconstruction autonome + Moussavi ──────
    else if(ch === 'negotiate'){
      const autoBranch = makeBranch('⚖️ Reconstruction Autonome — Plan Moussavi','path-dem',
        [['post_usa_self_reliance'],['post_usa_reconciliation']]);
      postDiv.appendChild(autoBranch);
      // + branche Éco souveraine uniquement
      const ecoMilDiv = document.createElement('div');
      ecoMilDiv.style.cssText = 'margin-top:16px;padding-top:12px;border-top:1px solid rgba(39,174,96,0.2)';
      ecoMilDiv.innerHTML = '<div style="font-family:Cinzel,serif;font-size:9px;color:#27ae60;letter-spacing:2px;margin-bottom:10px;text-align:center">🏗️ DÉVELOPPEMENT — Reconstruction nationale souveraine</div>';
      const ecoBranch = makeBranch('Économie Souveraine','path-dem',
        [['eco_oil_ministry'],['eco_nationalize_oil'],['eco_industrialise'],['eco_tech_sector']]);
      ecoMilDiv.appendChild(ecoBranch);
      postDiv.appendChild(ecoMilDiv);
    }

    // ┌── RUSSIA_CHINA : Axe oriental ─────────────────────────
    else if(ch === 'russia_china'){
      const rcRow = document.createElement('div');
      rcRow.style.cssText = 'display:flex;gap:16px;flex-wrap:wrap';
      // Résistance (car on reste souverain)
      const resBranch = makeBranch('🔥 Résistance Appuyée','path-aya',
        [['post_usa_underground'],['post_usa_asymmetric_war'],['post_usa_expel_forces']]);
      // Reconstruction autonome
      const autoBranch = makeBranch('⚖️ Axe Moscou-Pékin','path-paydari',
        [['post_usa_self_reliance'],['post_usa_reconciliation']]);
      resBranch.style.flex = '1';
      autoBranch.style.flex = '1';
      rcRow.appendChild(resBranch);
      rcRow.appendChild(autoBranch);
      postDiv.appendChild(rcRow);
      // + Mil avec accès aux focuses Rus/Chine
      const milPostDiv = document.createElement('div');
      milPostDiv.style.cssText = 'margin-top:16px;padding-top:12px;border-top:1px solid rgba(201,168,76,0.2)';
      milPostDiv.innerHTML = '<div style="font-family:Cinzel,serif;font-size:9px;color:#c9a84c;letter-spacing:2px;margin-bottom:10px;text-align:center">🛡️ RÉARMEMENT — Soutien Russe & Chinois</div>';
      const milBranch = makeBranch('Forces Reconstituées','path-paydari',
        [['mil_irgc_expand'],['mil_missiles'],['mil_proxy_network'],['mil_cyber_unit'],['mil_wmd_deterrence']]);
      milPostDiv.appendChild(milBranch);
      postDiv.appendChild(milPostDiv);
    }

    container.appendChild(postDiv);

    // ─── Détection de fin de reconstruction ────────────────────
    const terminalFocuses = {
      resist:       'post_usa_expel_forces',
      negotiate:    'post_usa_reconciliation',
      russia_china: 'post_usa_reconciliation',
      submit:       'post_usa_nato_partner',
    };
    const terminalFocus = terminalFocuses[ch];
    const reconstructionDone = terminalFocus && G.completedFocuses.includes(terminalFocus);

    // Auto-fermeture si reconstruction terminée
    if(reconstructionDone && !G.postUSATreeRestored){
      G.postUSATreeRestored = true;
    }

    // ─── Bouton de déverrouillage progressif ─────────────────
    const completedPost = G.completedFocuses.filter(f=>f.startsWith('post_usa_')).length;
    if(!reconstructionDone && completedPost >= 2){
      const unlockDiv = document.createElement('div');
      unlockDiv.style.cssText = 'margin-top:20px;padding:14px 20px;border:1px solid rgba(201,168,76,0.35);background:rgba(201,168,76,0.07);border-radius:4px;text-align:center;font-family:Cinzel,serif';
      unlockDiv.innerHTML =
        '<div style="font-size:11px;color:#c9a84c;margin-bottom:6px;letter-spacing:2px">🔓 SOUVERAINETÉ PARTIELLE RESTAURÉE</div>'+
        '<div style="font-size:11px;color:#7a6a52;font-family:Georgia,serif;margin-bottom:12px">'+completedPost+' étapes complétées — l\'arbre principal se déverrouille</div>';
      const unlockBtn = document.createElement('button');
      unlockBtn.style.cssText = 'font-family:Cinzel,serif;font-size:11px;letter-spacing:2px;padding:8px 28px;background:rgba(201,168,76,0.15);border:1px solid #c9a84c;color:#c9a84c;cursor:pointer;border-radius:2px';
      unlockBtn.textContent = 'ACCÉDER À L\'ARBRE PRINCIPAL →';
      unlockBtn.addEventListener('mouseover',()=>{ unlockBtn.style.background='rgba(201,168,76,0.28)'; });
      unlockBtn.addEventListener('mouseout',()=>{ unlockBtn.style.background='rgba(201,168,76,0.15)'; });
      unlockBtn.addEventListener('click',()=>{ G.postUSATreeRestored=true; renderAll(); });
      unlockDiv.appendChild(unlockBtn);
      container.appendChild(unlockDiv);
    }

    // ─── Si reconstruction terminée : bannière victoire + return ─
    if(reconstructionDone){
      const doneDiv = document.createElement('div');
      doneDiv.style.cssText = 'margin-top:20px;padding:16px 20px;border:2px solid rgba(201,168,76,0.6);background:rgba(201,168,76,0.1);border-radius:4px;text-align:center;font-family:Cinzel,serif';
      doneDiv.innerHTML =
        '<div style="font-size:13px;color:#c9a84c;letter-spacing:2px;margin-bottom:6px">✅ RECONSTRUCTION COMPLÈTE</div>'+
        '<div style="font-size:11px;color:#e8d5a3;margin-bottom:4px">L\'Iran a achevé sa phase post-intervention.</div>'+
        '<div style="font-size:10px;color:#7a6a52;font-family:Georgia,serif">L\'arbre de focus principal est pleinement restauré. La phase post-USA est fermée.</div>';
      container.appendChild(doneDiv);
    }

    // ─── Arbre principal restauré (after unlock or done) ─────
    if(G.postUSATreeRestored){
      const restoreDiv = document.createElement('div');
      restoreDiv.style.cssText = 'margin-top:24px;padding-top:16px;border-top:2px solid rgba(201,168,76,0.25)';
      if(!reconstructionDone){
        restoreDiv.innerHTML = '<div style="text-align:center;font-family:Cinzel,serif;font-size:10px;color:#c9a84c;letter-spacing:3px;margin-bottom:16px">⚠ ARBRE PRINCIPAL — PHASE POST-FRAPPE ⚠</div>';
      }
      container.appendChild(restoreDiv);
      // Fall through → rend les branches normales
    } else {
      container.appendChild(branchContainer);
      return;
    }
  }

  // ── Branches de path — filtrées selon path + contexte post-USA ──
  const pathChosen = !!G.path;
  let isShah = !pathChosen || G.path==='shah' || (G.currentLeader&&(G.currentLeader.id==='shahbanu'||G.currentLeader.id==='imanPahlavi'));
  let isAya  = !pathChosen || G.path==='aya'  || G.path==='paydari';
  let isDem  = !pathChosen || (['dem','rep','soc','com'].includes(G.path));

  // Post-USA : ajuster visibilité selon le choix fait
  if(G.postUSAIntervention && G.postUSAInterventionChoice){
    const c = G.postUSAInterventionChoice;
    if(c === 'submit'){
      // Soumission aux USA → trajectoire démocratique/républicaine obligatoire
      isAya  = false;
      isDem  = true;
    } else if(c === 'resist'){
      // Résistance → trajectoire révolutionnaire/théocratique
      isDem  = false;
      isAya  = true;
    } else if(c === 'negotiate'){
      // Accord → si on venait d'un path théocratique, basculer vers dem
      if(['aya','paydari'].includes(G.path)){
        isAya = false;
        isDem = true;
      }
    }
    // russia_china : conserver les deux
  }

  // ── Shah + Farah/Iman ────────────────────────────────────────
  if(isShah){
    const shahDiv=makeBranch('Le Retour du Shah','path-shah',
      [['shah_restore_order'],['shah_contact_pahlavi','shah_referendum'],['shah_western_alliance','shah_modernisation','shah_constitutional_monarchy'],['shah_oil_wealth','shah_imperial_guard','shah_economic_liberalism'],['shah_persian_culture','shah_women_rights','shah_pahlavi_foundation'],['shah_savak_net','shah_secret_service','shah_secret_trials'],['shah_iso_programme','shah_nuclear_deal','shah_iman_pahlavi_succession'],['shah_gulf_hegemon','shah_cento_pact'],['shah_return_shah'],['shah_imperial_iran'],
       ['shah_achaemenid_revival'],['shah_persian_league','shah_immortals'],['shah_pars_empire'],['shah_imperial_victory']]
    );
    const farahDiv = makeFarahBranch();
    // Empire branch
    const empireDiv = (G.path==='empire' || G.completedFocuses.includes('empire_proclamation')) ? (()=>{
      const d=document.createElement('div'); d.className='focus-branch';
      const lbl=makeSubLabel('🦅 EMPIRE DE PARS — HÉGEMONIE PERSANE'); d.appendChild(lbl);
      // Political
      [['empire_proclamation'],['empire_court_teheran','empire_constitution_imperial'],
       ['empire_provinces_reform','empire_silk_road'],['empire_zoroastrian_renaissance']].forEach(row=>{
        if(row.length===1){ d.appendChild(makeFocusNode(row[0])); }
        else { const r=document.createElement('div'); r.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px'; row.forEach(id=>r.appendChild(makeFocusNode(id))); d.appendChild(r); }
      });
      // Military label
      const milLbl=makeSubLabel('⚔️ CONQUÊTES IMPÉRIALES'); d.appendChild(milLbl);
      [['empire_ten_thousand'],['empire_air_supremacy','empire_naval_dominance'],
       ['empire_conquer_afghanistan','empire_conquer_iraq'],['empire_conquer_caucasus'],
       ['empire_pax_persica'],['empire_great_king']].forEach(row=>{
        if(row.length===1){
          const fn=makeFocusNode(row[0]);
          if(row[0]==='empire_great_king'||row[0]==='empire_pax_persica') fn.style.borderColor='rgba(201,168,76,0.9)';
          d.appendChild(fn);
        } else {
          const r=document.createElement('div'); r.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px';
          row.forEach(id=>r.appendChild(makeFocusNode(id))); d.appendChild(r);
        }
      });
      return d;
    })() : null;

    if(G.path==='shah'||(G.currentLeader&&(G.currentLeader.id==='shahbanu'||G.currentLeader.id==='imanPahlavi'))){
      const shahRow=document.createElement('div');
      shahRow.style.cssText='display:flex;flex-direction:row;gap:16px;align-items:flex-start;width:100%';
      shahRow.appendChild(shahDiv);
      shahRow.appendChild(farahDiv);
      if(empireDiv) shahRow.appendChild(empireDiv);
      branchContainer.appendChild(shahRow);
    } else if(G.path==='empire'){
      const shahRow=document.createElement('div');
      shahRow.style.cssText='display:flex;flex-direction:row;gap:16px;align-items:flex-start;width:100%';
      shahRow.appendChild(shahDiv);
      if(empireDiv) shahRow.appendChild(empireDiv);
      branchContainer.appendChild(shahRow);
    } else {
      branchContainer.appendChild(shahDiv);
    }
  }

  // ── Aya + Paydari ────────────────────────────────────────────
  if(isAya){
    const ayaDiv=makeBranch("☪️ L'Ayatollah",'path-aya',
      [['aya_sharia'],['aya_friday_prayer'],['aya_revolutionary_guards','aya_export_revolution'],['aya_basij','aya_purge_dissidents'],['aya_mahdi_doctrine','aya_cultural_revolution'],['aya_quds_force','aya_iran_contra'],['aya_nuclear','aya_resistance_economy'],['aya_arc_chiite','aya_khamenei_doctrine'],['aya_mojtaba_succession'],['aya_supreme_power']]
    );

    // Paydari — visible si aya_supreme_power complété ou path=paydari
    const showPaydari = G.path==='paydari' || G.completedFocuses.includes('aya_supreme_power') || G.completedFocuses.includes('paydari_rise');
    if(showPaydari){
      const paydariDiv=makePaydariBranch();
      const ayaRow=document.createElement('div');
      ayaRow.style.cssText='display:flex;flex-direction:row;gap:16px;align-items:flex-start;width:100%';
      ayaRow.appendChild(ayaDiv);
      ayaRow.appendChild(paydariDiv);
      branchContainer.appendChild(ayaRow);
    } else {
      // Avant d'avoir complété aya_supreme_power : montrer juste un aperçu locked du paydari
      const ayaRow=document.createElement('div');
      ayaRow.style.cssText='display:flex;flex-direction:row;gap:16px;align-items:flex-start;width:100%';
      ayaRow.appendChild(ayaDiv);
      const hintDiv=document.createElement('div');
      hintDiv.className='focus-branch';
      hintDiv.style.cssText='opacity:0.35;min-width:200px';
      hintDiv.innerHTML='<div class="branch-title path-paydari" style="font-size:9px">🔒 FRONT PAYDARI<br><span style="font-size:8px;opacity:0.7">Disponible après : Suprême Pouvoir</span></div>';
      ayaRow.appendChild(hintDiv);
      branchContainer.appendChild(ayaRow);
    }
  }

  // ── Dem / Soc / Com ──────────────────────────────────────────
  if(isDem){
    const demDiv=makeDemBranch();
    branchContainer.appendChild(demDiv);
  }

  // ── TECHNOCRATIE ────────────────────────────────────────
  const isTechno = G.path==='techno' || (!pathChosen && G.completedFocuses && G.completedFocuses.includes('dem_new_republic'));
  if(isTechno){
    const technoMainDiv = makeBranch('⚙️ République Technocratique','path-techno',
      [
        ['techno_mandate'],
        ['techno_silicon_persia','techno_nuclear_civilian','techno_meritocracy'],
        ['techno_ai_state','techno_petro_tech','techno_fintech','techno_education_reform'],
        ['techno_drone_swarm','techno_cyber_supremacy','techno_silicon_diplomacy','techno_brics_tech','techno_universal_income'],
        ['techno_space_program','techno_biotech_defense'],
        ['techno_iran_2050']
      ]
    );
    branchContainer.appendChild(technoMainDiv);
  }

  container.appendChild(branchContainer);

  // [Post-USA branch now rendered at top of renderFocusTree]

  // Custom leader focus tree
  if(G.customFocusTree && CUSTOM_LEADER_FOCUSES[G.customFocusTree]){
    const custDiv=document.createElement('div');
    custDiv.style.cssText='margin-top:24px;border-top:1px solid rgba(201,168,76,0.2);padding-top:16px';
    const leaderName=G.currentLeader?G.currentLeader.name.toUpperCase():'DIRIGEANT';
    custDiv.innerHTML='<div style="text-align:center;font-family:Cinzel,serif;font-size:10px;color:#c9a84c;letter-spacing:3px;margin-bottom:12px">&#10022; ARBRE PERSONNEL — '+leaderName+'</div>';
    const cusRow=document.createElement('div');
    cusRow.style.cssText='display:flex;gap:10px;justify-content:center;flex-wrap:wrap';
    CUSTOM_LEADER_FOCUSES[G.customFocusTree].forEach(f=>{
      if(!FOCUSES[f.id]) FOCUSES[f.id]=Object.assign({branch:'custom',path:null,requires:[]},f);
      cusRow.appendChild(makeFocusNode(f.id));
    });
    custDiv.appendChild(cusRow);
    container.appendChild(custDiv);
  }
}

function makeBranch(title,titleClass,rows){
  const div=document.createElement('div');
  div.className='focus-branch';
  const t=document.createElement('div');
  t.className='branch-title '+titleClass;
  t.textContent=title;
  div.appendChild(t);
  rows.forEach((row,ri)=>{
    if(ri>0){ const c=document.createElement('div'); c.className='focus-connector'; div.appendChild(c); }
    if(row.length===1){
      div.appendChild(makeFocusNode(row[0]));
    } else {
      const rowDiv=document.createElement('div');
      rowDiv.className='focus-row-multi';
      rowDiv.style.cssText='display:flex;gap:8px;width:100%;justify-content:center';
      row.forEach(id=>{ rowDiv.appendChild(makeFocusNode(id)); });
      div.appendChild(rowDiv);
    }
  });
  return div;
}

function makeFarahBranch(){
  const div = document.createElement('div');
  div.className = 'focus-branch';

  // ── TITRE FARAH ─────────────────────────────────────────────
  const t = document.createElement('div');
  t.className = 'branch-title path-shah';
  t.style.cssText = 'background:linear-gradient(135deg,rgba(139,90,43,0.35),rgba(201,168,76,0.18));border-color:rgba(201,168,76,0.6)';
  t.textContent = '👸 Farah Pahlavi — Dame de Fer';
  div.appendChild(t);

  const con = ()=>{ const c=document.createElement('div'); c.className='focus-connector'; return c; };
  const row = (...ids)=>{
    if(ids.length===1) return makeFocusNode(ids[0]);
    const r=document.createElement('div');
    r.style.cssText='display:flex;gap:8px;width:100%;justify-content:center';
    ids.forEach(id=>r.appendChild(makeFocusNode(id)));
    return r;
  };

  // ── RANG 1 — point d'entrée ──────────────────────────────────
  div.appendChild(con());
  div.appendChild(makeFocusNode('farah_iron_lady'));

  // ── RANG 2 — deux directions ─────────────────────────────────
  div.appendChild(con());
  div.appendChild(row('farah_savak_archive','farah_cultural_patronage','farah_un_tribune'));

  // ── RANG 3 ────────────────────────────────────────────────────
  div.appendChild(con());
  div.appendChild(row('farah_neda_legacy','farah_diaspora_unity','farah_royal_lobbying'));

  // ── RANG 4 ────────────────────────────────────────────────────
  div.appendChild(con());
  div.appendChild(row('farah_womens_charter','farah_persian_fund','farah_white_house'));

  // ── RANG 5 ────────────────────────────────────────────────────
  div.appendChild(con());
  div.appendChild(row('farah_resistance_cells','farah_iron_court'));

  // ── RANG 6 ────────────────────────────────────────────────────
  div.appendChild(con());
  div.appendChild(row('farah_imperial_guard_exile','farah_iman_succession'));

  // ── RANG 7 — nœud terminal Farah ──────────────────────────────
  div.appendChild(con());
  const final = makeFocusNode('farah_triumphant_return');
  final.style.borderColor = 'rgba(201,168,76,0.95)';
  final.style.boxShadow = '0 0 12px rgba(201,168,76,0.3)';
  div.appendChild(final);

  // ── SECTION IMAN — révélée après succession ───────────────────
  if(G.completedFocuses.includes('farah_iman_succession') ||
     (G.currentLeader && G.currentLeader.id==='imanPahlavi')){

    const sep = document.createElement('div');
    sep.style.cssText='height:1px;background:linear-gradient(90deg,transparent,rgba(150,200,255,0.5),transparent);margin:14px 0 6px';
    div.appendChild(sep);

    const t2 = document.createElement('div');
    t2.className = 'branch-title path-shah';
    t2.style.cssText='background:linear-gradient(135deg,rgba(60,100,160,0.25),rgba(201,168,76,0.12));border-color:rgba(150,200,255,0.45);font-size:9px';
    t2.textContent = '👑 Iman Pahlavi — Nouvelle Génération';
    div.appendChild(t2);

    div.appendChild(con());
    div.appendChild(row('iman_new_generation','iman_social_media_revolt'));
    div.appendChild(con());
    div.appendChild(row('iman_liberal_monarchy','iman_western_coalition'));
    div.appendChild(con());
    const secCharter = makeFocusNode('iman_secular_charter');
    div.appendChild(secCharter);
    div.appendChild(con());
    const marchFinal = makeFocusNode('iman_tehran_march');
    marchFinal.style.borderColor='rgba(100,180,255,0.9)';
    marchFinal.style.boxShadow='0 0 12px rgba(100,180,255,0.25)';
    div.appendChild(marchFinal);
  }

  return div;
}


function makePaydariBranch(){
  const div=document.createElement('div');
  div.className='focus-branch';

  const t=document.createElement('div');
  t.className='branch-title path-paydari';
  t.style.cssText='background:linear-gradient(135deg,rgba(139,0,0,0.35),rgba(80,0,0,0.2));border-color:rgba(192,57,43,0.7);letter-spacing:1px';
  t.innerHTML='🐊 FRONT PAYDARI<br><span style="font-size:8px;opacity:0.75;font-family:Georgia,serif">Mesbah Yazdi — Pureté Absolue</span>';
  div.appendChild(t);

  const con=()=>{const c=document.createElement('div');c.className='focus-connector';c.style.borderColor='rgba(192,57,43,0.4)';return c;};
  const row=(...ids)=>{
    if(ids.length===1) return makeFocusNode(ids[0]);
    const r=document.createElement('div');
    r.style.cssText='display:flex;gap:8px;width:100%;justify-content:center';
    ids.forEach(id=>r.appendChild(makeFocusNode(id)));
    return r;
  };

  // Rang 0 — entrée
  div.appendChild(con());
  const entryNode = makeFocusNode('paydari_rise');
  entryNode.style.borderColor='rgba(192,57,43,0.9)';
  entryNode.style.boxShadow='0 0 10px rgba(139,0,0,0.4)';
  div.appendChild(entryNode);

  // Rang 1
  div.appendChild(con());
  div.appendChild(row('paydari_pure_doctrine','paydari_basij_everywhere'));

  // Rang 2
  div.appendChild(con());
  div.appendChild(row('paydari_purge_moderates','paydari_morality_terror','paydari_nuclear_absolute'));

  // Rang 3
  div.appendChild(con());
  div.appendChild(row('paydari_quran_constitution','paydari_evin_industrial','paydari_expel_iaea'));

  // Rang 4
  div.appendChild(con());
  div.appendChild(row('paydari_death_squads','paydari_shia_apocalypse','paydari_total_isolation'));

  // Rang 5
  div.appendChild(con());
  div.appendChild(row('paydari_export_terror'));

  // Rang 6 — nœud terminal
  div.appendChild(con());
  const finalNode=makeFocusNode('paydari_final_confrontation');
  finalNode.style.borderColor='rgba(139,0,0,1)';
  finalNode.style.boxShadow='0 0 16px rgba(139,0,0,0.6)';
  finalNode.style.background='rgba(139,0,0,0.12)';
  div.appendChild(finalNode);

  return div;
}

function makeDemBranch(){
  const div=document.createElement('div');
  div.className='focus-branch';
  const t=document.createElement('div');
  t.className='branch-title path-dem';
  t.textContent='Démocratie / Socialisme / Communisme';
  div.appendChild(t);

  // Main dem path
  ['dem_elections','dem_civil_society','dem_free_press','dem_secular_state'].forEach((id,i)=>{
    if(i>0){ const c=document.createElement('div'); c.className='focus-connector'; div.appendChild(c); }
    div.appendChild(makeFocusNode(id));
  });
  // Constitution + Truth Commission row
  const demRow1=document.createElement('div');
  demRow1.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px';
  ['dem_constitution','dem_truth_commission'].forEach(id=>demRow1.appendChild(makeFocusNode(id)));
  div.appendChild(demRow1);
  const dc1=document.createElement('div'); dc1.className='focus-connector'; div.appendChild(dc1);
  // Reform row
  const demRow2=document.createElement('div');
  demRow2.style.cssText='display:flex;gap:8px;width:100%;justify-content:center';
  ['dem_reform_judiciary','dem_diaspora','dem_women_rights'].forEach(id=>demRow2.appendChild(makeFocusNode(id)));
  div.appendChild(demRow2);
  const dc2a=document.createElement('div'); dc2a.className='focus-connector'; div.appendChild(dc2a);
  const demRow2b=document.createElement('div');
  demRow2b.style.cssText='display:flex;gap:8px;width:100%;justify-content:center';
  ['dem_anti_corruption','dem_tech_revolution','dem_oil_privatize'].forEach(id=>demRow2b.appendChild(makeFocusNode(id)));
  div.appendChild(demRow2b);
  const dc2=document.createElement('div'); dc2.className='focus-connector'; div.appendChild(dc2);
  div.appendChild(makeFocusNode('dem_new_republic'));

  // Rep extension — full republic path
  const repLabel=makeSubLabel('🏛 REPUBLIQUE DÉMOCRATIQUE');
  div.appendChild(repLabel);
  const repRow0=document.createElement('div');
  repRow0.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;flex-wrap:wrap';
  ['dem_eu_partnership','dem_nato_dialog','dem_green_energy'].forEach(id=>repRow0.appendChild(makeFocusNode(id)));
  div.appendChild(repRow0);
  // Rep deeper path
  if(G.path==='rep'||G.completedFocuses.includes('dem_new_republic')){
    const repRow1=document.createElement('div');
    repRow1.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;flex-wrap:wrap;margin-top:6px';
    ['rep_stabilize_state'].forEach(id=>repRow1.appendChild(makeFocusNode(id)));
    div.appendChild(repRow1);
    const repRow2=document.createElement('div');
    repRow2.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;flex-wrap:wrap';
    ['rep_secular_army','rep_free_elections','rep_market_economy'].forEach(id=>repRow2.appendChild(makeFocusNode(id)));
    div.appendChild(repRow2);
    const repRow3=document.createElement('div');
    repRow3.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;flex-wrap:wrap';
    ['rep_peace_usa','rep_liberal_media'].forEach(id=>repRow3.appendChild(makeFocusNode(id)));
    div.appendChild(repRow3);
    const repRow4=document.createElement('div');
    repRow4.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;flex-wrap:wrap';
    ['rep_peace_israel','rep_nato_observer','rep_civil_rights','dem_nato_bid'].forEach(id=>repRow4.appendChild(makeFocusNode(id)));
    div.appendChild(repRow4);
    const repRow5=document.createElement('div');
    repRow5.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;flex-wrap:wrap';
    ['rep_oil_reform','rep_nuclear_disarm'].forEach(id=>repRow5.appendChild(makeFocusNode(id)));
    div.appendChild(repRow5);
    const repRow6=document.createElement('div');
    repRow6.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;flex-wrap:wrap';
    ['rep_tech_hub','rep_regional_peace'].forEach(id=>repRow6.appendChild(makeFocusNode(id)));
    div.appendChild(repRow6);
    // Extra branches
    const repRowExtra1=document.createElement('div');
    repRowExtra1.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;flex-wrap:wrap;margin-top:4px';
    ['rep_judicial_reform','rep_ngo_civil_society','rep_education_reform'].forEach(id=>repRowExtra1.appendChild(makeFocusNode(id)));
    div.appendChild(repRowExtra1);
    const repRowExtra2=document.createElement('div');
    repRowExtra2.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;flex-wrap:wrap';
    ['rep_professional_army','rep_cultural_federalism','rep_antinuclear_treaty'].forEach(id=>repRowExtra2.appendChild(makeFocusNode(id)));
    div.appendChild(repRowExtra2);
    const repRowExtra3=document.createElement('div');
    repRowExtra3.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;flex-wrap:wrap';
    ['rep_active_diplomacy'].forEach(id=>repRowExtra3.appendChild(makeFocusNode(id)));
    div.appendChild(repRowExtra3);
    const repFinal=makeFocusNode('rep_prosperity');
    repFinal.style.border='2px solid rgba(82,183,136,0.6)';
    div.appendChild(repFinal);
  }

  // Soc path
  const socLabel=makeSubLabel('✊ SOCIALISME');
  div.appendChild(socLabel);
  const c_s=document.createElement('div'); c_s.className='focus-connector'; div.appendChild(c_s);
  div.appendChild(makeFocusNode('soc_workers_party'));
  const socRow=document.createElement('div');
  socRow.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px';
  ['soc_nationalisation','soc_land_reform'].forEach(id=>socRow.appendChild(makeFocusNode(id)));
  div.appendChild(socRow);
  const sc=document.createElement('div'); sc.className='focus-connector'; div.appendChild(sc);
  div.appendChild(makeFocusNode('soc_ussr_alliance'));
  const sc1=document.createElement('div'); sc1.className='focus-connector'; div.appendChild(sc1);
  div.appendChild(makeFocusNode('soc_welfare_democracy'));
  const sc2=document.createElement('div'); sc2.className='focus-connector'; div.appendChild(sc2);
  const redRev=makeFocusNode('soc_red_revolution');
  redRev.style.borderColor='rgba(231,76,60,0.5)';
  div.appendChild(redRev);
  const sc3=document.createElement('div'); sc3.className='focus-connector'; div.appendChild(sc3);
  const socVic=makeFocusNode('soc_final_victory');
  socVic.style.borderColor='rgba(46,204,113,0.6)';
  div.appendChild(socVic);

  // Com path
  const comLabel=makeSubLabel('🔴 COMMUNISME');
  div.appendChild(comLabel);
  div.appendChild(makeFocusNode('com_tudeh_state'));
  const comRow2=document.createElement('div');
  comRow2.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px';
  ['com_collectivise','com_no_gods'].forEach(id=>comRow2.appendChild(makeFocusNode(id)));
  div.appendChild(comRow2);
  const cc=document.createElement('div'); cc.className='focus-connector'; div.appendChild(cc);
  div.appendChild(makeFocusNode('com_proletarian_army'));
  const cc2=document.createElement('div'); cc2.className='focus-connector'; div.appendChild(cc2);
  const comPersian=makeFocusNode('com_persian_soviet');
  comPersian.style.borderColor='rgba(231,76,60,0.7)';
  div.appendChild(comPersian);

  // Deep com path
  const comLabel2=makeSubLabel('☭ REPUBLIQUE POPULAIRE');
  div.appendChild(comLabel2);
  const comDeepRow1=document.createElement('div');
  comDeepRow1.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px';
  ['com_five_year_plan','com_red_guard'].forEach(id=>comDeepRow1.appendChild(makeFocusNode(id)));
  div.appendChild(comDeepRow1);
  const comDeepRow2=document.createElement('div');
  comDeepRow2.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px';
  ['com_export_revolution','com_secret_police'].forEach(id=>comDeepRow2.appendChild(makeFocusNode(id)));
  div.appendChild(comDeepRow2);
  const comDeepRow3=document.createElement('div');
  comDeepRow3.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px';
  ['com_nuclear_doctrine','com_red_international'].forEach(id=>comDeepRow3.appendChild(makeFocusNode(id)));
  div.appendChild(comDeepRow3);
  const ccd=document.createElement('div'); ccd.className='focus-connector'; div.appendChild(ccd);
  div.appendChild(makeFocusNode('com_great_purge'));
  const ccd2=document.createElement('div'); ccd2.className='focus-connector'; div.appendChild(ccd2);
  const comFinal=makeFocusNode('com_socialist_victory');
  comFinal.style.borderColor='rgba(231,76,60,0.9)';
  div.appendChild(comFinal);


  // ── Esmaeilion — Branche Républicaine ──────────────────────
  if(G.path==='rep' || G.path==='dem' || G.completedFocuses.includes('rep_esmaeilion_return')){
    const repEsmLabel=makeSubLabel('🏛️ HAMED ESMAEILION — NOUVELLE RÉPUBLIQUE');
    div.appendChild(repEsmLabel);
    div.appendChild(makeFocusNode('rep_esmaeilion_return'));
    const repEsmRow1=document.createElement('div');
    repEsmRow1.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px';
    ['rep_ps752_justice','rep_diaspora_wave'].forEach(id=>repEsmRow1.appendChild(makeFocusNode(id)));
    div.appendChild(repEsmRow1);
    const repEsmRow2=document.createElement('div');
    repEsmRow2.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px';
    ['rep_secular_constitution','rep_tech_hub'].forEach(id=>repEsmRow2.appendChild(makeFocusNode(id)));
    div.appendChild(repEsmRow2);
    const repEsmCon=document.createElement('div'); repEsmCon.className='focus-connector'; div.appendChild(repEsmCon);
    div.appendChild(makeFocusNode('rep_nato_observer'));
    const repEsmCon2=document.createElement('div'); repEsmCon2.className='focus-connector'; div.appendChild(repEsmCon2);
    const repEsmFinal=makeFocusNode('rep_republic_victory');
    repEsmFinal.style.borderColor='rgba(82,183,136,0.9)';
    div.appendChild(repEsmFinal);
  }

  // ── Madani — Branche Socialiste ──────────────────────
  if(G.path==='soc' || G.completedFocuses.includes('soc_madani_rise')){
    const socMadLabel=makeSubLabel('✊ SAEED MADANI — TROISIÈME VOIE');
    div.appendChild(socMadLabel);
    div.appendChild(makeFocusNode('soc_madani_rise'));
    const socMadRow1=document.createElement('div');
    socMadRow1.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px';
    ['soc_workers_state','soc_healthcare_revolution'].forEach(id=>socMadRow1.appendChild(makeFocusNode(id)));
    div.appendChild(socMadRow1);
    const socMadRow2=document.createElement('div');
    socMadRow2.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px';
    ['soc_womens_rights'].forEach(id=>socMadRow2.appendChild(makeFocusNode(id)));
    div.appendChild(socMadRow2);
    const socMadCon=document.createElement('div'); socMadCon.className='focus-connector'; div.appendChild(socMadCon);
    div.appendChild(makeFocusNode('soc_third_way'));
    const socMadCon2=document.createElement('div'); socMadCon2.className='focus-connector'; div.appendChild(socMadCon2);
    const socMadFinal=makeFocusNode('soc_socialist_victory');
    socMadFinal.style.borderColor='rgba(231,76,60,0.9)';
    div.appendChild(socMadFinal);
  }

  // ── Omidvar — Branche Communiste Politique ──────────────────────
  if(G.path==='com' || G.completedFocuses.includes('com_omidvar_power')){
    const comOmLabel=makeSubLabel('☭ MOHAMMAD OMIDVAR — RÉVOLUTION PERMANENTE');
    div.appendChild(comOmLabel);
    div.appendChild(makeFocusNode('com_omidvar_power'));
    const comOmRow1=document.createElement('div');
    comOmRow1.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px';
    ['com_people_justice','com_literacy_campaign'].forEach(id=>comOmRow1.appendChild(makeFocusNode(id)));
    div.appendChild(comOmRow1);
    const comOmCon=document.createElement('div'); comOmCon.className='focus-connector'; div.appendChild(comOmCon);
    div.appendChild(makeFocusNode('com_anti_imperialism'));
  }

  // ── Arbre Militaire Communiste — Union du Moyen-Orient ──────────────────────
  if(G.path==='com' || G.completedFocuses.includes('com_mil_red_army_reform')){
    const comMilLabel=makeSubLabel('🔴 UNION COMMUNISTE DU MOYEN-ORIENT — CONQUÊTES');
    div.appendChild(comMilLabel);
    div.appendChild(makeFocusNode('com_mil_red_army_reform'));
    const comMilRow1=document.createElement('div');
    comMilRow1.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px';
    ['com_mil_guerrilla_network','com_mil_conquer_afghanistan'].forEach(id=>comMilRow1.appendChild(makeFocusNode(id)));
    div.appendChild(comMilRow1);
    const comMilRow2=document.createElement('div');
    comMilRow2.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px';
    ['com_mil_conquer_iraq','com_mil_conquer_yemen'].forEach(id=>comMilRow2.appendChild(makeFocusNode(id)));
    div.appendChild(comMilRow2);
    const comMilRow3=document.createElement('div');
    comMilRow3.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px';
    ['com_mil_red_sea_control'].forEach(id=>comMilRow3.appendChild(makeFocusNode(id)));
    div.appendChild(comMilRow3);
    const comMilCon=document.createElement('div'); comMilCon.className='focus-connector'; div.appendChild(comMilCon);
    div.appendChild(makeFocusNode('com_mil_union_formation'));
    const comMilCon2=document.createElement('div'); comMilCon2.className='focus-connector'; div.appendChild(comMilCon2);
    const comMilFinal=makeFocusNode('com_mil_red_victory');
    comMilFinal.style.borderColor='rgba(231,76,60,1)';
    div.appendChild(comMilFinal);
  }

  // ── Maryam Radjavi — Femme Vie Liberté ──────────────────────
  if(G.path==='soc' || G.path==='rep' || G.path==='dem' || G.completedFocuses.includes('radjavi_femme_vie_liberte') || (G.currentLeader && G.currentLeader.id==='socLeader2')){
    const radjaviLabel=makeSubLabel('🌹 MARYAM RADJAVI — FEMME VIE LIBERTÉ');
    div.appendChild(radjaviLabel);
    const radjaviRow0=document.createElement('div');
    radjaviRow0.style.cssText='display:flex;gap:8px;width:100%;justify-content:center;margin-top:6px';
    div.appendChild(makeFocusNode('radjavi_femme_vie_liberte'));
    const radCon1=document.createElement('div'); radCon1.className='focus-connector'; div.appendChild(radCon1);
    const radjaviRow1=document.createElement('div');
    radjaviRow1.style.cssText='display:flex;gap:8px;width:100%;justify-content:center';
    ['radjavi_secular_state','radjavi_womens_government'].forEach(id=>radjaviRow1.appendChild(makeFocusNode(id)));
    div.appendChild(radjaviRow1);
    const radCon2=document.createElement('div'); radCon2.className='focus-connector'; div.appendChild(radCon2);
    const radjaviRow2=document.createElement('div');
    radjaviRow2.style.cssText='display:flex;gap:8px;width:100%;justify-content:center';
    ['radjavi_socialist_economy','radjavi_resistance_network'].forEach(id=>radjaviRow2.appendChild(makeFocusNode(id)));
    div.appendChild(radjaviRow2);
    const radCon3=document.createElement('div'); radCon3.className='focus-connector'; div.appendChild(radCon3);
    const radFinal=makeFocusNode('radjavi_international_tribunal');
    radFinal.style.borderColor='rgba(255,105,135,0.9)';
    div.appendChild(radFinal);
  }

  return div;
}

function makeSubLabel(txt){
  const el=document.createElement('div');
  el.style.cssText='font-family:Cinzel,serif;font-size:9px;color:#7a6a52;letter-spacing:2px;margin:10px 0 4px;text-align:center;border-top:1px solid rgba(201,168,76,0.15);padding-top:8px;width:100%';
  el.textContent=txt;
  return el;
}

function showMobFocusPopup(id){
  if(window.innerWidth > 768) return;
  const f = FOCUSES[id]; if(!f) return;
  const done = G.completedFocuses && G.completedFocuses.includes(id);
  const active = G.activeFocus && G.activeFocus.id === id;
  const locked = !done && !active && f.requires && !f.requires.every(r=>G.completedFocuses&&G.completedFocuses.includes(r));
  const pop = document.getElementById('mob-focus-popup');
  if(!pop) return;
  document.getElementById('mfp-title').textContent = (f.icon||'') + ' ' + f.name;
  document.getElementById('mfp-desc').textContent = f.desc || '';
  document.getElementById('mfp-cost').textContent = f.duration ? '⏱ '+f.duration+' tours  💡 '+(f.cost||0)+' PP' : '';
  const efx = document.getElementById('mfp-effects');
  efx.innerHTML = '';
  if(f.effects && Array.isArray(f.effects)) f.effects.forEach(e=>{
    const s=document.createElement('span'); s.className='mfp-eff'+(e.neg?' neg':'');
    s.textContent=e.label||''; efx.appendChild(s);
  });
  const btn = document.getElementById('mfp-action-btn');
  if(done){ btn.textContent='✅ Complété'; btn.disabled=true; btn.style.opacity='0.5'; }
  else if(active){ btn.textContent='⏳ En cours…'; btn.disabled=true; btn.style.opacity='0.7'; }
  else if(locked){ btn.textContent='🔒 Verrouillé'; btn.disabled=true; btn.style.opacity='0.5'; }
  else {
    btn.textContent='▶ Lancer ce focus'; btn.disabled=false; btn.style.opacity='1';
    btn.onclick=()=>{ closeMobFocusPopup(); clickFocus(id); };
  }
  pop.classList.add('visible');
  // Close on outside tap
  setTimeout(()=>{
    document.addEventListener('touchstart', function _close(e){
      if(!pop.contains(e.target)){ closeMobFocusPopup(); document.removeEventListener('touchstart',_close); }
    });
  }, 100);
}

function closeMobFocusPopup(){
  const pop = document.getElementById('mob-focus-popup');
  if(pop) pop.classList.remove('visible');
}


function makeFocusNode(id){
  const f=FOCUSES[id];
  const node=document.createElement('div');
  if(!f){ node.style.display='none'; return node; }

  const done=G.completedFocuses.includes(id);
  const active=G.activeFocus===id;
  const avail=isFocusAvailable(id);
  const locked=!avail && !done;

  node.className='focus-node'+(done?' completed':active?' active-path':locked?' locked':' available');
  node.style.cssText='width:100%;max-width:220px;box-sizing:border-box';

  let tag='';
  if(done) tag='<span class="fn-tag fn-tag-done">✓ FAIT</span>';
  else if(active) tag='<span class="fn-tag fn-tag-progress">EN COURS</span>';
  else if(locked) tag='<span class="fn-tag fn-tag-locked">🔒</span>';

  let progressBar='';
  if(active){
    const pct=((f.cost-G.activeFocusTurns)/f.cost*100);
    progressBar='<div class="fn-progress-bar"><div class="fn-progress-fill" style="width:'+pct+'%"></div></div>';
  }

  const iconHtml = f.icon ? '<span class="mob-fn-icon">'+f.icon+'</span>' : '';
  node.innerHTML=tag+iconHtml+'<div class="fn-title">'+f.title+'</div><div class="fn-desc">'+f.desc.substring(0,85)+(f.desc.length>85?'…':'')+'</div><div class="fn-cost">⏱ '+f.cost+' tour'+(f.cost>1?'s':'')+' &nbsp;|&nbsp; 💡 '+(f.cost*5)+' PP</div>'+progressBar;

  if(!done && !locked){
    node.addEventListener('click',()=>{
      if(window.innerWidth <= 768){
        showMobFocusPopup(id);
      } else {
        clickFocus(id);
      }
    });
  } else if(done){
    node.addEventListener('click',()=>{ if(window.innerWidth<=768) showMobFocusPopup(id); });
    node.style.cursor='default';
  } else if(locked){
    node.addEventListener('click',()=>{ if(window.innerWidth<=768) showMobFocusPopup(id); });
  }
  return node;
}

// ============================================================
// MAP
// ============================================================
function renderMap(){
  // Country positions on the real map image (% of width/height)
  const countries = [
    { key:'usa',          name:'USA',         pct:[8,85],   emoji:'🇺🇸', showAlways:true },
    { key:'russia',       name:'Russie',       pct:[38,3],   emoji:'🇷🇺', showAlways:true },
    { key:'china',        name:'Chine',        pct:[88,20],  emoji:'🇨🇳', showAlways:true },
    { key:'israel',       name:'Israël',       pct:[17,47],  emoji:'🇮🇱', showAlways:true },
    { key:'saudiArabia',  name:'A.Saoudite',   pct:[27,72],  emoji:'🇸🇦', showAlways:true },
    { key:'iraq',         name:'Irak',         pct:[23,42],  emoji:'🇮🇶', showAlways:true },
    { key:'turkey',       name:'Turquie',      pct:[19,16],  emoji:'🇹🇷', showAlways:false },
    { key:'europe',       name:'Europe',       pct:[5,12],   emoji:'🇪🇺', showAlways:true },
  ];

  const overlayDiv = document.getElementById('map-overlays');
  if(!overlayDiv) return;
  overlayDiv.innerHTML = '';

  const img = document.getElementById('map-img');
  const W = img ? img.offsetWidth : 700;
  const H = img ? img.offsetHeight : 400;

  countries.forEach(c => {
    const rel = G.relations[c.key] || 0;
    const isAlly = rel >= 20;
    const isHostile = rel < -10;
    const color = isAlly ? 'rgba(82,183,136,0.85)' : isHostile ? 'rgba(231,76,60,0.85)' : 'rgba(180,160,100,0.75)';
    const border = isAlly ? '#52b788' : isHostile ? '#e74c3c' : '#c9a84c';

    const dot = document.createElement('div');
    const px = (c.pct[0]/100*100)+'%';
    const py = (c.pct[1]/100*100)+'%';
    dot.style.cssText = `position:absolute;left:${px};top:${py};transform:translate(-50%,-50%);
      background:${color};border:2px solid ${border};border-radius:4px;
      padding:3px 6px;font-size:10px;cursor:pointer;white-space:nowrap;
      font-family:'Cinzel',serif;letter-spacing:0.5px;
      box-shadow:0 2px 8px rgba(0,0,0,0.6);transition:all 0.2s;z-index:10`;
    dot.innerHTML = `${c.emoji} <span style="color:#f0e8d0">${rel>0?'+':''}${rel}</span>`;
    dot.title = c.name+' : '+rel;
    dot.addEventListener('mouseenter', ()=>dot.style.transform='translate(-50%,-50%) scale(1.15)');
    dot.addEventListener('mouseleave', ()=>dot.style.transform='translate(-50%,-50%) scale(1)');
    dot.addEventListener('click', ()=>showDiplomacyAction(c.key, c.name));
    overlayDiv.appendChild(dot);

    // War indicator
    if((c.key==='israel' && G.warWithIsrael)||(c.key==='usa' && G.warWithUSA)){
      const warBadge = document.createElement('div');
      warBadge.style.cssText = `position:absolute;left:${px};top:calc(${py} + 22px);transform:translateX(-50%);
        font-size:9px;color:#e74c3c;font-weight:bold;text-shadow:0 0 4px #000;z-index:11`;
      warBadge.textContent = '⚔ EN GUERRE';
      overlayDiv.appendChild(warBadge);
    }
    // Nuclear indicator on Iran
    if(c.key==='usa' && G.nuclear.warheads>0){
      const nucBadge = document.createElement('div');
      nucBadge.style.cssText = 'position:absolute;left:50%;top:45%;transform:translate(-50%,-50%);font-size:22px;z-index:5;opacity:0.7;pointer-events:none';
      nucBadge.textContent = '☢';
      overlayDiv.appendChild(nucBadge);
    }
  });

  // Relations list below map
  const mr=document.getElementById('map-relations');
  if(!mr) return;
  mr.innerHTML='';
  const relsList = [
    {key:'usa',flag:'🇺🇸',name:'États-Unis'},
    {key:'russia',flag:'🇷🇺',name:'Russie'},
    {key:'china',flag:'🇨🇳',name:'Chine'},
    {key:'israel',flag:'🇮🇱',name:'Israël'},
    {key:'saudiArabia',flag:'🇸🇦',name:'A.Saoudite'},
    {key:'europe',flag:'🇪🇺',name:'Europe'},
    {key:'turkey',flag:'🇹🇷',name:'Turquie'},
    {key:'iraq',flag:'🇮🇶',name:'Irak'},
  ];
  relsList.forEach(c=>{
    const v = G.relations[c.key]||0;
    const bar = document.createElement('div');
    bar.className='relation-bar';
    const pct = Math.round((v+100)/2);
    const col = v>=20?'#52b788':v<=-20?'#e74c3c':'#c9a84c';
    bar.innerHTML=`<span class="rel-flag">${c.flag}</span><span class="rel-name">${c.name}</span>
      <div class="rel-track"><div class="rel-fill" style="width:${pct}%;background:${col}"></div></div>
      <span class="rel-val" style="color:${col}">${v>0?'+':''}${v}</span>`;
    mr.appendChild(bar);
  });
}

function renderPolitics(){
  const g=document.getElementById('politics-grid');
  g.innerHTML='';

  const facs=G.factions;
  const total=Object.values(facs).reduce((a,b)=>a+b,0)||1;

  // Faction metadata: color, icon, label FR, axis position (0=far-left, 100=far-right)
  // Position adaptée selon le path actuel
  const path = G.path;
  
  // Positions de base pour path AYA (factions internes du régime islamique)
  let FMETA = {
    communists:   {c:'#c0392b',icon:'☭',label:'Communistes',   axis:5,  desc:'Marxistes-Léninistes, pro-soviétiques'},
    revolutionaries:{c:'#e67e22',icon:'✊',label:'Révolutionnaires',axis:75, desc:'Gardiens de la Révolution Islamique'},
    clergy:       {c:'#f39c12',icon:'☪',label:'Clergé',        axis:65, desc:'Autorité religieuse chiite'},
    reformists:   {c:'#4a9eda',icon:'🕊',label:'Réformistes',  axis:45, desc:'Libéralisation politique progressive'},
    bazaaris:     {c:'#c9a84c',icon:'⚖',label:'Bazaaris',      axis:55, desc:'Bourgeoisie marchande traditionnelle'},
    nationalists: {c:'#52b788',icon:'🦁',label:'Nationalistes', axis:60, desc:'Iran d\'abord, souveraineté nationale'},
    military:     {c:'#7f8c8d',icon:'⚔',label:'Militaires',    axis:70, desc:'Corps des Gardiens & Armée régulière'},
    royalists:    {c:'#9b59b6',icon:'👑',label:'Royalistes',    axis:90, desc:'Partisans du retour à la monarchie'},
  };
  
  // Adapter les positions selon le path
  if(path === 'com') {
    // Pour le communisme : Léninisme gauche, Maoisme centre-gauche, etc.
    FMETA = {
      communists:   {c:'#c0392b',icon:'☭',label:'Léninistes',    axis:10, desc:'Ligne orthodoxe marxiste-léniniste'},
      revolutionaries:{c:'#e67e22',icon:'✊',label:'Maoïstes',   axis:25, desc:'Ligne révolutionnaire maoïste'},
      reformists:   {c:'#4a9eda',icon:'🕊',label:'Socialistes Arabes',axis:40, desc:'Socialisme non-aligné'},
      bazaaris:     {c:'#c9a84c',icon:'⚖',label:'Bazaaris',      axis:50, desc:'Petite bourgeoisie commerçante'},
      nationalists: {c:'#52b788',icon:'🦁',label:'Nationalistes', axis:60, desc:'Défense de la souveraineté'},
      military:     {c:'#7f8c8d',icon:'⚔',label:'Armée',    axis:70, desc:'Forces armées régulières'},
      clergy:       {c:'#f39c12',icon:'☪',label:'Clergé',        axis:80, desc:'Autorité religieuse conservatrice'},
      royalists:    {c:'#9b59b6',icon:'👑',label:'Royalistes',    axis:95, desc:'Partisans de la monarchie'},
    };
  } else if(path === 'shah' || path === 'rep' || path === 'dem') {
    // Pour shah/démocratie : spectre classique gauche-droite
    FMETA = {
      communists:   {c:'#c0392b',icon:'☭',label:'Tudeh',         axis:5,  desc:'Parti communiste iranien'},
      reformists:   {c:'#4a9eda',icon:'🕊',label:'Social-démocrates',axis:30, desc:'Centre-gauche réformiste'},
      bazaaris:     {c:'#c9a84c',icon:'⚖',label:'Centristes',    axis:45, desc:'Centre politique modéré'},
      nationalists: {c:'#52b788',icon:'🦁',label:'Démocrates islamiques',axis:55, desc:'Centre-droit nationaliste'},
      military:     {c:'#7f8c8d',icon:'⚔',label:'Néolibéraux',    axis:65, desc:'Droite économique'},
      royalists:    {c:'#9b59b6',icon:'👑',label:'Royalistes',    axis:80, desc:'Partisans de la monarchie'},
      revolutionaries:{c:'#e67e22',icon:'✊',label:'Islamistes', axis:90, desc:'Extrême-droite religieuse'},
      clergy:       {c:'#f39c12',icon:'☪',label:'Clergé conservateur',axis:85, desc:'Droite religieuse'},
    };
  }

  // ── SPECTRE PRINCIPAL (pleine largeur) ────────────────────────────────
  const specDiv=document.createElement('div');
  specDiv.className='pol-card pol-card-fullwidth';

  // Sort factions by axis position for the spectrum bar
  const sortedFacs=Object.entries(facs)
    .filter(([k,v])=>v>0)
    .sort(([a],[b])=>(FMETA[a]?.axis||50)-(FMETA[b]?.axis||50));

  let specHtml=`<div class="pol-card-title">SPECTRE POLITIQUE — FORCES EN PRÉSENCE</div>`;

  // Axis labels adaptés au path
  let axisLabels;
  if(path === 'aya') {
    axisLabels = `<div class="spec-axis-labels">
      <span>◀ RÉFORMISTES</span>
      <span>CENTRE</span>
      <span>CONSERVATEURS ▶</span>
    </div>`;
  } else if(path === 'com') {
    axisLabels = `<div class="spec-axis-labels">
      <span>◀ GAUCHE RÉVOLUTIONNAIRE</span>
      <span>CENTRE</span>
      <span>DROITE RÉACTIONNAIRE ▶</span>
    </div>`;
  } else {
    axisLabels = `<div class="spec-axis-labels">
      <span>◀ GAUCHE</span>
      <span>CENTRE</span>
      <span>DROITE ▶</span>
    </div>`;
  }
  specHtml += axisLabels;

  // Main spectrum bar with hover zones
  specHtml+=`<div class="spectrum-v2" id="spectrum-bar">`;
  for(const [k,v] of sortedFacs){
    const w=Math.round((v||0)/total*100);
    const m=FMETA[k]||{c:'#888',icon:'●',label:k};
    specHtml+=`<div class="spec-seg-v2" style="width:${w}%;background:${m.c}"
      data-faction="${k}" data-val="${v}"
      onmouseenter="specHighlight('${k}',true)" onmouseleave="specHighlight('${k}',false)">
      ${w>=8?`<span class="spec-seg-icon">${m.icon}</span>`:''}
      ${w>=12?`<span class="spec-seg-pct">${w}%</span>`:''}
    </div>`;
  }
  specHtml+=`</div>`;

  // Faction chips below bar
  specHtml+=`<div class="spec-legend">`;
  for(const [k,v] of Object.entries(facs)){
    const m=FMETA[k]||{c:'#888',icon:'●',label:k};
    const w=Math.round((v||0)/total*100);
    const dom=w===Math.max(...Object.values(facs).map(x=>Math.round((x||0)/total*100)));
    specHtml+=`<div class="spec-chip ${dom?'spec-chip-dom':''}" id="chip-${k}"
      style="--fc:${m.c}" title="${m.desc||''}"
      onmouseenter="specHighlight('${k}',true)" onmouseleave="specHighlight('${k}',false)">
      <span class="sc-icon">${m.icon}</span>
      <span class="sc-name">${m.label}</span>
      <span class="sc-val">${v||0}%</span>
      ${dom?'<span class="sc-dom">●</span>':''}
    </div>`;
  }
  specHtml+=`</div>`;

  // Dominant bloc note
  const domKey=Object.entries(facs).sort(([,a],[,b])=>(b||0)-(a||0))[0]?.[0];
  const domMeta=FMETA[domKey]||{label:domKey,c:'#c9a84c'};
  specHtml+=`<div class="spec-dominant-note" style="border-color:${domMeta.c}22">
    <span style="color:${domMeta.c}">${domMeta.icon} ${domMeta.label}</span>
    <span> est la faction dominante avec ${facs[domKey]||0}% d'influence.</span>
  </div>`;

  specDiv.innerHTML=specHtml;
  g.appendChild(specDiv);

  // ── INSTABILITÉ & MENACES ────────────────────────────────────────────
  const threats=document.createElement('div');
  threats.className='pol-card';

  const coup=G.coupThreat||0;
  const rev=G.revolutionThreat||0;
  const coupC=coup>60?'#e74c3c':coup>30?'#e67e22':'#52b788';
  const revC=rev>50?'#e74c3c':rev>25?'#e67e22':'#52b788';

  threats.innerHTML=`<div class="pol-card-title">THERMOMÈTRE POLITIQUE</div>
    <div class="pol-threat-row">
      <div class="ptr-label">
        <span class="ptr-icon">⚔</span>
        <span>Risque de coup d'État</span>
      </div>
      <div class="ptr-bar-wrap">
        <div class="ptr-bar">
          <div class="ptr-fill" style="width:${coup}%;background:${coupC}"></div>
        </div>
        <span class="ptr-pct" style="color:${coupC}">${coup}%</span>
      </div>
      ${coup>60?'<div class="ptr-alert">⚠ DANGER IMMINENT</div>':''}
    </div>
    <div class="pol-threat-row" style="margin-top:12px">
      <div class="ptr-label">
        <span class="ptr-icon">🔥</span>
        <span>Risque révolutionnaire</span>
      </div>
      <div class="ptr-bar-wrap">
        <div class="ptr-bar">
          <div class="ptr-fill" style="width:${rev}%;background:${revC}"></div>
        </div>
        <span class="ptr-pct" style="color:${revC}">${rev}%</span>
      </div>
      ${rev>50?'<div class="ptr-alert">⚠ SOULÈVEMENT PROBABLE</div>':''}
    </div>
    <div class="ptr-stability-note">
      ${coup<30&&rev<25
        ? '<span style="color:#52b788">✓ Régime stable. Aucune menace grave détectée.</span>'
        : coup>60||rev>50
          ? '<span style="color:#e74c3c">✗ Le régime est en péril. Agissez immédiatement.</span>'
          : '<span style="color:#e67e22">△ Tensions perceptibles. Surveillance accrue recommandée.</span>'
      }
    </div>`;
  g.appendChild(threats);

  // ── GOUVERNEMENT ─────────────────────────────────────────────────────
  const gov=document.createElement('div');
  gov.className='pol-card';
  const ldr=G.currentLeader;
  const pathName=getPathName(G.path);
  const pathCls='path-'+G.path;

  gov.innerHTML=`<div class="pol-card-title">GOUVERNEMENT EN PLACE</div>
    <div class="pol-gov-leader">
      <div class="pol-gov-portrait">${ldr.portrait||'👤'}</div>
      <div class="pol-gov-info">
        <div class="pol-gov-name">${ldr.name}</div>
        <div class="pol-gov-title">${ldr.title||''}</div>
        <div class="pol-gov-ideo ${ldr.ideology||''}">${ldr.ideologyLabel||''}</div>
      </div>
    </div>
    <div class="pol-gov-stats">
      <div class="pol-gov-stat">
        <span class="pgs-label">Voie politique</span>
        <span class="path-badge ${pathCls}" style="padding:2px 8px;font-size:10px;display:inline-block">${pathName}</span>
      </div>
      <div class="pol-gov-stat">
        <span class="pgs-label">Pouvoir politique</span>
        <span class="pgs-val" style="color:#c9a84c">${G.pp} <span style="font-size:10px;color:#8a6a1e">PP</span></span>
      </div>
      <div class="pol-gov-stat">
        <span class="pgs-label">Tour / Année</span>
        <span class="pgs-val">${G.turn} <span style="color:#7a6a52;font-size:11px">/ ${G.year}</span></span>
      </div>
    </div>`;
  g.appendChild(gov);
}

// Helper: highlight faction chip + bar segment on hover
function specHighlight(key, on){
  const chip=document.getElementById('chip-'+key);
  if(chip) chip.classList.toggle('spec-chip-hover', on);
  document.querySelectorAll('.spec-seg-v2[data-faction="'+key+'"]').forEach(el=>{
    el.classList.toggle('spec-seg-active', on);
  });
}

// ============================================================
// NUCLEAR
// ============================================================
function renderNuclear(){
  const n=G.nuclear;
  const g=document.getElementById('nuke-grid');
  g.innerHTML='';

  // Card 1 - état programme
  const c1=document.createElement('div');
  c1.className='nuke-card';
  c1.innerHTML='<div class="nuke-card-title">ÉTAT DU PROGRAMME</div>'+
    '<div class="nuke-stat"><span>Développement</span><span class="nuke-val">'+n.program+'%</span></div>'+
    '<div class="nuke-stat"><span>Enrichissement</span><span class="nuke-val">'+n.enrichment+'%</span></div>'+
    '<div class="nuke-stat"><span>Vecteurs</span><span class="nuke-val">'+n.delivery+'%</span></div>'+
    '<div class="nuke-stat"><span>Ogives</span><span class="nuke-val" style="color:'+(n.warheads>0?'#e74c3c':'#7a6a52')+'">'+n.warheads+'</span></div>'+
    '<div style="height:6px;background:rgba(255,255,255,0.1);border-radius:3px;margin-top:10px">'+
    '<div style="height:100%;width:'+n.program+'%;background:#e74c3c;border-radius:3px;transition:width 0.5s"></div></div>';
  g.appendChild(c1);

  // Card 2 - pression
  const c2=document.createElement('div');
  c2.className='nuke-card';
  c2.innerHTML='<div class="nuke-card-title">PRESSIONS INTERNATIONALES</div>'+
    '<div class="nuke-stat"><span>Pression globale</span><span class="nuke-val" style="color:'+(n.international_pressure>70?'#e74c3c':'#c9a84c')+'">'+n.international_pressure+'%</span></div>'+
    '<div class="nuke-stat"><span>Sanctions</span><span class="nuke-val" style="color:'+(n.sanctions?'#e74c3c':'#52b788')+'">'+(n.sanctions?'ACTIVES':'INACTIVES')+'</span></div>'+
    '<div class="nuke-stat"><span>Menace de frappe</span><span class="nuke-val">'+(n.international_pressure>80?'⚠️ ÉLEVÉE':'Faible')+'</span></div>'+
    (n.international_pressure>85?'<div style="font-size:11px;color:#e74c3c;margin-top:8px;animation:pulse 1.5s infinite">⚠️ Frappe préventive possible !</div>':'');
  g.appendChild(c2);

  // Card 3 - actions
  const c3=document.createElement('div');
  c3.className='nuke-card';
  c3.innerHTML='<div class="nuke-card-title">ACTIONS NUCLÉAIRES</div>';

  const btn1=document.createElement('button');
  btn1.className='nuke-btn';
  btn1.textContent='⬆ ACCÉLÉRER LE PROGRAMME (+10 prog, +8 pression)';
  btn1.disabled=n.program>=90;
  btn1.addEventListener('click',accelerateNuclear);
  c3.appendChild(btn1);

  const btn2=document.createElement('button');
  btn2.className='nuke-btn';
  btn2.textContent='⚗ ENRICHIR L\'URANIUM (+15 enrich, +10 pression)';
  btn2.disabled=n.enrichment>=90;
  btn2.addEventListener('click',enrichUranium);
  c3.appendChild(btn2);

  const canBuild=n.enrichment>=90&&n.program>=85;
  const btn3=document.createElement('button');
  btn3.className='nuke-btn';
  btn3.textContent='☢ CONSTRUIRE UNE OGIVE (requiert 90% enrich. + 85% prog.)';
  btn3.disabled=!canBuild;
  if(canBuild){ btn3.style.borderColor='#e74c3c'; btn3.style.color='#e74c3c'; }
  btn3.addEventListener('click',buildWarhead);
  c3.appendChild(btn3);
  g.appendChild(c3);

  // Card 4 - dissuasion
  const c4=document.createElement('div');
  c4.className='nuke-card';
  c4.innerHTML='<div class="nuke-card-title">STRATÉGIE DE DISSUASION</div>'+
    '<div style="font-size:12px;color:#d4c5a9;line-height:1.7">'+
    (n.warheads>0?'<span style="color:#e74c3c">☢ L\'Iran possède '+n.warheads+' ogive(s).</span><br>La dissuasion nucléaire est active.':'L\'Iran n\'a pas encore de bombe. Mais un programme avancé est un levier diplomatique puissant.')+'</div>';
  if(n.warheads>0){
    const btnT=document.createElement('button');
    btnT.className='nuke-btn';
    btnT.style.cssText='border-color:#e74c3c;color:#e74c3c;margin-top:10px';
    btnT.textContent='⚡ MENACER D\'UTILISER LA BOMBE';
    btnT.addEventListener('click',useNuclearThreat);
    c4.appendChild(btnT);
  }
  g.appendChild(c4);
}

// ============================================================
// ECONOMY
// ============================================================
function renderEconomy(){
  const ec=document.getElementById('economy-content');
  const oilRev=G.nuclear.sanctions?Math.round(G.economy*0.4):G.economy;
  const gdp=Math.round(G.economy*5.4);
  ec.innerHTML='';

  const grid=document.createElement('div');
  grid.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:14px';

  function statCard(title,value,unit,sub,color){
    const d=document.createElement('div');
    d.className='pol-card';
    d.innerHTML='<div class="pol-card-title">'+title+'</div>'+
      '<div style="font-size:24px;color:'+color+';font-family:Cinzel,serif">'+value+unit+'</div>'+
      (sub?'<div style="font-size:11px;color:#7a6a52;margin-top:4px">'+sub+'</div>':'');
    return d;
  }

  if(!G.inflation) G.inflation=Math.round((100-G.economy)*0.5);
  if(!G.unemployment) G.unemployment=Math.round((100-G.economy)*0.3);
  grid.appendChild(statCard('REVENUS PÉTROLIERS',oilRev,'%','de capacité'+(G.nuclear.sanctions?' — sanctionné':''),'#c9a84c'));
  grid.appendChild(statCard('PIB RELATIF',gdp,'B$','estimation indicative','#c9a84c'));
  grid.appendChild(statCard('INFLATION',G.inflation,'%',G.inflation>50?'⚠ HYPERINFLATION':G.inflation>25?'Élevée':'Normale',G.inflation>40?'#e74c3c':G.inflation>20?'#c9a84c':'#52b788'));
  grid.appendChild(statCard('CHÔMAGE',G.unemployment,'%',G.unemployment>35?'⚠ CRISE SOCIALE':G.unemployment>20?'Élevé':'Gérable',G.unemployment>30?'#e74c3c':G.unemployment>15?'#c9a84c':'#52b788'));

  const actCard=document.createElement('div');
  actCard.className='pol-card';
  actCard.style.gridColumn='1/-1';
  actCard.innerHTML='<div class="pol-card-title">ACTIONS ÉCONOMIQUES</div>';
  if(!G.econCooldowns) G.econCooldowns={};
  function ecoCool(a){ return Math.max(0,(G.econCooldowns[a]||0)-G.turn); }
  function ecoLabel(a,label){ const c=ecoCool(a); return c>0?label+' ['+c+'⏱]':label; }
  const inf=(G.inflation||20);
  const actBtns=[
    {label:ecoLabel('oil','🛢 Pétrole national'),sub:'éco+, inflation+, -USA',fn:()=>doEconAction('oil'),dis:ecoCool('oil')>0},
    {label:ecoLabel('china_trade','🇨🇳 Commerce Chine'),sub:'éco+, chômage-',fn:()=>doEconAction('china_trade'),dis:ecoCool('china_trade')>0},
    {label:ecoLabel('austerity','⚖ Austérité'),sub:'inflation-, éco+, pop-- (max 3x)',fn:()=>doEconAction('austerity'),dis:ecoCool('austerity')>0||(G.econUses&&G.econUses.austerity>=3)},
    {label:ecoLabel('infra','🏗 Infrastructure'),sub:'éco+, pop+, coût croissant',fn:()=>doEconAction('infra'),dis:ecoCool('infra')>0},
    {label:ecoLabel('rate_hike','📈 Hausse des taux')+(inf<25?' [inflation OK]':''),sub:'inflation-- mais éco- et chômage+',fn:()=>doEconAction('rate_hike'),dis:ecoCool('rate_hike')>0||inf<15},
    {label:ecoLabel('price_controls','🏷 Contrôle des prix'),sub:'inflation-, pop+ court terme, risque pénuries',fn:()=>doEconAction('price_controls'),dis:ecoCool('price_controls')>0},
    {label:ecoLabel('print_money','🖨 Planche à billets')+(inf>70?' [DANGER]':''),sub:'éco+, pop+ mais inflation++',fn:()=>doEconAction('print_money'),dis:ecoCool('print_money')>0||inf>70},
    {label:ecoLabel("diversify","🏭 Diversifier l'éco"),sub:'éco+, chômage-, moins sensible sanctions',fn:()=>doEconAction('diversify'),dis:ecoCool('diversify')>0},
  ];
  const btnRow=document.createElement('div');
  btnRow.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin-top:8px';
  actBtns.forEach(a=>{
    const b=document.createElement('button');
    b.className='action-btn';
    b.disabled=a.dis||false;
    b.style.cssText='width:auto;padding:8px 14px;flex-direction:column;align-items:flex-start;gap:2px';
    b.innerHTML='<span>'+a.label+'</span><span style="font-size:10px;color:#7a6a52">'+a.sub+'</span>';
    if(!a.dis) b.addEventListener('click',a.fn);
    btnRow.appendChild(b);
  });
  actCard.appendChild(btnRow);
  grid.appendChild(actCard);
  ec.appendChild(grid);
}

// ============================================================
// ACTIONS PANEL
// ============================================================
function renderActions(){
  if(!G.diplomaCooldowns) G.diplomaCooldowns={};
  if(!G.diploUses) G.diploUses={};
  const ab=document.getElementById('action-buttons-tab')||document.getElementById('action-buttons');
  if(!ab) return;
  ab.innerHTML='';
  function getCool(c,a){ return Math.max(0,(G.diplomaCooldowns[c+'_'+a]||0)-G.turn); }
  function getUses(c,a){ return G.diploUses['diplo_uses_'+c+'_'+a]||0; }
  function getCost(a,c,base){ return Math.min(65,base+(getUses(c,a)*10)); }
  function relBar(country){
    const rel = G.relations[country]||0;
    const cap = getIdeologyCap(country);
    const pct = Math.round((rel+100)/2);
    const atCap = rel >= cap.cap - 5;
    const color = rel>30?'#52b788':rel>0?'#c9a84c':rel>-40?'#e67e22':'#e74c3c';
    return `<span style="font-size:10px;color:${color}">${rel>0?'+':''}${rel}${atCap?'🚫':''}</span>`;
  }
  const actions=[
    {icon:'🤝',label:'USA',country:'usa', action:'dialogue', base:20},
    {icon:'🇮🇱',label:'Israël',country:'israel', action:'dialogue', base:22},
    {icon:'🇷🇺',label:'Russie',country:'russia', action:'ally', base:18},
    {icon:'🇨🇳',label:'Chine',country:'china', action:'ally', base:18},
    {icon:'🇸🇦',label:'Arabie Saoudite',country:'saudiArabia', action:'ally', base:20},
    {icon:'🇪🇺',label:'Europe',country:'europe', action:'lobby', base:18},
    {icon:'💣',label:'Hezbollah',country:'hezbollah', action:'fund', base:18},
    {icon:'🌍',label:'ONU',country:'un', action:'lobby', base:22},
    {icon:'📺',label:'Propagande',country:null, action:'propaganda', base:8},
  ];
  actions.forEach(a=>{
    const cool = a.country ? getCool(a.country, a.action) : 0;
    const cost = a.country ? getCost(a.action, a.country, a.base) : a.base;
    const fn = a.country ? ()=>diplomacyAction(a.country, a.action) : ()=>doInternalAction('propaganda');
    const capInfo = a.country ? getIdeologyCap(a.country) : {cap:100};
    const rel = a.country ? (G.relations[a.country]||0) : 0;
    const atCap = rel >= capInfo.cap;
    const btn=document.createElement('button');
    btn.className='action-btn';
    const blocked=cool>0||G.pp<cost||atCap;
    btn.disabled=blocked;
    let sub='';
    if(a.country) sub=relBar(a.country);
    if(cool>0) sub+=`<span style="color:#e74c3c;font-size:10px"> [${cool}⏱]</span>`;
    if(atCap) sub+=`<span style="color:#7a6a52;font-size:10px"> [MAX]</span>`;
    btn.innerHTML=`<span class="ab-icon">${a.icon}</span><span style="flex:1">${a.label}${sub?'<br>'+sub:''}</span><span class="ab-cost">${cost} PP</span>`;
    btn.style.flexDirection='row';
    btn.style.alignItems='center';
    btn.style.justifyContent='space-between';
    if(!blocked) btn.addEventListener('click',fn);
    ab.appendChild(btn);
  });
  // Sanction relief negotiation — always visible when sanctioned
  if(G.nuclear.sanctions){
    const sev = Math.min(12, 3 + Math.floor((G.sanctionTurns||0) / 4));
    const canNegUSA = (G.relations.usa||0) > -60;
    const canNegEU  = (G.relations.europe||0) > -50;
    const sanctCost = 35;
    const coolS = getCool('world','sanctions');
    const btnS = document.createElement('button');
    btnS.className = 'action-btn';
    btnS.style.cssText = 'border-color:rgba(231,76,60,0.6);background:rgba(231,76,60,0.06)';
    btnS.disabled = (!canNegUSA && !canNegEU) || G.pp < sanctCost || coolS > 0;
    btnS.innerHTML = '<span class="ab-icon">⚗️</span><span style="flex:1">Négocier allègement sanctions'+(coolS>0?` [${coolS}⏱]`:'')+'<br><span style="font-size:10px;color:#e74c3c">Coût actuel : −'+sev+' éco/mois</span></span><span class="ab-cost">'+sanctCost+' PP</span>';
    if(!btnS.disabled) btnS.addEventListener('click', ()=>showSanctionNegotiationPopup());
    ab.appendChild(btnS);
  }

  // Emergency economic resistance action — always available under sanctions
  if(G.nuclear.sanctions && G.economy < 60){
    const erCost = 18;
    const erCool = getCool('internal','eco_resist');
    const btnER = document.createElement('button');
    btnER.className = 'action-btn';
    btnER.style.cssText = 'border-color:rgba(82,183,136,0.5);background:rgba(82,183,136,0.06)';
    btnER.disabled = erCool > 0 || G.pp < erCost;
    btnER.innerHTML = '<span class="ab-icon">🏭</span><span style="flex:1">Mobilisation économique'+(erCool>0?` [${erCool}⏱]`:'')+'<br><span style="font-size:10px;color:#52b788">Bazar, contrebande, troc régional</span></span><span class="ab-cost">'+erCost+' PP</span>';
    if(!btnER.disabled) btnER.addEventListener('click', ()=>{
      G.pp -= erCost;
      G.diplomaCooldowns['internal_eco_resist'] = G.turn + 4;
      const boost = 3 + Math.floor(Math.random()*4); // 3-6
      G.economy = clamp(G.economy + boost);
      G.inflation = clamp((G.inflation||20) - 1);
      addLog(`🏭 Mobilisation économique — +${boost} économie via circuits parallèles.`, 'success');
      renderAll();
    });
    ab.appendChild(btnER);
  }

  // Threaten Israel separately if hostile
  if((G.relations.israel||0)<0 && !G.warWithIsrael){
    const cool2=getCool('israel','threaten');
    const cost2=getCost('threaten','israel',15);
    const btn2=document.createElement('button');
    btn2.className='action-btn';
    btn2.disabled=cool2>0||G.pp<cost2;
    btn2.innerHTML=`<span class="ab-icon">🚀</span>Menacer Israël${cool2>0?` [${cool2}⏱]`:''}<span class="ab-cost">${cost2} PP</span>`;
    if(!btn2.disabled) btn2.addEventListener('click',()=>diplomacyAction('israel','threaten'));
    ab.appendChild(btn2);
  }
}

function renderLog(){
  const el=document.getElementById('event-log');
  el.innerHTML='';
  const entries=G.log.slice(-50).reverse(); // Augmenté de 30 à 50 entrées
  entries.forEach(e=>{
    const d=document.createElement('div');
    d.className='log-entry';
    d.innerHTML='<div class="log-date">'+e.date+'</div><div class="log-text log-'+(e.type||'')+'">'+e.text+'</div>';
    el.appendChild(d);
  });
}

// ============================================================
// GAME ACTIONS
// ============================================================
function getIdeologyCap(country){
  // Returns {cap, reason} — hard ceiling on relations based on path/ideology
  const p = G.path;
  const caps = {
    // USA: friendly with dem/rep/shah, hostile cap with aya/com
    usa: {
      aya: {cap:  0, reason:"Un régime théocratique ne peut pas être ami avec Washington."},
      com: {cap: -10, reason:"Marxisme vs capitalisme — opposition fondamentale."},
      soc: {cap: 25, reason:"Tensions idéologiques limitent le rapprochement."},
      dem: {cap: 75, reason:null},
      rep: {cap: 90, reason:null},
      shah:{cap: 70, reason:null},
      null:{cap: 20, reason:"Sans chemin clair, les USA restent distants."},
    },
    // Israël: accessible uniquement rep/dem/shah, hostile cap aya/com
    israel: {
      aya: {cap: -60, reason:"La République Islamique est fondamentalement anti-israélienne."},
      com: {cap: -40, reason:"L'URSS et ses alliés soutenaient l'OLP — hostilité structurelle."},
      soc: {cap: 10,  reason:"Tensions régionales limitent la normalisation."},
      dem: {cap: 60,  reason:null},
      rep: {cap: 90,  reason:null},
      shah:{cap: 55,  reason:"Le Shah avait des relations secrètes avec Israël."},
      null:{cap: -20, reason:"Sans direction claire, l'hostilité persiste."},
    },
    // Russie: forte avec aya/com/soc, froide avec rep/shah
    russia: {
      aya: {cap: 70,  reason:null},
      com: {cap: 90,  reason:null},
      soc: {cap: 75,  reason:null},
      dem: {cap: 30,  reason:"La démocratie libérale refroidit Moscou."},
      rep: {cap: 20,  reason:"Alliance OTAN incompatible avec amitié russe."},
      shah:{cap: 25,  reason:"Le Shah, allié US — Moscou se méfie."},
      null:{cap: 50,  reason:null},
    },
    // Chine: pragmatique, s'adapte à tout mais préfère aya/com/soc
    china: {
      aya: {cap: 80,  reason:null},
      com: {cap: 85,  reason:null},
      soc: {cap: 80,  reason:null},
      dem: {cap: 45,  reason:"Pékin se méfie des modèles démocratiques."},
      rep: {cap: 40,  reason:"Pékin se méfie des partenaires OTAN."},
      shah:{cap: 50,  reason:null},
      null:{cap: 65,  reason:null},
    },
    // Arabie Saoudite: hostile avec aya (chiite/sunnite), neutre-ok avec rep/shah
    saudiArabia: {
      aya: {cap: -30, reason:"Rivalité chiite/sunnite — hostilité structurelle séculaire."},
      com: {cap: -20, reason:"Riyad hait le communisme athée."},
      soc: {cap: 30,  reason:"Différences idéologiques tempèrent la relation."},
      dem: {cap: 60,  reason:null},
      rep: {cap: 70,  reason:null},
      shah:{cap: 55,  reason:"Rivalité régionale mais pas d'hostilité idéologique."},
      null:{cap: 10,  reason:"Méfiance par défaut."},
    },
    // Europe: très favorable rep/dem/soc, hostile aya/com
    europe: {
      aya: {cap: 10,  reason:"Les droits humains bloquent le rapprochement avec l'Europe."},
      com: {cap: -10, reason:"L'Europe rejette le modèle communiste."},
      soc: {cap: 55,  reason:null},
      dem: {cap: 80,  reason:null},
      rep: {cap: 85,  reason:null},
      shah:{cap: 65,  reason:null},
      null:{cap: 30,  reason:null},
    },
    // Hezbollah: max avec aya, faible avec rep/dem/shah
    hezbollah: {
      aya: {cap: 95,  reason:null},
      com: {cap: 60,  reason:null},
      soc: {cap: 50,  reason:null},
      dem: {cap: 20,  reason:"Un gouvernement démocratique ne peut soutenir un groupe armé."},
      rep: {cap: 10,  reason:"Iran républicain coupe les ponts avec le Hezbollah."},
      shah:{cap: 15,  reason:"Le Shah n'a jamais soutenu les milices islamistes."},
      null:{cap: 70,  reason:null},
    },
  };
  const cc = caps[country];
  if(!cc) return {cap:100, reason:null};
  const entry = cc[p] || cc[null] || {cap:50, reason:null};
  return entry;
}

function showSanctionNegotiationPopup(){
  if(!G.diplomaCooldowns) G.diplomaCooldowns={};
  const coolKey='world_sanctions';
  G.diplomaCooldowns[coolKey] = G.turn + 8;
  G.pp = Math.max(0, G.pp - 35);

  const sev      = Math.min(12, 3 + Math.floor((G.sanctionTurns||0)/4));
  const enrich   = G.nuclear.enrichment||0;
  const nucDeter = G.nuclear.warheads > 0;
  const relRU    = G.relations.russia||0;
  const relCN    = G.relations.china||0;
  const richOilRU = relRU > 40 && relCN > 40;

  showEventPopup({
    id: null,  // no auto-push to completedFocuses
    title: 'Table de Négociation — Sanctions Internationales',
    icon:  '⚗️',
    subtitle: 'Mois '+( G.sanctionTurns||0)+' de sanctions — coût actuel : −'+sev+' économie/mois',
    body: 'Le rial s\'est effondré. Inflation à '+(G.inflation||30)+'%, chômage à '+(G.unemployment||25)+'%. La rue gronde. Vos conseillers présentent les options — chacune a un prix politique différent.',
    choices: [
      {
        text: 'Gel partiel : enrichissement plafonné à 20% contre allègement immédiat',
        eff: { economy: 15, nuclear_enrichment: -Math.round(enrich*0.4), nuclear_pressure: -25, relations_usa: 12, relations_europe: 18 },
        log: 'Accord de Genève. Les sanctions partiellement levées. Reprise économique timide.', type:'pos',
        special: 'partial_sanction_lift'
      },
      {
        text: 'JCPOA+ complet : enrichissement 3.67%, inspections illimitées, gel 15 ans',
        eff: { economy: 30, nuclear_enrichment: -Math.max(0,enrich-15), nuclear_program:-20, nuclear_pressure:-60, relations_usa:35, relations_europe:40, factions_revolutionaries:-30, popularity:20 },
        log: 'JCPOA+ signé. Sanctions levées intégralement. Les durs crient à la capitulation.', type:'pos',
        special: 'full_sanction_lift'
      },
      {
        text: nucDeter ? 'Dissuasion nucléaire — brandir la bombe, forcer l\'allègement' : 'Axe de contournement — pétrole en yuan, troc Russie-Chine, crypto',
        eff: nucDeter
          ? { nuclear_pressure:-10, relations_usa:-5, factions_revolutionaries:15, economy:8 }
          : { relations_russia:10, relations_china:12, economy: richOilRU ? 10 : 3, inflation:-3 },
        log: nucDeter ? 'La dissuasion nucléaire force un recul partiel. Allègement limité mais réel.' : 'Le pétrole coule via Pékin et Moscou. Les sanctions mordent moins fort.',
        type:'neu',
        special: nucDeter ? 'partial_sanction_lift' : null
      },
      {
        text: 'Résistance totale — austérité révolutionnaire, autarcie assumée',
        eff: { factions_revolutionaries:20, factions_reformists:-15, stability:-5, economy:-3 },
        log: 'Iran refuse de plier. Les sanctions continuent. Le peuple serre les dents.', type:'neg'
      }
    ]
  });
}

function diplomacyAction(country,action){
  // Anti-spam protection
  if(window._diplomaBusy){
    console.log('[DIPLO] Action bloquée - déjà en cours');
    return;
  }
  window._diplomaBusy = true;
  setTimeout(()=>{ window._diplomaBusy = false; }, 300);
  
  if(!G.diplomaCooldowns) G.diplomaCooldowns={};
  const coolKey=country+'_'+action;
  const coolLeft=(G.diplomaCooldowns[coolKey]||0)-G.turn;
  if(coolLeft>0){
    showSimpleMessage('Action en recharge',`Disponible dans ${coolLeft} tour(s). La diplomatie demande du temps.`);
    return;
  }
  // Ideology cap check BEFORE spending PP
  const capInfo = getIdeologyCap(country);
  const currentRel = G.relations[country]||0;
  if(currentRel >= capInfo.cap && (action==='ally'||action==='dialogue'||action==='peace')){
    const pathName = G.path?{aya:'théocratique',com:'communiste',soc:'socialiste',dem:'démocratique',rep:'républicain libéral',shah:'monarchique'}[G.path]:'actuel';
    showSimpleMessage(
      'Plafond idéologique atteint',
      capInfo.reason || `Le régime ${pathName} ne peut pas aller plus loin avec ce pays. (Plafond : ${capInfo.cap})`
    );
    return;
  }
  const usageKey='diplo_uses_'+coolKey;
  if(!G.diploUses) G.diploUses={};
  const uses=G.diploUses[usageKey]||0;
  const baseCosts={dialogue:20,threaten:15,ally:18,fund:18,lobby:22,peace:28};
  const cost=Math.min(65,(baseCosts[action]||15)+(uses*10));
  if(G.pp<cost){
    showSimpleMessage('PP insuffisant',`Il vous faut ${cost} PP. Coût augmenté par l'usage récent (${uses}x).`);
    return;
  }
  G.pp-=cost;
  const cooldownTurns=6+Math.min(uses*2,12);
  G.diplomaCooldowns[coolKey]=G.turn+cooldownTurns;
  G.diploUses[usageKey]=(uses+1);
  // Diminishing returns — harder the closer you get to the cap
  const distanceToCap = Math.max(0, capInfo.cap - currentRel);
  const capFactor = distanceToCap < 20 ? 0.4 : distanceToCap < 40 ? 0.7 : 1.0;
  const eff = Math.max(0.2, (1-(uses*0.12))) * capFactor;
  const msgs={
    usa_dialogue:()=>{ 
      const gain=Math.round(12*eff);
      G.relations.usa=clamp(G.relations.usa+gain,-100,100); 
      G.nuclear.international_pressure=clamp(G.nuclear.international_pressure-Math.round(8*eff)); 
      addLog('Dialogue avec Washington (+'+gain+' USA, recharge: '+cooldownTurns+' tours).','info'); 
    },
    israel_threaten:()=>{ 
      const drop=Math.round(15*eff);
      G.relations.israel=clamp(G.relations.israel-drop,-100,100); 
      G.popularity=clamp(G.popularity+Math.round(8*eff)); 
      G.nuclear.international_pressure=clamp(G.nuclear.international_pressure+3);
      if(G.relations.israel<-70 && Math.random()<0.3) triggerWarWithIsrael();
      addLog('Menaces contre Israël (-'+drop+' Israël). Attention : risque de guerre.','warn'); 
    },
    russia_ally:()=>{ 
      const gain=Math.round(15*eff);
      G.relations.russia=clamp(G.relations.russia+gain,-100,100); 
      addLog('Alliance renforcée avec Moscou (+'+gain+' Russie, recharge: '+cooldownTurns+' tours).','success'); 
    },
    china_ally:()=>{ 
      const gain=Math.round(15*eff);
      G.relations.china=clamp(G.relations.china+gain,-100,100); 
      G.economy=clamp(G.economy+Math.round(3*eff)); 
      addLog('Partenariat avec Pékin (+'+gain+' Chine, recharge: '+cooldownTurns+' tours).','success'); 
    },
    hezbollah_fund:()=>{ 
      G.relations.hezbollah=clamp((G.relations.hezbollah||0)+Math.round(12*eff),-100,100); 
      G.relations.israel=clamp(G.relations.israel-8,-100,100); 
      addLog('Hezbollah financé. Pression sur Israël.','warn'); 
    },
    un_lobby:()=>{ 
      G.legitimacy=clamp(G.legitimacy+Math.round(8*eff)); 
      G.nuclear.international_pressure=clamp(G.nuclear.international_pressure-Math.round(10*eff)); 
      addLog('Lobbying ONU. Résolution de soutien adoptée.','success'); 
    },
    saudi_ally:()=>{
      const gain=Math.round(12*eff);
      G.relations.saudiArabia=clamp((G.relations.saudiArabia||0)+gain,-100,100);
      if((G.relations.saudiArabia||0)>30) G.nuclear.international_pressure=clamp(G.nuclear.international_pressure-3);
      addLog('Dialogue avec Riyad (+'+gain+' Arabie Saoudite).','info');
    },
    saudi_peace:()=>{
      if((G.relations.saudiArabia||0)<20){
        addLog("Relations trop tendues pour un accord de paix.",'warn'); G.pp+=Math.round(25*eff); return;
      }
      const gain=Math.round(20*eff);
      G.relations.saudiArabia=clamp((G.relations.saudiArabia||0)+gain,-100,100);
      G.stability=clamp(G.stability+Math.round(5*eff));
      G.nuclear.international_pressure=clamp(G.nuclear.international_pressure-Math.round(8*eff));
      addLog('Accord de paix Irano-Saoudien signé. La région respire.','success');
    },
  };
  const k=country+'_'+action;
  if(msgs[k]) msgs[k]();
  renderAll();
}

// ============================================================
// ISRAEL WAR ENGINE — Full war lifecycle
// ============================================================
function tickIsraelWar(){
  const w = G.israelWar;
  if(!w.active) return;
  w.turns++;

  // Base attrition per strategy
  const strategy = w.iransStrategy || 'conventional';
  const attrition = {
    escalate:     {stability:-6, economy:-8,  military:-4, casualties:400, pressure:3},
    conventional: {stability:-4, economy:-5,  military:-2, casualties:200, pressure:1},
    ceasefire:    {stability:-2, economy:-3,  military:-1, casualties:50,  pressure:0},
    nuclear:      {stability:-8, economy:-10, military:-3, casualties:600, pressure:5},
  }[strategy] || {stability:-4, economy:-5, military:-2, casualties:200, pressure:1};

  G.stability  = clamp(G.stability  + attrition.stability);
  G.economy    = clamp(G.economy    + attrition.economy);
  G.military   = clamp(G.military   + attrition.military);
  G.nuclear.international_pressure = clamp(G.nuclear.international_pressure + attrition.pressure);
  // Casualties — militaire élevé réduit pertes iraniennes, augmente pertes israéliennes
  const milBonus = Math.max(0, (G.military - 50) / 100); // 0.0 à 0.5
  const iranLoss  = attrition.casualties * (1 - milBonus * 0.5) + Math.floor(Math.random()*200);
  const israelLoss = attrition.casualties * (0.4 + milBonus * 0.8) + Math.floor(Math.random()*150);
  w.iraniCasualties   += Math.floor(iranLoss);
  w.israeliCasualties += Math.floor(israelLoss);

  addLog(`⚔️ Guerre Israël (T${w.turns}) — ${strategy==='escalate'?'Escalade totale':strategy==='conventional'?'Guerre conventionnelle':strategy==='ceasefire'?'Cessez-le-feu fragile':'Menace nucléaire'}. Pertes IR: ${(w.iraniCasualties/1000).toFixed(1)}k`, 'danger');

  // Phase transitions — trigger decision screens
  if(w.turns === 3)  setTimeout(()=>showIsraelWarPhase('midwar'), 400);
  if(w.turns === 6)  setTimeout(()=>showIsraelWarPhase('stalemate'), 400);
  if(w.turns === 10) setTimeout(()=>showIsraelWarPhase('endgame'), 400);

  // USA intervention risk if escalation
  if(strategy==='escalate' && Math.random()<0.15 && !G.warWithUSA){
    addLog("🇺🇸 Les USA menacent d'intervenir si l'escalade continue.",'warn');
    G.usInvasionThreat = clamp(G.usInvasionThreat + 15);
  }

  // Victory/defeat conditions
  // Iran military victory — very rare: military must stay high, heavy Israeli losses, late war
  if(w.turns >= 8 && G.military > 70 && w.israeliCasualties > 8000 && strategy === 'escalate' && Math.random() < 0.04){
    setTimeout(()=>endIsraelWar('iran_military_victory'), 400);
    return;
  }
  if(G.military <= 15){
    endIsraelWar('military_collapse');
  } else if(G.stability <= 10){
    endIsraelWar('regime_collapse');
  } else if(w.turns >= 14 && strategy !== 'escalate'){
    setTimeout(()=>showIsraelWarPhase('peace_forced'), 400);
  }
}

function showIsraelWarPhase(phase){
  if(!G.warWithIsrael) return;
  const w = G.israelWar;
  const mil = G.military;
  const strat = w.iransStrategy;

  const phases = {
    midwar: {
      title: "Bilan de mi-guerre", icon: "⚔️",
      subtitle: `Tour ${w.turns} — ${(w.iraniCasualties/1000).toFixed(1)}k morts iraniens`,
      body: `La guerre dure depuis ${w.turns} tours. Les frappes s'intensifient. Vos forces tiennent mais les pertes sont lourdes. L'économie souffre. La communauté internationale presse pour un cessez-le-feu.`,
      choices: [
        { text:"🔥 Intensifier — cibler les villes israéliennes", fn:()=>{ w.iransStrategy='escalate'; G.popularity=clamp(G.popularity+15); G.relations.usa=clamp(G.relations.usa-20,-100,100); addLog("Iran intensifie les frappes. Escalade totale.",'danger'); closePopup(); }},
        { text:"⚔️ Maintenir la pression militaire ciblée", fn:()=>{ w.iransStrategy='conventional'; addLog("Iran maintient une guerre conventionnelle.",'warn'); closePopup(); }},
        { text:"🕊️ Accepter un cessez-le-feu provisoire", fn:()=>{ w.iransStrategy='ceasefire'; G.relations.usa=clamp(G.relations.usa+10,-100,100); addLog("Iran signale sa volonté d'un cessez-le-feu.",'info'); closePopup(); }},
        { text:"☢️ Brandir la menace nucléaire", fn:()=>{ if(!G.nuclear.warheads){ showSimpleMessage("Indisponible","Vous n'avez pas d'ogives nucléaires."); return; } w.iransStrategy='nuclear'; G.nuclear.international_pressure=clamp(G.nuclear.international_pressure+20); addLog("Iran menace du nucléaire. Le monde se fige.",'danger'); closePopup(); }},
      ]
    },
    stalemate: {
      title: "Enlisement — la guerre s'éternise", icon: "🪖",
      subtitle: `Tour ${w.turns} — Situation figée`,
      body: `Le conflit est dans une impasse. Israël contrôle l'air, Iran tient le terrain. Les deux populations sont épuisées. La Russie et les USA pressent pour des négociations. C'est le moment ou jamais.`,
      choices: [
        { text:"🤝 Entamer des négociations via la Russie", fn:()=>{ w.phase=3; showPeaceNegotiations('russian_mediation'); }},
        { text:"🇺🇳 Accepter une médiation ONU", fn:()=>{ w.phase=3; showPeaceNegotiations('un_mediation'); }},
        { text:"⚔️ Continuer — briser l'enlisement par la force", fn:()=>{ w.iransStrategy='escalate'; G.stability=clamp(G.stability-5); addLog("Iran refuse la paix. L'offensive reprend.",'danger'); closePopup(); }},
        { text:"🏳️ Demander l'armistice directement à Israël", fn:()=>{ w.phase=3; showPeaceNegotiations('direct_armistice'); }},
      ]
    },
    endgame: {
      title: "La guerre doit prendre fin", icon: "💀",
      subtitle: `Tour ${w.turns} — ${(w.iraniCasualties/1000).toFixed(1)}k morts, économie à ${G.economy}%`,
      body: `La guerre a causé des dégâts considérables. L'Iran a perdu des milliers de soldats. L'économie est à genoux. La population réclame la paix. Si vous ne négociez pas maintenant, le régime risque l'effondrement.`,
      choices: [
        { text:"🤝 Négocier une paix honorable", fn:()=>{ showPeaceNegotiations('negotiated_peace'); }},
        { text:"🏳️ Capitulation — accepter toutes les conditions", fn:()=>{ endIsraelWar('capitulation'); closePopup(); }},
        { text:"⚔️ Résistance jusqu'à la mort — tenir coûte que coûte", fn:()=>{ G.stability=clamp(G.stability-10); addLog("Iran refuse de céder. La guerre continue.",'danger'); closePopup(); }},
      ]
    },
    peace_forced: {
      title: "La communauté internationale impose la paix", icon: "🌍",
      subtitle: "Résolution du Conseil de Sécurité — vote imminent",
      body: "Le Conseil de Sécurité vote une résolution contraignante de cessez-le-feu. Les USA, Russie et Chine sont d'accord — fait rarissime. L'Iran doit accepter ou devenir un État paria.",
      choices: [
        { text:"✅ Accepter la résolution — cessez-le-feu immédiat", fn:()=>{ endIsraelWar('ceasefire_resolution'); closePopup(); }},
        { text:"❌ Rejeter — continuer seul contre tous", fn:()=>{ G.nuclear.international_pressure=clamp(G.nuclear.international_pressure+20); G.relations.russia=clamp(G.relations.russia-20,-100,100); G.relations.china=clamp(G.relations.china-15,-100,100); addLog("Iran rejette l'ONU. Isolation totale.",'danger'); closePopup(); }},
      ]
    },
  };

  const cfg = phases[phase];
  if(!cfg) return;
  showWarDecisionPopup(cfg);
}

function showPeaceNegotiations(type){
  const w = G.israelWar;
  const mil = G.military;
  const isMilitarilyStrong = mil > 50;

  const negTypes = {
    russian_mediation: {
      title:"Médiation Russe à Moscou", icon:"🇷🇺", mediator:"Kremlin",
      terms: isMilitarilyStrong ? [
        { label:"Retour au statu quo ante — cessez-le-feu simple", gains:"Relations Iran-Israël: -20, Pression nucl.: -15", fn: ()=>endIsraelWar('ceasefire_status_quo') },
        { label:"Accord Moscou — Iran garde ses gains territoriaux", gains:"Relations USA: -10, Relations Russie: +20, Légitimité: +15", fn: ()=>endIsraelWar('moscow_accord') },
        { label:"Échange de prisonniers + embargo d'armes mutuel", gains:"Relations Israël: +10, Économie: +8", fn: ()=>endIsraelWar('prisoner_exchange') },
      ] : [
        { label:"Cessez-le-feu immédiat — Iran en position faible", gains:"Stabilité: +10, Légitimité: -10", fn: ()=>endIsraelWar('ceasefire_weak') },
        { label:"Armistice + retrait des forces iraniennes de Syrie", gains:"Relations USA: +15, Pression nucl.: -20", fn: ()=>endIsraelWar('armistice_withdrawal') },
      ]
    },
    un_mediation: {
      title:"Médiation ONU à Genève", icon:"🇺🇳", mediator:"Nations Unies",
      terms: [
        { label:"Résolution 2 États + corridor humanitaire", gains:"Légitimité internationale: +20, Relations Europe: +15", fn: ()=>endIsraelWar('un_resolution') },
        { label:"Cessez-le-feu + levée partielle des sanctions", gains:"Économie: +12, Relations USA: +10", fn: ()=>endIsraelWar('un_ceasefire_sanctions') },
        { label:"Tribunal international + indemnisations", gains:"Légitimité: +10 MAIS: PP: -20, Relations Israël: -10", fn: ()=>endIsraelWar('international_tribunal') },
      ]
    },
    direct_armistice: {
      title:"Armistice Direct Irano-Israélien", icon:"🤝", mediator:"Bilatéral",
      terms: isMilitarilyStrong ? [
        { label:"Armistice militaire — gel des positions actuelles", gains:"Relations Israël: +15, Militaire: +5", fn: ()=>endIsraelWar('armistice_strong') },
        { label:"Accord d'Oman — normalisation partielle", gains:"Relations Israël: +30, Relations USA: +20, Économie: +15", fn: ()=>endIsraelWar('oman_accord') },
      ] : [
        { label:"Armistice + retrait — fin des hostilités", gains:"Relations Israël: +10, Stabilité: +8", fn: ()=>endIsraelWar('armistice_weak') },
      ]
    },
    negotiated_peace: {
      title:"Négociations de Paix — Dernière Chance", icon:"🕊️", mediator:"International",
      terms: [
        { label:"Paix complète — normalisation et reconnaissance mutuelle", gains:"Relations Israël: +50, USA: +30, Économie: +20 — MAIS: Légitimité: -15 (révolutionnaires furieux)", fn: ()=>endIsraelWar('full_peace') },
        { label:"Armistice + gel du nucléaire 10 ans", gains:"Pression nucl.: -30, Relations USA: +20, Économie: +15", fn: ()=>endIsraelWar('armistice_nuke_freeze') },
        { label:"Cessez-le-feu humanitaire uniquement", gains:"Stabilité: +5, Relations Europe: +10", fn: ()=>endIsraelWar('humanitarian_ceasefire') },
      ]
    },
  };

  const neg = negTypes[type];
  if(!neg) return;

  const body = `Les négociations s'ouvrent à ${neg.mediator}. Iran: ${(w.iraniCasualties/1000).toFixed(1)}k morts, militaire à ${G.military}%. Israël a subi ${(w.israeliCasualties/1000).toFixed(1)}k pertes. Votre position est ${G.military>50?'forte — vous pouvez exiger':'affaiblie — vous devez concéder'}.`;

  showWarDecisionPopup({
    title: neg.title,
    icon: neg.icon,
    subtitle: `Position militaire: ${G.military>50?'FAVORABLE':'DÉFAVORABLE'}`,
    body: body,
    choices: neg.terms.map(t=>({
      text: t.label,
      sub: t.gains,
      fn: ()=>{ t.fn(); closePopup(); }
    })),
    isNegotiation: true,
  });
}

function endIsraelWar(outcome){
  const w = G.israelWar;
  w.active = false;
  w.phase = 4;
  w.peaceTerms = outcome;
  G.warWithIsrael = false;

  const outcomes = {
    military_collapse:      { title:"Défaite militaire", icon:"💀", stab:-20, leg:-25, pop:-15, eco:-10, rel_isr:-10, rel_usa:-10, msg:"L'armée iranienne s'est effondrée. Défaite cuisante." },
    regime_collapse:        { title:"Effondrement du régime", icon:"☠️", stab:-30, leg:-30, pop:-20, eco:-15, rel_isr:0,  rel_usa:5,  msg:"L'Iran a capitulé sous la pression militaire et populaire." },
    capitulation:           { title:"Capitulation", icon:"🏳️", stab:-15, leg:-20, pop:-10, eco:5,  rel_isr:15, rel_usa:15, msg:"Iran capitule. Conditions humiliantes mais la paix est là." },
    ceasefire_resolution:   { title:"Cessez-le-feu ONU", icon:"🇺🇳", stab:10,  leg:5,  pop:5,   eco:8,  rel_isr:10, rel_usa:10, msg:"Cessez-le-feu imposé par l'ONU. La guerre est finie." },
    ceasefire_status_quo:   { title:"Retour au statu quo", icon:"⚖️", stab:8,   leg:5,  pop:5,   eco:5,  rel_isr:5,  rel_usa:5,  msg:"Cessez-le-feu. Les positions reprennent comme avant." },
    moscow_accord:          { title:"Accord de Moscou", icon:"🇷🇺", stab:10,  leg:15, pop:10,  eco:8,  rel_isr:-5, rel_usa:-5, rel_russia:20, msg:"L'accord de Moscou consacre les gains iraniens." },
    prisoner_exchange:      { title:"Échange de prisonniers", icon:"🤝", stab:8, leg:8,  pop:8,   eco:6,  rel_isr:15, rel_usa:5,  msg:"Échange humanitaire. Un premier pas vers la normalisation." },
    ceasefire_weak:         { title:"Cessez-le-feu (position faible)", icon:"🏳️", stab:5, leg:-5, pop:5,  eco:5,  rel_isr:8,  rel_usa:5,  msg:"Cessez-le-feu. Iran sort affaibli mais vivant." },
    armistice_withdrawal:   { title:"Armistice + retrait syrien", icon:"🤝", stab:10, leg:-8, pop:5,  eco:10, rel_isr:20, rel_usa:15, msg:"Iran retire ses forces de Syrie. La pression internationale chute." },
    un_resolution:          { title:"Résolution ONU", icon:"🌍", stab:10, leg:20, pop:10,  eco:10, rel_isr:10, rel_usa:10, rel_europe:15, msg:"Résolution ONU acceptée. Iran gagne en légitimité internationale." },
    un_ceasefire_sanctions: { title:"Cessez-le-feu + sanctions", icon:"🌍", stab:8, leg:10, pop:8,   eco:15, rel_isr:10, rel_usa:12, msg:"Cessez-le-feu ONU avec levée partielle des sanctions." },
    international_tribunal: { title:"Tribunal international", icon:"⚖️", stab:5, leg:10, pop:5,  eco:-5, rel_isr:-5, rel_usa:5,  msg:"Tribunal international. Processus long et coûteux." },
    armistice_strong:       { title:"Armistice favorable", icon:"⚔️", stab:12, leg:15, pop:12,  eco:5,  rel_isr:15, rel_usa:5,  msg:"Armistice depuis une position de force. Iran sort la tête haute." },
    oman_accord:            { title:"Accord d'Oman — normalisation", icon:"🌟", stab:15, leg:10, pop:10, eco:20, rel_isr:35, rel_usa:25, msg:"L'accord d'Oman normalise les relations irano-israéliennes." },
    armistice_weak:         { title:"Armistice", icon:"🤝", stab:8, leg:5, pop:8,  eco:5,  rel_isr:10, rel_usa:5,  msg:"Armistice. Iran sort épuisé mais souverain." },
    full_peace:             { title:"Paix complète — normalisation", icon:"🕊️", stab:15, leg:-15, pop:5, eco:25, rel_isr:55, rel_usa:35, msg:"Iran et Israël en paix. Une révolution géopolitique." },
    iran_military_victory:  { title:"Victoire Militaire Iranienne", icon:"⚡", stab:20, leg:30, pop:35, eco:-5, rel_isr:-30, rel_usa:-20, msg:"L'armée iranienne a infligé une défaite tactique à Israël. Historique et quasi-impossible — et pourtant." },
    armistice_nuke_freeze:  { title:"Armistice + gel nucléaire", icon:"☢️", stab:12, leg:10, pop:8,  eco:15, rel_isr:15, rel_usa:20, msg:"Gel nucléaire 10 ans en échange de la paix. L'Iran respire." },
    humanitarian_ceasefire: { title:"Cessez-le-feu humanitaire", icon:"❤️", stab:6,  leg:8,  pop:8,   eco:5,  rel_isr:5,  rel_usa:5,  msg:"Cessez-le-feu humanitaire. Les armes se taisent provisoirement." },
  };

  const res = outcomes[outcome] || outcomes.ceasefire_status_quo;

  // Apply outcomes
  G.stability  = clamp(G.stability  + (res.stab||0));
  G.legitimacy = clamp(G.legitimacy + (res.leg||0));
  G.popularity = clamp(G.popularity + (res.pop||0));
  G.economy    = clamp(G.economy    + (res.eco||0));
  G.relations.israel  = clamp((G.relations.israel||0)  + (res.rel_isr||0),  -100, 100);
  G.relations.usa     = clamp((G.relations.usa||0)     + (res.rel_usa||0),   -100, 100);
  if(res.rel_russia) G.relations.russia = clamp((G.relations.russia||0) + res.rel_russia, -100, 100);
  if(res.rel_europe) G.relations.europe = clamp((G.relations.europe||0) + res.rel_europe, -100, 100);

  // Faction impacts
  const isGoodPeace = ['full_peace','oman_accord','moscow_accord','un_resolution'].includes(outcome);
  const isDefeat = ['military_collapse','regime_collapse','capitulation'].includes(outcome);
  if(isGoodPeace){ G.factions.reformists = clamp(G.factions.reformists+15); G.factions.revolutionaries = clamp(G.factions.revolutionaries-20); }
  if(isDefeat){ G.factions.military = clamp(G.factions.military-20); G.factions.revolutionaries = clamp(G.factions.revolutionaries+10); }

  // Show war end screen
  setTimeout(()=>showWarEndScreen(res, w), 400);
  addLog(`🏁 La guerre avec Israël prend fin : ${res.msg}`, isDefeat?'danger':isGoodPeace?'success':'info');
  // Military victory → special victory screen
  if(outcome === 'iran_military_victory'){
    setTimeout(()=>triggerVictory('israel_war_victory'), 1500);
  }
}

function showWarEndScreen(res, warData){
  const ov = document.getElementById('war-overlay');
  const isVictory = ['armistice_strong','oman_accord','moscow_accord','full_peace','un_resolution'].includes(warData.peaceTerms);
  const isDefeat  = ['military_collapse','regime_collapse','capitulation'].includes(warData.peaceTerms);
  const color = isVictory ? 'rgba(82,183,136,0.9)' : isDefeat ? 'rgba(140,10,10,0.95)' : 'rgba(30,60,100,0.92)';

  ov.style.background = color;
  document.getElementById('war-icon').textContent = res.icon;
  document.getElementById('war-title').textContent = res.title;
  document.getElementById('war-subtitle').textContent = `${warData.turns} tours de guerre · ${(warData.iraniCasualties/1000).toFixed(1)}k morts iraniens`;
  document.getElementById('war-body').textContent = res.msg;

  document.getElementById('war-stats').innerHTML = [
    {label:'Durée', val: warData.turns+' tours'},
    {label:'Pertes iraniennes', val: (warData.iraniCasualties/1000).toFixed(1)+'k'},
    {label:'Pertes israéliennes', val: (warData.israeliCasualties/1000).toFixed(1)+'k'},
  ].map(s=>`<div style="background:rgba(0,0,0,0.3);padding:10px;border:1px solid rgba(255,255,255,0.15)"><div style="font-size:10px;color:#aaa">${s.label}</div><div style="font-size:16px;color:#fff;margin-top:4px">${s.val}</div></div>`).join('');

  const choicesEl = document.getElementById('war-choices');
  choicesEl.innerHTML = '';
  const btn = document.createElement('button');
  btn.style.cssText = 'font-family:Georgia,serif;font-size:14px;padding:14px 24px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.3);color:#fff;cursor:pointer;letter-spacing:1px;';
  btn.textContent = 'CONTINUER À GOUVERNER →';
  btn.addEventListener('click', ()=>{ ov.style.background='rgba(100,10,10,0.95)'; ov.classList.add('hidden'); renderAll(); });
  choicesEl.appendChild(btn);
  ov.classList.remove('hidden');
}

function showWarDecisionPopup(cfg){
  // Show in the popup overlay (not war overlay)
  const ov = document.getElementById('popup-overlay');
  const isNeg = cfg.isNegotiation;
  let html = '<div class="popup-box">';
  html += `<div style="height:3px;background:${isNeg?'linear-gradient(90deg,#52b788,#c9a84c)':'linear-gradient(90deg,#e74c3c,#c9a84c)'}"></div>`;
  html += `<div class="popup-header"><div class="popup-icon">${cfg.icon}</div><div><div class="popup-title">${cfg.title}</div><div class="popup-subtitle">${cfg.subtitle}</div></div></div>`;
  html += `<div class="popup-body">${cfg.body}</div>`;
  html += '<div class="popup-choices" id="war-decision-btns"></div></div>';
  ov.innerHTML = html;
  ov.classList.remove('hidden');
  const cont = document.getElementById('war-decision-btns');
  cfg.choices.forEach((ch,i)=>{
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    let inner = `<span class="choice-num">${i+1}.</span><div class="choice-text">${ch.text}`;
    if(ch.sub) inner += `<div class="choice-effects" style="color:#52b788;margin-top:4px;font-size:11px">${ch.sub}</div>`;
    inner += '</div>';
    btn.innerHTML = inner;
    btn.addEventListener('click', ch.fn);
    cont.appendChild(btn);
  });
}


function triggerWarWithIsrael(){
  if(G.warWithIsrael) return;
  try{ SFX.war_start(); }catch(e){}
  if((G.relations.israel||0)>30){ addLog("Tension avec Israël désamorcée — relations positives.",'info'); return; }
  G.warWithIsrael = true;
  G.israelWar = {
    active: true, phase: 1, iransStrategy: 'conventional',
    turns: 0, iraniCasualties: 0, israeliCasualties: 0,
    territoriesLost: 0, ceasefire: false, peaceTerms: null,
  };
  G.stability = clamp(G.stability-10);
  G.economy   = clamp(G.economy-8);
  setTimeout(()=>showWarScreen('israel'), 300);
}

function triggerWarWithUSA(){
  if(G.warWithUSA) return;
  G.warWithUSA=true;
  G.stability=clamp(G.stability-20);
  G.economy=clamp(G.economy-15);
  setTimeout(()=>showWarScreen('usa'),300);
}

function doInternalAction(action){
  // Anti-spam protection
  if(window._internalActionBusy){
    console.log('[ACTION] Action bloquée - déjà en cours');
    return;
  }
  window._internalActionBusy = true;
  setTimeout(()=>{ window._internalActionBusy = false; }, 300);
  
  if(action==='propaganda'){
    if(G.pp<8){ addLog('PP insuffisant.','warn'); return; }
    G.pp-=8; G.popularity=clamp(G.popularity+10); G.legitimacy=clamp(G.legitimacy+5);
    addLog('Campagne de propagande. L\'image du gouvernement s\'améliore.','info');
  }
  renderAll();
}

function doEconAction(action){
  if(!G.econCooldowns) G.econCooldowns={};
  const cool=(G.econCooldowns[action]||0)-G.turn;
  if(cool>0){ showSimpleMessage("Action en recharge",`Disponible dans ${cool} tour(s).`); return; }
  if(!G.econUses) G.econUses={};
  const uses=G.econUses[action]||0;
  // Each eco action degrades: diminishing returns + side effects
  const deg=Math.max(0.2, 1-(uses*0.18));
  if(action==='oil'){
    const cost=12+(uses*5); if(G.pp<cost){ showSimpleMessage("PP insuffisant",`Coût: ${cost} PP`); return; }
    G.pp-=cost;
    const gain=Math.round(10*deg);
    G.economy=clamp(G.economy+gain);
    G.inflation=clamp((G.inflation||30)+Math.round(5*(1-deg)+3)); // nationalisation -> inflation
    G.relations.usa=clamp(G.relations.usa-15,-100,100);
    G.econCooldowns[action]=G.turn+5;
    addLog(`Nationalisation pétrolière (+${gain} éco, +inflation, -USA). Recharge: 5 tours.`,'info');
  } else if(action==='china_trade'){
    const cost=12+(uses*4); if(G.pp<cost){ showSimpleMessage('PP insuffisant',`Coût: ${cost} PP`); return; }
    G.pp-=cost;
    const gain=Math.round(8*deg);
    G.economy=clamp(G.economy+gain);
    G.unemployment=clamp((G.unemployment||25)-Math.round(3*deg)); // trade reduces unemployment
    G.relations.china=clamp(G.relations.china+Math.round(10*deg),-100,100);
    G.econCooldowns[action]=G.turn+4;
    addLog(`Accord Chine (+${gain} éco, -chômage, +Chine). Recharge: 4 tours.`,'success');
  } else if(action==='austerity'){
    if(uses>=3){ showSimpleMessage("Limite atteinte","L'austérité répétée est contre-productive."); return; }
    const cost=8; if(G.pp<cost){ showSimpleMessage("PP insuffisant",""); return; }
    G.pp-=cost;
    G.economy=clamp(G.economy+Math.round(10*deg));
    G.inflation=clamp((G.inflation||30)-Math.round(8*deg));
    G.popularity=clamp(G.popularity-Math.round(18*(2-deg)));
    G.unemployment=clamp((G.unemployment||25)+Math.round(4));
    G.factions.bazaaris=clamp((G.factions.bazaaris||50)+5);
    G.econCooldowns[action]=G.turn+6;
    addLog(`Austérité: éco +${Math.round(10*deg)}, inflation -${Math.round(8*deg)}, pop -${Math.round(18*(2-deg))}, chômage +4. Recharge: 6 tours.`,'warn');
  } else if(action==='rate_hike'){
    // Raise interest rates — kills inflation but hurts growth
    const cost=12+(uses*6); if(G.pp<cost){ showSimpleMessage("PP insuffisant",`Coût: ${cost} PP`); return; }
    G.pp-=cost;
    const inflDrop=Math.round(12*deg);
    G.inflation=clamp((G.inflation||30)-inflDrop);
    G.economy=clamp(G.economy-Math.round(5*(1-deg*0.5))); // hurts economy
    G.unemployment=clamp((G.unemployment||25)+Math.round(2)); // causes some unemployment
    G.factions.bazaaris=clamp((G.factions.bazaaris||50)-5); // bazaar dislikes credit crunch
    G.econCooldowns[action]=G.turn+5;
    addLog(`Hausse des taux: inflation -${inflDrop}, économie légèrement impactée. Recharge: 5 tours.`,'info');
  } else if(action==='price_controls'){
    // Price controls — suppresses inflation short-term but causes shortages
    const cost=10+(uses*5); if(G.pp<cost){ showSimpleMessage("PP insuffisant",`Coût: ${cost} PP`); return; }
    G.pp-=cost;
    G.inflation=clamp((G.inflation||30)-Math.round(8*deg));
    G.popularity=clamp(G.popularity+Math.round(5*deg)); // people like it short-term
    if(uses>1){ G.economy=clamp(G.economy-3); addLog("Les contrôles de prix causent des pénuries. L'économie noire se développe.",'warn'); }
    G.econCooldowns[action]=G.turn+4;
    addLog(`Contrôle des prix: inflation -${Math.round(8*deg)}, popularité +${Math.round(5*deg)}. Risque de pénuries si répété.`,'info');
  } else if(action==='print_money'){
    // Print money — boosts economy short term, increases inflation
    const cost=5; if(G.pp<cost){ showSimpleMessage("PP insuffisant",""); return; }
    if((G.inflation||20)>70){ showSimpleMessage("Trop risqué","L'inflation est déjà critique — imprimer plus aggraverait l'hyperinflation."); return; }
    G.pp-=cost;
    G.economy=clamp(G.economy+8);
    G.popularity=clamp(G.popularity+5);
    G.inflation=clamp((G.inflation||20)+Math.round(10*(2-deg))); // inflation spikes hard
    G.econCooldowns[action]=G.turn+3;
    addLog(`Planche à billets: économie +8, popularité +5, MAIS inflation +${Math.round(10*(2-deg))}. Dangereux si répété.`,'warn');
  } else if(action==='diversify'){
    // Diversify economy — reduces oil dependency, long cooldown
    const cost=20+(uses*8); if(G.pp<cost){ showSimpleMessage("PP insuffisant",`Coût: ${cost} PP`); return; }
    G.pp-=cost;
    G.economy=clamp(G.economy+Math.round(8*deg));
    G.unemployment=clamp((G.unemployment||25)-Math.round(5*deg));
    G.inflation=clamp((G.inflation||30)-Math.round(3*deg));
    G.nuclear.sanctions && (G.economy=clamp(G.economy+3)); // less oil-dependent = less sanctions impact
    G.econCooldowns[action]=G.turn+10;
    addLog(`Diversification économique: éco +${Math.round(8*deg)}, chômage -${Math.round(5*deg)}, inflation -${Math.round(3*deg)}. Recharge: 10 tours.`,'success');
  } else if(action==='infra'){
    const cost=25+(uses*8); if(G.pp<cost){ showSimpleMessage("PP insuffisant",`Coût: ${cost} PP (augmente à chaque usage)`); return; }
    G.pp-=cost;
    const ecoGain=Math.round(6*deg);
    const popGain=Math.round(5*deg);
    G.economy=clamp(G.economy+ecoGain);
    G.popularity=clamp(G.popularity+popGain);
    G.unemployment=clamp((G.unemployment||25)-Math.round(3*deg));
    G.inflation=clamp((G.inflation||30)+Math.round(2)); // public spending slightly inflationary
    G.econCooldowns[action]=G.turn+7;
    addLog(`Infrastructure: éco +${ecoGain}, pop +${popGain}, chômage -3. Coût: ${cost} PP. Recharge: 7 tours.`,'success');
  }
  G.econUses[action]=(uses+1);
  renderAll();
}

function accelerateNuclear(){
  if(G.pp<15){ addLog('PP insuffisant (15 requis).','warn'); renderAll(); return; }
  G.pp-=15;
  G.nuclear.program=clamp(G.nuclear.program+10);
  G.nuclear.international_pressure=clamp(G.nuclear.international_pressure+8);
  addLog('Programme nucléaire accéléré. La pression internationale monte.','warn');
  if(G.nuclear.international_pressure>85) addLog('⚠️ ALERTE : Pression internationale critique !','danger');
  renderAll();
}

function enrichUranium(){
  if(G.pp<12){ addLog('PP insuffisant (12 requis).','warn'); renderAll(); return; }
  G.pp-=12;
  G.nuclear.enrichment=clamp(G.nuclear.enrichment+15);
  G.nuclear.international_pressure=clamp(G.nuclear.international_pressure+10);
  G.nuclear.sanctions=true;
  addLog('Enrichissement intensifié. L\'AIEA réclame des inspections.','warn');
  renderAll();
}

function buildWarhead(){
  if(G.nuclear.enrichment<90||G.nuclear.program<85){ addLog('Prérequis insuffisants.','warn'); return; }
  G.nuclear.warheads++;
  G.nuclear.international_pressure=clamp(G.nuclear.international_pressure+30);
  G.relations.usa=clamp(G.relations.usa-30,-100,100);
  G.relations.israel=clamp(G.relations.israel-20,-100,100);
  addLog('☢ L\'Iran a construit sa '+G.nuclear.warheads+'ème ogive nucléaire. Le monde est sous le choc.','nuclear');
  renderAll();
  if(G.nuclear.warheads===1){
    showEventPopup({
      title:"L\'Iran entre dans le club nucléaire",icon:'☢️',subtitle:'Décision historique',
      body:'L\'Iran a rejoint le club des puissances nucléaires. Cette annonce provoque une onde de choc mondiale. Les États-Unis et Israël réunissent leurs états-majors. La Russie et la Chine appellent au calme.',
      choices:[
        {text:'Annoncer publiquement la bombe', eff:{relations_usa:-20,relations_israel:-15,popularity:25,military:15}, log:'L\'Iran annonce officiellement posséder l\'arme nucléaire.', type:'neg'},
        {text:'Garder l\'ambiguïté stratégique', eff:{nuclear_pressure:-10,legitimacy:5}, log:'L\'Iran maintient l\'ambiguïté sur son arsenal nucléaire.', type:'pos'},
      ]
    });
  }
}

function useNuclearThreat(){
  G.relations.usa=clamp(G.relations.usa-15,-100,100);
  G.relations.israel=clamp(G.relations.israel-10,-100,100);
  G.popularity=clamp(G.popularity+20);
  G.nuclear.international_pressure=clamp(G.nuclear.international_pressure+25);
  addLog('☢ L\'Iran menace d\'utiliser son arsenal nucléaire. Crise internationale majeure.','nuclear');
  renderAll();
}

// ============================================================
// POPUP SYSTEM
// ============================================================
let _currentEventChoices=[];

function showEventPopup(ev){
  if(!G.seenEvents) G.seenEvents=[];
  if(ev.id && !G.seenEvents.includes(ev.id)) G.seenEvents.push(ev.id);
  // Always serialize through queue to prevent popup stacking
  queuePopup(()=>_renderEventPopup(ev));
}
function _renderEventPopup(ev){
  _currentEventChoices=ev.choices||[];
  try{ SFX.event_popup(); }catch(e){}
  const overlay=document.getElementById('popup-overlay');
  const box=document.createElement('div');
  box.className='popup-box';

  // Urgent events get red border + pulse
  if(ev.urgent){ box.style.borderColor='rgba(231,76,60,0.6)'; box.style.animation='pulse-border 0.8s ease-in-out 4'; }
  const bar=document.createElement('div');
  bar.style.cssText='height:3px;background:linear-gradient(90deg,#c9a84c,#c0392b)';
  box.appendChild(bar);

  const header=document.createElement('div');
  header.className='popup-header';
  header.innerHTML='<div class="popup-icon">'+ev.icon+'</div><div><div class="popup-title">'+ev.title+'</div><div class="popup-subtitle">'+(ev.subtitle||'')+'</div><div class="popup-date">'+MONTHS_FR[G.month-1]+' '+G.year+' — Tour '+G.turn+'</div></div>';
  box.appendChild(header);

  const body=document.createElement('div');
  body.className='popup-body';
  body.textContent=ev.body;
  box.appendChild(body);

  const choices=document.createElement('div');
  choices.className='popup-choices';
  ev.choices.forEach((c,i)=>{
    const btn=document.createElement('button');
    btn.className='choice-btn';
    const effTexts=Object.entries(c.eff||{}).map(([k,v])=>{
      if(typeof v==='boolean') return '';
      const abs=Math.abs(v);
      const key=k.replace('relations_','').replace('nuclear_','nuc.').replace('factions_','');
      return '<span style="color:'+(v>0?'#52b788':'#e74c3c')+'">'+(v>0?'+':'')+v+' '+key+'</span>';
    }).filter(Boolean).join(' ');
    btn.innerHTML='<span class="choice-num">'+(i+1)+'.</span><div class="choice-text">'+c.text+(effTexts?'<div class="choice-effects">'+effTexts+'</div>':'')+'</div>';
    btn.addEventListener('click',()=>resolveChoice(i,ev));
    choices.appendChild(btn);
  });
  box.appendChild(choices);

  overlay.innerHTML='';
  overlay.appendChild(box);
  overlay.classList.remove('hidden');
}

function showFocusDetail(id){
  const f=FOCUSES[id];
  const overlay=document.getElementById('popup-overlay');
  const box=document.createElement('div');
  box.className='popup-box';

  const bar=document.createElement('div');
  bar.style.cssText='height:3px;background:linear-gradient(90deg,#c9a84c,#c0392b)';
  box.appendChild(bar);

  const header=document.createElement('div');
  header.className='popup-header';
  header.innerHTML='<div class="popup-icon">📋</div><div><div class="popup-title">'+f.title+'</div><div class="popup-subtitle">'+f.desc+'</div><div class="popup-date">Durée : '+f.cost+' tour(s) | Coût : '+(f.cost*5)+' PP</div></div>';
  box.appendChild(header);

  const body=document.createElement('div');
  body.className='popup-body';
  // War focus warning banner
  let warWarn='';
  if(id.startsWith('war_') && f.effects){
    const eff=f.effects;
    const cons=[];
    if(eff.stability<0) cons.push('Stabilité '+eff.stability);
    if(eff.relations_usa<0) cons.push('USA '+eff.relations_usa);
    if(eff.relations_europe<0) cons.push('Europe '+eff.relations_europe);
    if(eff.nuclear_pressure>0) cons.push('⚠ Pression +'+eff.nuclear_pressure);
    if(eff.economy<0) cons.push('Économie '+eff.economy);
    const allyBreak=(id.includes('israel')&&(G.relations.israel||0)>30)||(id.includes('usa')&&(G.relations.usa||0)>30);
    warWarn='<div style="margin-bottom:10px;padding:8px 10px;background:rgba(231,76,60,0.12);border:1px solid rgba(231,76,60,0.35);font-size:11px;color:#e74c3c">⚔️ ACTION MILITAIRE'+(cons.length?' — '+cons.join(' · '):'')+
      (allyBreak?"<br><span style=\"color:#c9a84c\">🤝 Brisera l\'alliance en cours</span>":"")+
    '</div>';
  }
  body.innerHTML=warWarn+
    '<div style="font-size:12px;color:#7a6a52;letter-spacing:2px;margin-bottom:10px;font-family:Cinzel,serif">EFFETS</div>'+
    (f.effectsText||[]).map(e=>'<div class="fe-item"><span class="'+(e.startsWith('+')?'fe-pos':e.startsWith('-')?'fe-neg':'')+'">'+(e.startsWith('+')?'▲':e.startsWith('-')?'▼':'●')+'</span> '+e+'</div>').join('')+
    (f.leaderChange?'<div style="margin-top:12px;font-size:12px;color:#c9a84c">👤 Nouveau dirigeant : '+(LEADERS[f.leaderChange]?.name||f.leaderChange)+'</div>':'')+
    (f.pathTrigger?'<div style="margin-top:6px;font-size:12px;color:#c9a84c">🔀 Chemin déclenché : '+getPathName(f.pathTrigger)+'</div>':'');
  box.appendChild(body);

  const choices=document.createElement('div');
  choices.className='popup-choices';

  const startBtn=document.createElement('button');
  startBtn.className='choice-btn';
  startBtn.innerHTML='<span class="choice-num">✓</span><div class="choice-text">Démarrer ce focus <span style="color:#7a6a52;font-size:12px">('+(f.cost*5)+' PP)</span></div>';
  startBtn.addEventListener('click',()=>startFocus(id));
  choices.appendChild(startBtn);

  const cancelBtn=document.createElement('button');
  cancelBtn.className='choice-btn';
  cancelBtn.innerHTML='<span class="choice-num">✗</span><div class="choice-text">Annuler</div>';
  cancelBtn.addEventListener('click',closePopup);
  choices.appendChild(cancelBtn);

  box.setAttribute('data-closeable','1'); // allow click-outside
  box.appendChild(choices);
  overlay.innerHTML='';
  overlay.appendChild(box);
  overlay.classList.remove('hidden');
}

function showSimpleMessage(title,msg){
  const overlay=document.getElementById('popup-overlay');
  const box=document.createElement('div');
  box.className='popup-box';
  box.innerHTML='<div style="height:3px;background:#c9a84c"></div>'+
    '<div class="popup-header"><div class="popup-icon">ℹ️</div><div><div class="popup-title">'+title+'</div></div></div>'+
    '<div class="popup-body">'+msg+'</div>';
  const choices=document.createElement('div');
  choices.className='popup-choices';
  const btn=document.createElement('button');
  btn.className='choice-btn';
  btn.innerHTML='<span class="choice-num">OK</span><div class="choice-text">Compris</div>';
  btn.addEventListener('click',closePopup);
  choices.appendChild(btn);
  box.appendChild(choices);
  overlay.innerHTML='';
  overlay.appendChild(box);
  overlay.classList.remove('hidden');
}

function showConfirmSwitchFocus(newId){
  const f=FOCUSES[newId];
  const overlay=document.getElementById('popup-overlay');
  const box=document.createElement('div');
  box.className='popup-box';
  box.innerHTML='<div style="height:3px;background:#c9a84c"></div>'+
    '<div class="popup-header"><div class="popup-icon">⚠️</div><div><div class="popup-title">Focus en cours</div><div class="popup-subtitle">Un focus est déjà actif</div></div></div>'+
    '<div class="popup-body">Vous travaillez sur "'+FOCUSES[G.activeFocus].title+'". Voulez-vous l\'annuler pour démarrer "'+f.title+'" ?</div>';
  const choices=document.createElement('div');
  choices.className='popup-choices';

  const yes=document.createElement('button');
  yes.className='choice-btn';
  yes.innerHTML='<span class="choice-num">✓</span><div class="choice-text">Annuler l\'actuel et démarrer le nouveau</div>';
  yes.addEventListener('click',()=>{
    // Refund PP for cancelled focus
    const cancelled = FOCUSES[G.activeFocus];
    if(cancelled) G.pp = Math.min(100, G.pp + cancelled.cost * 5);
    G.activeFocus=null;
    G.activeFocusTurns=0;
    G.activeFocusTotalTurns=0;
    closePopup();
    // Small delay to let overlay fully close before opening new popup
    setTimeout(()=>{
      try{ showFocusDetail(newId); }catch(e){ console.error('showFocusDetail error:',e); renderAll(); }
    }, 120);
  });
  choices.appendChild(yes);

  const no=document.createElement('button');
  no.className='choice-btn';
  no.innerHTML='<span class="choice-num">✗</span><div class="choice-text">Continuer le focus actuel</div>';
  no.addEventListener('click',closePopup);
  choices.appendChild(no);

  box.appendChild(choices);
  overlay.innerHTML='';
  overlay.appendChild(box);
  overlay.classList.remove('hidden');
}

function showLeaderChange(leader,reason){
  queuePopup(()=>_renderLeaderChange(leader,reason));
}
function _renderLeaderChange(leader,reason){
  document.getElementById('lc-sub-text').textContent=reason;
  const lcPortrait = document.getElementById('lc-portrait');
  const lcWrap = leaderImg(leader.id, 80);
  if(lcWrap){
    lcPortrait.innerHTML='';
    lcPortrait.style.cssText='width:80px;height:80px;overflow:hidden;border-radius:4px;flex-shrink:0';
    lcPortrait.appendChild(lcWrap);
  } else {
    lcPortrait.textContent=leader.portrait;
  }
  document.getElementById('lc-name').textContent=leader.name;
  document.getElementById('lc-role').textContent=leader.title;
  document.getElementById('leader-change-overlay').classList.remove('hidden');
}

function closeLeaderChange(){
  document.getElementById('leader-change-overlay').classList.add('hidden');
  setTimeout(()=>{ PopupQueue.onClose(); }, 80);
}

function showDiplomacyAction(key,name){
  // Anti-spam protection
  if(window._showDiplomacyBusy){
    console.log('[DIPLO-POPUP] Action bloquée - déjà en cours');
    return;
  }
  window._showDiplomacyBusy = true;
  setTimeout(()=>{ window._showDiplomacyBusy = false; }, 500);
  
  showEventPopup({
    title:'Diplomatie : '+name, icon:'🌍', subtitle:'Relations : '+(G.relations[key]>0?'+':'')+G.relations[key],
    body:'Quelle approche adoptez-vous vis-à-vis de '+name+' ? Chaque action a des conséquences durables sur vos relations.',
    choices:[
      {text:'Dialogue de haut niveau', eff:{['relations_'+key]:20}, log:'Dialogue renforcé avec '+name+'.', type:'pos'},
      {text:'Pression et ultimatum',   eff:{['relations_'+key]:-15,military:5}, log:'Ultimatum adressé à '+name+'.', type:'neg'},
      {text:'Accord économique bilatéral', eff:{['relations_'+key]:10,economy:8}, log:'Accord économique signé avec '+name+'.', type:'neu'},
    ]
  });
  G.pp=clamp(G.pp-12);
}

function resolveChoice(idx,ev){
  const c=ev.choices[idx];
  if(!c) return;
  applyEffects(c.eff||c.effects);
  // All sanction relief paths — unified here
  if(c.special==='lift_sanctions'||c.special==='partial_sanctions'||c.special==='partial_sanction_lift'){
    G.nuclear.sanctions=false;
    G.sanctionTurns=Math.floor((G.sanctionTurns||0)*0.4);
    addLog('⚗️ Sanctions partiellement levées. Reprise économique en cours.','success');
  }
  if(c.special==='full_sanction_lift'){
    G.nuclear.sanctions=false;
    G.sanctionTurns=0;
    G.inflation=clamp((G.inflation||30)-10);
    addLog('🎉 Sanctions intégralement levées ! Iran réintègre l\'économie mondiale.','success');
  }
  if(ev.id) G.completedFocuses.push(ev.id);
  if(ev.onComplete) try{ ev.onComplete(); }catch(err){ console.error('onComplete',err); }
  if(c.onChoose) try{ c.onChoose(); }catch(err){ console.error('onChoose',err); }
  if(c.log) addLog(c.log, c.type==='pos'?'success':c.type==='neg'?'danger':'info');
  // leaderSwitch: change leader from within an event choice
  if(c.leaderSwitch && LEADERS[c.leaderSwitch]){
    if(c.leaderSwitch==='imanPahlavi' && G.year < 2020){
      addLog('⚠ Iman Pahlavi est trop jeune pour gouverner en '+G.year+'.','warning');
    } else {
      G.currentLeader = LEADERS[c.leaderSwitch];
      showLeaderChange(G.currentLeader,"Suite aux événements, un nouveau dirigeant prend les rênes de l'Iran.");
    }
  }
  closePopup();
  checkGameOver();
  renderAll();
}


// ============================================================
// POPUP QUEUE — Strict FIFO, auto-queues all popups
// ============================================================
const PopupQueue = (function(){
  const _q = [];
  let _busy = false;

  function _run(){
    if(_busy || !_q.length) return;
    _busy = true;
    try{ _q.shift()(); }
    catch(e){ console.error('[PQ]',e); _busy=false; setTimeout(_run,50); }
  }

  return {
    push(fn){ _q.push(fn); _run(); },
    onClose(){ _busy=false; setTimeout(_run, 160); },
    clear(){ _q.length=0; _busy=false; },
    isBusy(){ return _busy; }
  };
})();

// Auto-queue wrapper: ensures any popup call is serialized through the queue
function queuePopup(fn){
  PopupQueue.push(fn);
}

// Popup state managed via isUIBlocked() DOM check

function closePopup(){
  const ov = document.getElementById('popup-overlay');
  ov.classList.add('hidden');
  setTimeout(()=>{ ov.innerHTML = ''; }, 50);
  setTimeout(()=>{ PopupQueue.onClose(); }, 80);
}

// ============================================================
// TURN
// ============================================================
function isUIBlocked(){
  // True if any modal/popup/overlay is currently visible
  const ov = document.getElementById('popup-overlay');
  const war = document.getElementById('war-overlay');
  const lc = document.getElementById('leader-change-overlay');
  if(ov && !ov.classList.contains('hidden')) return true;
  if(war && !war.classList.contains('hidden')) return true;
  if(lc && !lc.classList.contains('hidden')) return true;
  return false;
}

function nextTurn(){
  // Block if any popup is visible
  if(isUIBlocked()){
    const btn = document.getElementById('next-turn-btn');
    if(btn){ btn.style.animation='shake 0.3s'; setTimeout(()=>{ if(btn) btn.style.animation=''; },300); }
    return;
  }
  // Anti-double-click
  if(window._turnBusy) return;
  window._turnBusy = true;
  const btn = document.getElementById('next-turn-btn');
  if(btn){ btn.disabled = true; btn.style.opacity='0.5'; }
  _doNextTurn();
  setTimeout(()=>{
    window._turnBusy = false;
    if(btn){ btn.disabled = false; btn.style.opacity='1'; }
  }, 150);
}

function driftRelationsTowardIdeology(){
  // Relations naturally drift toward their ideological equilibrium
  // Hard to maintain "impossible" alliances — they decay unless actively maintained
  const countries = ['usa','israel','russia','china','saudiArabia','europe','hezbollah'];
  countries.forEach(c => {
    const cap = getIdeologyCap(c);
    const cur = G.relations[c] || 0;
    // Below the cap: slow drift toward neutral/natural equilibrium
    const naturalLevel = Math.min(cap.cap, computeNaturalLevel(c));
    if(cur > cap.cap){
      // Above cap: drift down toward cap (1-2 per turn, can't stay above without focus)
      G.relations[c] = clamp(Math.max(cap.cap, cur - 2), -100, 100);
    } else if(cur > naturalLevel + 10){
      // Above natural level but below cap: slow decay if not maintained
      if(Math.random() < 0.3) G.relations[c] = clamp(cur - 1, -100, 100);
    } else if(cur < naturalLevel - 10 && cur < 0){
      // Below natural hostile level: slow recovery toward hostility floor
      if(Math.random() < 0.2) G.relations[c] = clamp(cur + 1, -100, 100);
    }
  });
}

function computeNaturalLevel(country){
  // "Natural" relation level based on path — where relations settle without intervention
  const p = G.path;
  const levels = {
    usa:        {aya:-75, com:-80, soc:-20, dem:10,  rep:30,  shah:20,  null:-50},
    israel:     {aya:-90, com:-70, soc:-30, dem:-10, rep:10,  shah:-20, null:-70},
    russia:     {aya:30,  com:60,  soc:30,  dem:-10, rep:-20, shah:-10, null:20},
    china:      {aya:30,  com:50,  soc:40,  dem:10,  rep:5,   shah:15,  null:30},
    saudiArabia:{aya:-50, com:-40, soc:-15, dem:15,  rep:25,  shah:10,  null:-30},
    europe:     {aya:-40, com:-50, soc:20,  dem:40,  rep:50,  shah:20,  null:-10},
    hezbollah:  {aya:60,  com:30,  soc:20,  dem:-20, rep:-30, shah:-30, null:40},
  };
  const row = levels[country];
  if(!row) return 0;
  return row[p] || row[null] || 0;
}


function checkLeaderDeaths(){
  if(!G.currentLeader) return;
  const lid = G.currentLeader.id;

  // Path coherence check — if current leader doesn't match the active path, suggest change
  const leader = G.currentLeader;
  if(leader.paths && G.path && !leader.paths.includes(G.path)){
    if(!G.seenLeaderPathMismatch){
      G.seenLeaderPathMismatch = true;
      setTimeout(()=>offerPathLeaderChange(), 600);
    }
  }

  // Historical death check
  const death = LEADER_DEATHS[lid];
  if(!death || !death.year) return;
  if(G.year > death.year || (G.year === death.year && G.month >= death.month)){
    if(G.seenLeaderDeath === lid) return;
    G.seenLeaderDeath = lid;
    const newLeader = chooseSuccessor(lid);
    setTimeout(()=>showLeaderDeathEvent(lid, death, newLeader), 500);
  }

  // Presidential term limits — adapted by path
  // Aya path: historical succession; Dem/Rep: democratic 4-year mandates
  const termLimits = {
    // Aya historical succession
    rafsanjani:  {endYear:1997, successor:'khatami',    paths:['aya']},
    khatami:     {endYear:2005, successor:'ahmadinejad',paths:['aya']},
    ahmadinejad: {endYear:2013, successor:'rouhani',    paths:['aya']},
    rouhani:     {endYear:2021, successor:'raisi',      paths:['aya']},
    raisi:       {endYear:2024, successor:'pezeshkian', paths:['aya']},
    // Dem path: historical + fictional
    mousavi:     {endYear:null, successor:null,         paths:['dem','rep']}, // assigned residence, no term end
    banisadr:    {endYear:1981, successor:'bazargan',   paths:['dem']},
    bazargan:    {endYear:1983, successor:'mousavi',    paths:['dem']},
    // Rep path: fictional 5-year mandates
    repLeader:   {endYear:null, successor:'repLeader2', paths:['rep'], termYears:5},
    repLeader2:  {endYear:null, successor:'sotoudeh',   paths:['rep'], termYears:5},
    sotoudeh:    {endYear:null, successor:'alinejad',   paths:['rep','dem'], termYears:5},
    alinejad:    {endYear:null, successor:'repLeader',  paths:['rep','dem'], termYears:5},
  };
  const term = termLimits[lid];
  if(term){
    // Shahbanu regent → passes to Iman after 5 years
  if(lid === 'shahbanu' && G.path === 'shah'){
    if(!G.leaderStartYear) G.leaderStartYear = {};
    if(!G.leaderStartYear['shahbanu']) G.leaderStartYear['shahbanu'] = G.year;
    const farahEnd = Math.max(G.leaderStartYear['shahbanu'] + 6, 2020);
    if(G.year >= farahEnd && G.seenTermEnd !== 'shahbanu'){
      G.seenTermEnd = 'shahbanu';
      const iman = LEADERS['imanPahlavi'];
      if(iman){
        setTimeout(()=>showLeaderDeathEvent('shahbanu', {
          msg:"Farah Pahlavi, après 6 années de régence de fer, transmet le pouvoir à sa petite-fille Iman Pahlavi. Une nouvelle époque s'ouvre pour la monarchie iranienne."
        }, iman, true), 600);
      }
      return;
    }
  }
  // Only apply if current path matches
    if(term.paths && G.path && !term.paths.includes(G.path)) return;
    // For dem/rep: compute endYear dynamically from term start if not fixed
    let effectiveEndYear = term.endYear;
    if(!effectiveEndYear && term.termYears){
      if(!G.leaderStartYear) G.leaderStartYear = {};
      if(!G.leaderStartYear[lid]) G.leaderStartYear[lid] = G.year;
      effectiveEndYear = G.leaderStartYear[lid] + term.termYears;
    }
    if(effectiveEndYear && G.year >= effectiveEndYear){
      if(G.seenTermEnd === lid) return;
      G.seenTermEnd = lid;
      // Find successor — prefer term.successor, then chooseSuccessor
      let newL = term.successor ? LEADERS[term.successor] : null;
      if(newL && !isLeaderAlive(newL.id)) newL = null;
      if(!newL) newL = chooseSuccessor(lid);
      if(newL){
        const pathLabel = (G.path==='dem'||G.path==='rep') ? 'élections démocratiques' : 'succession institutionnelle';
        setTimeout(()=>showLeaderDeathEvent(lid, {
          msg: `Fin du mandat de ${leader.name} après ${pathLabel}. ${newL.name} prend ses fonctions.`
        }, newL, true), 600);
      }
    }
  }
}

function isLeaderAlive(id){
  const l = LEADERS[id];
  if(!l) return false;
  // Alt-timeline leaders toujours disponibles (Mesbah en paydari, variants post-USA)
  const altTimeline = ['mesbahYazdi','khameneiResistance','mousaviCentrist','khameneiPostUSA','mousaviPostUSA'];
  if(altTimeline.includes(id)) return true;
  // Check deathYear on leader object
  if(l.deathYear && G.year > l.deathYear) return false;
  // Check bornYear — leader must be born to be available
  if(l.bornYear && G.year < l.bornYear) return false;
  return true;
}

function chooseSuccessor(lid){
  // Pick the most logical successor based on path and historical context
  const death = LEADER_DEATHS[lid];
  if(death && death.successor && LEADERS[death.successor]){
    const suc = LEADERS[death.successor];
    if(isLeaderAlive(suc.id) && (!suc.paths || !G.path || suc.paths.includes(G.path))){
      return suc;
    }
  }
  // Path-based fallback successor pool — ordered by preference
  const pathSuccessors = {
    aya:      ['khamenei','mojtaba','larijani','zanganeh','khatami','ahmadinejad','rouhani','raisi','jalili','pezeshkian'],
    paydari:  ['mesbahYazdi','jalili','raisi','larijani','khamenei'],
    dem:      ['mousavi','bazargan','banisadr','khatami','rouhani','sotoudeh','alinejad','repLeader','repLeader2'],
    rep:      ['repLeader','repLeader2','sotoudeh','alinejad','mousavi','khatami'],
    shah:     ['pahlaviReza','shahbanu','imanPahlavi','roozbeh'],
    soc:      ['madani','fadaiyan','socLeader','socLeader2'],
    com:      ['omidvar','nooriala','fadaiyan'],
    post_resist:    ['khameneiPostUSA','khameneiResistance','larijani','jalili','khamenei'],
    post_negotiate: ['mousaviPostUSA','mousaviCentrist','mousavi','khatami','rouhani'],
    post_submit:    ['khatami','rouhani','repLeader','mousavi','pezeshkian'],
    post_russia:    ['mousaviPostUSA','mousaviCentrist','larijani','rouhani','khatami'],
  };
  const postPath = G.postUSAInterventionChoice === 'resist'       ? 'post_resist'
                 : G.postUSAInterventionChoice === 'negotiate'    ? 'post_negotiate'
                 : G.postUSAInterventionChoice === 'submit'       ? 'post_submit'
                 : G.postUSAInterventionChoice === 'russia_china' ? 'post_russia' : null;
  const effectivePath = (G.postUSAIntervention && postPath) ? postPath : G.path;
  const candidates = pathSuccessors[effectivePath] || pathSuccessors[G.path] || pathSuccessors.aya;
  for(const id of candidates){
    if(LEADERS[id] && id !== lid && isLeaderAlive(id) && !G.completedFocuses.includes('death_'+id)){
      return LEADERS[id];
    }
  }
  // Last resort: any alive leader compatible with path
  for(const [id, l] of Object.entries(LEADERS)){
    if(id !== lid && isLeaderAlive(id) && (!l.paths || !G.path || l.paths.includes(G.path))){
      return l;
    }
  }
  return null;
}

function offerPathLeaderChange(){
  // Show a popup suggesting a leader more appropriate to the current path
  // Pick best alive leader for current path
  const pathLeaderPool = {
    rep:  ['repLeader','repLeader2','sotoudeh','alinejad'],
    dem:  ['mousavi','khatami','bazargan','banisadr','sotoudeh','alinejad'],
    shah: ['pahlaviReza','shahbanu','roozbeh'],
    soc:  ['madani','fadaiyan','socLeader','socLeader2'],
    com:  ['omidvar','nooriala','fadaiyan'],
    techno: ['rouhani','zanganeh','larijani','pezeshkian'],
    aya:  ['khamenei','rafsanjani','khatami','rouhani','larijani','pezeshkian'],
  };
  const pool = pathLeaderPool[G.path] || [];
  const pathLeaders = {};
  if(G.path){
    for(const id of pool){
      if(LEADERS[id] && isLeaderAlive(id)){
        pathLeaders[G.path] = LEADERS[id];
        break;
      }
    }
  }
  const suggested = pathLeaders[G.path] || null;
  if(!suggested || suggested.id === G.currentLeader.id) return;
  const ov = document.getElementById('popup-overlay');
  const box = document.createElement('div');
  box.className = 'popup-box';
  box.innerHTML =
    '<div style="height:3px;background:linear-gradient(90deg,#c9a84c,#8a7a5a)"></div>'+
    '<div class="popup-header">'+
      '<div class="popup-icon">👤</div>'+
      '<div><div class="popup-title">Changement de direction</div>'+
      '<div class="popup-subtitle">Votre chemin appelle un nouveau chef</div></div>'+
    '</div>'+
    '<div class="popup-body">Votre régime a évolué vers <strong>'+getPathName(G.path)+'</strong>. '+G.currentLeader.name+' ne représente plus ce chemin. '+suggested.portrait+' '+suggested.name+' est plus approprié.</div>'+
    '<div class="popup-choices" id="path-leader-btns"></div>';
  ov.innerHTML = '';
  ov.appendChild(box);
  ov.classList.remove('hidden');
  const cont = document.getElementById('path-leader-btns');
  [
    {label: suggested.portrait+' Nommer '+suggested.name, fn: ()=>{ G.currentLeader=suggested; G.seenLeaderPathMismatch=false; addLog('👤 '+suggested.name+' prend la direction du pays.','info'); closePopup(); renderAll(); }},
    {label: '✗ Garder '+G.currentLeader.name, fn: ()=>{ closePopup(); renderAll(); }},
  ].forEach(ch=>{
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerHTML = '<span class="choice-num">→</span><div class="choice-text">'+ch.label+'</div>';
    btn.addEventListener('click', ch.fn);
    cont.appendChild(btn);
  });
}

function showLeaderDeathEvent(lid, death, newLeader, isTerm=false){
  try{ SFX.leader_death(); }catch(e){}
  const ov = document.getElementById('popup-overlay');
  const oldLeader = LEADERS[lid] || G.currentLeader;
  const box = document.createElement('div');
  box.className = 'popup-box';
  box.innerHTML =
    '<div style="height:3px;background:linear-gradient(90deg,#2c3e50,#7f8c8d)"></div>'+
    '<div class="popup-header">'+
      '<div class="popup-icon" style="font-size:32px;overflow:hidden;border-radius:3px" id="death-portrait-wrap">'+(isTerm?'🔄':'⚰️')+'</div>'+
      '<div>'+
        '<div class="popup-title">'+(isTerm?'Fin de mandat : ':'Décès : ')+oldLeader.name+'</div>'+
        '<div class="popup-subtitle">'+MONTHS_FR[G.month-1]+' '+G.year+'</div>'+
      '</div>'+
    '</div>'+
    '<div class="popup-body" style="font-size:13px;line-height:1.6">'+death.msg+'</div>'+
    (newLeader ?
      '<div style="margin:0 16px 12px;padding:10px;background:rgba(201,168,76,0.1);border:1px solid rgba(201,168,76,0.3)">'+
        '<div style="font-size:11px;color:#7a6a52;margin-bottom:4px">SUCCESSEUR</div>'+
        '<div style="font-size:14px">'+newLeader.portrait+' '+newLeader.name+'</div>'+
        '<div style="font-size:11px;color:#7a6a52">'+newLeader.title+'</div>'+
      '</div>' : '')+
    '<div class="popup-choices" id="death-choices"></div>';
  ov.innerHTML = '';
  ov.appendChild(box);
  ov.classList.remove('hidden');
  // Inject real photo into portrait slot
  const dpw = document.getElementById('death-portrait-wrap');
  if(dpw){
    const dImg = leaderImg(lid, 56);
    if(dImg){ dpw.innerHTML=''; dpw.appendChild(dImg); }
  }
  const cont = document.getElementById('death-choices');
  if(newLeader){
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerHTML = '<span class="choice-num">→</span><div class="choice-text">Nommer '+newLeader.portrait+' '+newLeader.name+'</div>';
    btn.addEventListener('click', ()=>{
      G.currentLeader = newLeader;
      G.seenLeaderPathMismatch = false;
      addLog('👤 '+(isTerm?'Fin de mandat':'Décès')+' : '+oldLeader.name+'. '+newLeader.name+' prend les rênes.','warn');
      if(!isTerm){ G.stability=clamp(G.stability-5); G.legitimacy=clamp(G.legitimacy-3); }
      closePopup(); renderAll();
    });
    cont.appendChild(btn);
  } else {
    // Try one more time to find a pool successor before falling to custom
    const emergencySucc = chooseSuccessor(lid);
    if(emergencySucc){
      const btnEmerg = document.createElement('button');
      btnEmerg.className = 'choice-btn';
      btnEmerg.innerHTML = '<span class="choice-num">→</span><div class="choice-text">Nommer '+emergencySucc.portrait+' '+emergencySucc.name+'<div class="choice-effects"><span class="effect-neg">Succession d\'urgence — instabilité temporaire</span></div></div>';
      btnEmerg.addEventListener('click', ()=>{
        G.currentLeader = emergencySucc;
        G.seenLeaderPathMismatch = false;
        addLog('👤 Succession d\'urgence : '+emergencySucc.name+' prend les rênes.','warn');
        if(!isTerm){ G.stability=clamp(G.stability-8); G.legitimacy=clamp(G.legitimacy-5); }
        closePopup(); renderAll();
      });
      cont.appendChild(btnEmerg);
    } else {
      // Truly no successor — check if any historical candidates remain
      const hasHistorical = showSuccessorPicker.__checkHasCandidate ? showSuccessorPicker.__checkHasCandidate() : true;
      const btnCreate = document.createElement('button');
      btnCreate.className = 'choice-btn';
      btnCreate.style.borderColor = 'rgba(201,168,76,0.5)';
      btnCreate.innerHTML = '<span class="choice-num">✦</span><div class="choice-text" style="color:#c9a84c">Choisir parmi les figures historiques<div class="choice-effects"><span class="effect-pos">Personnalités disponibles pour ce chemin</span></div></div>';
      btnCreate.addEventListener('click', ()=>{
        if(!isTerm){ G.stability=clamp(G.stability-5); G.legitimacy=clamp(G.legitimacy-3); }
        closePopup();
        // Check if historical candidates exist; if not, go straight to custom creator
        const pathPools2 = {
          aya:['khamenei','mojtaba','larijani','zanganeh','khatami','rouhani','jalili','pezeshkian'],
          paydari:['mesbahYazdi','jalili','raisi','larijani'],
          dem:['mousavi','khatami','rouhani','bazargan','sotoudeh','alinejad','repLeader','repLeader2'],
          rep:['repLeader','repLeader2','sotoudeh','alinejad','khatami','rouhani'],
          shah:['pahlaviReza','shahbanu','imanPahlavi','roozbeh'],
          soc:['madani','fadaiyan','socLeader','socLeader2'],
          com:['omidvar','nooriala','fadaiyan'],
        };
        const pool2 = pathPools2[G.path] || pathPools2.aya;
        const alive = pool2.filter(id2 => LEADERS[id2] && isLeaderAlive(id2) && id2 !== (G.currentLeader&&G.currentLeader.id));
        if(alive.length > 0){
          showSuccessorPicker();
        } else {
          // All historical leaders exhausted — force custom creator
          showCustomLeaderCreator();
        }
      });
      cont.appendChild(btnCreate);
      // Also add a direct "Create new leader" button
      const btnDirectCustom = document.createElement('button');
      btnDirectCustom.className = 'choice-btn';
      btnDirectCustom.style.borderColor = 'rgba(82,183,136,0.5)';
      btnDirectCustom.innerHTML = '<span class="choice-num">🌟</span><div class="choice-text" style="color:#52b788">Faire émerger un nouveau leader<div class="choice-effects"><span class="effect-pos">Créez votre propre dirigeant — nom, idéologie, traits</span></div></div>';
      btnDirectCustom.addEventListener('click', ()=>{
        if(!isTerm){ G.stability=clamp(G.stability-5); G.legitimacy=clamp(G.legitimacy-3); }
        closePopup();
        showCustomLeaderCreator();
      });
      cont.appendChild(btnDirectCustom);
    }
    const btnKeep = document.createElement('button');
    btnKeep.className = 'choice-btn';
    const _isKhDeath = lid === 'khamenei' && !isTerm;
    btnKeep.innerHTML = '<span class="choice-num">→</span><div class="choice-text">'+(_isKhDeath ? 'Conseil des Experts — désigner un nouveau Guide' : "Gouvernement d\'intérim — conseil des ministres")+'<div class="choice-effects"><span class="effect-neg">'+(_isKhDeath ? '−5 Stabilité · processus institutionnel' : '−8 Stabilité · −5 Légitimité')+'</span></div></div>';
    btnKeep.addEventListener('click', ()=>{
      if(_isKhDeath){
        addLog('🕌 Le Conseil des Experts se réunit. Un gouvernement de transition est formé.','warn');
      } else {
        addLog("🏛 Gouvernement d'interim forme. La transition institutionnelle commence.",'warn');
      }
      G.stability = clamp(G.stability - (_isKhDeath ? 5 : 8));
      G.legitimacy = clamp(G.legitimacy - (_isKhDeath ? 2 : 5));
      // Switch to Gouvernement de Transition leader
      G.currentLeader = LEADERS['gouvernementTransition'];
      G.seenLeaderDeath = false;
      G.seenLeaderPathMismatch = false;
      // Reset transition focuses if needed
      ['trans_stabilize','trans_national_dialog','trans_emergency_economy','trans_constitution_review','trans_succession_vote'].forEach(f => {
        const idx = G.completedFocuses.indexOf(f);
        if(idx > -1) G.completedFocuses.splice(idx, 1);
      });
      G.activeFocus = null;
      closePopup(); renderAll();
    });
    cont.appendChild(btnKeep);
  }
}

// ============================================================
// SUCCESSOR PICKER — choisir parmi les leaders du path
// ============================================================
function showSuccessorPicker(){
  const ov = document.getElementById('popup-overlay');
  const box = document.createElement('div');
  box.className = 'popup-box';

  // Collect viable candidates for current path
  const pathPools = {
    aya:     ['khamenei','larijani','zanganeh','khatami','rouhani','jalili','pezeshkian','rafsanjani'],
    paydari: ['mesbahYazdi','jalili','raisi','larijani'],
    dem:     ['mousavi','khatami','rouhani','bazargan','sotoudeh','alinejad','repLeader','repLeader2'],
    rep:     ['repLeader','repLeader2','sotoudeh','alinejad','khatami','rouhani'],
    shah:    ['pahlaviReza','shahbanu','imanPahlavi','roozbeh'],
    soc:     ['socLeader2','fadaiyan','socLeader'],
    com:     ['nooriala','fadaiyan'],
  };
  const pool = pathPools[G.path] || pathPools.aya;
  const candidates = pool
    .map(id => LEADERS[id])
    .filter(l => l && isLeaderAlive(l.id) && l.id !== (G.currentLeader && G.currentLeader.id));

  box.innerHTML =
    '<div style="height:3px;background:linear-gradient(90deg,#c9a84c,#8a7a5a)"></div>'+
    '<div class="popup-header">'+
      '<div class="popup-icon" style="font-size:28px">👤</div>'+
      '<div>'+
        '<div class="popup-title">Choisir un Successeur</div>'+
        '<div class="popup-subtitle">Personnalités disponibles pour votre chemin</div>'+
      '</div>'+
    '</div>'+
    '<div class="popup-body" style="font-size:12px;color:#7a6a52;margin-bottom:0">Sélectionnez le prochain dirigeant de l\'Iran. Les leaders absents sont décédés ou incompatibles avec votre path actuel.</div>'+
    '<div class="popup-choices" id="succ-list"></div>';

  ov.innerHTML = '';
  ov.appendChild(box);
  ov.classList.remove('hidden');

  const list = document.getElementById('succ-list');
  if(candidates.length === 0){
    // Tous les leaders historiques épuisés → custom creator
    const noone = document.createElement('div');
    noone.style.cssText = 'padding:20px;text-align:center;font-family:Georgia,serif;line-height:1.7';
    noone.innerHTML = '<div style="font-size:24px;margin-bottom:8px">🌟</div>'+
      '<div style="font-size:13px;color:#c9a84c;letter-spacing:2px;margin-bottom:8px">TOUS LES LEADERS HISTORIQUES SONT ÉPUISÉS</div>'+
      '<div style="font-size:12px;color:#7a6a52">Une nouvelle figure doit émerger de la crise. Façonnez votre propre dirigeant.</div>';
    list.appendChild(noone);
    const btnCustom = document.createElement('button');
    btnCustom.className = 'choice-btn';
    btnCustom.style.cssText = 'margin-top:8px;border-color:rgba(201,168,76,0.6)';
    btnCustom.innerHTML = '<span class="choice-num">✦</span><div class="choice-text" style="color:#c9a84c">Créer le nouveau dirigeant de l\'Iran<div class="choice-effects"><span class="effect-pos">Personnalisez idéologie, traits et stratégie</span></div></div>';
    btnCustom.innerHTML = '<span class="choice-num">🌟</span><div class="choice-text" style="color:#c9a84c">Faire émerger un nouveau leader<div class="choice-effects"><span class="effect-pos">Créez votre propre dirigeant historique</span></div></div>';
    btnCustom.addEventListener('click', ()=>{ closePopup(); showCustomLeaderCreator(); });
    list.appendChild(btnCustom);
    // Auto-open after 3s if idle
    setTimeout(()=>{ const _ov=document.getElementById('popup-overlay'); if(_ov&&!_ov.classList.contains('hidden')){ closePopup(); showCustomLeaderCreator(); } }, 3000);
  } else {
    candidates.forEach(l => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      // Build portrait thumbnail
      const img = LEADER_IMAGES[l.id];
      const portraitHtml = img
        ? '<img src="'+img+'" style="width:32px;height:32px;object-fit:cover;border-radius:2px;margin-right:8px;vertical-align:middle">'
        : '<span style="font-size:20px;margin-right:8px">'+l.portrait+'</span>';
      const traitsList = (l.traits||[]).slice(0,2).map(t=>'<span class="effect-'+(t.pos===true?'pos':t.pos===false?'neg':'neu')+'">'+t.label+'</span>').join(' ');
      btn.innerHTML =
        '<span class="choice-num">→</span>'+
        '<div class="choice-text">'+
          '<div style="display:flex;align-items:center;margin-bottom:4px">'+portraitHtml+l.name+'</div>'+
          '<div class="choice-effects">'+l.title+'</div>'+
          (traitsList ? '<div class="choice-effects">'+traitsList+'</div>' : '')+
        '</div>';
      btn.addEventListener('click', ()=>{
        G.currentLeader = l;
        G.seenLeaderPathMismatch = false;
        G.stability = clamp(G.stability - 5);
        G.legitimacy = clamp(G.legitimacy - 3);
        addLog('👤 '+l.name+' nommé dirigeant de l\'Iran.','info');
        closePopup(); renderAll();
      });
      list.appendChild(btn);
    });
  }
  // Cancel button
  const btnCancel = document.createElement('button');
  btnCancel.className = 'choice-btn';
  btnCancel.style.cssText = 'opacity:0.6';
  btnCancel.innerHTML = '<span class="choice-num">✕</span><div class="choice-text">Gouvernement d\'intérim<div class="choice-effects"><span class="effect-neg">−8 Stabilité</span></div></div>';
  btnCancel.addEventListener('click', ()=>{
    G.stability = clamp(G.stability - 8);
    G.legitimacy = clamp(G.legitimacy - 5);
    addLog("🏛 Gouvernement d'interim. La transition institutionnelle commence.",'warn');
    G.currentLeader = LEADERS['gouvernementTransition'];
    G.seenLeaderDeath = false;
    G.seenLeaderPathMismatch = false;
    ['trans_stabilize','trans_national_dialog','trans_emergency_economy','trans_constitution_review','trans_succession_vote'].forEach(f => {
      const idx2 = G.completedFocuses.indexOf(f);
      if(idx2 > -1) G.completedFocuses.splice(idx2, 1);
    });
    G.activeFocus = null;
    closePopup(); renderAll();
  });
  list.appendChild(btnCancel);
}

// ============================================================
// CUSTOM LEADER CREATOR
// ============================================================

const CUSTOM_LEADER_PRESETS = [
  {
    id:'technocrat',
    label:'Technocrate Moderniste',
    icon:'🎓',
    ideology:'ideo-democrat', ideologyLabel:'Moderniste Pragmatique',
    portrait:'👨‍💼',
    backstory:"Économiste formé à Paris et MIT, ancien ministre du Plan. Réputé pour son incorruptibilité et sa vision à long terme. Se méfie des idéologues et ne jure que par les chiffres.",
    traits:[{label:'Visionnaire',pos:true},{label:'Technocrate',pos:true},{label:'Froid',pos:false}],
    bonuses:{economy:8, stability:5, pp:15},
    focusTree:'custom_technocrat'
  },
  {
    id:'general',
    label:'Général Nationaliste',
    icon:'🎖️',
    ideology:'ideo-nationalist', ideologyLabel:'Nationaliste Militariste',
    portrait:'👮',
    backstory:"Héros de la guerre Iran-Irak. A commandé trois divisions. Décoré par le peuple, craint par les politiques. Croit que seule la force garantit la souveraineté iranienne.",
    traits:[{label:'Autorité naturelle',pos:true},{label:'Militariste',pos:null},{label:'Anti-corruption',pos:true}],
    bonuses:{military:15, stability:8, factions_military:20},
    focusTree:'custom_general'
  },
  {
    id:'cleric',
    label:'Ayatollah Réformateur',
    icon:'🕌',
    ideology:'ideo-theocrat', ideologyLabel:'Islamiste Modéré',
    portrait:'👲',
    backstory:"Grand clerc de Qom, disciple dissident de Khomeini. Croit en une République Islamique démocratique — une hérésie pour les conservateurs, un espoir pour les réformistes.",
    traits:[{label:'Légitimité religieuse',pos:true},{label:'Courageux',pos:true},{label:'Entre deux feux',pos:false}],
    bonuses:{legitimacy:12, factions_clergy:15, factions_reformists:10},
    focusTree:'custom_cleric'
  },
  {
    id:'revolutionary',
    label:'Révolutionnaire Charismatique',
    icon:'✊',
    ideology:'ideo-socialist', ideologyLabel:'Socialiste Révolutionnaire',
    portrait:'🧔',
    backstory:"Ancien guérillero des Moudjahidines du peuple, reconverti au socialisme démocratique. Prison, exil, retour triomphal. Le peuple l'appelle 'Le Phénix'.",
    traits:[{label:'Charisme de feu',pos:true},{label:'Passé sulfureux',pos:false},{label:'Incorruptible',pos:true}],
    bonuses:{popularity:15, legitimacy:10, factions_reformists:15},
    focusTree:'custom_revolutionary'
  },
  {
    id:'diplomat',
    label:'Grand Diplomate',
    icon:'🤝',
    ideology:'ideo-democrat', ideologyLabel:'Libéral Internationaliste',
    portrait:'🧑‍⚖️',
    backstory:"Ambassadeur à l'ONU pendant 15 ans, architecte de plusieurs accords régionaux. Parle six langues. Convaincu que l'Iran peut être à la fois souverain et allié de l'Occident.",
    traits:[{label:'Réseau mondial',pos:true},{label:'Négociateur',pos:true},{label:'Méfié en interne',pos:false}],
    bonuses:{relations_usa:10, relations_europe:12, legitimacy:8},
    focusTree:'custom_diplomat'
  },
  {
    id:'reformist',
    label:'Réformiste Populaire',
    icon:'🌹',
    ideology:'ideo-democrat', ideologyLabel:'Démocrate Social',
    portrait:'🧑',
    backstory:"Fils d'ouvrier, avocat des droits humains, emprisonné deux fois. Élu maire de Téhéran à 38 ans. Le peuple le voit comme l'un des leurs — une rareté en politique iranienne.",
    traits:[{label:'Du peuple',pos:true},{label:'Persévérant',pos:true},{label:'Inexpérimenté',pos:false}],
    bonuses:{popularity:20, factions_reformists:20, stability:5},
    focusTree:'custom_reformist'
  },
];

// Short focus trees unlocked by custom leader preset
const CUSTOM_LEADER_FOCUSES = {
  custom_technocrat: [
    { id:'cus_tech_audit', title:'Audit National', desc:'Audit complet de l\'administration. Éliminer les doublons et la corruption systémique.', cost:3, effects:{economy:10,legitimacy:8,pp:20}, effectsText:['+10 Économie','+8 Légitimité','+20 PP'] },
    { id:'cus_tech_industrial', title:'Plan Industriel', desc:'Programme quinquennal de réindustrialisation. Secteurs stratégiques identifiés.', cost:4, effects:{economy:15,unemployment:-8,stability:5}, effectsText:['+15 Économie','-8 Chômage','+5 Stabilité'] },
    { id:'cus_tech_silicon', title:'Silicon Téhéran', desc:'Zone technologique spéciale à Téhéran. Attirer les cerveaux de la diaspora.', cost:5, effects:{economy:20,relations_usa:8,relations_europe:8,unemployment:-10}, effectsText:['+20 Économie','+8 USA','+8 Europe','-10 Chômage'] },
  ],
  custom_general: [
    { id:'cus_gen_purge', title:'Purge des Corrompus', desc:'Tribunaux militaires contre les fonctionnaires corrompus. Main de fer.', cost:3, effects:{stability:12,legitimacy:10,factions_military:15,popularity:8}, effectsText:['+12 Stabilité','+10 Légitimité','+15 Militaire'] },
    { id:'cus_gen_border', title:'Sécuriser les Frontières', desc:'Déploiement massif aux frontières. Fin des infiltrations et contrebande.', cost:3, effects:{military:15,stability:8,factions_military:10}, effectsText:['+15 Militaire','+8 Stabilité'] },
    { id:'cus_gen_republic', title:'République des Soldats', desc:'Constitution militaire temporaire. L\'armée garantit l\'ordre jusqu\'aux élections.', cost:5, effects:{stability:15,legitimacy:-5,military:10,factions_reformists:-10}, effectsText:['+15 Stabilité','-5 Légitimité','+10 Militaire'] },
  ],
  custom_cleric: [
    { id:'cus_cler_fatwa', title:'Fatwa de Réconciliation', desc:'Décret religieux appelant à l\'unité nationale et au dialogue entre factions.', cost:3, effects:{factions_clergy:20,stability:10,legitimacy:12,factions_reformists:10}, effectsText:['+20 Clergé','+10 Stabilité','+12 Légitimité'] },
    { id:'cus_cler_schools', title:'Réforme des Madrasas', desc:'Moderniser l\'enseignement religieux. Exégèse critique, sciences, langues.', cost:4, effects:{religiosity:-8,legitimacy:10,factions_clergy:10,factions_reformists:15}, effectsText:['-8 Religiosité','+10 Légitimité','+15 Réformistes'] },
    { id:'cus_cler_dialogue', title:'Grand Dialogue National', desc:'Rassembler toutes les factions — laïcs, religieux, minorités — autour d\'une nouvelle constitution.', cost:5, effects:{legitimacy:20,stability:12,popularity:15,factions_reformists:15}, effectsText:['+20 Légitimité','+12 Stabilité','+15 Popularité'] },
  ],
  custom_revolutionary: [
    { id:'cus_rev_mobilise', title:'Mobilisation Populaire', desc:'Appel aux masses. Comités de quartier, milices citoyennes, assemblées de base.', cost:3, effects:{popularity:15,stability:8,factions_reformists:20,factions_revolutionaries:10}, effectsText:['+15 Popularité','+8 Stabilité','+20 Réformistes'] },
    { id:'cus_rev_land', title:'Réforme Agraire', desc:'Redistribution des terres. Les grands propriétaires cèdent au peuple paysan.', cost:4, effects:{popularity:12,economy:8,factions_reformists:15,factions_bazaaris:-10}, effectsText:['+12 Popularité','+8 Économie','-10 Bazaaris'] },
    { id:'cus_rev_charter', title:'Charte du Peuple', desc:'Constitution populaire rédigée par assemblée citoyenne élue. Iran nouveau.', cost:5, effects:{legitimacy:25,popularity:20,stability:10}, effectsText:['+25 Légitimité','+20 Popularité','+10 Stabilité'] },
  ],
  custom_diplomat: [
    { id:'cus_dip_un', title:'Offensive à l\'ONU', desc:'Campagne diplomatique intense. Résolutions favorables, image internationale réhabilitée.', cost:3, effects:{legitimacy:10,relations_europe:15,relations_usa:10,nuclear_pressure:-8}, effectsText:['+10 Légitimité','+15 Europe','+10 USA','-8 Pression Nucl.'] },
    { id:'cus_dip_gulf', title:'Pacte du Golfe', desc:'Traité de non-agression avec les monarchies du Golfe. Fin de la guerre froide régionale.', cost:4, effects:{relations_saudiArabia:20,relations_europe:10,economy:10,stability:8}, effectsText:['+20 Arabie Saoudite','+10 Europe','+10 Économie'] },
    { id:'cus_dip_normalise', title:'Normalisation Totale', desc:'Reconnaissance mutuelle avec USA et Europe. Levée des sanctions, investissements massifs.', cost:6, effects:{relations_usa:25,relations_europe:20,economy:20,nuclear_pressure:-15}, effectsText:['+25 USA','+20 Europe','+20 Économie','-15 Pression'] },
  ],
  custom_reformist: [
    { id:'cus_ref_press', title:'Liberté de la Presse', desc:'Décret de liberté totale de la presse. Fin de la censure. L\'Iran parle.', cost:3, effects:{legitimacy:12,popularity:15,factions_reformists:20,factions_clergy:-10}, effectsText:['+12 Légitimité','+15 Popularité','+20 Réformistes'] },
    { id:'cus_ref_women', title:'Droits des Femmes', desc:'Égalité juridique, droit au travail et à la direction politique sans restriction.', cost:4, effects:{legitimacy:15,popularity:18,factions_reformists:15,factions_clergy:-15,relations_europe:10}, effectsText:['+15 Légitimité','+18 Popularité','+10 Europe'] },
    { id:'cus_ref_election', title:'Élections Libres', desc:'Premières élections totalement libres de l\'histoire iranienne. Observateurs internationaux.', cost:5, effects:{legitimacy:25,popularity:20,relations_usa:15,relations_europe:15}, effectsText:['+25 Légitimité','+20 Popularité','+15 USA','+15 Europe'] },
  ],
};

function showCustomLeaderCreator(){
  // Inject custom focuses into FOCUSES so the tree can find them
  Object.values(CUSTOM_LEADER_FOCUSES).forEach(tree=>{
    tree.forEach(f=>{
      if(!FOCUSES[f.id]){
        FOCUSES[f.id] = Object.assign({branch:'custom', path:null, requires:[]}, f);
      }
    });
  });

  const ov = document.getElementById('popup-overlay');
  const box = document.createElement('div');
  box.className = 'popup-box';
  box.style.cssText = 'max-width:680px;width:96vw;max-height:90vh;overflow-y:auto';

  box.innerHTML =
    '<div style="height:3px;background:linear-gradient(90deg,#c9a84c,#52b788)"></div>'+
    '<div class="popup-header">'+
      '<div class="popup-icon" style="font-size:28px">✦</div>'+
      '<div><div class="popup-title">Nommer un Nouveau Dirigeant</div>'+
      '<div class="popup-subtitle">Façonnez le chef qui guidera l\'Iran</div></div>'+
    '</div>'+
    '<div class="popup-body" style="padding-bottom:8px">'+
      '<div style="font-size:11px;color:#7a6a52;letter-spacing:2px;margin-bottom:12px">IDENTITÉ</div>'+
      '<div style="display:flex;gap:10px;margin-bottom:14px">'+
        '<div style="flex:1"><label style="font-size:11px;color:#7a6a52;display:block;margin-bottom:4px">PRÉNOM</label>'+
          '<input id="cus-firstname" type="text" placeholder="Mohammad…" maxlength="20" style="width:100%;background:rgba(255,255,255,0.05);border:1px solid rgba(201,168,76,0.3);color:#e8d5a3;padding:6px 8px;font-family:inherit;font-size:13px;box-sizing:border-box"></div>'+
        '<div style="flex:1"><label style="font-size:11px;color:#7a6a52;display:block;margin-bottom:4px">NOM DE FAMILLE</label>'+
          '<input id="cus-lastname" type="text" placeholder="Karimi…" maxlength="20" style="width:100%;background:rgba(255,255,255,0.05);border:1px solid rgba(201,168,76,0.3);color:#e8d5a3;padding:6px 8px;font-family:inherit;font-size:13px;box-sizing:border-box"></div>'+
      '</div>'+
      '<div style="font-size:11px;color:#7a6a52;letter-spacing:2px;margin-bottom:10px">PASSÉ & IDÉOLOGIE — Choisissez un profil</div>'+
      '<div id="preset-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:4px"></div>'+
    '</div>'+
    '<div class="popup-choices" id="cus-confirm-area" style="display:none">'+
      '<div id="cus-preview" style="margin:0 0 10px;padding:10px 16px;background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.25);font-size:12px;line-height:1.6"></div>'+
      '<button id="cus-confirm-btn" class="choice-btn" style="background:rgba(82,183,136,0.15);border-color:rgba(82,183,136,0.4)">'+
        '<span class="choice-num">✓</span><div class="choice-text" style="color:#52b788">Confirmer et nommer ce dirigeant</div>'+
      '</button>'+
    '</div>';

  ov.innerHTML = '';
  ov.appendChild(box);
  ov.classList.remove('hidden');

  let selectedPreset = null;

  // Build preset cards
  const grid = document.getElementById('preset-grid');
  CUSTOM_LEADER_PRESETS.forEach(preset=>{
    const card = document.createElement('div');
    card.style.cssText = 'padding:10px;background:rgba(255,255,255,0.03);border:1px solid rgba(201,168,76,0.15);cursor:pointer;transition:all 0.2s';
    card.innerHTML =
      '<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">'+
        '<span style="font-size:22px">'+preset.icon+'</span>'+
        '<div>'+
          '<div style="font-size:12px;color:#e8d5a3;font-weight:bold">'+preset.label+'</div>'+
          '<div style="font-size:10px;color:#7a6a52">'+preset.ideologyLabel+'</div>'+
        '</div>'+
      '</div>'+
      '<div style="font-size:11px;color:#9a8a6a;line-height:1.5;margin-bottom:6px">'+preset.backstory.substring(0,100)+'…</div>'+
      '<div style="display:flex;flex-wrap:wrap;gap:4px">'+
        Object.entries(preset.bonuses).map(([k,v])=>{
          const labels={economy:'Éco',military:'Mil',stability:'Stab',legitimacy:'Lég',popularity:'Pop',pp:'PP',
            relations_usa:'USA',relations_europe:'EUR',factions_reformists:'Réform.',factions_military:'Armée',factions_clergy:'Clergé',factions_reformists:'Réform.',unemployment:'Chômage'};
          return '<span style="font-size:10px;padding:1px 5px;background:rgba(82,183,136,0.12);color:#52b788;border-radius:2px">'+(v>0?'+':'')+v+' '+(labels[k]||k)+'</span>';
        }).join('')+
      '</div>';
    card.addEventListener('click',()=>{
      document.querySelectorAll('#preset-grid > div').forEach(c=>{
        c.style.borderColor='rgba(201,168,76,0.15)';
        c.style.background='rgba(255,255,255,0.03)';
      });
      card.style.borderColor='rgba(201,168,76,0.5)';
      card.style.background='rgba(201,168,76,0.08)';
      selectedPreset = preset;
      updatePreview();
    });
    grid.appendChild(card);
  });

  function updatePreview(){
    const fn = (document.getElementById('cus-firstname').value||'').trim();
    const ln = (document.getElementById('cus-lastname').value||'').trim();
    if(!selectedPreset) return;
    const fullName = (fn||'[Prénom]')+' '+(ln||'[Nom]');
    const area = document.getElementById('cus-confirm-area');
    const prev = document.getElementById('cus-preview');
    area.style.display = '';
    prev.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">'+
        '<span style="font-size:28px">'+selectedPreset.portrait+'</span>'+
        '<div>'+
          '<div style="font-size:14px;color:#e8d5a3">'+fullName+'</div>'+
          '<div style="font-size:11px;color:#7a6a52">'+selectedPreset.ideologyLabel+'</div>'+
        '</div>'+
      '</div>'+
      '<div style="font-size:12px;color:#9a8a6a;margin-bottom:8px">'+selectedPreset.backstory+'</div>'+
      '<div style="font-size:11px;color:#c9a84c">🔓 Débloque : '+(CUSTOM_LEADER_FOCUSES[selectedPreset.focusTree]||[]).map(f=>f.title).join(' → ')+'</div>';
  }

  ['cus-firstname','cus-lastname'].forEach(id=>{
    document.getElementById(id).addEventListener('input', updatePreview);
  });

  document.getElementById('cus-confirm-btn').addEventListener('click',()=>{
    if(!selectedPreset){ return; }
    const fn = (document.getElementById('cus-firstname').value||'').trim() || 'Hassan';
    const ln = (document.getElementById('cus-lastname').value||'').trim() || 'Karimi';
    const fullName = fn+' '+ln;

    // Build the custom leader object
    const customLeader = {
      id:'custom_'+selectedPreset.id,
      name: fullName,
      title: selectedPreset.label+' d\'Iran',
      ideology: selectedPreset.ideology,
      ideologyLabel: selectedPreset.ideologyLabel,
      portrait: selectedPreset.portrait,
      traits: selectedPreset.traits,
      paths: null, // compatible with all paths
      isCustom: true,
      presetId: selectedPreset.id,
      backstory: selectedPreset.backstory,
    };

    // Register in LEADERS so checkLeaderDeaths etc. can find it
    LEADERS[customLeader.id] = customLeader;
    LEADER_DEATHS[customLeader.id] = {year:null, month:null, successor:null, msg:null};

    // Apply the bonus effects
    applyEffects(selectedPreset.bonuses);

    // Unlock the custom focus tree
    G.customFocusTree = selectedPreset.focusTree;
    G.currentLeader = customLeader;

    addLog('✦ '+fullName+' nommé(e) à la tête de l\'Iran. Un nouveau chapitre commence.','success');
    closePopup();
    renderAll();
    // Show a brief leader change screen
    showLeaderChange(customLeader, '✦ '+fullName+' entre en fonction. L\'Iran attend ses premières décisions.');
  });
}

function _doNextTurn(){
  // Track stat history for sparklines
  if(!G.statHistory) G.statHistory={stability:[],popularity:[],economy:[],military:[],legitimacy:[]};
  ['stability','popularity','economy','military','legitimacy'].forEach(k=>{
    G.statHistory[k].push(Math.round(G[k]||0));
    if(G.statHistory[k].length>20) G.statHistory[k].shift();
  });
  G.turn++;
  G.month++;
  if(G.month>12){ G.month=1; G.year++; }
  // PP generation — scales with legitimacy and path
  const basePP = 14;
  const legBonus = G.legitimacy > 60 ? 3 : G.legitimacy > 40 ? 1 : 0;
  const pathPP = G.path==='rep'||G.path==='dem' ? 2 : 0; // democracies generate more PP
  const ppMult = (G._ppMult && G._ppMult !== 1.0) ? G._ppMult : 1.0;
  G.pp = clamp(G.pp + Math.round((basePP + legBonus + pathPP) * ppMult));

  // Focus progress
  if(G.activeFocus){
    G.activeFocusTurns--;
    if(G.activeFocusTurns<=0) completeFocus(G.activeFocus);
  }

  // Apply difficulty faction volatility modifier
  if (G._difficultyData && G._difficultyData.factionVolatility && G._difficultyData.factionVolatility > 1) {
    const fv = G._difficultyData.factionVolatility;
    // Extra random faction drift on hard difficulties
    if (Math.random() < 0.15 * (fv - 1)) {
      const fkeys = Object.keys(G.factions);
      const fk = fkeys[Math.floor(Math.random() * fkeys.length)];
      G.factions[fk] = clamp(G.factions[fk] + (Math.random() < 0.5 ? -3 : 3), 0, 100);
    }
    // Extra stability pressure
    if (Math.random() < 0.08 * (fv - 1)) {
      G.stability = clamp(G.stability - 1, 0, 100);
    }
  }

  // Natural drift — difficulty increased
  if(G.nuclear.sanctions){
    if(!G.sanctionTurns) G.sanctionTurns = 0;
    G.sanctionTurns++;

    // ── Facteurs d'atténuation ──────────────────────────────
    const hasOilMinistry    = G.completedFocuses.includes('eco_oil_ministry');
    const hasSanctionsBust  = G.completedFocuses.includes('eco_sanctions_bust');
    const hasCryptoSanc     = G.completedFocuses.includes('eco_crypto_sanctions');
    const hasResistEco      = G.completedFocuses.includes('aya_resistance_economy');
    const hasRussiaEnergy   = G.completedFocuses.includes('eco_russia_energy');
    const hasChinaBelt      = G.completedFocuses.includes('eco_china_belt');
    const ruAlly = (G.relations.russia||0) > 40;
    const cnAlly = (G.relations.china||0) > 40;

    // Score d'atténuation 0–5 (chaque focus/allié compte)
    let mitig = 0;
    if(hasOilMinistry)   mitig += 1.0;
    if(hasSanctionsBust) mitig += 1.0;
    if(hasCryptoSanc)    mitig += 0.8;
    if(hasResistEco)     mitig += 0.8;
    if(hasRussiaEnergy)  mitig += 0.7;
    if(hasChinaBelt)     mitig += 0.7;
    if(ruAlly)           mitig += 0.5;
    if(cnAlly)           mitig += 0.5;
    mitig = Math.min(mitig, 4.5); // cap : même avec tout, ça fait toujours mal

    // Sévérité brute : 2→6 sur 48 tours (bien plus douce)
    const rawSev = Math.min(6, 2 + Math.floor(G.sanctionTurns / 8));
    // Sévérité effective après atténuation
    const effectiveSev = Math.max(0.5, rawSev - mitig);
    const ecoHit = Math.round(effectiveSev);
    const popHit = Math.max(0, Math.round(effectiveSev / 3));
    const infraHit = (G.sanctionTurns > 18 && effectiveSev > 2) ? 1 : 0;

    G.economy    = clamp(G.economy - ecoHit);
    G.popularity = clamp(G.popularity - popHit);
    if(infraHit) G.stability = clamp(G.stability - 1);
    // Inflation/chômage augmentent seulement si sévérité élevée
    if(effectiveSev > 1.5) G.inflation    = clamp((G.inflation||20) + 1);
    if(effectiveSev > 3 && G.sanctionTurns > 12) G.unemployment = clamp((G.unemployment||20) + 1);

    // Logs contextuels tous les 6 mois
    if(G.sanctionTurns % 6 === 0){
      const mitigPct = Math.round((mitig/rawSev)*100);
      const msgs = [
        `💸 Sanctions (M${G.sanctionTurns}) — impact réel: −${ecoHit}/mois${mitig>0?' (atténuation: '+Math.round(mitig*10)/10+')':''}.`,
        `⛽ Pétrole iranien détourné via ${ruAlly?'Moscou':cnAlly?'Pékin':'circuits informels'}. Les sanctions mordent moins fort.`,
        `🏦 Le rial sous pression. Inflation à ${G.inflation||20}%. ${hasCryptoSanc?'Le crypto contourne SWIFT partiellement.':''}`,
        `🧑‍🏭 Chômage à ${G.unemployment||20}%. ${hasSanctionsBust?"L'économie de résistance amortit le choc.":'La rue gronde.'}`,
      ];
      addLog(msgs[Math.floor(G.sanctionTurns/6 - 1) % msgs.length], effectiveSev>3?'danger':'warn');
    }

    // Bonus passif si très atténuées : mini-récupération économique
    if(mitig >= 3.5 && G.turn % 4 === 0) G.economy = clamp(G.economy + 1);

  } else {
    // Sanctions levées — récupération nettement plus rapide
    if(G.sanctionTurns > 0){
      G.sanctionTurns = Math.max(0, G.sanctionTurns - 5); // récupération 2.5x moins lente
      if(G.turn % 2 === 0){ G.economy = clamp(G.economy + 3); }
      if(G.turn % 3 === 0){ G.inflation = clamp((G.inflation||20) - 2, 5, 200); G.unemployment = clamp((G.unemployment||20)-1, 5, 100); }
      if(G.sanctionTurns === 0) addLog('🎉 Économie en pleine reprise — les effets résiduels des sanctions ont disparu.','success');
    }
  }
  if(G.popularity<30) G.stability=clamp(G.stability-3);
  if(G.popularity<20) G.legitimacy=clamp(G.legitimacy-2);
  if(G.popularity>70) G.stability=clamp(G.stability+1);
  if(G.economy<30){ G.popularity=clamp(G.popularity-2); G.stability=clamp(G.stability-1); }
  if(G.legitimacy<25) G.stability=clamp(G.stability-2);
  if(G.path==='aya') G.religiosity=clamp(G.religiosity+1);
  if(G.path==='dem'||G.path==='rep') G.religiosity=clamp(G.religiosity-1);
  if(G.legitimacy>70) G.pp=clamp(G.pp+3);
  // Ideology-based relation drift — every turn, relations drift toward their natural level
  if(G.turn%2===0) driftRelationsTowardIdeology();
  applyPathMechanics(); // path-specific mechanics every turn
  checkLeaderDeaths();
  // War attrition
  if(G.warWithUSA){ G.stability=clamp(G.stability-6); G.economy=clamp(G.economy-10); G.military=clamp(G.military-3); }
  if(G.warWithIsrael && G.israelWar){ tickIsraelWar(); }
  // Alliance bonuses — USA/Israel allies reduce pressure and boost economy
  const usaAllied = (G.relations.usa||0) > 50;
  const israelAllied = (G.relations.israel||0) > 30;
  const saudiAllied = (G.relations.saudiArabia||0) > 40;
  if(usaAllied){ G.nuclear.international_pressure=clamp(G.nuclear.international_pressure-1); if(G.turn%3===0) G.economy=clamp(G.economy+1); }
  if(israelAllied && usaAllied){ G.nuclear.international_pressure=clamp(G.nuclear.international_pressure-1); }
  if(saudiAllied){ G.nuclear.international_pressure=clamp(G.nuclear.international_pressure-1); if(G.turn%4===0) G.economy=clamp(G.economy+1); }
  // Alliance protects from hostile events — tracked on G
  G.usaProtected = usaAllied;
  G.israelProtected = israelAllied;
  // Factions friction — if military faction unhappy, occasional coup risk spikes
  if(G.factions.military<20 && Math.random()<0.15) G.coupThreat=Math.min(99,G.coupThreat+10);
  // Economy decay if not managed
  if(G.turn%6===0 && G.economy<40 && !G.nuclear.sanctions) G.economy=clamp(G.economy-1); // Decay only sans sanctions (sanctions font déjà le travail)
  // Mid-game crises at key turns
  const crisisTurns=[30,55,80,110];
  if(crisisTurns.includes(G.turn) && G.stability>50){
    const crisisHit = G.nuclear.sanctions ? 3 : 5; // moins punitif si déjà sous sanctions
    G.stability=clamp(G.stability-crisisHit);
    G.economy=clamp(G.economy-Math.round(crisisHit*0.6));
    addLog('📉 Crise conjoncturelle — les fondamentaux fléchissent légèrement.','warn');
  }
  // Inflation/unemployment feedback into popularity and stability
  const inf = G.inflation||20;
  const unemp = G.unemployment||20;
  if(inf>50){ G.popularity=clamp(G.popularity-2); G.factions.bazaaris=clamp(G.factions.bazaaris-1); }
  else if(inf>30){ G.popularity=clamp(G.popularity-1); }
  if(unemp>35){ G.popularity=clamp(G.popularity-2); G.stability=clamp(G.stability-1); G.factions.reformists=clamp(G.factions.reformists-1); }
  else if(unemp>20){ G.popularity=clamp(G.popularity-1); }
  // Inflation drifts up if economy is over-stimulated (multiple eco actions)
  const ecoUseTotal = G.econUses ? Object.values(G.econUses).reduce((a,b)=>a+b,0) : 0;
  if(ecoUseTotal>8 && G.turn%3===0) G.inflation=clamp((G.inflation||20)+1);
  // Unemployment drifts based on economy level
  if(G.economy<40 && G.turn%2===0) G.unemployment=clamp((G.unemployment||20)+1);
  else if(G.economy>65 && G.turn%3===0) G.unemployment=clamp((G.unemployment||20)-1,5,100);
  // Faction discontent: if a faction is below 20 for 3+ turns, they cause active damage
  if(!G.factionAngry) G.factionAngry={};
  ['clergy','military','reformists','revolutionaries','bazaaris','nationalists'].forEach(f=>{
    if((G.factions[f]||50)<20){
      G.factionAngry[f]=(G.factionAngry[f]||0)+1;
      if(G.factionAngry[f]>=3){
        G.stability=clamp(G.stability-2);
        if(G.factionAngry[f]%4===0) addLog('⚠️ La faction '+(f==='clergy'?'Clergé':f==='military'?'Armée':f==='reformists'?'Réformistes':f==='revolutionaries'?'Révolutionnaires':f==='bazaaris'?'Bazaaris':'Nationalistes')+' est hostile. Instabilité croissante.','warn');
      }
    } else { G.factionAngry[f]=0; }
  });
  // Nuclear pressure: grows slowly, warheads deter more, allies help more
  const basePressureGain = G.nuclear.program > 80 ? 2 : G.nuclear.program > 60 ? 1 : G.nuclear.program > 40 ? 0 : -1;
  const warheadDeterrence = G.nuclear.warheads > 0 ? -3 : 0; // having the bomb actually deters some pressure
  const allyBonus = (G.relations.russia > 30 ? -1 : 0) + (G.relations.china > 30 ? -1 : 0);
  const sanctionsMod = G.nuclear.sanctions ? 1 : 0;
  G.nuclear.international_pressure = clamp(G.nuclear.international_pressure + basePressureGain + warheadDeterrence + allyBonus + sanctionsMod);

  // Wars
  if(G.warWithUSA){ G.stability=clamp(G.stability-5); G.economy=clamp(G.economy-8); addLog('⚔️ La guerre contre les États-Unis continue. Lourdes pertes.','danger'); }
  if(G.warWithIsrael){ G.stability=clamp(G.stability-3); addLog('⚔️ Les combats avec Israël se poursuivent.','warn'); }

  // Threats
  G.coupThreat=Math.round(clamp((100-G.stability)*0.4+(100-G.legitimacy)*0.2+(100-G.factions.military)*0.3));
  G.revolutionThreat=Math.round(clamp((100-G.popularity)*0.4+(100-G.economy)*0.3+(100-G.stability)*0.2));

  if(G.coupThreat>85&&Math.random()<0.3) return triggerGameOver('Les généraux dissidents ont renversé le gouvernement. L\'Iran sombre dans le chaos militaire.');
  if(G.revolutionThreat>90&&Math.random()<0.25) return triggerGameOver('La révolution populaire a triomphé. Des millions d\'Iraniens ont pris les rues. Le régime s\'est effondré.');
  // Nuclear strike: only triggered if pressure maxes out
  if(G.nuclear.international_pressure>=97 && !G.postUSAIntervention){
    if(!G.nuclear.warheads){
      // Frappe préventive sans ogives → nouvelle phase post-intervention
      triggerUSAStrike('preventive');
      return;
    } else {
      if(Math.random()<0.06){
        // Frappe malgré les ogives → nouvelle phase post-intervention
        triggerUSAStrike('despite_nukes');
        return;
      }
      G.nuclear.international_pressure = clamp(G.nuclear.international_pressure - 20);
      addLog("Tension nucléaire extrême — le monde recule. Vos ogives dissuadent une attaque.", "warn");
    }
  }

  checkGameOver();
  checkEvents();
  renderAll();
  addLog('━━━ '+MONTHS_FR[G.month-1]+' '+G.year+' ━ Tour '+G.turn+' ━ '+getPathName(G.path)+' ━━━','turn-marker');
  renderPathFlag();
}

function checkEvents(){
  if(G.eventCooldown>0){ G.eventCooldown--; return; }

  // 1. Priority: scripted pool events (focus-triggered)
  for(const ev of EVENTS_POOL){
    if(!ev) continue;
    if(G.completedFocuses.includes(ev.id)) continue;
    // Skip hostile events if relevant alliance exists
    if(ev.id && ev.id.includes('israel') && (G.relations.israel||0)>40) continue;
    if(ev.id && (ev.id.includes('usa') || ev.id.includes('shah_usa')) && (G.relations.usa||0)>40) continue;
    if(!ev.check()) continue;
    G.eventCooldown=3;
    showEventPopup(ev);
    return;
  }

  // 2. Contextual crisis events based on current state
  const contextual=getContextualEvents();
  if(contextual.length>0 && Math.random()<0.55){
    const ev=contextual[Math.floor(Math.random()*contextual.length)];
    G.eventCooldown=3;
    showEventPopup(ev);
    return;
  }

  // 2b. Urgent crisis events — high-stakes, infrequent
  checkAndTriggerCrisis();
  // 2c. Path-exclusive events — specific to current ideology
  checkPathExclusiveEvents();

  // 3. Random events — guaranteed every 3-5 turns, no repetition
  if(!G.lastRandomEvent) G.lastRandomEvent=0;
  if(!G.usedRandomEvents) G.usedRandomEvents=[];
  const turnsSinceLast=G.turn-G.lastRandomEvent;
  const minGap = 3;
  if(turnsSinceLast>=minGap){
    // Filter: exclude recently seen, exclude hostile events for allies
    let pool=RANDOM_EVENTS.filter((_,i)=>{
      if(G.usedRandomEvents.slice(-8).includes(i)) return false; // avoid last 8 seen
      // Skip Israel-hostile events if allied
      const t=(_.title||'').toLowerCase()+(_.body||'').toLowerCase();
      if(G.israelProtected && (t.includes('israël') || t.includes('mossad')) && t.includes('frappe')) return false;
      if(G.usaProtected && t.includes('américain') && (t.includes('sanction')||t.includes('invasion'))) return false;
      return true;
    });
    if(pool.length===0){ G.usedRandomEvents=[]; pool=RANDOM_EVENTS; }
    const ev=pool[Math.floor(Math.random()*pool.length)];
    G.usedRandomEvents.push(RANDOM_EVENTS.indexOf(ev));
    if(G.usedRandomEvents.length>20) G.usedRandomEvents.shift(); // keep rolling window
    G.lastRandomEvent=G.turn;
    showEventPopup(ev);
  }
}

function getContextualEvents(){
  // Return events relevant to current game state
  const events=[];

  // Economy crisis events
  if(G.economy<35 && !G.seenEconCrisis){
    G.seenEconCrisis=true;
    events.push({
      title:'Crise économique grave', icon:'📉', subtitle:'Le chômage dépasse 35%',
      body:'La situation économique est catastrophique. Les usines ferment. Les jeunes sans emploi remplissent les cafés. Les marchands du bazar réclament des réformes urgentes. La pression monte.',
      choices:[
        {text:"Austérité d'urgence — couper les dépenses publiques", eff:{economy:8,popularity:-15,stability:-8,factions_bazaaris:10}, log:"L'austérité stabilise les finances mais enfonce la popularité.", type:'neu'},
        {text:'Stimulus keynésien — dépenser pour relancer', eff:{economy:12,popularity:10,pp:-15,stability:5}, log:"L'État injecte des fonds. La reprise est lente mais réelle.", type:'pos'},
        {text:'Nationaliser les entreprises étrangères restantes', eff:{economy:5,relations_europe:-15,relations_usa:-10,factions_nationalists:20}, log:"Nationalisation symbolique. Peu d'effet réel.", type:'neg'},
      ]
    });
  }

  // High religiosity + low popularity → clerical backlash or social tension
  if(G.religiosity>75 && G.popularity<45 && !G.seenClericTension){
    G.seenClericTension=true;
    events.push({
      title:'Tension cléricale et populaire', icon:'🕌', subtitle:'Les mosquées pleines mais les coeurs vides',
      body:'La société est fracturée. La jeunesse veut de la musique, des libertés, Internet. Le clergé veut plus de restrictions. Le gouvernement est pris entre deux feux.',
      choices:[
        {text:'Soutenir le clergé — durcir les restrictions', eff:{religiosity:15,factions_clergy:20,popularity:-20,stability:-5,factions_reformists:-15}, log:"Le gouvernement choisit la théocratie. La fracture sociale s'approfondit.", type:'neg'},
        {text:'Ouvrir progressivement — concessions culturelles', eff:{religiosity:-10,popularity:15,factions_reformists:15,factions_clergy:-10,stability:5}, log:"Des espaces de liberté s'ouvrent. La jeunesse respire.", type:'pos'},
        {text:'Maintenir le statu quo', eff:{stability:-5,popularity:-5}, log:"L'immobilisme satisfait personne.", type:'neu'},
      ]
    });
  }

  // High military + path=aya → Israel provocation (only if NOT allied)
  if(G.military>60 && G.path==='aya' && !G.seenIsraelProv && !G.warWithIsrael && (G.relations.israel||0)<20){
    G.seenIsraelProv=true;
    events.push({
      title:'Israël intercepte un convoi', icon:'🚁', subtitle:"Livraison d'armes au Hezbollah détruite",
      body:"L'armée de l'air israélienne a détruit un convoi d'armes iraniennes en Syrie. 12 soldats des IRGC tués. C'est le 40ème incident de ce type cette année. L'état-major exige une riposte.",
      choices:[
        {text:'Riposte proportionnée — frappe sur base israélienne en Syrie', eff:{military:-5,relations_israel:-20,nuclear_pressure:8,popularity:15,stability:-5}, log:'Iran riposte. Escalade contrôlée.', type:'neg'},
        {text:'Absorber — renforcer discrètement les proxies', eff:{military:-2,relations_hezbollah:15,relations_israel:-10}, log:'Iran renforce ses proxies en silence.', type:'neu'},
        {text:"Protester à l'ONU et renforcer la diplomatie", eff:{legitimacy:10,relations_europe:5,nuclear_pressure:-3,popularity:-5}, log:"Voie diplomatique. Peu d'effet sur le terrain.", type:'pos'},
      ]
    });
  }

  // Low stability → coup attempt
  if(G.stability<30 && G.factions.military<35 && !G.seenCoupAttempt){
    G.seenCoupAttempt=true;
    events.push({
      title:"Tentative de coup d'état", icon:'🎖️', subtitle:'Des généraux loyalistes affrontent des mutins',
      body:"Le général Karimi a rassemblé trois divisions autour de Téhéran. Les chars sont dans les rues. L'armée est divisée. Quatre heures pour décider.",
      choices:[
        {text:'Appeler les IRGC à mater la rébellion', eff:{stability:-10,military:-15,factions_military:-20,factions_revolutionaries:15,legitimacy:10}, log:"Les IRGC écrasent la rébellion. L'armée régulière est humiliée.", type:'neg'},
        {text:'Négocier — offrir des postes aux mutins', eff:{stability:10,legitimacy:-10,factions_military:15,pp:-20}, log:'Compromis honteux. Le coup est évité. Le régime est affaibli.', type:'neu'},
        {text:'Appel au peuple — manifestation de soutien populaire', eff:{stability:5,legitimacy:15,popularity:15,factions_revolutionaries:10,military:-5}, log:'Le peuple descend dans la rue pour défendre le régime.', type:'pos'},
      ]
    });
  }

  // ═══ REP PATH CONTEXTUAL EVENTS ═══════════════

  // Rep path early: opposition révolutionnaire
  if(G.path==='rep' && G.turn>5 && !G.seenRepOpposition && G.factions.revolutionaries>40){
    G.seenRepOpposition=true;
    events.push({
      title:"Les Révolutionnaires contre la République", icon:'✊',
      subtitle:"Manifestations islamistes dans les rues",
      body:"Des milliers de partisans de la ligne dure islamiste manifestent contre votre gouvernement républicain. Les IRGC sont divisés. La mosquée du vendredi appelle à renverser le régime laïc.",
      choices:[
        {text:"Disperser les manifestations — montrer la fermeté", eff:{stability:5,legitimacy:-10,factions_revolutionaries:-15,popularity:-10,factions_reformists:10}, log:"Répression des islamistes. La République tient.", type:'neu'},
        {text:"Dialogue — proposer un référendum sur la Constitution", eff:{legitimacy:15,stability:-5,factions_revolutionaries:-5,factions_reformists:15,pp:-10}, log:"Référendum constitutionnel. Les réformistes l'emportent.", type:'pos'},
        {text:"Céder partiellement — garder le clergé dans les institutions", eff:{factions_clergy:15,factions_revolutionaries:-10,stability:5,legitimacy:-5,religiosity:5}, log:"Compromis. Le clergé reste dans le jeu politique.", type:'neg'},
      ]
    });
  }

  // Rep path: crise économique de transition
  if(G.path==='rep' && G.turn>8 && !G.seenRepEcoTransition && G.economy<55){
    G.seenRepEcoTransition=true;
    events.push({
      title:"La transition économique est douloureuse", icon:'📉',
      subtitle:"Le FMI propose un programme de réforme",
      body:"La libéralisation fait des victimes. Les entreprises d'État privatisées licencient. Le chômage monte. Le FMI propose un plan de soutien contre des réformes structurelles.",
      choices:[
        {text:"Accepter le programme FMI — réformes contre soutien", eff:{economy:15,relations_usa:10,relations_europe:10,popularity:-12,unemployment:5,factions_bazaaris:10}, log:"Ajustement structurel accepté. Transition douloureuse.", type:'neu'},
        {text:"Refuser — gérer la transition seuls", eff:{economy:5,legitimacy:10,relations_usa:-5,popularity:5}, log:"Iran refuse la tutelle du FMI. Transition plus lente.", type:'pos'},
        {text:"Négocier un programme allégé", eff:{economy:10,relations_europe:8,popularity:-5,unemployment:2}, log:"Compromis avec le FMI. Réformes modérées.", type:'pos'},
      ]
    });
  }

  // Rep path: pression des médias libres
  if(G.path==='rep' && G.completedFocuses.includes('rep_liberal_media') && !G.seenRepMedia){
    G.seenRepMedia=true;
    events.push({
      title:"Les médias libres enquêtent sur la corruption", icon:'📰',
      subtitle:"Un scandale éclate dans les ministères",
      body:"Des journalistes révèlent un réseau de corruption dans deux ministères. Des proches du gouvernement sont impliqués. Première vraie crise de la démocratie iranienne.",
      choices:[
        {text:"Laisser la justice suivre son cours — indépendance totale", eff:{legitimacy:20,popularity:15,factions_reformists:20,stability:-5,pp:-15}, log:"Justice indépendante. La démocratie prouve sa solidité.", type:'pos'},
        {text:"Tenter d'étouffer l'affaire — erreur monumentale", eff:{legitimacy:-20,popularity:-15,factions_reformists:-20,relations_europe:-10}, log:"Tentative de censure. Crise de légitimité.", type:'neg'},
        {text:"Limoger les ministres impliqués rapidement", eff:{legitimacy:10,popularity:10,stability:5,pp:-10}, log:"Réaction rapide et ferme.", type:'neu'},
      ]
    });
  }

  // Rep path: pression militaire USA coalition
  if(G.path==='rep' && (G.relations.usa||0)>30 && !G.seenRepUSACoalition && G.turn>20){
    G.seenRepUSACoalition=true;
    events.push({
      title:"Washington demande un soutien militaire", icon:'🤝',
      subtitle:"Coalition anti-Daech — Iran sollicité",
      body:"Les USA proposent à l'Iran républicain de rejoindre la coalition anti-Daech. Occasion d'intégration régionale — mais risquée en interne.",
      choices:[
        {text:"Rejoindre — présence dans la coalition", eff:{relations_usa:15,relations_europe:10,military:5,factions_revolutionaries:-20,legitimacy:10}, log:"Iran rejoint la coalition. Intégration occidentale.", type:'pos'},
        {text:"Soutien logistique seulement — pas de troupes", eff:{relations_usa:8,relations_europe:5,factions_revolutionaries:-10,legitimacy:5}, log:"Iran apporte un soutien limité.", type:'neu'},
        {text:"Refuser — souveraineté stratégique", eff:{relations_usa:-10,legitimacy:5,factions_revolutionaries:10}, log:"Refus diplomatique. Relations USA refroidies.", type:'neg'},
      ]
    });
  }

  // Rep path: coup IRGC
  if(G.path==='rep' && G.completedFocuses.includes('rep_secular_army') && !G.seenRepIRGCCoup && G.factions.revolutionaries>25){
    G.seenRepIRGCCoup=true;
    events.push({
      title:"Coup des IRGC Islamistes", icon:'🎖️',
      subtitle:"Les gardes révolutionnaires refusent la dissolution",
      body:"Trois brigades des IRGC refusent leur dissolution. Elles contrôlent la base de Parchin et deux aéroports. L'armée républicaine est prête mais hésitante.",
      choices:[
        {text:"Assaut immédiat — écraser la rébellion", eff:{military:-8,stability:-8,factions_revolutionaries:-30,factions_military:15,legitimacy:10}, log:"Les IRGC mutins sont dispersés. Lourdes pertes.", type:'neg'},
        {text:"Négocier — offrir amnistie et retraite honorable", eff:{stability:5,legitimacy:5,factions_revolutionaries:-20,factions_military:10,pp:-15}, log:"Négociation. Les mutins capitulent.", type:'pos'},
        {text:"Siège — asphyxier les bases rebelles", eff:{military:5,stability:-3,legitimacy:5,factions_revolutionaries:-15}, log:"Siège. Après 3 semaines les mutins se rendent.", type:'neu'},
      ]
    });
  }

  // Rep path: diaspora retour
  if(G.path==='rep' && G.completedFocuses.includes('rep_civil_rights') && !G.seenRepDiaspora){
    G.seenRepDiaspora=true;
    events.push({
      title:"La Diaspora veut rentrer", icon:'✈️',
      subtitle:"5 millions d'Iraniens de l'étranger regardent vers Téhéran",
      body:"Des médecins, ingénieurs, entrepreneurs de Los Angeles, Londres, Toronto — la diaspora observe la transition démocratique avec espoir. Certains veulent rentrer, investir.",
      choices:[
        {text:"Programme de retour — incitations fiscales", eff:{economy:12,legitimacy:10,factions_reformists:15,popularity:10,pp:-15}, log:"Vague de retours. Cerveaux et capitaux reviennent.", type:'pos'},
        {text:"Laisser venir naturellement — pas de programme", eff:{economy:5,legitimacy:5}, log:"Retours spontanés limités.", type:'neu'},
        {text:"Priorité aux Iraniens de l'intérieur d'abord", eff:{popularity:8,factions_reformists:-5,legitimacy:5}, log:"Message nationaliste. La diaspora attend.", type:'neg'},
      ]
    });
  }

  // Rep path victory nudge
  if(G.path==='rep' && G.completedFocuses.includes('rep_prosperity') && !G.seenRepVictoryNudge){
    G.seenRepVictoryNudge=true;
    events.push({
      title:"L'Iran Démocratique — Décennie d'Or", icon:'🌟',
      subtitle:"Les indicateurs sont au vert, la paix tient",
      body:"Dix ans après la proclamation de la République, l'Iran figure dans le top 20 mondial. Allié des USA, partenaire d'Israël, modèle pour la région.",
      choices:[
        {text:"Consolider — une génération de prospérité", eff:{legitimacy:15,popularity:15,economy:10,stability:10}, log:"L'Iran entre dans une ère de prospérité durable.", type:'pos'},
        {text:"Proclamer la victoire historique", eff:{legitimacy:20,popularity:20}, log:"Fin de partie — victoire démocratique.", type:'pos'},
      ]
    });
  }

  // Turn > 30, no path → push player to choose
  // Turn > 30, no path → push player to choose
  if(G.turn>30 && !G.path && !G.seenPathNudge){
    G.seenPathNudge=true;
    events.push({
      title:"L\'Iran attend une direction", icon:'🗺️', subtitle:'Le pays cherche son âme',
      body:"30 mois après la révolution, l'Iran est encore sans cap clair. Les factions se disputent. Les rues attendent. Les généraux s'impatientent. Vous devez choisir une voie.",
      choices:[
        {text:"Vers la République Islamique — suivre l'Imam", eff:{religiosity:10,legitimacy:10,factions_clergy:15}, log:'La voie islamiste est choisie.', type:'neu'},
        {text:'Vers la démocratie — suivre les réformistes', eff:{legitimacy:10,factions_reformists:15,relations_europe:10}, log:'La voie démocratique est choisie.', type:'neu'},
        {text:"Continuer sans s'engager", eff:{stability:-5,popularity:-5}, log:"L'hésitation coûte de la stabilité.", type:'neg'},
      ]
    });
  }

  // High nuclear program → US warning event
  if(G.nuclear.program>70 && !G.warWithUSA && !G.seenNukeWarning && (G.relations.usa||0)<40){
    G.seenNukeWarning=true;
    events.push({
      title:'Ultimatum américain sur le nucléaire', icon:'🇺🇸', subtitle:'Le Président US fixe une ligne rouge',
      body:"Le Président américain déclare qu'un Iran nucléaire militaire est inacceptable. Il donne 6 mois à l'Iran pour démanteler son programme ou faire face à toutes les options. L'AIEA a été convoquée.",
      choices:[
        {text:'Défier — accélérer le programme', eff:{nuclear_program:20,nuclear_pressure:25,legitimacy:15,factions_revolutionaries:20,relations_usa:-25}, log:'Iran défie les USA. La tension monte dramatiquement.', type:'neg'},
        {text:'Geler partiellement — négocier', eff:{nuclear_program:-5,nuclear_pressure:-15,relations_usa:15,economy:10}, log:'Gel partiel en échange de levée de sanctions.', type:'pos'},
        {text:'Déplacer le programme en sites secrets', eff:{nuclear_program:10,nuclear_pressure:5,military:5}, log:"Programme dissimulé. Les inspecteurs de l'AIEA sont floués.", type:'neu'},
      ]
    });
  }

  return events;
}


// ============================================================
// FRAPPE USA — NOUVELLE PHASE POST-INTERVENTION
// ============================================================
function triggerUSAStrike(type){
  if(G.postUSAIntervention) return; // déjà déclenché
  G.postUSAIntervention = true;
  G.nuclear.program = clamp(G.nuclear.program - 60);
  G.nuclear.warheads = 0;
  G.nuclear.international_pressure = 10;
  G.military = clamp(G.military - 40);
  G.stability = clamp(G.stability - 30);
  G.economy = clamp(G.economy - 25);

  const title    = type==='preventive'
    ? "OPÉRATION TEMPÊTE DE FEU — Frappe Préventive Américaine"
    : "OPÉRATION VENGEANCE ÉCLAIR — Les USA Frappent Malgré la Bombe";
  const subtitle = type==='preventive'
    ? "Votre programme nucléaire est détruit avant d'aboutir"
    : "Une frappe éclair détruit vos lanceurs et silos";
  const body     = type==='preventive'
    ? "Des dizaines de B-2 Spirit ont décollé du Missouri. En quelques heures, Natanz, Fordow, Arak sont en cendres. Des missiles Tomahawk ont rasé vos installations militaires. L'Iran est à genoux — mais pas mort. Les Américains vous laissent le choix : se soumettre, ou périr."
    : "Malgré vos ogives, des sous-marins américains ont tiré simultanément depuis l'Océan Indien. Vos silos de missiles sont neutralisés en 11 minutes. La dissuasion a failli. Mais l'Iran existe encore — diminué, humilié, face à un carrefour existentiel.";

  const ov = document.getElementById('popup-overlay');
  const box = document.createElement('div');
  box.className = 'popup-box';
  box.style.cssText = 'border-top:4px solid #e74c3c;max-width:680px';
  box.innerHTML =
    '<div style="height:4px;background:linear-gradient(90deg,#e74c3c,#8b0000)"></div>'+
    '<div class="popup-header">'+
      '<div class="popup-icon" style="font-size:48px">💥</div>'+
      '<div>'+
        '<div class="popup-title" style="color:#e74c3c;font-size:18px">'+title+'</div>'+
        '<div class="popup-subtitle" style="color:#c9a84c">'+subtitle+'</div>'+
        '<div class="popup-date">'+MONTHS_FR[G.month-1]+' '+G.year+'</div>'+
      '</div>'+
    '</div>'+
    '<div class="popup-body" style="font-size:14px;line-height:1.8">'+body+'</div>'+
    '<div style="margin:10px 16px 14px;padding:10px 14px;background:rgba(231,76,60,0.1);border:1px solid rgba(231,76,60,0.3);font-size:12px;color:#e74c3c;font-family:Georgia,serif">'+
      '⚠ Programme nucléaire détruit &nbsp;·&nbsp; −40 Militaire &nbsp;·&nbsp; −30 Stabilité &nbsp;·&nbsp; −25 Économie'+
    '</div>'+
    '<div style="padding:0 16px 8px;font-family:Cinzel,serif;font-size:11px;color:#c9a84c;letter-spacing:2px">CHOISISSEZ VOTRE R\u00c9PONSE \u00c0 L\'OCCUPATION</div>';

  const choices = [
    {
      icon:'🤝', label:"Accepter le protectorat américain",
      desc:"Signer les accords de Washington. Démilitarisation, surveillance AIEA, gouvernement pro-USA. Humiliant — mais l'Iran survit. Accès aux focuses post-intervention occidentaux.",
      fn: ()=>{ resolveUSAIntervention('submit'); }
    },
    {
      icon:'🔥', label:"Résistance totale — Jihad contre l'occupant",
      desc:"Refuser toute capitulation. Guérilla urbaine, proxies régionaux, économie de guerre. L'Iran saigne mais résiste. Accès aux focuses post-intervention radicaux.",
      fn: ()=>{ resolveUSAIntervention('resist'); }
    },
    {
      icon:'⚖️', label:"Négocier un accord partiel — souveraineté limitée",
      desc:"Accepter l'arrêt du nucléaire en échange d'une non-occupation. Reculer sans s'effondrer. Voie médiane instable mais réaliste.",
      fn: ()=>{ resolveUSAIntervention('negotiate'); }
    },
    {
      icon:'🧩', label:"Jouer la carte russe/chinoise",
      desc:"Appel immédiat à Moscou et Pékin pour contrebalancer la pression américaine. Risqué, mais possible si vos relations sont bonnes.",
      disabled: ()=> (G.relations.russia||0)<40 && (G.relations.china||0)<40,
      fn: ()=>{ resolveUSAIntervention('russia_china'); }
    },
  ];

  const chDiv = document.createElement('div');
  chDiv.className = 'popup-choices';
  choices.forEach(ch=>{
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    const dis = ch.disabled && ch.disabled();
    btn.style.opacity = dis ? '0.4' : '1';
    btn.innerHTML = '<span class="choice-num">'+ch.icon+'</span><div class="choice-text"><strong>'+ch.label+'</strong><br><span style="font-size:12px;color:#7a6a52">'+ch.desc+'</span></div>';
    if(!dis) btn.addEventListener('click', ()=>{ closePopup(); ch.fn(); });
    chDiv.appendChild(btn);
  });
  box.appendChild(chDiv);
  ov.innerHTML = '';
  ov.appendChild(box);
  ov.classList.remove('hidden');
  addLog('💥 FRAPPE AMÉRICAINE — L\'Iran est bombardé. Nouvelle phase de jeu.','danger');
}

function resolveUSAIntervention(choice){
  G.postUSAInterventionChoice = choice;
  if(!G.completedFocuses.includes('_usa_intervention_phase')) G.completedFocuses.push('_usa_intervention_phase');

  // ─── Helpers ────────────────────────────────────────────────
  const switchLeader = (lid, msg) => {
    if(LEADERS[lid]){ G.currentLeader = LEADERS[lid]; }
    showLeaderChange(G.currentLeader, msg);
  };

  // ─── Leaders hostiles à virer si voie pro-USA ──────────────
  const hostileLeaders = ['khamenei','mesbahYazdi','raisi','jalili','ahmadinejad','khomeini'];
  const isHostileLeader = hostileLeaders.includes(G.currentLeader && G.currentLeader.id);

  // ════════════════════════════════════════════════════════════
  if(choice==='submit'){
    applyEffects({stability:20,economy:15,relations_usa:35,relations_europe:25,legitimacy:-15,popularity:-25,factions_revolutionaries:-35,factions_reformists:25});
    G.path = 'rep';
    // Leader hostile → remplacé par un modéré pro-USA (khatami ou repLeader)
    if(isHostileLeader){
      const newL = LEADERS['khatami'] || LEADERS['repLeader'] || LEADERS['mousavi'];
      if(newL){ G.currentLeader = newL; }
      showLeaderChange(G.currentLeader, "Sous pression américaine, le gouvernement est recomposé. Un dirigeant acceptable pour Washington prend les rênes.");
    }
    addLog('🤝 L\'Iran accepte le protectorat. Accord de Washington signé.', 'info');
    showEventPopup({
      id:'ev_usa_protectorate', title:'Le Protectorat de Washington', icon:'🇺🇸',
      subtitle:'L\'Iran sous tutelle américaine',
      body:"Les accords sont signés. Des conseillers américains s'installent à Téhéran. L'économie respire, les sanctions tombent. Mais le drapeau de la souveraineté est à mi-mât. Une page se tourne.",
      choices:[
        {text:"Coopérer pleinement — reconstruction économique",eff:{economy:25,stability:15,relations_usa:20,popularity:10},log:"Coopération totale. L'Iran se reconstruit sous supervision américaine.",type:'pos'},
        {text:"Résistance passive — coopérer en surface, saboter en secret",eff:{stability:-5,factions_revolutionaries:20,relations_usa:-15,legitimacy:8},log:"Double jeu. Les résistants conservent espoir dans l'ombre.",type:'neu'},
      ]
    });
  }

  // ════════════════════════════════════════════════════════════
  else if(choice==='resist'){
    applyEffects({stability:-15,military:20,relations_russia:20,relations_china:15,relations_usa:-35,factions_revolutionaries:40,popularity:20,legitimacy:20});
    G.path = G.path==='paydari' ? 'paydari' : 'aya';
    // → Khamenei version résistance (nouveau portrait, nouveaux traits)
    switchLeader('khameneiResistance',
      "La frappe américaine a métamorphosé Khamenei. Il n'est plus le bureaucrate théocratique — il est le symbole vivant de la résistance. Son image orne les murs de Téhéran aux côtés des martyrs.");
    addLog('🔥 Résistance totale ! Khamenei appelle au Jihad contre l\'occupant américain.', 'danger');
    showEventPopup({
      id:'ev_usa_resistance', title:'Khamenei — Le Guide de la Résistance', icon:'✊',
      subtitle:'L\'Iran transcende la défaite par la résistance',
      body:"Khamenei apparaît à la télévision nationale, debout dans les ruines de Natanz. 'Ils ont détruit nos silos mais pas notre âme.' Des millions d'Iraniens descendent dans les rues. Le monde est stupéfait : l'Iran ne s'est pas effondré.",
      choices:[
        {text:"Khamenei en première ligne — discours aux martyrs",eff:{legitimacy:25,popularity:30,military:10,stability:-5,factions_revolutionaries:35},log:"Khamenei galvanise la nation. Sa popularité atteint des sommets historiques.",type:'pos'},
        {text:"Guérilla organisée — doctrine Hezbollah à l'échelle nationale",eff:{military:25,stability:-12,economy:-15,relations_hezbollah:30,relations_usa:-25},log:"Chaque ville iranienne devient une forteresse. Guerre asymétrique totale.",type:'neg'},
      ]
    });
  }

  // ════════════════════════════════════════════════════════════
  else if(choice==='negotiate'){
    applyEffects({stability:10,economy:10,relations_usa:15,relations_europe:15,legitimacy:-5,popularity:-5,nuclear_pressure:-40});
    // → Moussavi version centriste (nouveau portrait, nouveaux traits)
    switchLeader('mousaviCentrist',
      "Moussavi, figure du Mouvement Vert, sort enfin des limbes politiques. Sa légitimité de technocrate intègre et sa réputation internationale en font le seul choix crédible pour la transition.");
    addLog('⚖️ Moussavi prend les rênes. L\'Iran concède le nucléaire, garde sa souveraineté.', 'info');
    showEventPopup({
      id:'ev_usa_deal', title:'Moussavi — L\'Accord de La Haye', icon:'⚖️',
      subtitle:'La transition dans la dignité',
      body:"Moussavi paraît à la conférence de presse de La Haye. Son discours, en persan et en français, est salué par une ovation. L'Iran renonce à la bombe mais garde son drapeau. Un compromis douloureux, mais honorable.",
      choices:[
        {text:"Plan Moussavi — réformes économiques immédiates",eff:{economy:20,stability:15,relations_usa:20,relations_europe:25,legitimacy:15,popularity:10},log:"Moussavi lance le 'Plan Phénix' : privatisations ciblées, ouverture aux investisseurs.",type:'pos'},
        {text:"Transition lente — stabiliser avant de réformer",eff:{stability:20,legitimacy:10,economy:5,factions_nationalists:15,factions_reformists:10},log:"Moussavi prend son temps. Prudence, consensus, pas-à-pas.",type:'neu'},
      ]
    });
  }

  // ════════════════════════════════════════════════════════════
  else if(choice==='russia_china'){
    applyEffects({stability:8,relations_russia:25,relations_china:25,relations_usa:-25,nuclear_pressure:-20,economy:-5,military:15});
    // Leader : reste en place ou si hostile, Moussavi comme face diplomatique
    if(isHostileLeader){
      switchLeader('mousaviCentrist',
        "Pour crédibiliser l'appel à Moscou et Pékin, une figure respectée est mise en avant. Moussavi, ancien Premier Ministre, représente l'Iran à l'ONU.");
    }
    addLog('🧩 L\'Iran joue la carte Moscou-Pékin. Un veto est posé au Conseil de Sécurité.', 'info');
    showEventPopup({
      id:'ev_usa_russia_china', title:'Le Veto de Moscou', icon:'🤝',
      subtitle:'La Russie et la Chine entrent dans la partie',
      body:"Poutine et Xi ont posé leur veto. Les USA sont obligés de négocier. L'Iran gagne un répit stratégique. Téhéran remercie Moscou par un contrat gazier massif et Pékin par l'ouverture de son marché.",
      choices:[
        {text:"Alliance stratégique Moscou-Pékin-Téhéran",eff:{relations_russia:30,relations_china:30,economy:15,military:10,relations_usa:-25,relations_europe:-20},log:"Triangle Moscou-Pékin-Téhéran : nouvel axe mondial contre l'unipolarité.",type:'pos'},
        {text:"Non-alignement actif — jouer tous les camps",eff:{stability:8,economy:8,relations_usa:5,relations_russia:12,relations_china:12,legitimacy:8},log:"L'Iran joue la carte de l'équilibre géopolitique.",type:'neu'},
      ]
    });
  }

  renderAll();
}

// ============================================================
// CRISIS SYSTEM — Random urgent crises every few turns
// ============================================================
const CRISES = [
  {
    id:'coup_attempt', icon:'⚔️',
    title:"TENTATIVE DE COUP D'ÉTAT",
    subtitle:"Les généraux bougent — décidez vite",
    condition: ()=> G.stability < 50 && G.military > 40,
    body: "Des généraux rebelles ont pris le contrôle de la base aérienne de Mehrabad. Ils exigent votre démission dans les 6 heures. Téhéran retient son souffle.",
    choices:[
      { text:"🔥 Mobiliser les Gardiens — écraser la mutinerie", eff:{military:-10,stability:-5,factions_revolutionaries:25,factions_military:-20,popularity:10}, log:"La mutinerie est écrasée. Les généraux rebelles sont fusillés.", type:'neg',
        followUp: ()=>{ addLog("⚡ CRISE : Coup réprimé. 14 généraux exécutés.",'danger'); G.coupThreat=clamp(G.coupThreat-20); } },
      { text:"🤝 Négocier — offrir des garanties aux militaires", eff:{military:5,stability:5,factions_military:15,legitimacy:-10,popularity:-5}, log:"Accord négocié. Les généraux gardent leurs postes, l'État montre sa faiblesse.", type:'neu',
        followUp: ()=>{ addLog("⚠ CRISE : Coup évité par concessions. Fragilité perçue.",'warn'); } },
      { text:"📻 Discours à la nation — appel au peuple", eff:{popularity:20,stability:10,legitimacy:15,factions_revolutionaries:15,factions_military:-10}, log:"La mobilisation populaire force les généraux à capituler.", type:'pos',
        followUp: ()=>{ addLog("✊ CRISE : Coup neutralisé par le peuple.",'success'); G.coupThreat=clamp(G.coupThreat-30); } },
    ]
  },
  {
    id:'economic_collapse', icon:'💸',
    title:"EFFONDREMENT BOURSIER — URGENCE ÉCONOMIQUE",
    subtitle:"Le rial plonge — 48h pour agir",
    condition: ()=> G.economy < 45 && G.inflation > 50,
    body: "Le rial a perdu 40% en 72 heures. Les supermarchés sont dévalisés. Des émeutes éclatent à Tabriz, Mashhad et Ahvaz. Vos conseillers divergent radicalement.",
    choices:[
      { text:"🏦 Plan d'austérité — FMI d'urgence", eff:{economy:20,stability:-15,popularity:-20,legitimacy:-5,relations_usa:15}, log:"L'austérité sauve la monnaie mais ruine votre popularité.", type:'neg' },
      { text:"🖨️ Planche à billets — subventions massives", eff:{economy:5,inflation:25,popularity:15,stability:5,legitimacy:5}, log:"Les subventions calment la rue mais l'inflation s'envole.", type:'neu' },
      { text:"🛢️ Nationaliser les réserves — contrôle des changes", eff:{economy:15,relations_usa:-15,relations_russia:10,stability:10,factions_nationalists:20}, log:"Le contrôle des changes stabilise mais isole l'Iran.", type:'neu' },
    ]
  },
  {
    id:'protest_wave', icon:'✊',
    title:"VAGUE DE PROTESTATIONS — MILLIONS DANS LES RUES",
    subtitle:"La rue gronde — comment répondre ?",
    condition: ()=> G.popularity < 40 || G.legitimacy < 35,
    body: "Un hashtag a mis le feu aux poudres. Des millions d'Iraniens manifestent dans 23 villes. Le mouvement est hétérogène mais massif — vous devez agir maintenant.",
    choices:[
      { text:"🚓 Répression — Gardiens et Basij en première ligne", eff:{stability:10,popularity:-25,legitimacy:-15,relations_europe:-20,relations_usa:-15,factions_revolutionaries:20}, log:"La répression disperse les manifestants. Le monde condamne.", type:'neg' },
      { text:"🎤 Dialogue — répondre aux demandes populaires", eff:{popularity:20,legitimacy:15,stability:5,factions_reformists:25,factions_revolutionaries:-15}, log:"Le dialogue désamorce la crise. Des réformes sont promises.", type:'pos' },
      { text:"📵 Coupure internet — isoler le mouvement", eff:{stability:8,popularity:-10,legitimacy:-8,relations_europe:-10,economy:-5}, log:"Internet coupé. Le mouvement perd sa coordination.", type:'neu' },
    ]
  },
  {
    id:'border_incident', icon:'🔫',
    title:"INCIDENT FRONTALIER — ESCALADE MILITAIRE",
    subtitle:"Shots fired — votre réponse définit tout",
    condition: ()=> G.relations.israel < -50 || G.relations.usa < -70,
    body: "Des drones iraniens ont été abattus. Chaque camp accuse l'autre. La pression monte pour une réponse. Vos généraux regardent vers vous.",
    choices:[
      { text:"⚔️ Répondre militairement — frappes de représailles", eff:{military:5,popularity:10,legitimacy:10,stability:-10,relations_usa:-20}, log:"Iran frappe. La région s'embrase.", type:'neg',
        followUp: ()=>{ if(Math.random()<0.3){ addLog("⚡ L'incident dégénère. Risque de guerre totale.",'danger'); } } },
      { text:"🕊️ Désescalade — canaux diplomatiques", eff:{relations_usa:10,relations_europe:10,legitimacy:5,popularity:-5,military:-3}, log:"Iran choisit la désescalade. Tension réduite.", type:'pos' },
      { text:"☢️ Brandir l'option nucléaire", eff:{nuclear_pressure:20,relations_usa:-15,military:10,popularity:15,legitimacy:10}, log:"Iran agite la menace nucléaire. Effet dissuasif.", type:'neu' },
    ]
  },
  {
    id:'foreign_assassination', icon:'🗡️',
    title:"ASSASSINAT D'UN COMMANDANT IRANIEN",
    subtitle:"Qui a ordonné ça — et comment répondre ?",
    condition: ()=> G.military > 50 && (G.relations.israel < -60 || G.relations.usa < -60),
    body: "Le général Al-Khatib, commandant des opérations spéciales, vient d'être éliminé à Damas. Les signes pointent vers Israël. Vos services attendent vos ordres.",
    choices:[
      { text:"💣 Opération de représailles ciblée", eff:{military:5,popularity:20,legitimacy:15,factions_revolutionaries:25,relations_israel:-20,stability:-5}, log:"Frappe ciblée. Le Hezbollah active ses réseaux.", type:'neg' },
      { text:"🌐 Plainte à l'ONU — pression internationale", eff:{relations_europe:15,legitimacy:20,popularity:5,relations_usa:5}, log:"L'Iran porte l'affaire à l'ONU. Image renforcée.", type:'pos' },
      { text:"🕵️ Rétorsion secrète — action clandestine", eff:{military:8,legitimacy:8,stability:5,factions_revolutionaries:15}, log:"Des représailles discrètes sont planifiées dans l'ombre.", type:'neu' },
    ]
  },
  {
    id:'religious_schism', icon:'🕌',
    title:"SCHISME RELIGIEUX — CRISE À QOM",
    subtitle:"Le clergé se divise",
    condition: ()=> G.religiosity > 50 && G.factions.clergy < 40,
    body: "Le Grand Ayatollah Shirazi vient de publier une fatwa contestant la légitimité du régime. Des milliers d'étudiants de Qom rejoignent son mouvement. Le cœur idéologique vacille.",
    choices:[
      { text:"🔒 Arrestation — emprisonner Shirazi", eff:{factions_clergy:-25,stability:5,legitimacy:-20,relations_europe:-15,factions_revolutionaries:15}, log:"Shirazi arrêté. La répression risque de se retourner.", type:'neg' },
      { text:"🗣️ Grand débat théologique — dialogue ouvert", eff:{legitimacy:15,factions_clergy:10,stability:5,religiosity:-10}, log:"Le débat dilue la crise dans la discussion.", type:'pos' },
      { text:"📚 Réforme doctrinale — moderniser le Velayat-e Faqih", eff:{legitimacy:25,factions_clergy:15,factions_reformists:20,religiosity:-20,factions_revolutionaries:-10}, log:"Réforme doctrinale courageuse. L'Islam iranien évolue.", type:'neu' },
    ]
  },
]

function checkAndTriggerCrisis(){
  if(G.turn < 3) return;
  if(G.lastCrisisTurn && G.turn - G.lastCrisisTurn < 4) return; // cooldown 4 turns
  if(Math.random() > 0.35) return; // 35% chance per turn
  
  // Filter eligible crises not seen recently
  if(!G.seenCrises) G.seenCrises = {};
  const eligible = CRISES.filter(c => {
    if(G.seenCrises[c.id] && G.turn - G.seenCrises[c.id] < 12) return false;
    return !c.condition || c.condition();
  });
  
  if(!eligible.length) return;
  const crisis = eligible[Math.floor(Math.random()*eligible.length)];
  G.lastCrisisTurn = G.turn;
  G.seenCrises[crisis.id] = G.turn;
  
  // Build choices filtering by condition
  const choices = crisis.choices.filter(ch => !ch.condition || ch.condition());
  
  showEventPopup({
    id: 'crisis_'+crisis.id,
    title: crisis.title,
    icon: crisis.icon,
    subtitle: crisis.subtitle,
    body: crisis.body,
    urgent: true,
    choices: choices.map(ch => ({
      text: ch.text,
      eff: ch.eff,
      log: ch.log,
      type: ch.type,
      onChoose: ch.followUp
    }))
  });
  try{ SFX.event_popup(); }catch(e){}
}


// ============================================================
// PATH MECHANICS — Per-path passive bonuses & penalties each turn
// ============================================================
function applyPathMechanics(){
  if(!G.path) return;
  const p = G.path;

  // ── AYA (République Islamique) ──────────────────────────────
  // + Sanctions renforcées par les Gardiens : économie + résilience
  // + Religiosité monte naturellement → stabilité intérieure
  // − Relations USA/Israel/Europe dérivent vers le bas
  // − Nuke pressure monte plus vite
  if(p === 'aya'){
    G.religiosity = clamp(G.religiosity + 1);
    G.factions.revolutionaries = clamp(G.factions.revolutionaries + 0.5);
    if(G.turn % 3 === 0) G.military = clamp(G.military + 1); // CGRI se renforce
    if(G.turn % 4 === 0 && (G.relations.usa||0) > -80) G.relations.usa = clamp(G.relations.usa - 1, -100, 100);
    if(G.turn % 5 === 0 && (G.relations.israel||0) > -90) G.relations.israel = clamp(G.relations.israel - 1, -100, 100);
    if(G.turn % 6 === 0 && (G.relations.europe||0) > -60) G.relations.europe = clamp(G.relations.europe - 1, -100, 100);
    G.nuclear.international_pressure = clamp(G.nuclear.international_pressure + 0.5); // pression nucléaire naturelle
    if(G.legitimacy > 55) G.stability = clamp(G.stability + 0.5);
    if(G.turn % 8 === 0) addLog("☪ Path Aya : La théocratie se consolide. Gardiens renforcés.", 'info');
  }

  // ── PAYDARI (Conservateurs durs) ───────────────────────────
  // + Militaire très fort, répression efficace
  // + Stabilité intérieure même avec faible économie
  // − Popularité dérive vers le bas (régime dur)
  // − Pas d'investissements étrangers possibles
  if(p === 'paydari'){
    G.religiosity = clamp(G.religiosity + 1.5);
    G.factions.revolutionaries = clamp(G.factions.revolutionaries + 1);
    if(G.turn % 2 === 0) G.military = clamp(G.military + 1);
    if(G.stability > 30) G.stability = clamp(G.stability + 0.5); // répression stabilise
    if(G.turn % 3 === 0) G.popularity = clamp(G.popularity - 1); // mais impopulaire
    if(G.turn % 4 === 0 && (G.relations.usa||0) > -90) G.relations.usa = clamp(G.relations.usa - 2, -100, 100);
    if(G.turn % 4 === 0 && (G.relations.europe||0) > -70) G.relations.europe = clamp(G.relations.europe - 1, -100, 100);
    if(G.turn % 4 === 0 && (G.relations.russia||0) < 60) G.relations.russia = clamp(G.relations.russia + 1, -100, 100);
    G.nuclear.international_pressure = clamp(G.nuclear.international_pressure + 1); // pression nucléaire forte
    // Bonus : économie de résistance rend les sanctions moins efficaces
    if(G.nuclear.sanctions && G.turn % 5 === 0) G.economy = clamp(G.economy + 1);
    if(G.turn % 10 === 0) addLog("⚡ Path Paydari : Le Front de la résistance avance. Économie de guerre.", 'info');
  }

  // ── SHAH (Monarchie Impériale) ──────────────────────────────
  // + Relations USA/Occident dérivent vers le haut
  // + Économie se renforce via investissements
  // + Royalistes se mobilisent
  // − Clergé et révolutionnaires dérivent vers l'opposition
  // − Risk of clergy revolt if religiosity > 40
  if(p === 'shah'){
    G.religiosity = clamp(G.religiosity - 1);
    G.factions.royalists = clamp(G.factions.royalists + 0.5);
    if(G.factions.clergy > 30 && G.turn % 3 === 0) G.factions.clergy = clamp(G.factions.clergy - 1);
    if(G.turn % 3 === 0 && (G.relations.usa||0) < 70) G.relations.usa = clamp(G.relations.usa + 1, -100, 100);
    if(G.turn % 4 === 0 && (G.relations.europe||0) < 60) G.relations.europe = clamp(G.relations.europe + 1, -100, 100);
    if(G.turn % 4 === 0 && (G.relations.israel||0) < 70) G.relations.israel = clamp(G.relations.israel + 1, -100, 100);
    if(G.turn % 3 === 0) G.economy = clamp(G.economy + 1); // investissements étrangers
    G.nuclear.international_pressure = clamp(G.nuclear.international_pressure - 0.5); // pression nucléaire réduite
    G.nuclear.sanctions = false; // le Shah → pas de sanctions
    // Clergé révolté si religiosité tombe trop bas
    if(G.religiosity < 25 && G.factions.clergy > 35 && G.turn % 8 === 0 && !G.seenCrises['clergy_revolt_shah']){
      G.seenCrises['clergy_revolt_shah'] = G.turn;
      showEventPopup({
        id:'clergy_revolt_shah', icon:'🕌', title:"RÉVOLTE DU CLERGÉ",
        subtitle:"Les mollahs appellent à renverser le Shah",
        body:"La déchristianisation forcée du régime Pahlavi provoque une révolte des oulémas de Qom. Khomeini depuis son exil parisien galvanise les foules. La rue islamiste se mobilise.",
        choices:[
          {text:"🔒 Répression — SAVAK en action", eff:{factions_clergy:-20,stability:5,legitimacy:-15,popularity:-10}, log:"SAVAK neutralise les meneurs. La révolte s'atténue.", type:'neg'},
          {text:"🤝 Concessions — accorder des mosquées d'État", eff:{factions_clergy:20,religiosity:10,legitimacy:5,stability:5}, log:"Accord avec le clergé modéré. Équilibre préservé.", type:'pos'},
        ]
      });
    }
    if(G.turn % 10 === 0) addLog("👑 Path Shah : L'Occident investit. Le rial se renforce. Le clergé gronde.", 'info');
  }

  // ── DEM (Démocratie) ────────────────────────────────────────
  // + Popularité dérive vers le haut si légitimité haute
  // + PP bonus fort (société civile mobilisée)
  // + Relations Occident s'améliorent passivement
  // − Militaire se réduit (démilitarisation)
  // − Instabilité politique fréquente (élections, partis)
  if(p === 'dem'){
    G.religiosity = clamp(G.religiosity - 1);
    if(G.legitimacy > 50 && G.turn % 2 === 0) G.popularity = clamp(G.popularity + 1);
    G.pp = clamp(G.pp + 2); // société civile génère des PP
    if(G.turn % 3 === 0 && (G.relations.usa||0) < 65) G.relations.usa = clamp(G.relations.usa + 2, -100, 100);
    if(G.turn % 3 === 0 && (G.relations.europe||0) < 70) G.relations.europe = clamp(G.relations.europe + 2, -100, 100);
    if(G.turn % 4 === 0 && G.military > 40) G.military = clamp(G.military - 1); // démilitarisation
    G.nuclear.international_pressure = clamp(G.nuclear.international_pressure - 1); // démocraties = moins de pression
    if(G.nuclear.sanctions && G.turn % 3 === 0) G.nuclear.sanctions = false; // sanctions levées avec démocratisation
    // Political instability: partis rivaux
    if(G.factions.reformists < 30 && G.turn % 6 === 0) G.stability = clamp(G.stability - 1);
    if(G.turn % 10 === 0) addLog("🗳 Path Dem : La société civile s'organise. Washington approuve.", 'info');
  }

  // ── REP (Nouvelle République) ───────────────────────────────
  // + Economie forte (libéralisme)
  // + Relations Occident excellentes
  // − Légitimité fragile (pas de base religieuse)
  // − Risque de coup militaire si stabilité faible
  if(p === 'rep'){
    G.religiosity = clamp(G.religiosity - 2);
    if(G.turn % 2 === 0) G.economy = clamp(G.economy + 1);
    G.pp = clamp(G.pp + 2);
    if(G.turn % 2 === 0 && (G.relations.usa||0) < 75) G.relations.usa = clamp(G.relations.usa + 2, -100, 100);
    if(G.turn % 2 === 0 && (G.relations.europe||0) < 75) G.relations.europe = clamp(G.relations.europe + 2, -100, 100);
    G.nuclear.international_pressure = clamp(G.nuclear.international_pressure - 2);
    G.nuclear.sanctions = false;
    if(G.stability < 35 && G.military > 55 && !G.seenCrises['rep_coup_risk']){
      G.seenCrises['rep_coup_risk'] = G.turn;
      G.coupThreat = clamp((G.coupThreat||0) + 20);
      addLog("⚠ ALERTE : Des généraux monarchistes explorent une 'rectification politique'.", 'danger');
    }
    if(G.turn % 10 === 0) addLog("🏛 Path Rép. : L'économie libérale s'envole. La pression nucléaire fond.", 'info');
  }

  // ── SOC (Socialisme) ────────────────────────────────────────
  // + Popularité ouvrière forte
  // + Relations Russie/Chine bonnes
  // − Économie fragile (nationalisations)
  // − USA hostile
  if(p === 'soc'){
    G.religiosity = clamp(G.religiosity - 1);
    if(G.factions.bazaaris > 20 && G.turn % 3 === 0) G.factions.bazaaris = clamp(G.factions.bazaaris - 1);
    if(G.turn % 2 === 0 && (G.relations.russia||0) < 65) G.relations.russia = clamp(G.relations.russia + 2, -100, 100);
    if(G.turn % 3 === 0 && (G.relations.china||0) < 60) G.relations.china = clamp(G.relations.china + 1, -100, 100);
    if(G.turn % 3 === 0 && (G.relations.usa||0) > -60) G.relations.usa = clamp(G.relations.usa - 1, -100, 100);
    if(G.popularity > 50 && G.turn % 3 === 0) G.economy = clamp(G.economy + 1); // économie planifiée fonctionne si pop haute
    if(G.economy < 40 && G.turn % 4 === 0) G.popularity = clamp(G.popularity - 1);
    G.nuclear.international_pressure = clamp(G.nuclear.international_pressure + 0.5);
    if(G.turn % 10 === 0) addLog("✊ Path Soc : La nationalisation avance. Moscou et Pékin approchent.", 'info');
  }

  // ── COM (Communisme) ────────────────────────────────────────
  // + Militaire fort (armée du peuple)
  // + Relations URSS/Chine fortes
  // − Économie fragile, USA très hostile
  // − Internationale communiste : événements externes fréquents
  if(p === 'com'){
    G.religiosity = clamp(G.religiosity - 2);
    if(G.turn % 2 === 0) G.military = clamp(G.military + 1);
    if(G.turn % 2 === 0 && (G.relations.russia||0) < 75) G.relations.russia = clamp(G.relations.russia + 2, -100, 100);
    if(G.turn % 2 === 0 && (G.relations.china||0) < 70) G.relations.china = clamp(G.relations.china + 2, -100, 100);
    if(G.turn % 3 === 0 && (G.relations.usa||0) > -80) G.relations.usa = clamp(G.relations.usa - 2, -100, 100);
    if(G.turn % 3 === 0 && (G.relations.israel||0) > -80) G.relations.israel = clamp(G.relations.israel - 1, -100, 100);
    if(G.economy < 50 && G.turn % 4 === 0) G.economy = clamp(G.economy - 1); // gestion collectiviste inefficace
    G.nuclear.international_pressure = clamp(G.nuclear.international_pressure + 1);
    if(G.turn % 10 === 0) addLog("☭ Path Com : La révolution s'exporte. L'Amérique s'inquiète.", 'info');
  if(p === 'techno'){
    // +2 Eco, +1 Mil, +1 Stab per turn — but popularity drains without safety net
    G.economy = clamp(G.economy + 2);
    G.military = clamp(G.military + 1);
    G.stability = clamp(G.stability + 1);
    const hasUBI = G.completedFocuses.includes('techno_universal_income');
    if(!hasUBI){ G.popularity = clamp(G.popularity - 1); } else { G.popularity = clamp(G.popularity + 1); }
    if(G.completedFocuses.includes('techno_ai_state')){ G.economy = clamp(G.economy + 1); G.stability = clamp(G.stability + 1); }
    if(G.completedFocuses.includes('techno_space_program')){ G.military = clamp(G.military + 1); }
    if(G.turn % 8 === 0) addLog('⚙ Path Techno : La machine tourne. Economie +2, Stabilite +1.','info');
  }

  }
}


// ============================================================
// PATH-EXCLUSIVE EVENTS — triggered by checkAndTriggerCrisis
// ============================================================
const PATH_EVENTS = {
  aya: [
    {
      id:'aya_fatwa_economy', icon:'📿',
      title:"FATWA ÉCONOMIQUE — LE GUIDE PARLE",
      subtitle:"Une fatwa peut-elle sauver l'économie ?",
      condition: ()=> G.economy < 50 && G.religiosity > 55,
      body:"Le Guide Suprême envisage d'émettre une fatwa autorisant des pratiques économiques controversées — intérêts bancaires islamiques, contrats étrangers — pour renflouer les caisses de l'État.",
      choices:[
        {text:"📿 Émettre la fatwa — pragmatisme religieux", eff:{economy:15,religiosity:-10,factions_clergy:-10,legitimacy:10}, log:"La fatwa pragmatique relance l'économie. Le clergé orthodoxe grogne.", type:'pos'},
        {text:"🚫 Refuser — la pureté idéologique prime", eff:{religiosity:10,factions_revolutionaries:10,economy:-3,legitimacy:5}, log:"La rigueur idéologique est maintenue. L'économie souffre encore.", type:'neg'},
      ]
    },
    {
      id:'aya_hezbollah_request', icon:'🚀',
      title:"HEZBOLLAH DEMANDE DES MISSILES",
      subtitle:"L'axe de la résistance a besoin de vous",
      condition: ()=> G.military > 50 && (G.relations.israel||0) < -40,
      body:"Le secrétaire général du Hezbollah demande un transfert massif de missiles de précision. Cela renforcera l'axe de résistance mais provoquera des sanctions supplémentaires.",
      choices:[
        {text:"🚀 Transfert complet — l'axe se renforce", eff:{military:5,relations_israel:-15,relations_usa:-10,factions_revolutionaries:20,nuclear_pressure:10}, log:"Les missiles partent pour le Liban. Israël alerte Washington.", type:'neg'},
        {text:"🤝 Transfert partiel — garder les meilleurs", eff:{military:3,factions_revolutionaries:10,relations_israel:-5}, log:"Transfert limité. L'axe est renforcé sans tout exposer.", type:'neu'},
        {text:"🚫 Refuser — la discrétion stratégique d'abord", eff:{factions_revolutionaries:-15,relations_usa:5,military:-3}, log:"Refus. Les Gardiens sont mécontents mais la pression internationale baisse.", type:'pos'},
      ]
    },
  ],
  paydari: [
    {
      id:'paydari_basij_militia', icon:'⚔️',
      title:"LES BASIJ DEMANDENT PLUS DE POUVOIR",
      subtitle:"Les milices veulent une autonomie totale",
      condition: ()=> G.military > 45,
      body:"Les commandants des Basij réclament un budget autonome et le droit de réprimer sans ordre préalable. Le Front Paydari pousse pour légaliser une milice d'État. Risques et opportunités.",
      choices:[
        {text:"✅ Accorder — les Basij deviennent une garde prétorienne", eff:{military:15,stability:10,factions_revolutionaries:25,popularity:-20,legitimacy:-10}, log:"Les Basij ont maintenant autorité totale. La répression s'intensifie.", type:'neg'},
        {text:"⚖️ Encadrer — milice sous contrôle militaire strict", eff:{military:8,stability:5,factions_revolutionaries:10,factions_military:15}, log:"Les Basij sous tutelle militaire. Équilibre des forces maintenu.", type:'pos'},
      ]
    },
  ],
  shah: [
    {
      id:'shah_diaspora_return', icon:'✈️',
      title:"LA DIASPORA ROYALISTE RENTRE",
      subtitle:"Les Iraniens de Beverly Hills veulent investir",
      condition: ()=> G.completedFocuses.includes('shah_restore_order') && (G.relations.usa||0) > 20,
      body:"Des milliers d'Iraniens fortunés exilés en Occident depuis 1979 proposent de rentrer et d'investir massivement — à condition que le régime garantisse leurs propriétés confisquées.",
      choices:[
        {text:"🏡 Restitution totale — les anciennes propriétés rendues", eff:{economy:25,legitimacy:15,factions_royalists:30,factions_revolutionaries:-20,stability:-10}, log:"Restitutions massives. La diaspora afflue. Les anciens propriétaires aussi.", type:'pos'},
        {text:"💰 Compensation financière — pas de restitution", eff:{economy:15,legitimacy:5,factions_royalists:10,relations_usa:10}, log:"Compensations versées. La diaspora investit prudemment.", type:'neu'},
        {text:"🚫 Refuser — propriétés nationalisées définitivement", eff:{factions_nationalists:20,legitimacy:-10,relations_usa:-10}, log:"La diaspora reste à l'étranger. Les nationalistes applaudissent.", type:'neg'},
      ]
    },
    {
      id:'shah_women_revolution', icon:'👩',
      title:"RÉVOLUTION DES FEMMES — LES HIJABS BRÛLENT",
      subtitle:"L'émancipation féminine menace-t-elle la stabilité ?",
      condition: ()=> G.completedFocuses.includes('shah_modernisation') && G.religiosity < 35,
      body:"Un mouvement massif de femmes brûle leurs hijabs dans les rues de Téhéran. Phénomène spontané — la modernisation du Shah a libéré des aspirations que plus personne ne contrôle.",
      choices:[
        {text:"🎉 Soutenir — l'Iran moderne s'émancipe", eff:{popularity:25,legitimacy:15,religiosity:-20,factions_clergy:-25,factions_royalists:10,relations_europe:20}, log:"La Révolution Blanche 2.0 est totale. L'Iran choque le monde arabe.", type:'pos'},
        {text:"⚖️ Modérer — liberté privée, discrétion publique", eff:{popularity:10,legitimacy:5,religiosity:-10,factions_clergy:-10}, log:"Compromis maintenu. Le changement s'opère en douceur.", type:'neu'},
      ]
    },
  ],
  dem: [
    {
      id:'dem_press_scandal', icon:'📰',
      title:"SCANDALE DE PRESSE — CORRUPTION EXPOSÉE",
      subtitle:"La liberté de la presse se retourne contre le gouvernement",
      condition: ()=> G.completedFocuses.includes('dem_free_press'),
      body:"Un journal indépendant vient de publier des documents prouvant que 3 ministres ont détourné 800M$ de fonds publics. La presse libre que vous avez créée vous attaque maintenant.",
      choices:[
        {text:"✅ Assumer — limoger les ministres corrompus", eff:{legitimacy:25,popularity:20,stability:-5,pp:-8}, log:"Les ministres corrompus sont virés. Votre image explose à la hausse.", type:'pos'},
        {text:"🚫 Étouffer — pression sur le journal", eff:{legitimacy:-20,popularity:-15,factions_reformists:-20}, log:"Tentative de censure dans une démocratie. Désastre.", type:'neg'},
        {text:"📋 Commission d'enquête — procédure longue", eff:{legitimacy:5,stability:5,popularity:-3}, log:"Commission créée. Lenteur bureaucratique. Mais le processus est respecté.", type:'neu'},
      ]
    },
  ],
  soc: [
    {
      id:'soc_strike_oil', icon:'⛽',
      title:"GRÈVE GÉNÉRALE DES PÉTROLIERS",
      subtitle:"Les ouvriers prennent le contrôle des puits",
      condition: ()=> G.economy < 55,
      body:"Les ouvriers pétroliers, inspirés par vos réformes, réclament une autogestion totale des raffineries. La production risque de s'effondrer si vous refusez — ou de s'emballer si vous acceptez.",
      choices:[
        {text:"✊ Autogestion — les ouvriers contrôlent les puits", eff:{economy:-5,popularity:25,factions_bazaaris:-15,legitimacy:15,relations_usa:-10}, log:"Autogestion accordée. Productivité erratique mais popularité maximum.", type:'neu'},
        {text:"🏭 Nationalisation totale + salaires élevés", eff:{economy:10,popularity:15,relations_usa:-15,factions_bazaaris:-20,military:5}, log:"L'État reprend tout. Les salaires montent. ARAMCO tremble.", type:'neg'},
        {text:"⚖️ Négociation — comité mixte ouvriers-État", eff:{economy:5,popularity:10,stability:10,legitimacy:10}, log:"Comité mixte créé. Compromis productif.", type:'pos'},
      ]
    },
  ],
  com: [
    {
      id:'com_purge_intellectuals', icon:'📚',
      title:"RÉVOLUTION CULTURELLE — PURGER LES INTELLECTUELS ?",
      subtitle:"Mao ou Lénine ?",
      condition: ()=> G.completedFocuses.length > 5,
      body:"Votre aile dure réclame une révolution culturelle pour purger les 'contre-révolutionnaires'. Universités, tribunaux, médias — tout doit être 'nettoyé'. Risqué mais cohérent idéologiquement.",
      choices:[
        {text:"☭ Purge — la révolution dévore ses enfants", eff:{religiosity:-15,stability:10,economy:-10,popularity:-15,legitimacy:-20,factions_revolutionaries:25}, log:"Les purges commencent. La révolution mange les siens.", type:'neg'},
        {text:"📖 Rééducation — universités marxistes", eff:{religiosity:-10,economy:-3,popularity:5,factions_reformists:-10,factions_revolutionaries:10}, log:"Rééducation douce. L'idéologie s'installe progressivement.", type:'neu'},
        {text:"🚫 Refuser — la révolution se construit pas se détruit", eff:{legitimacy:15,popularity:10,factions_revolutionaries:-10}, log:"Refus courageux. L'Iran communiste reste humaniste.", type:'pos'},
      ]
    },
  ],
  techno: [
    {
      id:'techno_social_protest', icon:'✊',
      title:'LES OUBLIES DE LA TECHNOCRATIE',
      subtitle:'La modernisation a ses perdants',
      condition: ()=> G.path==='techno' && G.turn > 4,
      body:"Les travailleurs non-qualifies, les mollahs et les bazaris descendent dans la rue. La modernisation cree des gagnants et des perdants. Des manifestations eclatent dans 12 villes.",
      choices:[
        {text:"Concessions sociales — hausser les aides", eff:{popularity:15, economy:-10, stability:10}, log:"Des aides calment la gronde."},
        {text:"Repression via surveillance IA", eff:{stability:15, popularity:-20, military:5, legitimacy:-10}, log:"La repression est chirurgicale mais impopulaire."},
        {text:"Dialoguer — ministere de la transition", eff:{popularity:10, legitimacy:10, stability:5, economy:-5}, log:"Un dialogue national est ouvert."}
      ]
    },
    {
      id:'techno_clergy_revolt', icon:'☪️',
      title:'LA REBELLION DES OULÉMAS',
      subtitle:"La legitimite religieuse est en jeu",
      condition: ()=> G.path==='techno' && (G.factions_clergy||G.factions?.clergy||50) < 30,
      body:"Des ayatollahs declarent la technocratie incompatible avec le velayat-e faqih. Des seminaires ferment. Une fraction de l'IRGC hesite.",
      choices:[
        {text:"Integrer des oulemas dans les ministeres", eff:{legitimacy:10, stability:5, factions_clergy:20, economy:-10}, log:"Un compromis douloureux preserve la paix religieuse."},
        {text:"Laiciser les institutions", eff:{legitimacy:-20, stability:-15, factions_clergy:-30, factions_reformists:25, religiosity:-20}, log:"La rupture avec le clerge est consommee."},
        {text:"Ignorer — la technocratie continue", eff:{stability:-10, legitimacy:-10, factions_clergy:-15}, log:"Le clerge gronde mais reste impuissant."}
      ]
    },
    {
      id:'techno_usa_opportunity', icon:'🤝',
      title:'WASHINGTON TEND LA MAIN',
      subtitle:"Un accord historique est possible",
      condition: ()=> G.path==='techno' && (G.relations_usa||G.relations?.usa||0) > -20,
      body:"L'administration americaine propose des pourparlers officiels. Un accord global pourrait mettre fin aux sanctions. Mais le prix est eleve.",
      choices:[
        {text:"Accepter — accord historique", eff:{relations_usa:40, sanctions:-40, nuclear_pressure:-35, economy:30, factions_revolutionaries:-25}, log:"Un accord historique est signe.", type:'pos'},
        {text:"Negocier a petits pas", eff:{relations_usa:20, sanctions:-15, nuclear_pressure:-10, economy:15}, log:"Un degel prudent."},
        {text:"Refuser — la technocratie se suffit", eff:{relations_usa:-10, factions_revolutionaries:15, legitimacy:5}, log:"L'Iran decline. La technocratie n'a pas besoin de Washington."}
      ]
    },
    {
      id:'techno_irgc_tensions', icon:'⚔️',
      title:"L'IRGC FACE A LA TECHNOCRATIE",
      subtitle:"Un putsch techno est possible",
      condition: ()=> G.path==='techno' && G.turn > 6,
      body:"Les IRGC voient leurs entreprises perdre des marches face aux startups civiles. Des generaux ont menace de 'proteger la Revolution'.",
      choices:[
        {text:"Creer l'IRGC Tech — integrer les generaux", eff:{military:20, stability:15, factions_revolutionaries:10, economy:-10}, log:"L'IRGC Tech est cree."},
        {text:"Purger les generaux recalcitrants", eff:{military:-10, stability:-15, factions_revolutionaries:-30, legitimacy:-15}, log:"La purge est risquee."},
        {text:"Concession — maintenir les monopoles IRGC", eff:{stability:10, military:5, economy:-15, factions_revolutionaries:20}, log:"Les IRGC gardent leurs monopoles."}
      ]
    },
    {
      id:'techno_brain_gain', icon:'✈️',
      title:'LE RETOUR DE LA DIASPORA',
      subtitle:"La fuite des cerveaux s'inverse",
      condition: ()=> G.path==='techno' && G.completedFocuses.includes('techno_silicon_persia'),
      body:"500 000 ingenieurs et scientifiques iraniens rentrent au pays attires par les salaires et opportunites. Silicon Persia devient reelle.",
      choices:[
        {text:"Programme de retour premium", eff:{economy:25, unemployment:-10, stability:10, popularity:15}, log:"Le retour de la diaspora transforme l'economie.", type:'pos'},
        {text:"Accueil selectif — STEM uniquement", eff:{economy:15, stability:5, popularity:5}, log:"Un retour gere et oriente."}
      ]
    },
    {
      id:'techno_water_ai', icon:'💧',
      title:"CRISE DE L'EAU — SOLUTION IA",
      subtitle:"Une solution iranienne a un probleme iranien",
      condition: ()=> G.path==='techno' && G.completedFocuses.includes('techno_ai_state'),
      body:"La secheresse frappe encore. Mais un reseau de capteurs IA gere l'irrigation et la desalinisation avec une efficacite sans precedent.",
      choices:[
        {text:"Deploiement national — plan eau IA", eff:{stability:20, popularity:20, economy:10}, log:"Le reseau Eau-IA est deploye.", type:'pos'},
        {text:"Exporter la technologie", eff:{economy:15, relations_europe:10, relations_china:10}, log:"L'Iran exporte sa solution."}
      ]
    },
  ],

};

function checkPathExclusiveEvents(){
  if(!G.path) return;
  if(!G.seenCrises) G.seenCrises = {};
  if(G.lastPathEventTurn && G.turn - G.lastPathEventTurn < 6) return;
  if(Math.random() > 0.25) return; // 25% chance per turn

  const events = PATH_EVENTS[G.path] || [];
  const eligible = events.filter(e => {
    if(G.seenCrises[e.id] && G.turn - G.seenCrises[e.id] < 20) return false;
    return !e.condition || e.condition();
  });
  if(!eligible.length) return;

  const ev = eligible[Math.floor(Math.random()*eligible.length)];
  G.lastPathEventTurn = G.turn;
  G.seenCrises[ev.id] = G.turn;

  showEventPopup({
    id:'path_ev_'+ev.id, icon:ev.icon, title:ev.title, subtitle:ev.subtitle, body:ev.body,
    choices: ev.choices.map(c => ({text:c.text, eff:c.eff, log:c.log, type:c.type}))
  });
}


function renderPathInfoBar(){
  const tab = document.getElementById('tab-focus');
  if(!tab || !G.path) return;
  let bar = document.getElementById('path-info-bar');
  if(!bar){
    bar = document.createElement('div');
    bar.id = 'path-info-bar';
    tab.insertBefore(bar, tab.firstChild);
  }

  const pathData = {
    aya:     { label:'☪ THÉOCRATIE', bonuses:['Militaire +1/tour','Révolutionnaires renforcés','Religiosité montante'], malus:['USA/Europe dérivent −','Pression nucléaire +0.5/tour','Économie sensible aux sanctions'] },
    paydari: { label:'⚡ RÉSISTANCE DURE', bonuses:['Militaire +1/2 tours','Stabilité par répression','Sanctions moins efficaces','Russie se rapproche'], malus:['Popularité −1/3 tours','Pression nucléaire +1/tour','Europe/USA dérivent −−'] },
    shah:    { label:'👑 MONARCHIE', bonuses:['Économie +1/3 tours','USA/Israël/Europe dérivent +','Pas de sanctions','Pression nucléaire −0.5/tour'], malus:['Religiosité baisse',"Clergé s'oppose (révolte si relig<25)",'Révolutionnaires hostiles'] },
    dem:     { label:'🗳 DÉMOCRATIE', bonuses:['PP +2/tour','Popularité monte si légitimité>50','USA/Europe +2/3 tours','Pression nucléaire −1/tour','Sanctions levées'], malus:['Militaire baisse lentement','Instabilité politique fréquente'] },
    rep:     { label:'🏛 NOUVELLE RÉPUBLIQUE', bonuses:['Économie +1/2 tours','PP +2/tour','USA/Europe +2/2 tours','Pression nucléaire −2/tour','Sanctions levées'], malus:['Légitimité fragile','Risque coup si stabilité<35'] },
    soc:     { label:'✊ SOCIALISME', bonuses:['Russie/Chine se rapprochent','Économie forte si popularité>50'], malus:['Économie fragile si pop<40','USA hostile','Pression nucléaire +0.5/tour'] },
    com:     { label:'☭ COMMUNISME', bonuses:['Militaire +1/2 tours','Russie/Chine +2/2 tours'], malus:['Économie −1/4 tours','USA très hostile (−2/3 tours)','Pression nucléaire +1/tour'] },
  };

  const d = pathData[G.path];
  if(!d){ bar.style.display='none'; return; }
  bar.style.display='flex';
  // Compact: path name + toggle button to show/hide bonuses
  const bonusHtml = d.bonuses.map(b=>`<span class="pib-bonus">▲ ${b}</span>`).join('')
    + d.malus.map(m=>`<span class="pib-malus">▼ ${m}</span>`).join('');
  bar.innerHTML = `<span class="pib-label">${d.label}</span>`
    + `<button class="pib-toggle" onclick="this.parentElement.classList.toggle('pib-expanded')" style="background:none;border:1px solid rgba(201,168,76,0.3);color:var(--gold);font-size:9px;padding:1px 5px;cursor:pointer;border-radius:2px;flex-shrink:0">▼ Effets</button>`
    + `<span class="pib-details" style="display:none">${bonusHtml}</span>`;
  // Toggle display of details
  bar.querySelector('.pib-toggle').onclick = function(){
    const det = bar.querySelector('.pib-details');
    const expanded = det.style.display !== 'none';
    det.style.display = expanded ? 'none' : 'flex';
    det.style.flexWrap = 'wrap';
    det.style.gap = '6px';
    this.textContent = expanded ? '▼ Effets' : '▲ Masquer';
  };
}


// ============================================================
// 2023 PRESET — Choix de bifurcation
// ============================================================
function show2023PathChoice(){
  const ov = document.getElementById('popup-overlay');
  const box = document.createElement('div');
  box.className = 'popup-box';
  box.innerHTML =
    '<div style="height:3px;background:linear-gradient(90deg,#c9a84c,#8a7a5a,#c9a84c)"></div>'+
    '<div class="popup-header">'+
      '<div class="popup-icon" style="font-size:28px">&#127470;&#127479;</div>'+
      '<div>'+
        '<div class="popup-title">LE CARREFOUR DE 2023</div>'+
        '<div class="popup-subtitle">Iran — Janvier 2023</div>'+
      '</div>'+
    '</div>'+
    '<div class="popup-body" style="font-size:12px;line-height:1.7;color:#9a8a6a">'+
      "La Republique Islamique a 44 ans. Programme nucleaire avance (85%), sanctions, manifestations Mahsa Amini. "+
      "<strong style=\"color:#c9a84c\">Quelle direction donner a l'Iran ?</strong> Les focuses Aya precedents sont acquis."+
    '</div>'+
    '<div class="popup-choices" id="path-choice-2023"></div>';
  ov.innerHTML = '';
  ov.appendChild(box);
  ov.classList.remove('hidden');

  const cont = document.getElementById('path-choice-2023');
  const opts = [
    {
      path:'aya', icon:'&#9775;', label:'Continuer la Republique Islamique',
      desc:"Consolider la theocratie. Axe de resistance, negocier sur le nucleaire en position de force.",
      leader:'khamenei', col:'#c9a84c',
      adj:()=>{ addLog('La Republique Islamique continue. Khamenei en tete.','info'); }
    },
    {
      path:'paydari', icon:'&#9889;', label:'Virage Paydari — Resistance absolue',
      desc:"Rompre tout compromis. Accelerer le nucleaire, ecraser l'opposition, renforcer les Gardiens.",
      leader:'raisi', col:'#e67e22',
      adj:()=>{
        G.nuclear.international_pressure=clamp(G.nuclear.international_pressure+10);
        G.factions.revolutionaries=clamp(G.factions.revolutionaries+15);
        G.popularity=clamp(G.popularity-8);
        addLog('Raisi durcit le regime. Resistance totale.','warn');
      }
    },
    {
      path:'dem', icon:'&#128499;', label:'Reforme democratique',
      desc:"Les manifestations ont tout change. Reformes constitutionnelles, presse libre, dialogue national.",
      leader:'pezeshkian', col:'#52b788',
      adj:()=>{
        G.nuclear.sanctions=false;
        G.nuclear.international_pressure=clamp(G.nuclear.international_pressure-20);
        G.relations.usa=clamp(G.relations.usa+25,-100,100);
        G.relations.europe=clamp(G.relations.europe+30,-100,100);
        G.popularity=clamp(G.popularity+15);
        addLog('Transition democratique engagee. USA et Europe reagissent.','success');
      }
    },
    {
      path:'shah', icon:'&#128081;', label:'Contre-revolution monarchique',
      desc:"La Republique a echoue. Des generaux contactent la diaspora Pahlavi. Reza Pahlavi rentre d'exil.",
      leader:'pahlaviReza', col:'#9b59b6',
      adj:()=>{
        G.nuclear.sanctions=false;
        G.factions.royalists=clamp((G.factions.royalists||20)+30);
        G.factions.revolutionaries=clamp(G.factions.revolutionaries-20);
        G.stability=clamp(G.stability-15);
        G.relations.usa=clamp(G.relations.usa+40,-100,100);
        addLog('La contre-revolution commence. Instabilite maximale.','danger');
      }
    },
  ];

  opts.forEach(function(opt){
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.style.cssText = 'border-left:3px solid '+opt.col;
    const ldrImg = LEADER_IMAGES[opt.leader];
    const imgHtml = ldrImg ? '<img src="'+ldrImg+'" style="width:28px;height:28px;object-fit:cover;border-radius:2px;float:right;margin-left:8px">' : '';
    btn.innerHTML =
      '<span class="choice-num">'+opt.icon+'</span>'+
      '<div class="choice-text">'+imgHtml+
        '<strong style="color:'+opt.col+'">'+opt.label+'</strong>'+
        '<div style="font-size:11px;color:#7a6a52;margin-top:2px">'+opt.desc+'</div>'+
      '</div>';
    btn.addEventListener('click', function(){
      G.path = opt.path;
      if(LEADERS[opt.leader]) G.currentLeader = LEADERS[opt.leader];
      G.seenLeaderDeath = false;
      opt.adj();
      closePopup();
      try{ if(Music && Music.trackForPath) Music.play(Music.trackForPath(G.path)); }catch(e){}
      renderAll();
    });
    cont.appendChild(btn);
  });
}


// ============================================================
// GOUVERNEMENT DE TRANSITION — Popup de succession finale
// Proposés selon le path de départ
// ============================================================
function showTransitionSuccessorPopup(){
  const ov = document.getElementById('popup-overlay');
  const box = document.createElement('div');
  box.className = 'popup-box';

  // Title header
  box.innerHTML =
    '<div style="height:3px;background:linear-gradient(90deg,#c9a84c,#52b788,#c9a84c)"></div>'+
    '<div class="popup-header">'+
      '<div class="popup-icon" style="font-size:28px">🗳️</div>'+
      '<div>'+
        '<div class="popup-title">COMBLER LE VIDE</div>'+
        '<div class="popup-subtitle">La transition a préparé le terrain — choisissez le successeur</div>'+
      '</div>'+
    '</div>'+
    '<div class="popup-body" style="font-size:12px;line-height:1.6;color:#9a8a6a">'+
      "Le Gouvernement de Transition a rempli sa mission. Dialogue national accompli. "+
      "Il est temps de designer un dirigeant legitime qui incarnera la prochaine etape."+
    '</div>'+
    '<div class="popup-choices" id="trans-succ-choices"></div>';

  ov.innerHTML = '';
  ov.appendChild(box);
  ov.classList.remove('hidden');

  const cont = document.getElementById('trans-succ-choices');

  // Per-path successor lists with context
  const succByPath = {
    aya: [
      { id:'larijani',    label:"Ali Larijani — Le Pragmatique",          desc:"Institutionnaliste eprouve. Maintient la RI sans extremisme. Orthodoxie avec nuance.", col:'#c9a84c' },
      { id:'jalili',      label:"Said Jalili — Le Faucon",                desc:"Dur sur le nucleaire et la resistance. Rejet de tout compromis occidental.", col:'#e67e22' },
      { id:'pezeshkian',  label:"Masoud Pezeshkian — L'Ouverture",        desc:"Modere. Engager des reformes tout en maintenant les fondements islamiques.", col:'#52b788' },
      { id:'mojtaba',     label:"Mojtaba Khamenei — La Continuite",       desc:"Le fils du Guide. Continuite dynastique si le focus de succession a ete accompli.", col:'#9b59b6' },
    ],
    paydari: [
      { id:'jalili',      label:"Said Jalili — La Resistance Totale",     desc:"Le candidat naturel du Front Paydari. Durete ideologique maximale.", col:'#e67e22' },
      { id:'mesbahYazdi', label:"Mesbah Yazdi — Le Theologien du Feu",    desc:"Radicalisme religieux absolu. Purge des moderes, acceleration nucleaire.", col:'#c0392b' },
      { id:'larijani',    label:"Ali Larijani — Le Pragmatique Dur",      desc:"Plus modere que Jalili mais dans la ligne Paydari. Stabilite institutionnelle.", col:'#c9a84c' },
    ],
    shah: [
      { id:'pahlaviReza', label:"Reza Pahlavi II — Le Shah Restaure",     desc:"La transition monarchique aboutit. Reza Pahlavi rentre en triomphe.", col:'#9b59b6' },
      { id:'imanPahlavi', label:"Iman Pahlavi — La Princesse du Peuple",  desc:"Si Reza Pahlavi abdique. Successeure liberale et moderne.", col:'#c9a84c' },
      { id:'roozbeh',     label:"Dariush Homayoun — Le Premier Ministre", desc:"Figure technocratique monarchiste. Gouvernement constitutionnel solide.", col:'#3498db' },
    ],
    dem: [
      { id:'mousavi',     label:"Mir-Hossein Moussavi — Le Reformateur",  desc:"L'homme du Mouvement Vert sort de prison. Figure de la resistance democratique.", col:'#52b788' },
      { id:'sotoudeh',    label:"Nasrin Sotoudeh — La Justice",           desc:"Avocate emblematique des droits humains. Presidente de rupture totale.", col:'#3498db' },
      { id:'khatami',     label:"Mohammad Khatami — Le Revenant",         desc:"L'ancien president reformiste reprend du service sous une nouvelle legitimite.", col:'#52b788' },
      { id:'pezeshkian',  label:"Masoud Pezeshkian — La Continuite douce",desc:"Transition en douceur vers la democratie, garde les institutions.", col:'#c9a84c' },
    ],
    rep: [
      { id:'repLeader2',  label:"Ahmad Sadeghi — La Nouvelle Republique", desc:"Architecte de la IIe Republique. Rupture constitutionnelle totale.", col:'#52b788' },
      { id:'esmaeilion',  label:"Hamed Esmaeilion — Le Retour d'Exil",    desc:"Leader de la diaspora rentre au pays apres la transition.", col:'#3498db' },
      { id:'alinejad',    label:"Masih Alinejad — La Revolution Femme",   desc:"Figure du mouvement Femme Vie Liberte. Presidence symbolique forte.", col:'#e91e8c' },
    ],
    soc: [
      { id:'madani',      label:"Saeed Madani — Le Syndicaliste",         desc:"Leader des travailleurs. Transition vers une economie autogerie.", col:'#e74c3c' },
      { id:'socLeader',   label:"Dr. Ali Shariati — Le Theoricien",       desc:"Islam de gauche. Revolution sociale dans le cadre d'un islam progressiste.", col:'#e67e22' },
      { id:'fadaiyan',    label:"Ashraf Dehghani — La Guerrillera",       desc:"Marxiste revolutionnaire. Ligne dure, rupture avec tout compromis.", col:'#c0392b' },
    ],
    com: [
      { id:'omidvar',     label:"Mohammad Omidvar — Le Parti",            desc:"Secretaire general du Tudeh. Transition vers le socialisme d'Etat.", col:'#c0392b' },
      { id:'nooriala',    label:"Ali-Asghar Haj Seyyed Javadi — L'Humaniste", desc:"Communisme a visage humain. Rupture avec l'autoritarisme.", col:'#e74c3c' },
      { id:'fadaiyan',    label:"Ashraf Dehghani — La Revolution Armee",  desc:"Guerilla devient etat. Pouvoir populaire radical.", col:'#922b21' },
    ],
  };

  const path = G.path || 'aya';
  const opts = succByPath[path] || succByPath.aya;

  // Filter out dead leaders
  const available = opts.filter(o => LEADERS[o.id] && isLeaderAlive(o.id));
  const toShow = available.length > 0 ? available : opts; // fallback show all even if "dead"

  toShow.forEach(opt => {
    const ldr = LEADERS[opt.id];
    if(!ldr) return;

    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.style.borderLeftColor = opt.col;

    const imgEl = LEADER_IMAGES[opt.id]
      ? '<img src="'+LEADER_IMAGES[opt.id]+'" style="width:36px;height:36px;object-fit:cover;border-radius:50%;float:right;margin-left:10px;border:2px solid '+opt.col+'">'
      : '<span style="font-size:22px;float:right;margin-left:8px">'+ldr.portrait+'</span>';

    btn.innerHTML =
      '<span class="choice-num">→</span>'+
      '<div class="choice-text">'+imgEl+
        '<strong style="color:'+opt.col+'">'+opt.label+'</strong>'+
        '<div style="font-size:11px;color:#7a6a52;margin-top:3px;clear:none">'+opt.desc+'</div>'+
        '<div class="choice-effects"><span class="effect-pos">Succession légitime · Transition accomplie</span></div>'+
      '</div>';

    btn.addEventListener('click', ()=>{
      const old = G.currentLeader ? G.currentLeader.name : 'le gouvernement de transition';
      G.currentLeader = ldr;
      G.seenLeaderDeath = false;
      G.seenLeaderPathMismatch = false;
      // Small legitimacy boost for successful transition
      G.legitimacy = clamp(G.legitimacy + 20);
      G.stability = clamp(G.stability + 15);
      G.popularity = clamp(G.popularity + 10);
      addLog('🏛 Fin de la transition. '+ldr.name+' prend les renes. Nouvelle ere.', 'success');
      // Log path-specific flavor
      const flavorLog = {
        aya: '☪ La Republique Islamique retrouve un Guide legitime.',
        paydari: '⚡ Le Front Paydari consolide son controle ideologique.',
        shah: '👑 La Monarchie Restauree entre dans sa phase de consolidation.',
        dem: '🗳 La Republique Democratique institutionnalisee sous direction elue.',
        rep: '🏗 La Nouvelle Republique pose ses fondations constitutionnelles.',
        soc: '✊ La Republique Sociale engage ses premieres reformes structurelles.',
        com: '⭐ La Republique Populaire entre dans sa phase revolutionnaire.',
      };
      if(flavorLog[G.path]) addLog(flavorLog[G.path], 'info');
      closePopup();
      renderAll();
    });

    cont.appendChild(btn);
  });

  // Always offer custom leader creation
  const btnCustom = document.createElement('button');
  btnCustom.className = 'choice-btn';
  btnCustom.style.borderLeftColor = 'rgba(201,168,76,0.4)';
  btnCustom.innerHTML =
    '<span class="choice-num">✦</span>'+
    '<div class="choice-text" style="color:#c9a84c">'+
      'Faire émerger un nouveau leader personnalisé'+
      '<div style="font-size:11px;color:#7a6a52;margin-top:2px">Créez votre propre dirigeant — nom, idéologie, traits uniques</div>'+
    '</div>';
  btnCustom.addEventListener('click', ()=>{ closePopup(); showCustomLeaderCreator(); });
  cont.appendChild(btnCustom);
}


function checkGameOver(){
  if(G.stability<=0) return triggerGameOver('L\'Iran a sombré dans l\'anarchie totale. Sans stabilité, aucun gouvernement ne peut subsister.');
  if(G.economy<=0) return triggerGameOver('L\'effondrement économique a emporté le régime. Quand les gens ne peuvent plus nourrir leurs enfants, aucune idéologie ne suffit.');
  if(G.legitimacy<=0) return triggerGameOver('Le gouvernement a perdu toute légitimité. Personne ne reconnaît plus votre autorité, ni le peuple ni la communauté internationale.');
}

function triggerGameOver(reason){
  document.getElementById('go-reason-text').textContent=reason;
  document.getElementById('gameover-screen').classList.remove('hidden');
}

function triggerVictory(path){
  try{ SFX.victory(); Music.stop(); }catch(e){}
  const summaries={
    shah:{name:'Le Retour du Shah',txt:'Sous votre guidance, l\'Iran a restauré la monarchie constitutionnelle. Reza Pahlavi II règne sur un Iran modernisé, allié de l\'Occident. L\'histoire a pris un autre tournant.',icon:'👑'},
    aya:{name:'L\'Hégémonie Théocratique',txt:'La République Islamique a atteint sa pleine puissance. De Bagdad à Beyrouth, l\'influence iranienne est totale. Le programme nucléaire est une réalité.',icon:'☪️'},
    rep:{name:"La République Prospère",txt:"L'Iran démocratique est allié des USA et d'Israël. Observateur OTAN, hub technologique du Moyen-Orient — le rêve de Mossadegh est devenu réalité.",icon:"🏛"},
    _old_rep:{name:'La Nouvelle République',txt:'L\'Iran est devenu une démocratie stable et prospère. Le rêve de Mossadegh s\'est enfin réalisé. Un modèle pour le Moyen-Orient.',icon:'🏛'},
    com:{name:'La Révolution Socialiste',txt:'Le prolétariat a pris le pouvoir. L\'Iran socialiste nationalise ses ressources et brise les chaînes de l\'impérialisme. La République Populaire Persane dure.',icon:'☭'},
    soc:{name:'L\'Iran Social-Démocrate',txt:'Une troisième voie unique : Islam, démocratie et État-providence. L\'Iran socialiste-islamique inspire le monde du Sud. Stable, prospère, souverain.',icon:'✊'},
    empire:{name:"L'Empire de Pars — Shahanshah",txt:"De Persépolis à Kaboul, de Bagdad au Caucase — l'Empire de Pars règne sur le monde perse réunifié. 2 500 ans d'histoire justifiés. Cyrus, Darius, Xerxès regardent avec satisfaction.",icon:'👑'},
  };
  // War victory override
  if(path==='israel_war_victory'){
    const vscreen=document.getElementById('victory-screen');
    document.getElementById('v-path-name').textContent='Victoire contre Israël';
    document.getElementById('v-summary-text').textContent="Dans un exploit militaire jugé impossible par tous les analystes, les forces iraniennes ont infligé des pertes insoutenables à Tsahal. Israël a demandé un cessez-le-feu. L'Iran sort de la guerre comme puissance régionale incontestée. L'histoire vient de basculer.";
    const vicon = vscreen.querySelector('.v-icon');
    if(vicon) vicon.textContent='⚡';
    vscreen.classList.remove('hidden');
    addLog('🏆 VICTOIRE MILITAIRE SUR ISRAËL — Fait sans précédent dans l\'histoire moderne.','success');
    return;
  }
  const s=summaries[path]||summaries.aya;
  document.getElementById('v-path-name').textContent=s.name;
  document.getElementById('v-summary-text').textContent=s.txt;
  const vscreen=document.getElementById('victory-screen');
  // Add year info
  const yearEl=vscreen.querySelector('.v-year');
  if(!yearEl){
    const yr=document.createElement('div');
    yr.className='v-year';
    yr.style.cssText='font-family:Cinzel,serif;font-size:14px;color:#c9a84c;margin-bottom:8px;letter-spacing:2px';
    yr.textContent=MONTHS_FR[G.month-1]+' '+G.year+' — Tour '+G.turn;
    vscreen.querySelector('.v-title').after(yr);
  }
  // ── Build end-of-game stats panel ──────────────────────
  const statsContainer = document.getElementById('v-stats-container') || (() => {
    const sc = document.createElement('div');
    sc.id = 'v-stats-container';
    sc.style.cssText = 'margin:18px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:left';
    vscreen.querySelector('.victory-content').appendChild(sc);
    return sc;
  })();

  const stats = [
    { label:'Durée du règne', value: MONTHS_FR[G.month-1]+' '+G.year+' — Tour '+G.turn },
    { label:'Économie finale', value: G.economy+'/100' + (G.economy>70?' 🟢':G.economy>40?' 🟡':' 🔴') },
    { label:'Popularité', value: G.popularity+'/100' + (G.popularity>70?' 🟢':G.popularity>40?' 🟡':' 🔴') },
    { label:'Légitimité', value: G.legitimacy+'/100' },
    { label:'Stabilité', value: G.stability+'/100' },
    { label:'Force militaire', value: G.military+'/100' },
    { label:'Focuses accomplis', value: G.completedFocuses.length+' focuses' },
    { label:'Leaders', value: (G.leaderStartYear ? Object.keys(G.leaderStartYear).length : 1)+' dirigeant(s)' },
    { label:'Sanctions vécues', value: G.sanctionTurns > 0 ? G.sanctionTurns+' mois' : 'Aucune' },
    { label:'Relations USA', value: (G.relations.usa > 0 ? '+' : '')+G.relations.usa },
    { label:'Russsie', value: (G.relations.russia > 0 ? '+' : '')+G.relations.russia },
    { label:'Chine', value: (G.relations.china > 0 ? '+' : '')+G.relations.china },
    { label:'Programme nucléaire', value: G.nuclear.warheads > 0 ? G.nuclear.warheads+' ogive(s) 💣' : (G.nuclear.program > 60 ? 'Avancé ☢️' : 'Limité') },
    { label:'Inflation finale', value: (G.inflation||20)+'%' + ((G.inflation||20)>60?' 🔴':(G.inflation||20)>35?' 🟡':' 🟢') },
    { label:'Chômage', value: (G.unemployment||20)+'%' },
    { label:'Guerres menées', value: [(G.warWithIsrael?'Israël':''), (G.warWithUSA?'USA':''), (G.postUSAIntervention?'Post-USA':'')].filter(Boolean).join(', ') || 'Aucune' },
  ];

  statsContainer.innerHTML = stats.map(s =>
    `<div style="background:rgba(255,255,255,0.03);border:1px solid rgba(201,168,76,0.15);border-radius:2px;padding:8px 10px">
      <div style="font-size:10px;color:rgba(201,168,76,0.6);letter-spacing:1px;margin-bottom:3px;text-transform:uppercase">${s.label}</div>
      <div style="font-size:13px;color:#e8e0d0;font-family:Cinzel,serif">${s.value}</div>
    </div>`
  ).join('');

  // Add save/share button
  const existingShare = document.getElementById('v-share-btn');
  if(!existingShare){
    const shareBtn = document.createElement('button');
    shareBtn.id = 'v-share-btn';
    shareBtn.style.cssText = 'margin-top:14px;background:rgba(201,168,76,0.1);border:1px solid rgba(201,168,76,0.4);color:#c9a84c;font-family:Cinzel,serif;font-size:11px;letter-spacing:1.5px;padding:8px 20px;cursor:pointer;border-radius:2px';
    shareBtn.textContent = '📋 COPIER LES STATS';
    shareBtn.addEventListener('click', ()=>{
      const txt = stats.map(s=>s.label+': '+s.value).join('\n');
      navigator.clipboard.writeText('IRAN — Destin d\'une Nation\n'+s.name+'\n\n'+txt).then(()=>{
        shareBtn.textContent='✓ COPIÉ !'; setTimeout(()=>shareBtn.textContent='📋 COPIER LES STATS',2000);
      }).catch(()=>{ shareBtn.textContent='CTRL+C pour copier'; });
    });
    vscreen.querySelector('.victory-content').appendChild(shareBtn);
  }

  vscreen.classList.remove('hidden');
}


// ============================================================
// WAR SCREEN
// ============================================================
function showWarScreen(enemy){
  const configs={
    israel:{
      icon:'💥', title:'GUERRE AVEC ISRAËL',
      subtitle:'Missiles sur Tel Aviv — Drones sur Téhéran',
      body:"Les forces israéliennes ont lancé une frappe massive sur les installations militaires iraniennes. En représailles, l'Iran tire des centaines de drones et missiles. Le Golfe s'embrase. Les superpuissances choisissent leur camp.",
      stats:[
        {label:'Pertes iraniennes',val:'Estimées à 2,000+'},
        {label:'Installations détruites',val:Math.floor(Math.random()*5+2)+' sites'},
        {label:'Durée estimée',val:'3-12 mois'},
      ],
      choices:[
        {text:'🔥 Escalade totale — frappes massives en profondeur',eff:{military:-8,stability:-15,economy:-12,relations_usa:-25,nuclear_pressure:20,popularity:15},log:"Iran choisit l'escalade totale. Tous les sites israéliens sont ciblés.",fn:()=>{ if(G.israelWar) G.israelWar.iransStrategy='escalate'; }},
        {text:'⚔️ Guerre conventionnelle — objectifs militaires ciblés',eff:{military:-4,stability:-8,economy:-6,relations_usa:-10,nuclear_pressure:8},log:"Guerre conventionnelle. Iran vise les bases, pas les civils.",fn:()=>{ if(G.israelWar) G.israelWar.iransStrategy='conventional'; }},
        {text:"🕊️ Demander immédiatement un cessez-le-feu",eff:{legitimacy:-8,relations_usa:8,stability:5,nuclear_pressure:-8},log:"Iran réclame un cessez-le-feu dès le début. Position de faiblesse mais de sagesse.",fn:()=>{ if(G.israelWar) G.israelWar.iransStrategy='ceasefire'; }},
        {text:"☢️ Menacer du nucléaire dès l'ouverture",eff:{nuclear_pressure:25,relations_usa:-15,relations_europe:-12,stability:8},log:"Iran brandit la bombe nucléaire. Le monde se fige.",disabled:()=>!G.nuclear.warheads,fn:()=>{ if(G.israelWar) G.israelWar.iransStrategy='nuclear'; }},
      ]
    },
    usa:{
      icon:'🇺🇸', title:'INVASION AMÉRICAINE',
      subtitle:'Les forces US franchissent la frontière',
      body:"L'armée américaine a lancé l'opération \"Operation Persian Freedom\". Navires de guerre dans le Golfe Persique, drones au-dessus de Téhéran, forces spéciales à la frontière irakienne. L'Iran fait face à la superpuissance mondiale.",
      stats:[
        {label:'Forces US déployées',val:'120,000+ soldats'},
        {label:'Frappes aériennes',val:'300+ en 48h'},
        {label:'Soutien allié',val:'NATO + Israël'},
      ],
      choices:[
        {text:'⚔️ Résistance asymétrique — guérilla urbaine et proxies',eff:{military:-10,stability:-15,economy:-12,relations_russia:10,relations_china:5,popularity:15},log:"L'Iran choisit la guérilla. La résistance s'organise."},
        {text:'🚀 Fermer Ormuz — arme économique nucléaire',eff:{economy:10,military:-5,stability:-10,relations_europe:-20,relations_usa:-30,nuclear_pressure:15},log:"L'Iran coupe l'or noir mondial. Les prix explosent."},
        {text:'🏳️ Négocier — accepter les conditions US',eff:{legitimacy:-25,stability:10,relations_usa:20,economy:5,nuclear_pressure:-20},log:"Iran capitule. Conditions humiliantes mais survie garantie."},
        {text:"☢️ Doctrine de la terre brûlée — tout ou rien",eff:{military:-20,stability:-25,economy:-25,relations_usa:-40,nuclear_pressure:40,popularity:10},log:"Iran menace de tout détruire. Pari ultime.",disabled:()=>G.military<40},
      ]
    },
  };
  const cfg=configs[enemy]||configs.israel;
  const ov=document.getElementById('war-overlay');
  document.getElementById('war-icon').textContent=cfg.icon;
  document.getElementById('war-title').textContent=cfg.title;
  document.getElementById('war-subtitle').textContent=cfg.subtitle;
  document.getElementById('war-body').textContent=cfg.body;
  
  const statsEl=document.getElementById('war-stats');
  statsEl.innerHTML=cfg.stats.map(s=>
    '<div style="background:rgba(231,76,60,0.15);padding:10px;border:1px solid rgba(231,76,60,0.3)">'+
    '<div style="font-size:10px;color:#7a6a52;letter-spacing:1px">'+s.label+'</div>'+
    '<div style="font-size:14px;color:#e74c3c;margin-top:4px">'+s.val+'</div>'+
    '</div>'
  ).join('');

  const choicesEl=document.getElementById('war-choices');
  choicesEl.innerHTML='';
  cfg.choices.forEach(ch=>{
    const btn=document.createElement('button');
    const isDisabled=ch.disabled && ch.disabled();
    btn.style.cssText='font-family:Georgia,serif;font-size:13px;padding:12px 16px;background:rgba(231,76,60,0.15);border:1px solid rgba(231,76,60,0.4);color:#d4c5a9;cursor:'+(isDisabled?'not-allowed':'pointer')+';text-align:left;transition:all 0.2s;opacity:'+(isDisabled?'0.4':'1');
    btn.textContent=ch.text+(isDisabled?' [Indisponible]':'');
    if(!isDisabled){
      btn.addEventListener('mouseover',()=>btn.style.background='rgba(231,76,60,0.3)');
      btn.addEventListener('mouseout',()=>btn.style.background='rgba(231,76,60,0.15)');
      btn.addEventListener('click',()=>{
        // Apply effects
        Object.entries(ch.eff).forEach(([k,v])=>{
          if(k.startsWith('relations_')) G.relations[k.replace('relations_','')]=clamp((G.relations[k.replace('relations_','')]||0)+v,-100,100);
          else if(k==='nuclear_pressure') G.nuclear.international_pressure=clamp(G.nuclear.international_pressure+v);
          else if(k in G) G[k]=clamp(G[k]+v);
        });
        if(ch.fn) ch.fn(); // strategy setter
        addLog('⚔️ Décision de guerre : '+ch.log,'danger');
        ov.classList.add('hidden');
        renderAll();
      });
    }
    choicesEl.appendChild(btn);
  });
  ov.classList.remove('hidden');
}

// ============================================================
// NAVIGATION
// ============================================================

// ============================================================
// ÉCRANS NARRATIFS DE FIN D'ARBRE — cinématique immersive
// ============================================================
function showEndgameNarrativeScreen(focusId, path){
  queuePopup(()=>_renderEndgameNarrative(focusId, path));
}
function _renderEndgameNarrative(focusId, path){
  const yr  = G.year;
  const ldr = G.currentLeader ? G.currentLeader.name : 'Le dirigeant';

  const screens = {
    aya: {
      bg: 'linear-gradient(160deg, #1a0a00 0%, #2d0d00 40%, #1a1a0a 100%)',
      accent: '#c9a84c',
      icon: '☪️',
      title: 'L\'Hégémonie Théocratique',
      year: yr,
      lines: [
        'La République Islamique a atteint le sommet de sa puissance.',
        'De Bagdad à Beyrouth, de Sanaa à Gaza — vos proxies tiennent.',
        'Le programme nucléaire est une réalité que le monde doit accepter.',
        'L\'arc chiite relie désormais l\'Iran à la Méditerranée.',
        ldr + ' est entré dans les livres d\'histoire comme le Guide Suprême qui a tenu.',
      ],
      quote: '"L\'Islam chiite rayonne. La résistance a triomphé."',
      choices: [
        { label: 'Continuer à gouverner', icon: '🕌', desc: 'Les arbres militaires et économiques restent ouverts.', action: ()=>{ addLog('Le Guide consolide la suprématie théocratique.','success'); closePopup(); renderAll(); } },
        { label: 'Proclamer la Victoire', icon: '🎖️', desc: 'Écran de fin — la théocratie a triomphé.', action: ()=>{ closePopup(); setTimeout(()=>triggerVictory('aya'),400); } }
      ]
    },
    victory_aya: {
      bg: 'linear-gradient(160deg, #1a0a00 0%, #2d0d00 40%, #1a1a0a 100%)',
      accent: '#c9a84c',
      icon: '☪️',
      title: 'Suprématie Absolue — La Théocratie Éternelle',
      year: yr,
      lines: [
        'Tout a été accompli. L\'Iran domine.',
        'La Force Qods coordonne 300 000 combattants en sept pays.',
        'L\'ogive nucléaire est enterrée à 80 mètres sous le désert de Lout.',
        'Les sanctions ? L\'économie de résistance les a absorbées.',
        'Les générations futures se souviendront de ' + yr + ' comme l\'an de la victoire.',
      ],
      quote: '"La mort à l\'Amérique est désormais un fait géopolitique, pas un slogan."',
      choices: [
        { label: 'Continuer à gouverner', icon: '🕌', desc: 'La partie continue — explorez toutes les branches.', action: ()=>{ addLog('La Théocratie dure. Le jeu continue.','success'); closePopup(); renderAll(); } },
        { label: 'Victoire Suprême', icon: '🏆', desc: 'Fin de partie — victoire absolue de la République Islamique.', action: ()=>{ closePopup(); setTimeout(()=>triggerVictory('aya'),400); } }
      ]
    },
    shah: {
      bg: 'linear-gradient(160deg, #0a0010 0%, #1a0030 40%, #0a0818 100%)',
      accent: '#d4af37',
      icon: '👑',
      title: 'Le Shah est de Retour',
      year: yr,
      lines: [
        'Reza Pahlavi II pose le pied sur le tarmac de Mehrabad.',
        'La foule — des milliers, peut-être des millions — hurle son nom.',
        '44 ans d\'exil. 44 ans d\'attente. Ce moment est arrivé.',
        'Les drapeaux impériaux, cachés dans des caves depuis 1979, réapparaissent.',
        ldr + ' a rendu possible l\'impossible.',
      ],
      quote: '"L\'Iran ne meurt jamais. Il revient toujours."',
      choices: [
        { label: 'Bâtir l\'Empire', icon: '🏰', desc: 'Débloquer les focuses avancés de la monarchie.', action: ()=>{ addLog('La monarchie reprend. Le Shah gouverne.','success'); closePopup(); renderAll(); } },
        { label: 'Proclamer la Victoire', icon: '🎖️', desc: 'Fin de partie — la monarchie est restaurée.', action: ()=>{ closePopup(); setTimeout(()=>triggerVictory('shah'),400); } }
      ]
    },
    victory_shah: {
      bg: 'linear-gradient(160deg, #0a0010 0%, #1a0030 40%, #0a0818 100%)',
      accent: '#d4af37',
      icon: '🦁',
      title: 'L\'Empire de Pars — Apogée',
      year: yr,
      lines: [
        'L\'Iran impérial a restauré 2500 ans de grandeur persane.',
        'Du Golfe Persique aux steppes d\'Asie centrale — la sphère d\'influence est reconnue.',
        'Membre observateur de l\'OTAN. Allié stratégique d\'Israël. Hub technologique du Moyen-Orient.',
        'Le rêve de Mossadegh et la gloire des Achéménides — réunis dans un seul État.',
        'L\'histoire a bifurqué. L\'Iran du xxie siècle appartient à une autre trajectoire.',
      ],
      quote: '"Nous avons hérité d\'une civilisation millénaire. Nous avons su la mériter."',
      choices: [
        { label: 'Continuer à gouverner l\'Empire', icon: '👑', desc: 'La partie continue — toutes les branches disponibles.', action: ()=>{ addLog('L\'Empire de Pars rayonne.','success'); closePopup(); renderAll(); } },
        { label: 'Victoire Impériale Absolue', icon: '🏆', desc: 'Fin de partie — l\'Iran impérial triomphe sur l\'histoire.', action: ()=>{ closePopup(); setTimeout(()=>triggerVictory('shah'),400); } }
      ]
    },
    victory_rep: {
      bg: 'linear-gradient(160deg, #001a0a 0%, #003020 40%, #001810 100%)',
      accent: '#52b788',
      icon: '🏛️',
      title: 'La République Démocratique Iranienne',
      year: yr,
      lines: [
        'Pour la première fois en 2500 ans d\'histoire iranienne : une démocratie stable.',
        'Les élections de ' + yr + ' ont été validées par 112 observateurs internationaux.',
        'L\'Iran est allié des États-Unis. Partenaire d\'Israël. Associé de l\'OTAN.',
        'Les sanctions sont un souvenir. Le PIB a doublé en six ans.',
        'La jeunesse iranienne regarde vers l\'avenir, pas vers les mosquées.',
      ],
      quote: '"Mossadegh avait raison. Ça a juste pris 70 ans de plus."',
      choices: [
        { label: 'Consolider la démocratie', icon: '🗳️', desc: 'La partie continue.', action: ()=>{ closePopup(); addLog('La République consolide ses institutions.','success'); renderAll(); } },
        { label: 'Victoire Démocratique', icon: '🏆', desc: 'Fin de partie — la démocratie a triomphé.', action: ()=>{ closePopup(); triggerVictory('rep'); } }
      ]
    },
    victory_soc: {
      bg: 'linear-gradient(160deg, #001020 0%, #002040 40%, #001828 100%)',
      accent: '#e67e22',
      icon: '✊',
      title: 'L\'Iran Social-Démocrate',
      year: yr,
      lines: [
        'Une troisième voie unique — entre capitalisme et communisme, entre laïcité et foi.',
        'L\'Iran social-islamique est devenu un modèle pour le monde du Sud.',
        'Les ouvriers ont des droits. Les femmes ont des droits. Les minorités ont des droits.',
        'La Russie respecte. La Chine investit. L\'Europe dialogue. Les USA observent.',
        yr + ' — l\'année où l\'Iran a prouvé que l\'Islam et la démocratie sociale ne s\'excluent pas.',
      ],
      quote: '"La révolution n\'était pas une erreur. C\'est juste qu\'elle a mis du temps à trouver son chemin."',
      choices: [
        { label: 'Continuer à gouverner', icon: '✊', desc: 'La partie continue.', action: ()=>{ closePopup(); addLog('Le modèle social-démocrate s\'ancre.','success'); renderAll(); } },
        { label: 'Victoire : La Troisième Voie', icon: '🏆', desc: 'Fin de partie.', action: ()=>{ closePopup(); setTimeout(()=>triggerVictory('soc'),400); } }
      ]
    },
    victory_com: {
      bg: 'linear-gradient(160deg, #1a0000 0%, #2a0000 40%, #100000 100%)',
      accent: '#e74c3c',
      icon: '☭',
      title: 'La République Populaire de Perse',
      year: yr,
      lines: [
        'L\'impensable est accompli. L\'Iran est communiste.',
        'Le Parti Tudeh — interdit en 1953, écrasé en 1983 — gouverne Téhéran.',
        'La nationalisation est totale. Les puits de pétrole appartiennent au peuple.',
        'La Russie fournit les armes. La Chine finance les routes. Pyongyang échange ses plans.',
        'Les États-Unis ont tenté d\'intervenir. Ils ont échoué. L\'histoire avance.',
      ],
      quote: '"Le prolétariat persan s\'est levé — et il ne se recouchera pas."',
      choices: [
        { label: 'Consolider la Révolution', icon: '☭', desc: 'La partie continue.', action: ()=>{ closePopup(); addLog('La Révolution se consolide.','success'); renderAll(); } },
        { label: 'Victoire Finale du Prolétariat', icon: '🏆', desc: 'Fin de partie.', action: ()=>{ closePopup(); setTimeout(()=>triggerVictory('com'),400); } }
      ]
    },
  };

  const s = screens[path] || screens.aya;

  // Fullscreen narrative overlay
  const ov = document.getElementById('popup-overlay');
  const linesHtml = s.lines.map((l,i)=>
    '<div style="opacity:0;transform:translateY(8px);transition:all 0.5s ease '+(0.3+i*0.15)+'s;font-size:14px;line-height:1.8;color:#c8b89a;border-left:2px solid '+s.accent+';padding-left:14px;margin-bottom:10px" class="narr-line">'+l+'</div>'
  ).join('');

  ov.innerHTML = `
  <div class="popup-box" style="max-width:600px;background:${s.bg};border:1px solid ${s.accent}40">
    <div style="height:4px;background:linear-gradient(90deg,${s.accent},transparent,${s.accent})"></div>
    <div style="padding:28px 28px 0">
      <div style="text-align:center;margin-bottom:20px">
        <div style="font-size:52px;margin-bottom:8px">${s.icon}</div>
        <div style="font-family:Cinzel,Georgia,serif;font-size:18px;color:${s.accent};letter-spacing:3px;text-transform:uppercase">${s.title}</div>
        <div style="font-size:12px;color:#7a6a52;margin-top:6px;letter-spacing:2px">IRAN — ${s.year}</div>
      </div>
      <div style="margin-bottom:18px">${linesHtml}</div>
      <div style="text-align:center;font-style:italic;color:${s.accent};font-size:13px;padding:12px 16px;border:1px solid ${s.accent}30;border-radius:2px;margin-bottom:20px;opacity:0;transition:opacity 1s ease 1.2s" class="narr-quote">${s.quote}</div>
    </div>
    <div class="popup-choices" id="endgame-choice-btns" style="padding:0 20px 20px"></div>
  </div>`;

  ov.classList.remove('hidden');

  // Animate lines in
  requestAnimationFrame(()=>{
    ov.querySelectorAll('.narr-line').forEach(el=>{ el.style.opacity='1'; el.style.transform='translateY(0)'; });
    const q = ov.querySelector('.narr-quote');
    if(q) q.style.opacity='1';
  });

  const cont = document.getElementById('endgame-choice-btns');
  s.choices.forEach(ch=>{
    const btn=document.createElement('button');
    btn.className='choice-btn';
    btn.style.cssText='border-color:'+s.accent+'50';
    btn.innerHTML='<span class="choice-num" style="color:'+s.accent+'">'+(ch.icon||'→')+'</span><div class="choice-text">'+ch.label+'<div class="choice-effects"><span style="color:'+s.accent+'60">'+ch.desc+'</span></div></div>';
    btn.addEventListener('click', ch.action || (()=>closePopup()));
    cont.appendChild(btn);
  });
}

function showPathChoicePopup(focusId, path) {
  // ─── TRANSITION SUCCESSION ───────────────────────────────
  if(path === 'succession_complete'){
    setTimeout(()=> showTransitionSuccessorPopup(), 400);
    return;
  }
  // ─── ÉCRANS NARRATIFS TERMINAUX ────────────────────────────
  // Pour les fins d'arbre (victory_*), on affiche un écran cinématique
  // plein-écran avant de donner le choix continuer/victoire
  const terminalPaths = ['victory_aya','victory_shah','victory_rep','victory_soc','victory_com','aya','shah'];
  if(terminalPaths.includes(path)){
    showEndgameNarrativeScreen(focusId, path);
    return;
  }
  const configs = {
    rep: {
      icon: "🏛",
      title: "La IIe République est Proclamée !",
      subtitle: "Un moment historique pour l'Iran",
      body: "La République démocratique est fondée. Vous avez le choix : consolider la démocratie libérale et rechercher la paix avec l'Occident, ou pivoter vers la gauche socialiste.",
      choices: [
        { label: "République libérale — paix et prospérité", icon: "🤝", desc: "Normalisation avec l'Occident, économie de marché, OTAN. Accès aux focuses Rep.", action: () => { G.path='rep'; addLog("L'Iran choisit la voie républicaine libérale. Accès aux focuses Rep.", 'success'); closePopup(); renderAll(); } },
        { label: "Démocratie sociale — réformes profondes", icon: "✊", desc: "Garder la démocratie mais avec justice sociale. Accès aux focuses Soc.", action: () => { G.path='soc'; addLog("La République s'oriente vers le socialisme démocratique.",'info'); closePopup(); renderAll(); } },
        { label: "Maintenir le cap — gouverner sans choisir", icon: "⚖", desc: "Continuer sans s'engager. Flexibilité maximale.", action: () => { G.path='dem'; addLog("La République continue sans virage idéologique.",'info'); closePopup(); renderAll(); } },
        { label: "Technocratie — Iran 2050", icon: "⚙️", desc: "Confier le pouvoir aux experts. Economie +2/tour, tension sociale croissante.", action: () => { G.path='techno'; addLog("L'Iran s'engage sur la voie de la Technocratie.",'success'); try{ renderPathFlag(); }catch(e){} closePopup(); renderAll(); } },
      ]
    },
    aya: {
      icon: "☪️",
      title: "Hegemonie Theocratique Atteinte",
      subtitle: "L'Iran domine la region",
      body: "La theocratie est au sommet de sa puissance. L'arc chiite tient. La bombe est prete. Vous pouvez continuer a consolider l'empire, ou proclamer la victoire.",
      choices: [
        { label: "Continuer a gouverner la Theocratie", icon: "🕌", desc: "Poursuivre avec les arbres militaires, economiques et de guerre.", action: () => { addLog("Le Guide Sureme consolide son pouvoir absolu.", 'success'); closePopup(); renderAll(); } },
        { label: "Victoire : Suprematie Theocratique", icon: "🎖", desc: "Fin de partie — l'Islam chiite triomphe.", action: () => { closePopup(); setTimeout(() => triggerVictory('aya'), 400); } },
      ]
    },
    shah: {
      icon: "👑",
      title: "Le Shah est de Retour !",
      subtitle: "La monarchie constitutionnelle est restauree",
      body: "Reza Pahlavi II foule le sol de Teheran. La foule crie. La monarchie reprend. Vous pouvez continuer a batir l'empire ou proclamer la victoire.",
      choices: [
        { label: "Continuer a batir la monarchie", icon: "🏰", desc: "Debloquer le focus Empire Neo-Achemenide et les arbres militaires.", action: () => { addLog("La monarchie s'ancre dans les institutions. Le Shah gouverne.", 'success'); closePopup(); renderAll(); } },
        { label: "Victoire : La Monarchie Restauree", icon: "🎖", desc: "Fin de partie — l'Iran imperial revit.", action: () => { closePopup(); setTimeout(() => triggerVictory('shah'), 400); } },
      ]
    },
    victory_shah: {
      icon: "🏛",
      title: "L'Empire de Pars est Accompli !",
      subtitle: "La grandeur achéménide est restaurée",
      body: "L'Iran impérial a retrouvé sa place parmi les grandes puissances. Du Golfe Persique aux steppes d'Asie centrale, la sphère d'influence persane est reconnue. Vous pouvez continuer à gouverner ou savourer cette victoire historique.",
      choices: [
        { label: "Continuer à gouverner l'Empire", icon: "👑", desc: "Explorer les branches économiques, militaires et de guerre.", action: () => { addLog("L'Empire de Pars consolide sa grandeur.", 'success'); closePopup(); renderAll(); } },
        { label: "Victoire Impériale : L'Apogée de l'Empire", icon: "🎖", desc: "Fin de partie — l'Iran impérial triomphe sur 2500 ans d'histoire.", action: () => { closePopup(); setTimeout(() => triggerVictory('shah'), 400); } },
      ]
    },
    com: {
      icon: "☭",
      title: "Revolution Socialiste en Marche !",
      subtitle: "L'Iran tourne a gauche",
      body: "Le prolétariat avance. La revolution est en cours. Vous pouvez approfondir la voie communiste vers la Republique Populaire, ou proclamer victoire socialiste.",
      choices: [
        { label: "Approfondir — vers la Republique Populaire", icon: "✊", desc: "Debloquer les focuses communistes avances.", action: () => { G.path = 'com'; addLog("La revolution s'approfondit. Le Parti Tudeh prend le controle.", 'warn'); closePopup(); renderAll(); } },
        { label: "Victoire : La Revolution Socialiste", icon: "🎖", desc: "Fin de partie — l'Iran socialiste triomphe.", action: () => { closePopup(); setTimeout(() => triggerVictory('com'), 400); } },
      ]
    },
    final_com: {
      icon: "☭",
      title: "Republique Populaire de Perse",
      subtitle: "La revolution est consommee",
      body: "L'Iran est officiellement communiste. Vous avez accompli l'impensable. Continuer a consolider, ou proclamer la victoire ultime.",
      choices: [
        { label: "Continuer a gouverner", icon: "✊", desc: "Utiliser les arbres militaires et economiques pour survivre.", action: () => { addLog("La Republique Populaire consolide ses structures.", 'success'); closePopup(); renderAll(); } },
        { label: "Victoire : La Revolution Communiste", icon: "🎖", desc: "Fin de partie — victoire ultime du proletariat.", action: () => { closePopup(); setTimeout(() => triggerVictory('com'), 400); } },
      ]
    },
    victory_rep: {
      icon: "🏛",
      title: "La République Démocratique Iranienne",
      subtitle: "Un modèle unique pour le Moyen-Orient",
      body: "L'Iran est devenu la première démocratie libérale du Moyen-Orient. Allié des USA, partenaire d'Israël, membre associé de l'OTAN, l'Iran prospère connaît une décennie d'or.",
      choices: [
        { label: "Gouverner — consolider la démocratie", icon: "🏛", desc: "La partie continue. De nouvelles opportunités s'ouvrent.", action: ()=>{ closePopup(); addLog('La République continue. Une nouvelle ère.','success'); } },
        { label: "Déclarer la victoire démocratique", icon: "🎖", desc: "Fin de partie — l'Iran démocratique triomphe.", action: ()=>{ closePopup(); setTimeout(()=>triggerVictory('rep'), 400); } }
      ]
    },
    victory_soc: {
      icon: "✊",
      title: "L'Iran Social-Démocrate est Né !",
      subtitle: "La troisième voie entre capitalisme et communisme",
      body: "L'Iran socialiste-islamique est stable, respecté, prospère. Une synthèse unique qui inspire le monde du Sud. Vous pouvez continuer à gouverner et explorer l'arbre militaire et économique, ou savourer la victoire.",
      choices: [
        { label: "Continuer à gouverner", icon: "🏛", desc: "Explorer les branches militaires, économiques et de guerre.", action: () => { addLog("Le modèle social-démocrate iranien se consolide.", 'success'); closePopup(); renderAll(); } },
        { label: "Victoire : L'Iran Socialiste", icon: "🎖", desc: "Fin de partie — la troisième voie a triomphé.", action: () => { closePopup(); setTimeout(() => triggerVictory('soc'), 400); } },
      ]
    },
    victory_com: {
      icon: "☭",
      title: "Consolidation de la République Populaire !",
      subtitle: "Le communisme persan est une réalité durable",
      body: "La République Populaire de Perse a survécu, consolidé ses institutions, armé ses frontières, et exporté sa révolution. L'Histoire a été réécrite. Vous pouvez continuer à gouverner indéfiniment, ou proclamer la victoire finale.",
      choices: [
        { label: "Continuer à gouverner", icon: "✊", desc: "Explorer toutes les branches disponibles. La partie continue.", action: () => { addLog("La Révolution se consolide. L'Iran communiste dure.", 'success'); closePopup(); renderAll(); } },
        { label: "Victoire Finale : La Révolution Est Accomplie", icon: "🎖", desc: "Fin de partie — victoire absolue du prolétariat persan.", action: () => { closePopup(); setTimeout(() => triggerVictory('com'), 400); } },
      ]
    },
  };

  const cfg = configs[path] || configs.rep;
  const overlay = document.getElementById('popup-overlay');

  overlay.innerHTML = [
    '<div class="popup-box">',
    '<div style="height:4px;background:linear-gradient(90deg,#c9a84c,#c0392b,#c9a84c)"></div>',
    '<div class="popup-header">',
    '<div class="popup-icon">' + cfg.icon + '</div>',
    '<div>',
    '<div class="popup-title">' + cfg.title + '</div>',
    '<div class="popup-subtitle">' + cfg.subtitle + '</div>',
    '<div class="popup-date">' + MONTHS_FR[G.month-1] + ' ' + G.year + '</div>',
    '</div></div>',
    '<div class="popup-body">' + cfg.body + '</div>',
    '<div class="popup-choices" id="path-choice-btns"></div>',
    '</div>'
  ].join('');

  overlay.classList.remove('hidden');
  const container = document.getElementById('path-choice-btns');
  cfg.choices.forEach(ch => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerHTML = '<span class="choice-num">' + ch.icon + '</span><div class="choice-text">' + ch.label + '<div class="choice-effects"><span class="effect-pos">' + ch.desc + '</span></div></div>';
    btn.addEventListener('click', ch.action || ch.fn || (()=>closePopup()));
    container.appendChild(btn);
  });
}

function switchTab(tab){
  document.querySelectorAll('.tab').forEach((t,i)=>t.classList.toggle('active',['focus','diplomacy','politics','nuclear','economy'][i]===tab));
  document.querySelectorAll('.tab-content').forEach(c=>c.classList.remove('active'));
  const el=document.getElementById('tab-'+tab);
  if(el) el.classList.add('active');
  if(tab==='diplomacy'){ renderDiplomacyRelations(); renderActions(); }
  if(tab==='focus'){ renderPathInfoBar(); }
}


// ── DIFFICULTY SYSTEM ─────────────────────────────────────────────────────────
const DIFFICULTIES = {
  nowruz: {
    id: 'nowruz', name: 'Nowruz', icon: '🌸',
    statBonus:    { stability:15, legitimacy:15, popularity:15, economy:15, military:10, pp:15 },
    ppMult:       1.5,
    eventFreqMult: 0.6,
    coupMult:     0.5,
    label:        'Très Facile',
  },
  shahnameh: {
    id: 'shahnameh', name: 'Shahnameh', icon: '📜',
    statBonus:    {},
    ppMult:       1.0,
    eventFreqMult: 1.0,
    coupMult:     1.0,
    label:        'Normal',
  },
  karbala: {
    id: 'karbala', name: 'Karbala', icon: '⚔️',
    statBonus:    { stability:-10, legitimacy:-10, popularity:-8, economy:-5 },
    ppMult:       0.9,
    eventFreqMult: 1.4,
    coupMult:     1.5,
    factionVolatility: 1.5,
    label:        'Difficile',
  },
  kavir: {
    id: 'kavir', name: 'Kavir', icon: '🏜️',
    statBonus:    { stability:-15, legitimacy:-12, popularity:-10, economy:-20, military:-8 },
    ppMult:       0.75,
    eventFreqMult: 1.8,
    coupMult:     2.0,
    factionVolatility: 1.8,
    label:        'Très Difficile',
  },
  simorgh: {
    id: 'simorgh', name: 'Simorgh', icon: '🦅',
    statBonus:    { stability:-25, legitimacy:-20, popularity:-20, economy:-25, military:-15, pp:-15 },
    ppMult:       0.6,
    eventFreqMult: 2.5,
    coupMult:     3.0,
    factionVolatility: 2.5,
    permadeath:   true,
    label:        'Légendaire',
  },
};

function chooseDifficulty(scenario) {
  window._pendingScenario = scenario;
  document.getElementById('scenario-screen').classList.add('hidden');
  const screen = document.getElementById('difficulty-screen');
  screen.classList.remove('hidden');
  const scNames = { '1979':'La Révolution — 1979', '1989':"L'Après-Guerre — 1989", '2005':"L'Axe du Mal — 2005", '2023':'Le Carrefour — 2023' };
  document.getElementById('diff-scenario-label').textContent = (scNames[scenario] || scenario).toUpperCase();
}

function backToScenarios() {
  document.getElementById('difficulty-screen').classList.add('hidden');
  document.getElementById('scenario-screen').classList.remove('hidden');
}

function applyDifficulty(diffId) {
  const diff = DIFFICULTIES[diffId] || DIFFICULTIES['shahnameh'];
  G._difficulty = diffId;
  G._difficultyData = diff;

  // Apply stat bonuses/maluses
  const stats = ['stability','legitimacy','popularity','economy','military','pp'];
  stats.forEach(s => {
    if (diff.statBonus[s]) {
      G[s] = clamp(G[s] + diff.statBonus[s], 0, 100);
    }
  });

  // PP multiplier applied as flat bonus
  if (diff.ppMult !== 1.0) {
    G._ppMult = diff.ppMult;
  }
}

function showScenarios(){
  document.getElementById('intro-screen').classList.add('hidden');
  document.getElementById('scenario-screen').classList.remove('hidden');
}

function showTutorial(){
  document.getElementById('intro-screen').classList.add('hidden');
  document.getElementById('tutorial-screen').classList.remove('hidden');
}

function closeTutorial(){
  document.getElementById('tutorial-screen').classList.add('hidden');
  document.getElementById('intro-screen').classList.remove('hidden');
}

// ============================================================
// LEADER IMAGE HELPER — crée un <img> ou retourne null

function leaderImg(id, size){
  const src = LEADER_IMAGES && LEADER_IMAGES[id];
  if(!src) return null;
  const img = document.createElement('img');
  img.src = src;
  img.alt = id;
  img.style.cssText = 'width:'+size+'px;height:'+size+'px;object-fit:cover;object-position:top center;border-radius:3px;display:block;';
  return img;
}

// ============================================================
// LEADER DEATHS — décès / départs historiques
// ============================================================
const LEADER_DEATHS = {
  // ── Dirigeants historiques confirmés ────────────────────
  khomeini:      { year:1989, month:6,  successor:'khamenei',  msg:'Ruhollah Khomeini, fondateur de la République Islamique, s\'est éteint à Téhéran. 85 ans. Un million de personnes accompagnent son cortège funèbre.' },
  rafsanjani:    { year:2017, month:1,  successor:'rouhani',   msg:'Akbar Hashemi Rafsanjani meurt d\'une crise cardiaque à 82 ans. Pragmatique et controversé, il reste une figure centrale de la République Islamique.' },
  montazeri:     { year:2009, month:12, successor:null,        msg:'Grand Ayatollah Montazeri, successeur désigné puis écarté par Khomeini, décède à 87 ans. La figure de proue de l\'opposition religieuse s\'éteint.' },
  mosaddegh:     { year:1967, month:3,  successor:null,        msg:'Mohammad Mossadegh, père de la souveraineté pétrolière iranienne, décède en résidence surveillée à 84 ans. L\'histoire lui rendra justice.' },
  bazargan:      { year:1995, month:1,  successor:null,        msg:'Mehdi Bazargan, premier Premier Ministre de la République Islamique, s\'éteint à 87 ans à Téhéran.' },
  banisadr:      { year:2021, month:10, successor:null,        msg:'Abolhassan Bani-Sadr, premier président élu de la République Islamique, décède en exil à Paris à 88 ans.' },
  shahPM:        { year:1991, month:8,  successor:null,        msg:'L\'ancien Premier Ministre décède. Une page de l\'ère impériale se tourne.' },
  shahArmad:     { year:2011, month:1,  successor:null,        msg:'Disparition d\'une figure de l\'ancien régime. L\'histoire de l\'Iran impérial s\'écrit de moins en moins.' },
  roozbeh:       { year:2011, month:6,  successor:null,        msg:'Un dirigeant de la gauche iranienne s\'éteint, emportant avec lui une vision révolutionnaire jamais accomplie.' },
  nooriala:      { year:2013, month:9,  successor:null,        msg:'Ismail Nooriala, poète et intellectuel laïc iranien, décède. La littérature de l\'exil perd l\'une de ses voix.' },
  tudehLeader:   { year:1985, month:4,  successor:null,        msg:'Le chef du Parti Tudeh est exécuté après un procès expéditif. Des centaines de militants partagent son sort.' },
  tudeh:         { year:1985, month:4,  successor:null,        msg:'Le Parti Tudeh est décapité par la répression de 1985. Son chef est exécuté.' },
  socLeader:     { year:1977, month:6,  successor:null,        msg:'Le chef de file socialiste décède avant même la révolution. Son héritage inspire les générations suivantes.' },
  raisi:         { year:2024, month:5,  successor:'pezeshkian', msg:'Ebrahim Raisi périt dans le crash de son hélicoptère dans les montagnes du nord-ouest. Une mort qui ouvre une crise de succession.' },

  // ── Dirigeants vivants — dates de mort projetées réalistes ──
  // (basées sur âge réel en 2025 + espérance de vie + contexte)

  // Khamenei — né 1939, santé fragile connue, décès probable 2025-2030
  khamenei:      { year:2028, month:7,  successor:'larijani',  msg:'Ali Khamenei, Guide Suprême depuis 1989, décède à 89 ans après une longue maladie. 35 ans de pouvoir absolu. La République Islamique entre dans l\'ère de l\'après-Khamenei.' },

  // Khatami — né 1943, en bonne santé mais sous surveillance
  khatami:       { year:2038, month:3,  successor:null,        msg:'Mohammad Khatami s\'éteint à 95 ans. L\'ancien président réformateur aura passé ses dernières années en résidence surveillée, symbole d\'une réforme avortée.' },

  // Ahmadinejad — né 1956, encore jeune politiquement
  ahmadinejad:   { year:2045, month:11, successor:null,        msg:'Mahmoud Ahmadinejad décède à 89 ans. L\'ancien président populiste, controversé et imprévisible, ne fut jamais réhabilité par le système qu\'il avait servi.' },

  // Rouhani — né 1948, bon état de santé
  rouhani:       { year:2042, month:8,  successor:null,        msg:'Hassan Rouhani s\'éteint à 94 ans. Architecte du JCPOA, il aura vu son héritage diplomatique démoli puis partiellement restauré.' },

  // Pezeshkian — né 1954, bon état de santé
  pezeshkian:    { year:2048, month:4,  successor:null,        msg:'Masoud Pezeshkian, chirurgien devenu président, décède à 94 ans. Le dernier réformateur à avoir gouverné depuis Téhéran.' },

  // Larijani — né 1958, santé correcte
  larijani:      { year:2045, month:6,  successor:'jalili',    msg:'Ali Larijani, président du Parlement pendant 10 ans, s\'éteint à 87 ans. Apparatchik pragmatique, il aura navigué entre toutes les factions.' },

  // Jalili — né 1965, jeune
  jalili:        { year:2055, month:9,  successor:null,        msg:'Saïd Jalili décède à 90 ans. Le négociateur nucléaire devenu dirigeant aura incarné la ligne dure jusqu\'au bout.' },

  // Zanganeh — né 1952
  zanganeh:      { year:2040, month:2,  successor:null,        msg:'Bijan Zanganeh, ministre du pétrole emblématique, s\'éteint à 88 ans. L\'architecte de la politique pétrolière iranienne tire sa révérence.' },

  // Mousavi — né 1942, assigné à résidence depuis 2011
  mousavi:       { year:2037, month:11, successor:null,        msg:'Mir-Hossein Moussavi s\'éteint à 95 ans, sans avoir quitté son assignation à résidence. Sa mort relance le débat sur la légitimité de la République Islamique.' },

  // Pahlavianism — Reza Pahlavi II, né 1960, bon état
  pahlaviReza:   { year:2060, month:5,  successor:'imanPahlavi', msg:'Reza Pahlavi II s\'éteint à 100 ans, symbole vivant de l\'espoir monarchiste. Sa fille Iman prend la tête du mouvement de continuité.' },

  // Shahbanu Farah — née 1938
  shahbanu:      { year:2029, month:10, successor:'imanPahlavi', msg:'Farah Pahlavi s\'éteint paisiblement à 91 ans. La dernière Shahbanou d\'Iran aura passé sa vie à militer pour un retour qu\'elle aura peut-être entrevu. Iman Pahlavi prend la succession.' },

  // Iman Pahlavi — née 1992
  imanPahlavi:   { year:2082, month:4, successor:null, msg:'Iman Pahlavi s\'éteint à 90 ans. La dernière Pahlavi à avoir porté l\'étendard de la monarchie constitutionnelle. L\'Iran se souvient.' },

  // Mesbah Yazdi — décédé réellement en 2021
  mesbahYazdi:   { year:2021, month:1,  successor:'jalili',    msg:'Grand Ayatollah Mohammad-Taqi Mesbah Yazdi décède à 86 ans. Le théoricien du totalitarisme religieux, inspirateur du Front Paydari, s\'éteint.' },

  // Sotoudeh — née 1963
  sotoudeh:      { year:2058, month:7,  successor:null,        msg:'Nasrin Sotoudeh s\'éteint à 95 ans. L\'avocate des droits humains, emprisonnée à plusieurs reprises, est restée un symbole de résistance civile iranienne.' },

  // Alinejad — née 1978
  alinejad:      { year:2065, month:3,  successor:null,        msg:'Masih Alinejad, figure de la résistance des femmes iraniennes, décède à 87 ans. Ses cheveux au vent sont restés le symbole d\'une génération.' },

  // Post-USA leaders
  khameneiResistance: { year:2030, month:3, successor:'larijani', msg:'Ali Khamenei — le Résistant — s\'éteint à 90 ans, héros national après la guerre. La résistance qu\'il a incarnée devient un mythe fondateur.' },
  mousaviCentrist:    { year:2040, month:6, successor:null, msg:'Mir-Hossein Moussavi, bâtisseur de la transition nationale, s\'éteint à 98 ans. Il aura vu l\'Iran se réconcilier avec lui-même.' },
  khameneiPostUSA:    { year:2032, month:9, successor:'larijani', msg:'Ali Khamenei — le Libérateur — décède à 93 ans. Le père de la résurrection nationale repose. L\'Iran qu\'il a défendu lui survit.' },
  mousaviPostUSA:     { year:2042, month:2, successor:null, msg:'Mir-Hossein Moussavi — l\'Architecte — s\'éteint à 100 ans. La reconstruction qu\'il a pilotée aura transformé l\'Iran en profondeur.' },

  // Generic leaders
  repLeader:     { year:2052, month:7, successor:'repLeader2', msg:'Mehdi Bazargan II, premier président de la IIe République, s\'éteint à 89 ans. Il aura posé les fondations d\'un Iran démocratique.' },
  repLeader2:    { year:2060, month:11, successor:null, msg:'Ahmad Sadeghi, président de la IIe République, disparaît à 87 ans. L\'Iran démocratique qu\'il a bâti lui rend hommage.' },
  socLeader2:    { year:2055, month:5, successor:null, msg:'Le second dirigeant de la République Sociale s\'éteint. La social-démocratie iranienne perd l\'un de ses pères fondateurs.' },
  omidvar:       { year:2058, month:4,  successor:'nooriala',         msg:'Le vieux militant du Tudeh disparaît. La flamme communiste persane s\'éteint doucement.' },
  madani:        { year:2062, month:9,  successor:'fadaiyan',         msg:'Saeed Madani, père du travaillisme iranien, s\'éteint après une vie dédiée aux droits des travailleurs.' },
  mojtaba:       { year:2055, month:3,  successor:'jalili',          msg:'Mojtaba Khamenei, le prince sombre de la théocratie, disparaît. L\'Iran islamiste entre dans l\'incertitude.' },
  esmaeilion:    { year:2065, month:11, successor:'repLeader',        msg:'Hamed Esmaeilion, voix de la diaspora et des victimes du PS752, rejoint les siens dans l\'éternité.' },
  fadaiyan:      { year:2001, month:5,  successor:null,           msg:'Un dirigeant des Fadaïan décède. La gauche armée est un souvenir.' },
  gouvernementTransition: { year:null, month:null, successor:null, msg:'Le Gouvernement de Transition a accompli sa mission. Il se dissout une fois le successeur désigné.' },
};
function initGame(scenario){
  // ── Full G reset ─────────────────────────────────────────────
  G = {
    year:1979, month:2, turn:1,
    stability:55, legitimacy:70, popularity:75, economy:45, military:50, pp:30,
    religiosity:60, inflation:25, unemployment:25,
    path:null,
    currentLeader: null,
    completedFocuses:[], activeFocus:null, activeFocusTurns:0, activeFocusTotalTurns:0,
    log:[],
    relations:{ usa:-60, israel:-80, russia:20, china:30, saudiArabia:-20, europe:-20, hezbollah:50, iraq:0, india:10, turkey:0, pakistan:5, un:0 },
    nuclear:{ program:0, enrichment:0, warheads:0, sanctions:false, international_pressure:10 },
    factions:{ clergy:70, military:45, reformists:40, revolutionaries:75, bazaaris:50, nationalists:55 },
    coupThreat:0, revolutionThreat:0, sanctionTurns:0, usInvasionThreat:0,
    warWithIsrael:false, warWithUSA:false, israelWar:false,
    postUSAIntervention:false, postUSAInterventionChoice:null, postUSATreeRestored:false,
    israelProtected:false, usaProtected:false,
    lastEventTurn:0, lastRandomEvent:0, eventCooldown:0, usedRandomEvents:[],
    leaderStartYear:{}, diploUses:0, econUses:0, diplomaCooldowns:{}, econCooldowns:{},
    factionAngry:null, seenTermEnd:null,
    seenLeaderDeath:false, seenCoupAttempt:false, seenEconCrisis:false,
    seenNukeWarning:false, seenPathNudge:false, seenLeaderPathMismatch:false,
    seenClericTension:false, seenIsraelProv:false,
    seenRepDiaspora:false, seenRepMedia:false, seenRepOpposition:false,
    seenRepIRGCCoup:false, seenRepUSACoalition:false, seenRepEcoTransition:false, seenRepVictoryNudge:false,
  };
  // ── Scenario-specific starting conditions ────────────────────
  const scenarios = {
    '1979': {
      year:1979, month:2, turn:1,
      stability:55, legitimacy:70, popularity:75, economy:45, military:50, pp:30,
      religiosity:60, inflation:25, unemployment:25,
      path:null,
      currentLeader: LEADERS['khomeini'],
      relations:{ usa:-60, israel:-80, russia:20, china:30, saudiArabia:-20, europe:-20, hezbollah:50, iraq:0, india:10, turkey:0, pakistan:5, un:0 },
      nuclear:{ program:0, enrichment:0, warheads:0, sanctions:false, international_pressure:10 },
      factions:{ clergy:70, military:45, reformists:40, revolutionaries:75, bazaaris:50, nationalists:55 },
    },
    '1989': {
      year:1989, month:6, turn:1,
      stability:50, legitimacy:60, popularity:55, economy:35, military:55, pp:30,
      religiosity:65, inflation:35, unemployment:30,
      path:null,
      currentLeader: LEADERS['khamenei'] || LEADERS['khomeini'],
      relations:{ usa:-70, israel:-85, russia:30, china:35, saudiArabia:-30, europe:-30, hezbollah:60, iraq:5, india:10, turkey:0, pakistan:5, un:0 },
      nuclear:{ program:5, enrichment:0, warheads:0, sanctions:false, international_pressure:15 },
      factions:{ clergy:65, military:55, reformists:35, revolutionaries:60, bazaaris:45, nationalists:50 },
    },
    '2005': {
      year:2005, month:8, turn:1,
      stability:55, legitimacy:50, popularity:50, economy:45, military:55, pp:30,
      religiosity:55, inflation:30, unemployment:28,
      path:null,
      currentLeader: LEADERS['ahmadinejad'] || LEADERS['khamenei'] || LEADERS['khomeini'],
      relations:{ usa:-75, israel:-90, russia:40, china:50, saudiArabia:-40, europe:-50, hezbollah:65, iraq:15, india:10, turkey:0, pakistan:5, un:-10 },
      nuclear:{ program:25, enrichment:10, warheads:0, sanctions:false, international_pressure:35 },
      factions:{ clergy:55, military:60, reformists:30, revolutionaries:55, bazaaris:40, nationalists:50 },
    },
    '2023': {
      year:2023, month:1, turn:1,
      stability:45, legitimacy:42, popularity:38, economy:30, military:60, pp:35,
      religiosity:45, inflation:55, unemployment:35,
      path:'aya',
      currentLeader: LEADERS['khamenei'],
      relations:{ usa:-80, israel:-95, russia:45, china:55, saudiArabia:-20, europe:-60, hezbollah:75, iraq:25, india:10, turkey:5, pakistan:5, un:-20 },
      nuclear:{ program:85, enrichment:60, warheads:0, sanctions:true, international_pressure:75 },
      factions:{ clergy:50, military:65, reformists:25, revolutionaries:60, bazaaris:35, nationalists:55 },
    },
  };
  // Apply scenario data to G
  const sc = scenarios[scenario] || scenarios['1979'];
  G.year = sc.year; G.month = sc.month; G.turn = sc.turn||1;
  G.stability = sc.stability; G.legitimacy = sc.legitimacy; G.popularity = sc.popularity;
  G.economy = sc.economy; G.military = sc.military; G.pp = sc.pp||30;
  G.religiosity = sc.religiosity||55; G.inflation = sc.inflation||30; G.unemployment = sc.unemployment||25;
  G.path = sc.path || null;
  if(sc.currentLeader) G.currentLeader = sc.currentLeader;
  if(sc.relations) G.relations = Object.assign({}, G.relations, sc.relations);
  if(sc.nuclear) G.nuclear = Object.assign({}, G.nuclear, sc.nuclear);
  if(sc.factions) G.factions = Object.assign({}, G.factions, sc.factions);

  const preCompleted2023 = [
      'ev_hist_2019_tanker_war','ev_hist_2021_jcpoa_revival','ev_hist_2022_mahsa_amini',
      // Focuses AYA réels (IDs existants dans FOCUSES) déjà réalisés sous la RI
      'root_consolidate','root_economy',
      'aya_sharia',             // déclenche path='aya' — critique
      'aya_revolutionary_guards','aya_export_revolution','aya_purge_dissidents',
      'aya_quds_force','aya_nuclear','aya_resistance_economy','aya_arc_chiite',
      'aya_friday_prayer','aya_basij','aya_cultural_revolution','aya_iran_contra',
      'aya_khamenei_doctrine',
    ];
  if(scenario==='2023'){
    G.completedFocuses = [...preCompleted2023];
    G.path = 'aya'; // défaut modifiable au démarrage
    G._scenario2023_pendingChoice = true;
  }
}

function startGame(scenario, difficulty) {
  difficulty = difficulty || window._pendingDifficulty || 'shahnameh';
  window._pendingDifficulty = null;
  document.getElementById('difficulty-screen').classList.add('hidden');
  document.getElementById('scenario-screen').classList.add('hidden');
  initGame(scenario);
  applyDifficulty(difficulty);
  document.getElementById('game-screen').classList.remove('hidden');
  document.body.classList.add('game-active');
  renderMusicControl();
  // Start soundtrack — AYA for all initial presets (path set later by player)
  // Autoplay nécessite une interaction utilisateur préalable (politique navigateur)
  // Le clic sur "Commencer à gouverner" sert d'interaction → on joue après
  setTimeout(()=>{
    try{ Music.play(G.path ? Music.trackForPath(G.path) : 'aya'); }catch(e){}
  }, 800);
  renderAll();

  if(G._scenario2023_pendingChoice){
    delete G._scenario2023_pendingChoice;
    setTimeout(()=>show2023PathChoice(), 900);
  }

  const intros={
    '1979':{title:'La Révolution Triomphe',icon:'🕌',subtitle:'Téhéran, 11 Février 1979',body:'Le peuple iranien vient de renverser le Shah Mohammad Reza Pahlavi après des mois de soulèvement. L\'Ayatollah Khomeini rentre d\'exil à Paris sous les acclamations de millions d\'Iraniens. La SAVAK s\'est effondrée. L\'armée est en désarroi.\n\nTout reste à construire — ou à détruire. Trois grandes voies s\'ouvrent : restaurer la monarchie, consolider la théocratie islamique, ou choisir la démocratie. Mais vos ennemis sont déjà à l\'oeuvre. Les révolutionnaires se disputent le pouvoir. L\'Irak guette à l\'ouest.\n\nChaque focus prend plusieurs tours. Votre survie dépend de la stabilité, de la légitimité et de la popularité. Gérez vos Points de Pouvoir avec sagesse.'},
    '1989':{title:'Khomeini est Mort',icon:'🖤',subtitle:'Téhéran, 4 Juin 1989',body:'L\'Imam Khomeini vient de rendre l\'âme. Le pays entier est en deuil. Des millions pleurent dans les rues. Et dans les coulisses du pouvoir, les couteaux sont déjà tirés.\n\nKhamenei, homme du consensus plutôt que de la grandeur, devient Guide Suprême. Rafsandjani prend la présidence. La guerre contre l\'Irak — huit ans, un million de morts — vient de s\'achever dans une humiliante résolution de l\'ONU.\n\nL\'économie est en ruines. Les Gardiens de la Révolution sont devenus un État dans l\'État. Et la question nucléaire, encore secrète, commence à germer dans les laboratoires souterrains. À vous de choisir l\'Iran de l\'après-Khomeini.'},
    '2005':{title:'Ahmadinejad au Pouvoir',icon:'⚛️',subtitle:'Téhéran, Août 2005',body:'Mahmoud Ahmadinejad vient d\'être élu président dans une surprise totale. Ancien maire de Téhéran, homme du peuple revanchard, il promet de "remettre les revenus du pétrole dans l\'assiette de chaque Iranien".\n\nLes États-Unis ont envahi l\'Irak — votre voisin — et l\'Afghanistan. L\'Iran est encerclé par des bases américaines. George W. Bush a rangé votre pays dans "l\'Axe du Mal". Les négociations nucléaires avec l\'Europe viennent de capoter.\n\nLe monde surveille. Vous avez des choix à faire. Confrontation ou calcul ? Bombe ou diplomatie ? Révolution ou réforme ? L\'histoire vous regarde.'},
    '2023':{title:'L\'Iran au Carrefour',icon:'🌪️',subtitle:'Téhéran, Janvier 2023',body:'Le mouvement Femme-Vie-Liberté a secoué l\'Iran pendant quatre mois. Des centaines de morts. Des milliers d\'arrestations. La mort de Mahsa Amini a fracturé la société. La rue se tait — provisoirement.\n\nRaïssi gouverne. Khamenei vieillit. La légitimité du régime n\'a jamais été aussi basse depuis 1979. L\'économie est étranglée par les sanctions. L\'inflation ronge tout.\n\nDehors : Gaza va s\'embraser dans quelques mois. Le Hezbollah, le Hamas, les Houthis — votre "Axe de Résistance" est sous pression. Riyad vient de se réconcilier avec Pékin, marginalisant Washington. L\'enrichissement nucléaire dépasse 60% — à quelques semaines d\'une bombe.\n\nVous avez les cartes. Le monde entier vous regarde. Mais le temps joue contre vous.'},
  };
  const ev=intros[scenario]||intros['2005'];
  ev.choices=[{text:'Commencer à gouverner l\'Iran',eff:{},log:'Nouvelle partie — '+scenario,type:'pos'}];
  showEventPopup(ev);
}

// ════════════════════════════════════════════════════════════════
// MOBILE — bottom bar sync + touch swipe
// ════════════════════════════════════════════════════════════════
function isMobile(){ return window.innerWidth <= 768; }
function syncMobileBar(activeTab){
  ['focus','diplomacy','politics','nuclear'].forEach(t=>{
    const btn=document.getElementById('mob-tab-'+t);
    if(btn) btn.classList.toggle('mob-active',t===activeTab);
  });
}
// Hook switchTab safely (runs after all functions defined)
window.addEventListener('load', function(){
  if(typeof switchTab === 'function'){
    const _origST = switchTab;
    switchTab = function(tab){ _origST(tab); syncMobileBar(tab); };
  }
});
(function(){
  let sx=0,sy=0;
  document.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY;},{passive:true});
  document.addEventListener('touchend',e=>{
    if(!isMobile()) return;
    const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
    if(Math.abs(dx)<60||Math.abs(dy)>Math.abs(dx)*0.7) return;
    const tabs=Array.from(document.querySelectorAll('.tab'));
    let ci=tabs.findIndex(t=>t.classList.contains('active'));
    if(ci<0) return;
    const ni=dx<0?Math.min(ci+1,tabs.length-1):Math.max(ci-1,0);
    const m=(tabs[ni]?.getAttribute('onclick')||'').match(/switchTab\('(\w+)'\)/);
    if(m) switchTab(m[1]);
  },{passive:true});
})();
// resize: CSS @media handles mobile bar visibility
// mobile bar visibility handled by CSS body.game-active

// ════════════════════════════════════════════════════════════════
// GAMEPAD API
// ════════════════════════════════════════════════════════════════
const GP={
  active:false, idx:null, focusedIdx:-1, lastButtons:[], deadzone:0.2,
  _loopRunning:false, _stickCooldown:0, _scanInterval:null,

  // ── Tous les éléments focusables visibles à l'écran
  _getFocusable(){
    const sel = [
      '.choice-btn:not([disabled])',
      '.focus-node:not(.focus-locked)',
      '.tab',
      '.scenario-card',
      '.intro-btn',
      '#next-turn-btn',
      '.diplo-action-btn',
      'button:not([disabled])',
      'input',
    ].join(',');
    return Array.from(document.querySelectorAll(sel)).filter(el=>{
      const r = el.getBoundingClientRect();
      return r.width>0 && r.height>0 && r.top < window.innerHeight && r.bottom > 0 && r.left < window.innerWidth && r.right > 0;
    });
  },

  // ── Déplace le focus dans une direction (dx/dy = -1/0/1)
  _move(dx, dy){
    const els = this._getFocusable();
    if(!els.length) return;

    // Retire le focus actuel
    if(this.focusedIdx >= 0 && els[this.focusedIdx])
      els[this.focusedIdx].classList.remove('gamepad-focused');

    if(this.focusedIdx < 0 || this.focusedIdx >= els.length){
      // Pas de focus → choisir le premier élément visible
      this.focusedIdx = 0;
      els[0].classList.add('gamepad-focused');
      els[0].scrollIntoView({block:'nearest',inline:'nearest'});
      return;
    }

    const cur = els[this.focusedIdx];
    const cr = cur.getBoundingClientRect();
    const cx = cr.left + cr.width/2;
    const cy = cr.top  + cr.height/2;

    // Trouver le meilleur candidat dans la direction demandée
    let best = -1, bestScore = Infinity;
    els.forEach((el, i) => {
      if(i === this.focusedIdx) return;
      const r = el.getBoundingClientRect();
      const ex = r.left + r.width/2;
      const ey = r.top  + r.height/2;
      const relX = ex - cx;
      const relY = ey - cy;

      // L'élément doit être dans la bonne direction (avec tolérance 45°)
      const inDir = dx !== 0
        ? (Math.sign(relX) === dx && Math.abs(relX) > Math.abs(relY) * 0.4)
        : (Math.sign(relY) === dy && Math.abs(relY) > Math.abs(relX) * 0.4);
      if(!inDir) return;

      // Score = distance pondérée (pénalise les déplacements perpendiculaires)
      const dist = Math.hypot(relX, relY);
      const perp = dx !== 0 ? Math.abs(relY) : Math.abs(relX);
      const score = dist + perp * 1.5;
      if(score < bestScore){ bestScore = score; best = i; }
    });

    if(best >= 0){
      this.focusedIdx = best;
      els[best].classList.add('gamepad-focused');
      els[best].scrollIntoView({block:'nearest', inline:'nearest'});
    } else {
      // Pas d'élément dans cette direction → scroll le panneau actif
      const tc = document.querySelector('.tab-content.active') || document.querySelector('#event-log');
      if(tc){ tc.scrollTop += dy * 80; tc.scrollLeft += dx * 80; }
      // Regarde si focus est encore valide
      if(els[this.focusedIdx]) els[this.focusedIdx].classList.add('gamepad-focused');
    }
  },

  _click(){
    const els = this._getFocusable();
    const el = els[this.focusedIdx];
    if(el){
      el.classList.remove('gamepad-focused');
      el.click();
      this.focusedIdx = -1;
    }
  },

  init(){
    window.addEventListener('gamepadconnected', e => this._connect(e.gamepad.index, e.gamepad.id));
    window.addEventListener('gamepaddisconnected', e => {
      if(e.gamepad.index !== this.idx) return;
      this.active = false; this.idx = null; this._loopRunning = false;
      document.getElementById('gamepad-hud')?.classList.remove('visible');
      // cursor already hidden via CSS
    });
    // Fallback polling pour itch.io (gamepadconnected bloqué dans iframe)
    this._scanInterval = setInterval(()=>{
      if(this.active) return;
      try {
        const pads = navigator.getGamepads ? navigator.getGamepads() : [];
        for(let i=0;i<pads.length;i++){
          if(pads[i]&&pads[i].connected){ this._connect(i, pads[i].id); break; }
        }
      } catch(e){}
    }, 500);
  },

  _connect(index, id){
    if(this.active) return;
    this.idx = index; this.active = true;
    clearInterval(this._scanInterval);
    document.getElementById('gamepad-hud')?.classList.add('visible');
    // Curseur visuel désactivé (navigation par focus)
    try{ if(typeof addLog==='function' && document.getElementById('game-screen') && !document.getElementById('game-screen').classList.contains('hidden'))
      addLog('🎮 Manette — '+(id||'').slice(0,28),'info'); }catch(e){}
    if(!this._loopRunning){ this._loopRunning=true; this.loop(); }
  },

  getGamepad(){
    if(this.idx===null) return null;
    try{ return (navigator.getGamepads?navigator.getGamepads():[])[this.idx]||null; }catch(e){ return null; }
  },

  pressed(gp,i){
    const b=gp.buttons[i]; const was=this.lastButtons[i];
    const is=b&&(b.pressed||b.value>0.5); return is&&!was;
  },

  loop(){
    if(!this.active){ this._loopRunning=false; return; }
    const gp = this.getGamepad();
    if(!gp){ requestAnimationFrame(()=>this.loop()); return; }
    if(!this.lastButtons.length) this.lastButtons = Array(gp.buttons.length).fill(false);

    // ── Stick gauche + D-pad → navigation focus
    const lx = Math.abs(gp.axes[0])>this.deadzone ? gp.axes[0] : 0;
    const ly = Math.abs(gp.axes[1])>this.deadzone ? gp.axes[1] : 0;
    const dx = gp.buttons[15]?.pressed ? 1 : gp.buttons[14]?.pressed ? -1 : (Math.abs(lx)>0.5?Math.sign(lx):0);
    const dy = gp.buttons[13]?.pressed ? 1 : gp.buttons[12]?.pressed ? -1 : (Math.abs(ly)>0.5?Math.sign(ly):0);

    if(this._stickCooldown > 0) this._stickCooldown--;
    if((dx||dy) && this._stickCooldown===0){
      this._move(dx, dy);
      this._stickCooldown = (this._stickCooldownMax||10);
    }
    if(!dx && !dy) this._stickCooldown = 0;

    // ── Stick droit → scroll du panneau actif
    const rx = Math.abs(gp.axes[2])>this.deadzone ? gp.axes[2] : 0;
    const ry = Math.abs(gp.axes[3])>this.deadzone ? gp.axes[3] : 0;
    if(rx||ry){
      const tc = document.querySelector('.tab-content.active');
      if(tc){ tc.scrollLeft += rx*14; tc.scrollTop += ry*14; }
    }

    // ── Boutons
    if(this.pressed(gp,0)) this._click();                                    // A  → confirmer
    if(this.pressed(gp,1)){                                                  // B  → fermer popup
      const po=document.getElementById('popup-overlay');
      if(po&&!po.classList.contains('hidden')) closePopup();
      else { const els=this._getFocusable(); if(els[this.focusedIdx]) els[this.focusedIdx].classList.remove('gamepad-focused'); this.focusedIdx=-1; }
    }
    if(this.pressed(gp,3)) nextTurn();                                       // Y  → tour suivant
    if(this.pressed(gp,2)) showSaveLoadPopup('save');                        // X  → sauvegarder
    if(this.pressed(gp,4)){                                                  // LB → onglet précédent
      const tabs=document.querySelectorAll('.tab'); let ci=-1;
      tabs.forEach((t,i)=>{ if(t.classList.contains('active')) ci=i; });
      if(ci>0){ const m=(tabs[ci-1].getAttribute('onclick')||'').match(/switchTab\('(\w+)'\)/); if(m) switchTab(m[1]); }
    }
    if(this.pressed(gp,5)){                                                  // RB → onglet suivant
      const tabs=document.querySelectorAll('.tab'); let ci=-1;
      tabs.forEach((t,i)=>{ if(t.classList.contains('active')) ci=i; });
      if(ci>=0&&ci<tabs.length-1){ const m=(tabs[ci+1].getAttribute('onclick')||'').match(/switchTab\('(\w+)'\)/); if(m) switchTab(m[1]); }
    }
    if(this.pressed(gp,9)) showSaveLoadPopup('load');                        // Start → charger

    this.lastButtons = Array.from(gp.buttons).map(b=>b?b.pressed||b.value>0.5:false);
    if(this._loopRunning) requestAnimationFrame(()=>this.loop());
  }
};
GP.init();
// Appliquer les paramètres sauvegardés dès le démarrage
try{ applySettings(); }catch(e){}


// Multijoueur supprimé.
const MP={connected:false,isMyTurn:true,disconnect(){},pushState(){},pushTurnEnd(){},pushEvent(){},pushChat(){}};


// ════════════════════════════════════════════════════════
// SETTINGS — Touches & Manette + Affichage
// ════════════════════════════════════════════════════════

// Default settings stored in G.settings
// ── localStorage safe wrapper (file://, private browsing, Safari ITP) ──
const _ls = {
  _ok: null,
  _mem: null,
  _check(){
    if(this._ok===null){
      try{ localStorage.setItem('_t','1'); localStorage.removeItem('_t'); this._ok=true; }
      catch(e){ this._ok=false; }
    }
    return this._ok;
  },
  get(k){    try{ return this._check() ? localStorage.getItem(k) : (this._mem&&this._mem[k])||null; }catch(e){ return null; } },
  set(k,v){  try{ if(this._check()) localStorage.setItem(k,v); else { if(!this._mem) this._mem={}; this._mem[k]=v; } }catch(e){} },
  remove(k){ try{ if(this._check()) localStorage.removeItem(k); else if(this._mem) delete this._mem[k]; }catch(e){} },
};

function getSettings(){
  if(!window._SETTINGS){
    const stored = _ls.get('iran_settings');
    window._SETTINGS = stored ? JSON.parse(stored) : {
      gpSensitivity: 10,   // vitesse stick (1-20)
      gpDeadzone:    0.20, // deadzone (0.05-0.40)
      gpRepeat:      10,   // cooldown frames (3-20)
      kbNextTurn:    'Enter',
      kbSave:        'F5',
      kbLoad:        'F9',
      kbTab1:        '1',
      kbTab2:        '2',
      kbTab3:        '3',
      kbTab4:        '4',
      kbTab5:        '5',
      uiScale:       100,  // %
      animSpeed:     100,  // % (0=off)
      darkMode:      true,
      compactUI:     false,
    };
  }
  return window._SETTINGS;
}
function saveSettings(){
  try{ _ls.set('iran_settings', JSON.stringify(window._SETTINGS)); }catch(e){}
  applySettings();
}
function applySettings(){
  const s = getSettings();
  // Gamepad — GP peut ne pas encore exister au premier appel
  if(typeof GP !== 'undefined'){
    GP.speed    = s.gpSensitivity;
    GP.deadzone = s.gpDeadzone;
    GP._stickCooldownMax = s.gpRepeat;
  }
  // UI Scale — on utilise CSS custom property pour scaler TOUT le viewport
  const scaleVal = (s.uiScale||100);
  // On applique le scale sur <html> via font-size proportionnelle
  // ET on met une meta-viewport dynamique pour vraiment tout scaler
  const scaleFactor = scaleVal / 100;
  // Méthode fiable : transformer body avec transform-origin top-left
  // + ajuster la taille du body pour éviter le scroll
  document.body.style.transform = scaleFactor !== 1 ? 'scale(' + scaleFactor + ')' : '';
  document.body.style.transformOrigin = 'top left';
  document.body.style.width = scaleFactor !== 1 ? (100/scaleFactor).toFixed(2) + '%' : '';
  document.body.style.height = scaleFactor !== 1 ? (100/scaleFactor).toFixed(2) + '%' : '';
  // Anim speed
  // Animation speed: 0=off, 100=normal, 200=fast
  const dur = s.animSpeed === 0 ? '0s' : (0.3 / (s.animSpeed/100)) + 's';
  document.documentElement.style.setProperty('--popup-anim-dur', dur);
  // Si animSpeed=0, désactiver toutes les animations
  let animStyle = document.getElementById('_anim_override');
  if(!animStyle){ animStyle=document.createElement('style'); animStyle.id='_anim_override'; document.head.appendChild(animStyle); }
  if(s.animSpeed === 0){
    animStyle.textContent = '*, *::before, *::after { animation-duration: 0s !important; transition-duration: 0s !important; }';
  } else if(s.animSpeed !== 100){
    const spd = 100/s.animSpeed;
    animStyle.textContent = '*, *::before, *::after { animation-duration: calc(var(--anim-d, 0.3s) * ' + spd.toFixed(2) + ') !important; transition-duration: calc(var(--trans-d, 0.2s) * ' + spd.toFixed(2) + ') !important; }';
  } else {
    animStyle.textContent = '';
  }
  // Compact
  document.body.classList.toggle('compact-ui', !!s.compactUI);
}

// ── MENU TOUCHES & MANETTE ────────────────────────────
function showControlsMenu(){
  const s = getSettings();
  const ov = _settingsOv();
  const box = document.createElement('div');
  box.className = 'popup-box'; box.style.maxWidth='560px';

  const rows = [
    { label:'Tour suivant',  key:'kbNextTurn' },
    { label:'Sauvegarder',   key:'kbSave'     },
    { label:'Charger',       key:'kbLoad'     },
    { label:'Onglet Focus',  key:'kbTab1'     },
    { label:'Onglet Diplo',  key:'kbTab2'     },
    { label:'Onglet Pol.',   key:'kbTab3'     },
    { label:'Onglet Nucl.',  key:'kbTab4'     },
    { label:'Onglet Éco.',   key:'kbTab5'     },
  ];

  let kbRows = rows.map(r=>`
    <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.05)">
      <span style="font-size:11px;color:var(--text)">${r.label}</span>
      <button id="kb-${r.key}" onclick="startKeyCapture('${r.key}',this)"
        style="min-width:90px;padding:4px 10px;background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.3);
               color:#c9a84c;font-family:Cinzel,serif;font-size:11px;cursor:pointer;border-radius:3px">
        ${s[r.key]||'—'}
      </button>
    </div>`).join('');

  box.innerHTML = `
    <div class="popup-header"><div class="popup-icon">🎮</div>
      <div><div class="popup-title">TOUCHES & MANETTE</div>
      <div class="popup-subtitle">Cliquez une touche pour la reconfigurer</div></div></div>
    <div class="popup-body">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0 24px">
        <div>
          <div style="font-size:9px;letter-spacing:2px;color:var(--muted);margin-bottom:8px;font-family:Cinzel,serif">CLAVIER</div>
          ${kbRows}
        </div>
        <div>
          <div style="font-size:9px;letter-spacing:2px;color:var(--muted);margin-bottom:8px;font-family:Cinzel,serif">MANETTE</div>
          <div style="font-size:10px;color:var(--text);line-height:2">
            <div>↕↔ / D-pad → Naviguer</div>
            <div>🅐 → Confirmer</div>
            <div>🅑 → Retour / Dé-focus</div>
            <div>🅨 → Tour suivant</div>
            <div>🅧 → Sauvegarder</div>
            <div>🅻🅡 → Changer onglet</div>
            <div>R-stick → Scroll</div>
            <div>Start → Charger</div>
          </div>
          <div style="margin-top:16px">
            <div style="font-size:9px;letter-spacing:2px;color:var(--muted);margin-bottom:10px;font-family:Cinzel,serif">SENSIBILITÉ MANETTE</div>
            <label style="font-size:10px;color:var(--text);display:block;margin-bottom:6px">
              Vitesse curseur : <strong id="gp-spd-val" style="color:#c9a84c">${s.gpSensitivity}</strong>
            </label>
            <input type="range" min="2" max="25" value="${s.gpSensitivity}" style="width:100%"
              oninput="getSettings().gpSensitivity=+this.value;document.getElementById('gp-spd-val').textContent=this.value;saveSettings()">
            <label style="font-size:10px;color:var(--text);display:block;margin:8px 0 6px">
              Zone morte : <strong id="gp-dz-val" style="color:#c9a84c">${Math.round(s.gpDeadzone*100)}%</strong>
            </label>
            <input type="range" min="5" max="40" value="${Math.round(s.gpDeadzone*100)}" style="width:100%"
              oninput="getSettings().gpDeadzone=this.value/100;document.getElementById('gp-dz-val').textContent=this.value+'%';saveSettings()">
            <label style="font-size:10px;color:var(--text);display:block;margin:8px 0 6px">
              Délai répétition : <strong id="gp-rp-val" style="color:#c9a84c">${s.gpRepeat}</strong>
            </label>
            <input type="range" min="3" max="25" value="${s.gpRepeat}" style="width:100%"
              oninput="getSettings().gpRepeat=+this.value;document.getElementById('gp-rp-val').textContent=this.value;saveSettings()">
          </div>
          <div style="margin-top:16px;padding:10px;background:rgba(52,152,219,0.08);border:1px solid rgba(52,152,219,0.2);border-radius:4px;font-size:10px;color:var(--muted);line-height:1.6">
            <strong style="color:#3498db">PS4/PS5 :</strong> Ouvrez itch.io dans le navigateur de votre PS4/PS5, branchez la manette — elle est reconnue automatiquement.
          </div>
        </div>
      </div>
    </div>
    <div class="popup-choices">
      <button class="choice-btn" style="opacity:0.5" onclick="closeSettingsOv()">
        <span class="choice-num">←</span><div class="choice-text">Retour</div></button>
    </div>`;
  ov.appendChild(box);
}

// Capture de touche
let _keyCaptureTarget = null, _keyCaptureBtn = null;
function startKeyCapture(key, btn){
  if(_keyCaptureTarget){ document.removeEventListener('keydown',_onKeyCapture); }
  _keyCaptureTarget = key; _keyCaptureBtn = btn;
  btn.textContent = '⌨ Appuyez...';
  btn.style.borderColor = '#52b788';
  document.addEventListener('keydown', _onKeyCapture, {once:true});
}
function _onKeyCapture(e){
  e.preventDefault();
  if(e.key === 'Escape'){ _keyCaptureBtn.textContent = getSettings()[_keyCaptureTarget]||'—'; _keyCaptureBtn.style.borderColor=''; return; }
  getSettings()[_keyCaptureTarget] = e.key;
  _keyCaptureBtn.textContent = e.key;
  _keyCaptureBtn.style.borderColor = '';
  saveSettings();
  _keyCaptureTarget = null; _keyCaptureBtn = null;
}

// ── MENU AFFICHAGE ────────────────────────────────────
function showDisplayMenu(){
  const s = getSettings();
  const ov = _settingsOv();
  const box = document.createElement('div');
  box.className='popup-box'; box.style.maxWidth='420px';
  box.innerHTML = `
    <div class="popup-header"><div class="popup-icon">🖥</div>
      <div><div class="popup-title">AFFICHAGE</div></div></div>
    <div class="popup-body" style="display:flex;flex-direction:column;gap:14px">

      <div>
        <label style="font-size:10px;color:var(--muted);letter-spacing:1px;font-family:Cinzel,serif">
          TAILLE DE L'INTERFACE : <strong id="ui-scale-val" style="color:#c9a84c">${s.uiScale}%</strong>
        </label>
        <input type="range" min="70" max="130" value="${s.uiScale}" style="width:100%;margin-top:6px"
          oninput="getSettings().uiScale=+this.value;document.getElementById('ui-scale-val').textContent=this.value+'%';saveSettings()">
        <div style="display:flex;justify-content:space-between;font-size:9px;color:var(--muted)"><span>70%</span><span>100%</span><span>130%</span></div>
      </div>

      <div>
        <label style="font-size:10px;color:var(--muted);letter-spacing:1px;font-family:Cinzel,serif">
          VITESSE DES ANIMATIONS : <strong id="anim-spd-val" style="color:#c9a84c">${s.animSpeed}%</strong>
        </label>
        <input type="range" min="0" max="200" step="25" value="${s.animSpeed}" style="width:100%;margin-top:6px"
          oninput="getSettings().animSpeed=+this.value;document.getElementById('anim-spd-val').textContent=this.value+'%';saveSettings()">
        <div style="display:flex;justify-content:space-between;font-size:9px;color:var(--muted)"><span>Désactivé</span><span>Normal</span><span>Rapide</span></div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-top:1px solid rgba(255,255,255,0.05)">
        <span style="font-size:11px;color:var(--text)">Interface compacte (moins d'espacement)</span>
        <button id="compact-toggle" onclick="getSettings().compactUI=!getSettings().compactUI;this.textContent=getSettings().compactUI?'✅ ON':'⬜ OFF';saveSettings()"
          style="padding:4px 12px;background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.3);color:#c9a84c;font-family:Cinzel,serif;font-size:11px;cursor:pointer;border-radius:3px">
          ${s.compactUI?'✅ ON':'⬜ OFF'}
        </button>
      </div>

      <div style="font-size:10px;color:var(--muted);padding:8px 10px;background:rgba(255,255,255,0.03);border-radius:4px;line-height:1.6">
        ℹ️ Ces paramètres sont sauvegardés dans le navigateur et s'appliquent à toutes les parties.
      </div>
    </div>
    <div class="popup-choices">
      <button class="choice-btn" style="border-left-color:#52b788" onclick="getSettings().uiScale=100;getSettings().animSpeed=100;getSettings().compactUI=false;saveSettings();closeSettingsOv();showDisplayMenu()">
        <span class="choice-num">↺</span><div class="choice-text">Réinitialiser</div></button>
      <button class="choice-btn" style="opacity:0.5" onclick="closeSettingsOv()">
        <span class="choice-num">←</span><div class="choice-text">Retour</div></button>
    </div>`;
  ov.appendChild(box);
}

function _settingsOv(){
  let ov = document.getElementById('settings-overlay');
  if(!ov){
    ov = document.createElement('div'); ov.id='settings-overlay';
    ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,0.88);z-index:99998;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px)';
    document.body.appendChild(ov);
  }
  ov.innerHTML=''; ov.style.display='flex'; return ov;
}
function closeSettingsOv(){
  const ov=document.getElementById('settings-overlay'); if(ov) ov.style.display='none';
}

// Apply settings on load
window.addEventListener('load', ()=>{ try{ applySettings(); }catch(e){} });

// Déblocage musique dès la première interaction utilisateur
(function(){
  let _unlocked = false;
  function _unlockAudio(){
    if(_unlocked) return; _unlocked = true;
    if(typeof Music!=='undefined') Music.unlock();
    document.removeEventListener('click', _unlockAudio);
    document.removeEventListener('keydown', _unlockAudio);
    document.removeEventListener('touchstart', _unlockAudio);
  }
  document.addEventListener('click', _unlockAudio);
  document.addEventListener('keydown', _unlockAudio);
  document.addEventListener('touchstart', _unlockAudio);
})();

// Keyboard shortcuts
window.addEventListener('keydown', e=>{
  if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA') return;
  // Seulement si le jeu est actif (pas sur l'écran d'intro)
  const gs = document.getElementById('game-screen');
  if(!gs || gs.classList.contains('hidden')) return;
  if(typeof isUIBlocked==='function' && isUIBlocked()) return;
  const s = getSettings();
  // Enter → tour suivant (toujours, sauf si reconfigured)
  if(e.key === s.kbNextTurn) { e.preventDefault(); nextTurn(); return; }
  if(e.key === s.kbSave)     { e.preventDefault(); showSaveLoadPopup('save'); return; }
  if(e.key === s.kbLoad)     { e.preventDefault(); showSaveLoadPopup('load'); return; }
  // Onglets : seulement touches non-spéciales
  if(e.ctrlKey || e.altKey || e.metaKey) return;
  const tabMap = {
    [s.kbTab1]: 'focus',
    [s.kbTab2]: 'diplomacy',
    [s.kbTab3]: 'politics',
    [s.kbTab4]: 'nuclear',
    [s.kbTab5]: 'economy',
  };
  if(tabMap[e.key] && typeof switchTab==='function') { e.preventDefault(); switchTab(tabMap[e.key]); }
});


addEventListener('DOMContentLoaded',()=>{
  // Cache l'écran de chargement
  var ls = document.getElementById('_loading_screen');
  if(ls) ls.style.display = 'none';
  try {

  // ── Bottom-left corner: flag + options — always present from page load ──
  (function createBottomLeftUI(){
    const wrap = document.createElement('div');
    wrap.id = 'bottom-left-ui';
    wrap.style.cssText = [
      'position:fixed','left:0','bottom:0',
      'width:260px',
      'z-index:8500',
      'display:flex','flex-direction:row','align-items:flex-end',
      'padding:5px 8px','gap:8px',
      'background:linear-gradient(to top, rgba(10,8,5,0.9) 50%, transparent)',
      'box-sizing:border-box'
    ].join(';');
    document.body.appendChild(wrap);

    // Flag placeholder filled by renderPathFlag()
    const flagBox = document.createElement('div');
    flagBox.id = 'path-flag-panel';
    flagBox.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:2px;min-width:52px;pointer-events:none';
    wrap.appendChild(flagBox);

    // Options wrapper
    const optWrap = document.createElement('div');
    optWrap.style.cssText = 'display:flex;flex-direction:column;align-items:flex-start;position:relative';

    // Submenu (opens upward)
    const submenu = document.createElement('div');
    submenu.id = 'options-submenu';
    submenu.style.cssText = [
      'display:none','flex-direction:column','gap:4px',
      'position:absolute','bottom:calc(100% + 4px)','left:0',
      'background:rgba(10,7,4,0.97)','border:1px solid rgba(201,168,76,0.4)',
      'border-radius:3px','padding:8px 10px',
      'box-shadow:0 4px 24px rgba(0,0,0,0.9)','z-index:9500','min-width:160px'
    ].join(';');
    const bStyle = [
      'background:none','border:1px solid rgba(201,168,76,0.3)',
      'color:#c9a84c','padding:6px 12px',
      'font-size:11px','font-family:Cinzel,serif',
      'letter-spacing:1px','cursor:pointer',
      'border-radius:2px','text-align:left',
      'white-space:nowrap','width:100%','display:block'
    ].join(';');
    const saveBtn = document.createElement('button');
    saveBtn.id='save-btn'; saveBtn.style.cssText=bStyle; saveBtn.textContent='💾 SAUVEGARDER';
    saveBtn.addEventListener('click',()=>showSaveLoadPopup('save'));
    const loadBtn = document.createElement('button');
    loadBtn.id='load-btn'; loadBtn.style.cssText=bStyle; loadBtn.textContent='📂 CHARGER';
    loadBtn.addEventListener('click',()=>showSaveLoadPopup('load'));
    const musBtn = document.createElement('button');
    musBtn.id='music-ctrl'; musBtn.style.cssText=bStyle; musBtn.textContent='🔊 SON ACTIF';
    musBtn.addEventListener('click',()=>{ const m=Music.toggleMute(); musBtn.textContent=m?'🔇 SON MUET':'🔊 SON ACTIF'; });
    const ctrlBtn = document.createElement('button');
    ctrlBtn.style.cssText=bStyle; ctrlBtn.textContent='🎮 TOUCHES & MANETTE';
    ctrlBtn.addEventListener('click',()=>{ document.getElementById('options-submenu').style.display='none'; showControlsMenu(); });
    const dispBtn = document.createElement('button');
    dispBtn.style.cssText=bStyle; dispBtn.textContent='🖥 AFFICHAGE';
    dispBtn.addEventListener('click',()=>{ document.getElementById('options-submenu').style.display='none'; showDisplayMenu(); });
    submenu.appendChild(saveBtn); submenu.appendChild(loadBtn); submenu.appendChild(musBtn);
    submenu.appendChild(ctrlBtn); submenu.appendChild(dispBtn);
    optWrap.appendChild(submenu);

    const optBtn = document.createElement('button');
    optBtn.id = 'options-btn';
    optBtn.textContent = 'OPTIONS';
    optBtn.style.cssText = [
      'background:rgba(10,7,4,0.88)','border:1px solid rgba(201,168,76,0.4)',
      'color:#c9a84c','padding:5px 11px',
      'font-size:10px','font-family:Cinzel,serif',
      'letter-spacing:1.5px','cursor:pointer','border-radius:2px',
      'box-shadow:0 2px 8px rgba(0,0,0,0.7)'
    ].join(';');
    optBtn.addEventListener('click', ()=>{
      const sm = document.getElementById('options-submenu');
      if(sm) sm.style.display = sm.style.display === 'none' ? 'flex' : 'none';
    });
    optWrap.appendChild(optBtn);
    wrap.appendChild(optWrap);
  })();

  // Start menu music on first user interaction (browser autoplay policy)
  let _menuMusicStarted = false;
  function _startMenuMusic(){
    if(_menuMusicStarted) return;
    _menuMusicStarted = true;
    Music.unlock(); Music.play('menu');
    // Add music control to intro screen
    renderMusicControl();
    document.removeEventListener('click', _startMenuMusic);
    document.removeEventListener('keydown', _startMenuMusic);
  }
  document.addEventListener('click', _startMenuMusic);
  document.addEventListener('keydown', _startMenuMusic);
  // Clicking outside popup does NOTHING - must click a button to close
  // (prevents accidental event skip)
  document.getElementById('popup-overlay').addEventListener('click',e=>{
    // Intentionally empty - popups require explicit button click
  });

  } catch(e){ console.error("DCL error:",e); if(window.onerror) window.onerror(e.message,"DOMContentLoaded",0,0,e); }
});

// ============================================================
// 🔧 CONSOLE DE DEBUG — Combo secret : taper "iran" au clavier
// ============================================================
(function(){
  let _seq = '';
  document.addEventListener('keydown', e => {
    _seq += e.key.toLowerCase();
    if(_seq.length > 8) _seq = _seq.slice(-8);
    if(_seq.endsWith('iran')) {
      _seq = '';
      openDebugConsole();
    }
  });
})();

function openDebugConsole() {
  const existing = document.getElementById('debug-overlay');
  if(existing){ existing.remove(); return; } // toggle

  const overlay = document.createElement('div');
  overlay.id = 'debug-overlay';
  overlay.style.cssText = [
    'position:fixed','bottom:20px','right:20px',
    'width:480px','max-height:80vh',
    'background:#0d0d12','border:1px solid #c9a84c',
    'border-radius:4px','z-index:9999',
    'display:flex','flex-direction:column',
    'font-family:monospace','font-size:12px',
    'box-shadow:0 0 30px rgba(201,168,76,0.3)',
  ].join(';');

  overlay.innerHTML = `
    <div style="padding:8px 12px;background:rgba(201,168,76,0.1);border-bottom:1px solid rgba(201,168,76,0.2);display:flex;justify-content:space-between;align-items:center;flex-shrink:0">
      <span style="color:#c9a84c;letter-spacing:2px;font-size:11px">⚙ CONSOLE DEBUG — IRAN STRAT</span>
      <button onclick="document.getElementById('debug-overlay').remove()" style="background:none;border:none;color:#7a6a52;cursor:pointer;font-size:16px">✕</button>
    </div>
    <div id="dbg-output" style="flex:1;overflow-y:auto;padding:8px 10px;color:#52b788;max-height:200px;min-height:80px;border-bottom:1px solid rgba(201,168,76,0.1)">
      <div style="color:#7a6a52">// Console prête — tapez une commande ou cliquez un bouton</div>
    </div>
    <div style="padding:8px;flex-shrink:0">
      <div style="display:flex;gap:6px;margin-bottom:8px">
        <input id="dbg-input" type="text" placeholder="> commande JS ou raccourci..." style="flex:1;background:#0d0d12;border:1px solid rgba(201,168,76,0.3);color:#c9a84c;padding:5px 8px;font-family:monospace;font-size:12px;outline:none">
        <button onclick="dbgRun()" style="background:rgba(201,168,76,0.15);border:1px solid rgba(201,168,76,0.4);color:#c9a84c;padding:5px 10px;cursor:pointer">⏎</button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px" id="dbg-btns"></div>
    </div>
  `;
  document.body.appendChild(overlay);

  // Enter key in input
  document.getElementById('dbg-input').addEventListener('keydown', e => {
    if(e.key === 'Enter') dbgRun();
  });

  // Build quick-action buttons
  const QUICK = [
    // ── LEADERS ──────────────────────────────────────────
    { cat:'👤 Leaders', label:'Custom Leader', fn: () => { closePopup(); setTimeout(showCustomLeaderCreator,100); } },
    { cat:'👤 Leaders', label:'Mort du leader', fn: () => showLeaderDeathEvent(G.currentLeader.id, {msg:'[DEBUG] Mort simulée.'}, null) },
    { cat:'👤 Leaders', label:'Fin de mandat', fn: () => showLeaderDeathEvent(G.currentLeader.id, {msg:'[DEBUG] Fin de mandat simulée.'}, null, true) },
    { cat:'👤 Leaders', label:'Changer leader…', fn: () => dbgPickLeader() },
    // ── FOCUS ────────────────────────────────────────────
    { cat:'📋 Focus', label:'Compléter actif', fn: () => { if(G.activeFocus) completeFocus(G.activeFocus); else dbgLog('Aucun focus actif'); } },
    { cat:'📋 Focus', label:'Compléter TOUT', fn: () => { Object.keys(FOCUSES).forEach(id=>{ if(!G.completedFocuses.includes(id)) G.completedFocuses.push(id); }); renderAll(); dbgLog('Tous les focuses complétés.'); } },
    { cat:'📋 Focus', label:'Reset focuses', fn: () => { G.completedFocuses=[]; G.activeFocus=null; G.activeFocusTurns=0; renderAll(); dbgLog('Focuses réinitialisés.'); } },
    { cat:'📋 Focus', label:'Débloquer focus…', fn: () => dbgUnlockFocus() },
    // ── STATS ────────────────────────────────────────────
    { cat:'📊 Stats', label:'Max tout (+100)', fn: () => { ['stability','legitimacy','popularity','economy','military','pp'].forEach(k=>G[k]=clamp(G[k]+100)); renderAll(); dbgLog('+100 à tout.'); } },
    { cat:'📊 Stats', label:'Crise (−50 tout)', fn: () => { ['stability','legitimacy','popularity','economy','military'].forEach(k=>G[k]=clamp(G[k]-50)); renderAll(); dbgLog('Crise déclenchée.'); } },
    { cat:'📊 Stats', label:'+500 PP', fn: () => { G.pp=clamp(G.pp+500); renderAll(); dbgLog('+500 PP.'); } },
    { cat:'📊 Stats', label:'Inflation → 80', fn: () => { G.inflation=80; renderAll(); dbgLog('Inflation à 80.'); } },
    // ── EVENTS ───────────────────────────────────────────
    { cat:'⚡ Events', label:'Event aléatoire', fn: () => { G.lastEventTurn=0; checkEvents(); dbgLog('Event forcé.'); } },
    { cat:'⚡ Events', label:'Reset events vus', fn: () => { ['seenEconCrisis','seenClericTension','seenIsraelProv','seenCoupAttempt','seenNukeWarning','seenPathNudge','seenRepOpposition','seenRepEcoTransition','seenRepMedia','seenRepUSACoalition','seenRepIRGCCoup','seenRepDiaspora','seenRepVictoryNudge','seenLeaderDeath','seenTermEnd','seenLeaderPathMismatch'].forEach(k=>{ delete G[k]; }); dbgLog('Events réinitialisés.'); } },
    { cat:'⚡ Events', label:'Crise éco event', fn: () => { G.seenEconCrisis=false; G.economy=20; checkEvents(); } },
    { cat:'⚡ Events', label:'Coup event', fn: () => { G.seenCoupAttempt=false; G.stability=25; G.factions.military=30; checkEvents(); } },
    // ── WAR ──────────────────────────────────────────────
    { cat:'⚔ Guerre', label:'Déclencher guerre ISR', fn: () => { if(!G.warWithIsrael){ G.warWithIsrael=true; G.israelWar={active:true,phase:0,iransStrategy:'conventional',turns:0,iraniCasualties:0,israeliCasualties:0,territoriesLost:0,ceasefire:false,peaceTerms:null}; } showWarScreen(); } },
    { cat:'⚔ Guerre', label:'Phase guerre → 2', fn: () => { if(G.israelWar){ G.israelWar.turns=6; showIsraelWarPhase('stalemate'); } } },
    { cat:'⚔ Guerre', label:'Fin guerre (paix)', fn: () => { if(G.israelWar) endIsraelWar('ceasefire_status_quo'); } },
    // ── DIPLOMACY ────────────────────────────────────────
    { cat:'🌍 Diplo', label:'Max USA', fn: () => { G.relations.usa=90; renderAll(); dbgLog('USA → 90.'); } },
    { cat:'🌍 Diplo', label:'Max Russie', fn: () => { G.relations.russia=90; renderAll(); dbgLog('Russie → 90.'); } },
    { cat:'🌍 Diplo', label:'Toutes relations +50', fn: () => { Object.keys(G.relations).forEach(k=>G.relations[k]=clamp((G.relations[k]||0)+50)); renderAll(); dbgLog('Relations +50.'); } },
    { cat:'🌍 Diplo', label:'Sanctions levées', fn: () => { G.nuclear.sanctions=false; renderAll(); dbgLog('Sanctions levées.'); } },
    // ── POPUPS ───────────────────────────────────────────
    { cat:'💬 Popups', label:'Custom Leader 🌟', fn: () => { closePopup(); setTimeout(showCustomLeaderCreator,100); } },
    { cat:'💬 Popups', label:'Choix de path', fn: () => showPathChoicePopup('dem_new_republic','rep') },
    { cat:'💬 Popups', label:'Victoire test', fn: () => triggerVictory('Test de victoire debug.') },
    { cat:'💬 Popups', label:'War end screen', fn: () => showWarEndScreen('armistice_strong',{turns:12,iraniCasualties:4200,israeliCasualties:1800}) },
    // ── CHEMIN ───────────────────────────────────────────
    { cat:'🗺 Path', label:'Path → REP', fn: () => { G.path='rep'; renderAll(); dbgLog('Path → rep.'); } },
    { cat:'🗺 Path', label:'Path → AYA', fn: () => { G.path='aya'; renderAll(); dbgLog('Path → aya.'); } },
    { cat:'🗺 Path', label:'Path → SHAH', fn: () => { G.path='shah'; renderAll(); dbgLog('Path → shah.'); } },
    { cat:'🗺 Path', label:'Path → COM', fn: () => { G.path='com'; renderAll(); dbgLog('Path → com.'); } },
    // ── TEMPS ────────────────────────────────────────────
    { cat:'📅 Temps', label:'+10 tours', fn: () => { for(let i=0;i<10;i++) _doNextTurn(); renderAll(); dbgLog('+10 tours simulés.'); } },
    { cat:'📅 Temps', label:'Année → 1991', fn: () => { G.year=1991; G.month=1; renderAll(); dbgLog('→ 1991.'); } },
    { cat:'📅 Temps', label:'Année → 2000', fn: () => { G.year=2000; G.month=1; renderAll(); dbgLog('→ 2000.'); } },
    { cat:'📅 Temps', label:'Année → 2024', fn: () => { G.year=2024; G.month=5; renderAll(); dbgLog('→ Mai 2024.'); } },
    { cat:'📅 Temps', label:'Année → 2030', fn: () => { G.year=2030; G.month=1; renderAll(); dbgLog('→ 2030.'); } },

    { cat:'💥 USA Strike', label:'Frappe préventive (no nukes)', fn: () => { G.nuclear.warheads=0; triggerUSAStrike('preventive'); dbgLog('Frappe préventive USA déclenchée.'); } },
    { cat:'💥 USA Strike', label:'Frappe malgré ogives', fn: () => { G.nuclear.warheads=1; triggerUSAStrike('despite_nukes'); dbgLog('Frappe USA malgré ogives.'); } },
    { cat:'💥 USA Strike', label:'Phase soumission directe', fn: () => { G.postUSAIntervention=true; resolveUSAIntervention('submit'); renderAll(); dbgLog('Phase post-USA: soumission.'); } },
    { cat:'💥 USA Strike', label:'Phase résistance directe', fn: () => { G.postUSAIntervention=true; resolveUSAIntervention('resist'); renderAll(); dbgLog('Phase post-USA: résistance.'); } },
    { cat:'💥 USA Strike', label:'Phase négociation directe', fn: () => { G.postUSAIntervention=true; resolveUSAIntervention('negotiate'); renderAll(); dbgLog('Phase post-USA: négociation.'); } },
    { cat:'💥 USA Strike', label:'Reset intervention USA', fn: () => { G.postUSAIntervention=false; G.postUSAInterventionChoice=null; G.postUSATreeRestored=false; renderAll(); dbgLog('Intervention USA réinitialisée.'); } },
    { cat:'💥 USA Strike', label:'Débloquer arbre principal (restauré)', fn: () => { G.postUSATreeRestored=true; renderAll(); dbgLog('Arbre principal restauré post-USA.'); } },
    { cat:'💥 USA Strike', label:'Leader → khameneiResistance', fn: () => { G.currentLeader=LEADERS['khameneiResistance']; renderAll(); dbgLog('Leader: Khamenei Résistance.'); } },
    { cat:'💥 USA Strike', label:'Leader → mousaviCentrist', fn: () => { G.currentLeader=LEADERS['mousaviCentrist']; renderAll(); dbgLog('Leader: Moussavi Centriste.'); } },

    { cat:'☢️ Nucléaire', label:'Pression → 98 (déclenche frappe)', fn: () => { G.nuclear.international_pressure=98; renderAll(); dbgLog('Pression nucléaire → 98.'); } },
    { cat:'☢️ Nucléaire', label:'Max programme nuc', fn: () => { G.nuclear.program=100; G.nuclear.enrichment=100; renderAll(); dbgLog('Programme nuc max.'); } },
    { cat:'☢️ Nucléaire', label:'+1 ogive nucléaire', fn: () => { G.nuclear.warheads=(G.nuclear.warheads||0)+1; renderAll(); dbgLog('+1 ogive.'); } },
    { cat:'☢️ Nucléaire', label:'Reset nucléaire', fn: () => { G.nuclear={program:0,enrichment:0,warheads:0,international_pressure:0,sanctions:false}; renderAll(); dbgLog('Programme nuc réinitialisé.'); } },

    { cat:'🐊 Paydari', label:'Débloquer Paydari (path+leader)', fn: () => { G.path='paydari'; if(!G.completedFocuses.includes('aya_supreme_power')) G.completedFocuses.push('aya_supreme_power'); if(!G.completedFocuses.includes('paydari_rise')) G.completedFocuses.push('paydari_rise'); G.currentLeader=LEADERS['mesbahYazdi']||G.currentLeader; renderAll(); dbgLog('Path Paydari + Mesbah Yazdi activés.'); } },

    { cat:'👸 Farah/Iman', label:'Activer Farah comme leader', fn: () => { G.path='shah'; G.currentLeader=LEADERS['shahbanu']; if(!G.completedFocuses.includes('farah_iron_lady')) G.completedFocuses.push('farah_iron_lady'); renderAll(); dbgLog('Farah Pahlavi activée.'); } },
    { cat:'👸 Farah/Iman', label:'Activer Iman (année 2025)', fn: () => { G.year=2025; G.path='shah'; if(!G.completedFocuses.includes('farah_iman_succession')) G.completedFocuses.push('farah_iman_succession'); G.currentLeader=LEADERS['imanPahlavi']; renderAll(); dbgLog('Iman Pahlavi activée (2025).'); } },

    { cat:'🎯 Game Over', label:'Tester game over stabilité', fn: () => { G.stability=0; checkGameOver(); } },
    { cat:'🎯 Game Over', label:'Tester game over économie', fn: () => { G.economy=0; checkGameOver(); } },
    { cat:'🎯 Game Over', label:'Victoire Shah', fn: () => triggerVictory('shah') },
    { cat:'🎯 Game Over', label:'Victoire Aya', fn: () => triggerVictory('aya') },
  ];

  // Group by category
  const cats = {};
  QUICK.forEach(q => { (cats[q.cat]||(cats[q.cat]=[])).push(q); });

  const btnsDiv = document.getElementById('dbg-btns');
  // Build category headers + buttons
  btnsDiv.style.cssText = 'display:flex;flex-direction:column;gap:4px;max-height:280px;overflow-y:auto;padding-right:4px';
  Object.entries(cats).forEach(([cat, items]) => {
    const catDiv = document.createElement('div');
    catDiv.innerHTML = `<div style="color:#7a6a52;font-size:10px;letter-spacing:1px;padding:3px 0 2px">${cat}</div>`;
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;flex-wrap:wrap;gap:3px;margin-bottom:2px';
    items.forEach(q => {
      const b = document.createElement('button');
      b.textContent = q.label;
      b.style.cssText = 'background:rgba(255,255,255,0.04);border:1px solid rgba(201,168,76,0.2);color:#c9a84c;padding:3px 7px;cursor:pointer;font-size:10px;font-family:monospace;white-space:nowrap';
      b.addEventListener('click', () => {
        try { q.fn(); } catch(e) { dbgLog('Erreur: '+e.message, true); }
      });
      b.addEventListener('mouseenter', () => b.style.background='rgba(201,168,76,0.15)');
      b.addEventListener('mouseleave', () => b.style.background='rgba(255,255,255,0.04)');
      row.appendChild(b);
    });
    catDiv.appendChild(row);
    btnsDiv.appendChild(catDiv);
  });
}

function dbgLog(msg, isErr=false) {
  const out = document.getElementById('dbg-output');
  if(!out) return;
  const line = document.createElement('div');
  line.style.color = isErr ? '#e74c3c' : '#52b788';
  line.textContent = '> ' + msg;
  out.appendChild(line);
  out.scrollTop = out.scrollHeight;
}

function dbgRun() {
  const inp = document.getElementById('dbg-input');
  if(!inp) return;
  const cmd = inp.value.trim();
  if(!cmd) return;
  dbgLog('$ ' + cmd);
  inp.value = '';
  // Built-in shortcuts
  const shortcuts = {
    'help': () => dbgLog('Commandes: setleader(id), setpath(path), setstat(stat,val), completefocus(id), setevent(id), setrelation(country,val), settime(year,month)'),
    'state': () => dbgLog(JSON.stringify({turn:G.turn,year:G.year,path:G.path,leader:G.currentLeader?.name,stab:G.stability,eco:G.economy,pp:G.pp})),
    'leaders': () => dbgLog(Object.keys(LEADERS).join(', ')),
    'focuses': () => dbgLog(Object.keys(FOCUSES).slice(0,20).join(', ')+'…'),
    'path': () => dbgLog('Path actuel: ' + (G.path||'aucun')),
  };
  // Parse shorthand commands
  const matchers = [
    { re:/^setleader\((.+)\)$/, fn: m => { const l=LEADERS[m[1]]; if(l){G.currentLeader=l;renderAll();dbgLog('Leader → '+l.name);}else dbgLog('Leader inconnu: '+m[1],true); } },
    { re:/^setpath\((.+)\)$/, fn: m => { G.path=m[1]; renderAll(); dbgLog('Path → '+m[1]); } },
    { re:/^setstat\((\w+),\s*(-?\d+)\)$/, fn: m => { G[m[1]]=parseInt(m[2]); renderAll(); dbgLog(m[1]+' = '+m[2]); } },
    { re:/^completefocus\((.+)\)$/, fn: m => { if(!G.completedFocuses.includes(m[1])) G.completedFocuses.push(m[1]); renderAll(); dbgLog('Focus complété: '+m[1]); } },
    { re:/^setrelation\((\w+),\s*(-?\d+)\)$/, fn: m => { G.relations[m[1]]=parseInt(m[2]); renderAll(); dbgLog('Relation '+m[1]+' = '+m[2]); } },
    { re:/^settime\((\d+),\s*(\d+)\)$/, fn: m => { G.year=parseInt(m[1]);G.month=parseInt(m[2]);renderAll();dbgLog('Temps → '+m[1]+'/'+m[2]); } },
    { re:/^setinflation\((-?\d+)\)$/, fn: m => { G.inflation=parseInt(m[1]); renderAll(); dbgLog('Inflation → '+m[1]); } },
    { re:/^popup\((.+)\)$/, fn: m => { try{ eval(m[1]+'()'); } catch(e){ dbgLog('Popup erreur: '+e.message,true); } } },
  ];
  if(shortcuts[cmd.toLowerCase()]) { shortcuts[cmd.toLowerCase()](); return; }
  for(const {re, fn} of matchers) {
    const m = cmd.match(re);
    if(m){ try{ fn(m); } catch(e){ dbgLog('Erreur: '+e.message,true); } return; }
  }
  // Raw JS eval as last resort
  try {
    const result = eval(cmd);
    if(result !== undefined) dbgLog(JSON.stringify(result));
    else { renderAll(); dbgLog('OK'); }
  } catch(e) {
    dbgLog('Erreur: '+e.message, true);
  }
}

function dbgPickLeader() {
  const ids = Object.keys(LEADERS);
  const out = document.getElementById('dbg-output');
  if(!out) return;
  out.innerHTML += '<div style="color:#c9a84c;margin-top:4px">Choisir un leader :</div>';
  ids.forEach(id => {
    const l = LEADERS[id];
    const span = document.createElement('span');
    span.style.cssText = 'color:#7a6a52;cursor:pointer;margin-right:8px;display:inline-block';
    span.textContent = l.portrait+' '+id;
    span.addEventListener('click', () => {
      G.currentLeader = l; renderAll();
      dbgLog('Leader → '+l.name);
      out.querySelectorAll('[data-leader-pick]').forEach(el=>el.remove());
    });
    span.setAttribute('data-leader-pick','1');
    out.appendChild(span);
  });
  out.scrollTop = out.scrollHeight;
}

function dbgUnlockFocus() {
  const cmd = prompt('ID du focus à débloquer (ex: rep_free_elections) :');
  if(!cmd) return;
  if(!G.completedFocuses.includes(cmd)) G.completedFocuses.push(cmd);
  renderAll();
  dbgLog('Focus débloqué: '+cmd);
}

