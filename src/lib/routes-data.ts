export type Route = {
  id: string;
  name: string;
  county: string;
  difficulty: string;
  difficultyTone: "terracotta" | "ink";
  distanceKm: number;
  elevationM: number;
  hours: string;
  region: string;
  center: [number, number];
  path: [number, number][];
  tape: { width: number; height: number; top: number; left: string; rotate: number; bg: string };
  rotate: number;
  align: "start" | "end";
  width: string;
  stages: { title: string; note: string; time: string }[];
};

export const routes: Route[] = [
  {
    id: "zlasti-cerbal",
    name: "Zlaști - Cerbăl",
    county: "Hunedoara (HD)",
    difficulty: "EXPERT",
    difficultyTone: "terracotta",
    distanceKm: 52.4,
    elevationM: 1340,
    hours: "~4h",
    region: "Ținutul Pădurenilor, Hunedoara",
    center: [45.7607, 22.9015],
    path: [
      [45.76, 22.9],
      [45.77, 22.92],
      [45.78, 22.91],
      [45.8, 22.93],
    ],
    tape: { width: 60, height: 24, top: -12, left: "50%", rotate: 2, bg: "rgba(210, 190, 150, 0.4)" },
    rotate: -3,
    align: "end",
    width: "92%",
    stages: [
      { title: "Urcarea spre Cerbăl", note: "Panta medie 7%, asfalt rugos tipic montan.", time: "1h 20min" },
      { title: "Creasta Pădurenilor", note: "Drum pietruit, panorame deosebite spre Retezat.", time: "2h 00min" },
    ],
  },
  {
    id: "rimetea-coltesti",
    name: "Rimetea - Colțești",
    county: "Alba (AB)",
    difficulty: "UȘOR",
    difficultyTone: "ink",
    distanceKm: 18.5,
    elevationM: 350,
    hours: "~2h",
    region: "Munții Trascău, Alba",
    center: [46.4523, 23.5715],
    path: [
      [46.45, 23.57],
      [46.44, 23.58],
      [46.43, 23.59],
      [46.42, 23.6],
    ],
    tape: { width: 60, height: 24, top: -12, left: "50%", rotate: -6, bg: "rgba(210, 190, 150, 0.35)" },
    rotate: 2,
    align: "start",
    width: "92%",
    stages: [
      { title: "Ieșirea din Rimetea", note: "Drum de vale, asfalt bun, încălzire lejeră.", time: "0h 35min" },
      { title: "Cetatea Colțești", note: "Scurtă rampă spre ruine, priveliște spre Piatra Secuiului.", time: "1h 10min" },
    ],
  },
  {
    id: "transapuseana",
    name: "Transapuseana",
    county: "Alba (AB)",
    difficulty: "EPIC",
    difficultyTone: "terracotta",
    distanceKm: 78,
    elevationM: 1950,
    hours: "~7h",
    region: "Munții Apuseni, Alba",
    center: [46.4, 22.95],
    path: [
      [46.4, 22.95],
      [46.42, 22.99],
      [46.45, 23.02],
      [46.48, 23.08],
    ],
    tape: { width: 70, height: 20, top: -10, left: "50%", rotate: 8, bg: "rgba(180, 210, 190, 0.3)" },
    rotate: -4,
    align: "start",
    width: "92%",
    stages: [
      { title: "Urcarea din Câmpeni", note: "Rampe lungi, umbră puțină până la primul pas.", time: "2h 30min" },
      { title: "Creasta Apusenilor", note: "Asfalt proaspăt, coborâri rapide între pășuni.", time: "3h 00min" },
    ],
  },
  {
    id: "cheile-turzii",
    name: "Cheile Turzii Loop",
    county: "Cluj (CJ)",
    difficulty: "MEDIU",
    difficultyTone: "ink",
    distanceKm: 22.4,
    elevationM: 420,
    hours: "~2h30",
    region: "Cheile Turzii, Cluj",
    center: [46.5606, 23.6811],
    path: [
      [46.56, 23.68],
      [46.565, 23.69],
      [46.57, 23.7],
      [46.575, 23.71],
    ],
    tape: { width: 50, height: 24, top: -8, left: "20%", rotate: -12, bg: "rgba(210, 190, 150, 0.4)" },
    rotate: 3,
    align: "end",
    width: "90%",
    stages: [
      { title: "Tur pe platou", note: "Drumuri agricole, pietriș mărunt și vânt lateral.", time: "1h 00min" },
      { title: "Coborârea spre chei", note: "Serpentine scurte, atenție la turiști pe potecă.", time: "1h 20min" },
    ],
  },
  {
    id: "fizes-valisoara-brad",
    name: "Fizeș - Vălișoara - Brad",
    county: "Hunedoara (HD)",
    difficulty: "AVANSAT",
    difficultyTone: "terracotta",
    distanceKm: 33,
    elevationM: 450,
    hours: "~3h15",
    region: "Fosta cale ferată Deva - Brad, Hunedoara",
    center: [46.0333, 22.9667],
    path: [
      [45.98, 22.98],
      [46.01, 22.95],
      [46.04, 22.93],
      [46.13, 22.79],
    ],
    tape: { width: 60, height: 22, top: -10, left: "50%", rotate: -4, bg: "rgba(210, 190, 150, 0.4)" },
    rotate: -2,
    align: "start",
    width: "92%",
    stages: [
      { title: "Fizeș -> Vălișoara", note: "Urcare ușoară pe terasamentul pietros al fostei căi ferate.", time: "1h 10min" },
      { title: "Tuneluri și viaducte", note: "Zona cea mai spectaculoasă, necesită lanternă puternică.", time: "0h 50min" },
    ],
  },
  {
    id: "salicea-ciurila-micresti",
    name: "Sălicea - Ciurila - Micrești",
    county: "Cluj (CJ)",
    difficulty: "MEDIU",
    difficultyTone: "ink",
    distanceKm: 28,
    elevationM: 380,
    hours: "~2h",
    region: "Podișul Someșan, Cluj",
    center: [46.6667, 23.5333],
    path: [
      [46.7, 23.57],
      [46.68, 23.55],
      [46.66, 23.53],
      [46.65, 23.5],
    ],
    tape: { width: 55, height: 24, top: -12, left: "30%", rotate: 7, bg: "rgba(180, 210, 190, 0.3)" },
    rotate: 2,
    align: "end",
    width: "90%",
    stages: [
      { title: "Cluj -> Sălicea Deal", note: "Urcare prin Făget, asfalt bun, apoi rulare pe platou.", time: "0h 25min" },
      { title: "Lacurile Micrești", note: "Coborâre spre salba de lacuri piscicole, peisaj deschis.", time: "0h 50min" },
    ],
  },
  {
    id: "defileul-somesul-rece",
    name: "Defileul Someșul Rece",
    county: "Cluj (CJ)",
    difficulty: "UȘOR",
    difficultyTone: "ink",
    distanceKm: 34,
    elevationM: 290,
    hours: "~2h",
    region: "Someșul Rece, Cluj",
    center: [46.7333, 23.3],
    path: [
      [46.74, 23.36],
      [46.73, 23.31],
      [46.72, 23.26],
      [46.71, 23.21],
    ],
    tape: { width: 50, height: 22, top: -10, left: "50%", rotate: -8, bg: "rgba(210, 190, 150, 0.35)" },
    rotate: -3,
    align: "start",
    width: "90%",
    stages: [
      { title: "Baraj Gilău -> Uzină", note: "Asfalt umbros mărginit de pădure, pe malul apei.", time: "1h 00min" },
      { title: "Retur pe aceeași rută", note: "Coborâre lină înapoi spre punctul de plecare.", time: "0h 55min" },
    ],
  },
  {
    id: "toscania-clujului-vultureni",
    name: "Toscania Clujului",
    county: "Cluj (CJ)",
    difficulty: "MEDIU",
    difficultyTone: "ink",
    distanceKm: 38,
    elevationM: 520,
    hours: "~2h30",
    region: "Chinteni - Vultureni, Cluj",
    center: [46.9, 23.5],
    path: [
      [46.85, 23.55],
      [46.9, 23.5],
      [46.93, 23.46],
      [46.88, 23.52],
    ],
    tape: { width: 62, height: 24, top: -12, left: "50%", rotate: 5, bg: "rgba(210, 190, 150, 0.4)" },
    rotate: 3,
    align: "end",
    width: "92%",
    stages: [
      { title: "Chinteni -> Vultureni", note: "Dealuri deschise, priveliști toscane, asfalt acceptabil.", time: "1h 00min" },
      { title: "Vultureni -> Feiurdeni", note: "Platouri agricole și coborâri line.", time: "0h 45min" },
    ],
  },
  {
    id: "mamut-alba-iulia",
    name: "Dealul Mamut & Cetatea Alba",
    county: "Alba (AB)",
    difficulty: "UȘOR",
    difficultyTone: "ink",
    distanceKm: 22,
    elevationM: 350,
    hours: "~1h30",
    region: "Alba Iulia, Alba",
    center: [46.0733, 23.5703],
    path: [
      [46.0667, 23.5708],
      [46.0733, 23.5603],
      [46.08, 23.55],
      [46.0733, 23.5703],
    ],
    tape: { width: 58, height: 22, top: -10, left: "25%", rotate: -10, bg: "rgba(180, 210, 190, 0.3)" },
    rotate: -2,
    align: "start",
    width: "90%",
    stages: [
      { title: "Cetate -> Pista Mamut", note: "Urcare lină pe pista dedicată din pădurea Mamut.", time: "0h 35min" },
      { title: "Turul Cetății Alba Carolina", note: "Rulare lejeră pe alei pietonale și fortificații.", time: "0h 35min" },
    ],
  },
];

export const counties = ["Toate", "Cluj (CJ)", "Alba (AB)", "Hunedoara"];

export function getRoute(id: string) {
  return routes.find((r) => r.id === id);
}
