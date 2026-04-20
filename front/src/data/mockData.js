export const ZONES_DATA = [
  { id:1,  nom:"Centre-ville Antananarivo", lat:-18.9101, lon:47.5311, type:"URBAIN",   risque:"CRITIQUE", region:"Analamanga",     desc:"Zone de forte densité urbaine" },
  { id:2,  nom:"Port de Toamasina",         lat:-18.1492, lon:49.4022, type:"COTIER",   risque:"ELEVE",    region:"Atsinanana",     desc:"Zone côtière exposée aux cyclones" },
  { id:3,  nom:"Forêt de Ranomafana",       lat:-21.2500, lon:47.4500, type:"FORET",    risque:"MOYEN",    region:"Haute Matsiatra",desc:"Parc national menacé" },
  { id:4,  nom:"Plaine de Mahajanga",       lat:-15.7167, lon:46.3167, type:"COTIER",   risque:"ELEVE",    region:"Boeny",          desc:"Zone inondable" },
  { id:5,  nom:"Parc Isalo",               lat:-22.5000, lon:45.3500, type:"MONTAGNE", risque:"FAIBLE",   region:"Ihorombe",       desc:"Parc naturel protégé" },
  { id:6,  nom:"Zone agricole Fianarantsoa",lat:-21.4527, lon:47.0856, type:"AGRICOLE", risque:"MOYEN",    region:"Haute Matsiatra",desc:"Région agricole" },
  { id:7,  nom:"Nosy Be",                  lat:-13.3333, lon:48.2667, type:"COTIER",   risque:"MOYEN",    region:"Diana",          desc:"Île touristique" },
  { id:8,  nom:"Diego Suarez",             lat:-12.3644, lon:49.3117, type:"URBAIN",   risque:"ELEVE",    region:"Diana",          desc:"Ville portuaire nord" },
  { id:9,  nom:"Taolagnaro",               lat:-25.0314, lon:46.9879, type:"COTIER",   risque:"CRITIQUE", region:"Anosy",          desc:"Zone côtière sud" },
  { id:10, nom:"Lac Alaotra",              lat:-17.5000, lon:48.5000, type:"AGRICOLE", risque:"FAIBLE",   region:"Alaotra-Mangoro",desc:"Riziculture" },
];

export const REGIONS_DATA = [
  { id:1, nom:"Analamanga",      capitale:"Antananarivo", population:3500000, superficie:16911 },
  { id:2, nom:"Atsinanana",      capitale:"Toamasina",    population:1200000, superficie:18820 },
  { id:3, nom:"Boeny",           capitale:"Mahajanga",    population:700000,  superficie:31046 },
  { id:4, nom:"Diana",           capitale:"Antsiranana",  population:620000,  superficie:19266 },
  { id:5, nom:"Haute Matsiatra", capitale:"Fianarantsoa", population:1100000, superficie:21080 },
];

export const COLORS = {
  CRITIQUE: "#e53935",
  ELEVE:    "#fb8c00",
  MOYEN:    "#fdd835",
  FAIBLE:   "#43a047",
};

export const TYPE_ICONS = {
  URBAIN:   "🏙️",
  COTIER:   "🌊",
  FORET:    "🌿",
  MONTAGNE: "⛰️",
  AGRICOLE: "🌾",
  RURAL:    "🏡",
};
