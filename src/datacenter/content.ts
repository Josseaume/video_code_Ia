// Tous les textes et chiffres de la vidéo — à adapter au vrai projet.
// ⚠️ Chiffres fictifs, pour la démonstration.
export const PROJECT = {
  name: ['oise', 'datapark'] as [string, string],
  tagline: 'Campus numérique bas carbone',
  hectares: 12,
  megawatts: 40,
  jobs: 150,
  homesHeated: 8000,
  parisDistance: '50 KM',
  site: {lon: 2.45, lat: 49.4, label: 'Le site'},
  cities: [
    {name: 'Beauvais', lon: 2.08, lat: 49.43, main: true},
    {name: 'Compiègne', lon: 2.83, lat: 49.42, main: true},
    {name: 'Creil', lon: 2.47, lat: 49.26},
    {name: 'Noyon', lon: 3.0, lat: 49.58},
  ],
  // Carte de la scène 6 en version Normandie (site/cities ci-dessus restent ceux de l'Oise).
  normandie: {
    caenDistance: '45 KM',
    site: {lon: -0.1, lat: 48.85, label: 'Le site'},
    link: {lon: -0.37, lat: 49.18, label: ''},
    cities: [
      {name: 'Caen', lon: -0.37, lat: 49.18, main: true},
      {name: 'Rouen', lon: 1.1, lat: 49.44, main: true},
      {name: 'Le Havre', lon: 0.11, lat: 49.49},
      {name: 'Cherbourg', lon: -1.62, lat: 49.64},
      {name: 'Évreux', lon: 1.15, lat: 49.02},
      {name: 'Alençon', lon: 0.09, lat: 48.43},
    ],
  },
  milestones: [
    {year: '2026', label: 'Concertation', photo: 'fields1'},
    {year: '2027', label: 'Permis & travaux', photo: 'crane'},
    {year: '2028', label: 'Raccordement', photo: 'power'},
    {year: '2029', label: 'Mise en service', photo: 'servers4'},
  ],
  verbs: ['HÉBERGER', 'CONNECTER', 'CHAUFFER', 'EMPLOYER'],
};
