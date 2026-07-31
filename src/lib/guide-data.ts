import { routes } from "./routes-data";
import photoZlasti from "@/assets/trail-zlasti.jpg";
import photoRimetea from "@/assets/trail-rimetea.jpg";
import photoTransapuseana from "@/assets/trail-transapuseana.jpg";
import photoCheileTurzii from "@/assets/trail-cheile-turzii.jpg";
import photoFizes from "@/assets/trail-fizes.jpg";
import photoSalicea from "@/assets/trail-salicea.jpg";
import photoSomesulRece from "@/assets/trail-somesul-rece.jpg";
import photoToscania from "@/assets/trail-toscania.jpg";
import photoAlba from "@/assets/trail-alba.jpg";

export type GuideStage = {
  title: string;
  note: string;
  km: string;
  elev: string;
};

export type Guide = {
  title: string;
  subtitle: string;
  photo: string;
  caption: string;
  weather: { place: string; text: string };
  pitStops: { name: string; kind: string; icon: string }[];
  pitStopsLink: string;
  parking: { name: string; note: string; mapsQuery: string };
  gear: string[];
  stages: GuideStage[];
};


export const guides: Record<string, Guide> = {
  "zlasti-cerbal": {
    title: "Zlaști ➔ Cerbăl ➔ Pista Ulm",
    subtitle: "Expediție MTB • Munții Poiana Ruscă",
    photo: photoZlasti,
    caption: "Ținutul Pădurenilor, Mai 2024",
    weather: { place: "Hunedoara", text: "22°C Însorit" },
    pitStops: [
      { name: "Urban by WERK", kind: "Coffee & Burgers", icon: "stars" },
      { name: "Popasul Castelului", kind: "Mâncare Tradițională", icon: "restaurant_menu" },
    ],
    pitStopsLink: "https://www.google.com/maps/search/restaurante+Hunedoara",
    parking: {
      name: "Parcare Canton 1 Zlaști",
      note: "Loc sigur pentru a lăsa mașina înainte de a începe expediția.",
      mapsQuery: "Parcare Canton 1 Zlaști, Hunedoara",
    },
    gear: ["Anvelope 2.2\"+", "2L Apă (Minim)", "GPS Offline", "Kit Pană"],
    stages: [
      {
        title: "Valea Zlaștiului",
        note: "Încălzire pe asfalt rugos și drum pietruit de-a lungul pârâului. Pantă ușoară.",
        km: "12 km",
        elev: "+150m",
      },
      {
        title: "Urcarea Cerbăl",
        note: "Segmentul cel mai tehnic. Pante de peste 12% prin pădure de foioase. Necesită tracțiune bună.",
        km: "8.5 km",
        elev: "+680m",
      },
      {
        title: "Creasta Ulm",
        note: "Panorama deschisă spre Masivul Retezat. Drum de creastă expus vântului.",
        km: "15 km",
        elev: "+/- 200m",
      },
      {
        title: "Coborârea Pista Ulm",
        note: "Single-track rapid prin poieni, terminând cu un drum forestier lat spre Hunedoara.",
        km: "16.9 km",
        elev: "-1040m",
      },
    ],
  },
  "rimetea-coltesti": {
    title: "Rimetea ➔ Colțești",
    subtitle: "Tură ușoară • Munții Trascău",
    photo: photoRimetea,
    caption: "Piatra Secuiului, Iunie 2024",
    weather: { place: "Alba", text: "19°C Variabil" },
    pitStops: [
      { name: "Casa Rimetea", kind: "Bucătărie maghiară", icon: "stars" },
      { name: "Bistro Colțești", kind: "Cafea & Gustări", icon: "restaurant_menu" },
    ],
    pitStopsLink: "https://www.google.com/maps/search/restaurante+Rimetea",
    parking: {
      name: "Parcare centru Rimetea",
      note: "Parcare în piața satului, la câțiva metri de start.",
      mapsQuery: "Parcare centru Rimetea, Alba",
    },
    gear: ["Cameră rezervă", "1.5L Apă", "Windstopper", "Kit Pană"],
    stages: [
      {
        title: "Ieșirea din Rimetea",
        note: "Drum de vale, asfalt bun, încălzire lejeră printre case cu ferestre albe.",
        km: "6 km",
        elev: "+90m",
      },
      {
        title: "Cetatea Colțești",
        note: "Scurtă rampă spre ruine, priveliște deschisă spre Piatra Secuiului.",
        km: "7.5 km",
        elev: "+180m",
      },
      {
        title: "Retur pe valea Aiudului",
        note: "Coborâre lină pe drum pietruit, final rulat rapid.",
        km: "5 km",
        elev: "-270m",
      },
    ],
  },
  transapuseana: {
    title: "Transapuseana",
    subtitle: "Epic road • Munții Apuseni",
    photo: photoTransapuseana,
    caption: "Creasta Apusenilor, Iulie 2024",
    weather: { place: "Alba", text: "17°C Nori" },
    pitStops: [
      { name: "Han Câmpeni", kind: "Ciorbe & Grătar", icon: "stars" },
      { name: "Cabana Poieni", kind: "Refill & Cafea", icon: "restaurant_menu" },
    ],
    pitStopsLink: "https://www.google.com/maps/search/restaurante+Campeni",
    parking: {
      name: "Parcare Câmpeni",
      note: "Parcare publică lângă centru, punct clasic de start pentru Transapuseana.",
      mapsQuery: "Parcare centru Câmpeni, Alba",
    },
    gear: ["Jachetă ploaie", "3L Apă", "Baterie externă", "Kit Pană"],
    stages: [
      {
        title: "Urcarea din Câmpeni",
        note: "Rampe lungi, umbră puțină până la primul pas. Ritm constant obligatoriu.",
        km: "24 km",
        elev: "+920m",
      },
      {
        title: "Platoul Apusean",
        note: "Asfalt proaspăt printre pășuni, vânt lateral pe porțiunile deschise.",
        km: "31 km",
        elev: "+680m",
      },
      {
        title: "Coborârea spre vale",
        note: "Serpentine rapide, atenție la pietriș în curbele umbrite.",
        km: "23 km",
        elev: "-1400m",
      },
    ],
  },
  "cheile-turzii": {
    title: "Cheile Turzii Loop",
    subtitle: "Gravel loop • Cheile Turzii",
    photo: photoCheileTurzii,
    caption: "Platoul Turzii, Aprilie 2024",
    weather: { place: "Cluj", text: "20°C Însorit" },
    pitStops: [
      { name: "Cabana Cheile Turzii", kind: "Mâncare Tradițională", icon: "stars" },
      { name: "Terasa Petreștilor", kind: "Cafea & Limonadă", icon: "restaurant_menu" },
    ],
    pitStopsLink: "https://www.google.com/maps/search/restaurante+Cheile+Turzii",
    parking: {
      name: "Parcare Cheile Turzii",
      note: "Parcare amenajată la intrarea în rezervație, cu plată pe oră.",
      mapsQuery: "Parcare Cheile Turzii, Cluj",
    },
    gear: ["Anvelope gravel", "2L Apă", "Ochelari praf", "Kit Pană"],
    stages: [
      {
        title: "Tur pe platou",
        note: "Drumuri agricole, pietriș mărunt și vânt lateral constant.",
        km: "9 km",
        elev: "+150m",
      },
      {
        title: "Coborârea spre chei",
        note: "Serpentine scurte, atenție la turiști pe potecă.",
        km: "7.4 km",
        elev: "-230m",
      },
      {
        title: "Retur prin Petreștii de Jos",
        note: "Rulaj lejer pe asfalt, final cu o rampă scurtă spre parcare.",
        km: "6 km",
        elev: "+80m",
      },
    ],
  },
  "fizes-valisoara-brad": {
    title: "Fizeș ➔ Vălișoara ➔ Brad",
    subtitle: "Aventură MTB • Fosta cale ferată Deva - Brad",
    photo: photoFizes,
    caption: "Terasamentul abandonat, Hunedoara",
    weather: { place: "Brad", text: "18°C Variabil" },
    pitStops: [
      { name: "Popas Vălișoara", kind: "Ciorbe & Grătar", icon: "stars" },
      { name: "Cofetărie Brad", kind: "Cafea & Dulciuri", icon: "restaurant_menu" },
    ],
    pitStopsLink: "https://www.google.com/maps/search/restaurante+Brad+Hunedoara",
    parking: {
      name: "Parcare Fizeș (fosta haltă)",
      note: "Lângă pod sau fosta haltă din localitatea Fizeș.",
      mapsQuery: "Fizes Hunedoara halta",
    },
    gear: ["Lanternă puternică", "Anvelope late", "2L Apă", "Kit Pană"],
    stages: [
      {
        title: "Fizeș -> Vălișoara",
        note: "Urcare ușoară pe terasamentul pietros al fostei căi ferate. Atenție la balastul mare și la vegetația care a recuperat parțial șina.",
        km: "12 km",
        elev: "+180m",
      },
      {
        title: "Tuneluri și viaducte",
        note: "Zona cea mai spectaculoasă. Necesită lanternă puternică pentru trecerea prin tunelurile de pe traseu.",
        km: "8 km",
        elev: "+120m",
      },
      {
        title: "Vălișoara -> Brad",
        note: "Coborâre spre depresiunea Bradului, pe alocuri drumuri de tractor sau pietriș compactat.",
        km: "12 km",
        elev: "-450m",
      },
    ],
  },
  "salicea-ciurila-micresti": {
    title: "Sălicea ➔ Ciurila ➔ Lacurile Micrești",
    subtitle: "Circuit gravel • Podișul Someșan",
    photo: photoSalicea,
    caption: "Salba de lacuri, Cluj",
    weather: { place: "Cluj", text: "20°C Însorit" },
    pitStops: [
      { name: "Terasa Ciurila", kind: "Pescăresc & Grătar", icon: "stars" },
      { name: "Cabana Făget", kind: "Cafea & Refill", icon: "restaurant_menu" },
    ],
    pitStopsLink: "https://www.google.com/maps/search/restaurante+Ciurila+Cluj",
    parking: {
      name: "Parcare Pădurea Făget",
      note: "Zona ieșire Sălicea; alternativ Cluj-Arena pentru extinderea traseului.",
      mapsQuery: "Padurea Faget Cluj-Napoca parcare",
    },
    gear: ["Anvelope gravel", "2L Apă", "Ochelari praf", "Kit Pană"],
    stages: [
      {
        title: "Cluj / Sălicea -> Sălicea Deal",
        note: "Urcare dinspre oraș prin Făget, asfalt bun la început, apoi rulare pe platou.",
        km: "6 km",
        elev: "+150m",
      },
      {
        title: "Sălicea -> Lacurile Micrești",
        note: "Coborâre spre salba de lacuri piscicole, peisaj deschis, drumuri agricole bune.",
        km: "12 km",
        elev: "-120m",
      },
      {
        title: "Ciurila -> Sălicea",
        note: "Urcare lină înapoi spre creastă și retur la punctul de start.",
        km: "10 km",
        elev: "+230m",
      },
    ],
  },
  "defileul-somesul-rece": {
    title: "Defileul Someșul Rece",
    subtitle: "Tur-retur • Valea Someșului Rece",
    photo: photoSomesulRece,
    caption: "Defileul umbros, Cluj",
    weather: { place: "Gilău", text: "17°C Nori" },
    pitStops: [
      { name: "Han Gilău", kind: "Mâncare Tradițională", icon: "stars" },
      { name: "Chioșc Baraj", kind: "Refill & Cafea", icon: "restaurant_menu" },
    ],
    pitStopsLink: "https://www.google.com/maps/search/restaurante+Gilau+Cluj",
    parking: {
      name: "Parcare Baraj Gilău",
      note: "Parcare la baraj sau la intrarea în defileul Someșul Rece.",
      mapsQuery: "Baraj Gilau Cluj parcare",
    },
    gear: ["Windstopper", "1.5L Apă", "Lumini", "Kit Pană"],
    stages: [
      {
        title: "Baraj Gilău -> Uzina Someșul Rece",
        note: "Rulare pe asfalt mărginit de pădure, umbros, ușor vălurit pe malul apei.",
        km: "17 km",
        elev: "+290m",
      },
      {
        title: "Retur pe aceeași rută",
        note: "Coborâre lină înapoi spre punctul de plecare.",
        km: "17 km",
        elev: "-290m",
      },
    ],
  },
  "toscania-clujului-vultureni": {
    title: "Toscania Clujului",
    subtitle: "Circuit colinar • Chinteni - Vultureni - Feiurdeni",
    photo: photoToscania,
    caption: "Colinele transilvănene, Cluj",
    weather: { place: "Chinteni", text: "21°C Însorit" },
    pitStops: [
      { name: "Terasa Chinteni", kind: "Grătar & Limonadă", icon: "stars" },
      { name: "Magazin Vultureni", kind: "Refill apă", icon: "restaurant_menu" },
    ],
    pitStopsLink: "https://www.google.com/maps/search/restaurante+Chinteni+Cluj",
    parking: {
      name: "Parcare Chinteni (zona lacului)",
      note: "Parcare lângă lacul din Chinteni, start clasic pentru buclă.",
      mapsQuery: "Chinteni lac parcare Cluj",
    },
    gear: ["Cremă solară", "2L Apă", "Windstopper", "Kit Pană"],
    stages: [
      {
        title: "Chinteni -> Vultureni",
        note: "Dealuri deschise, priveliști asemănătoare Toscanei, asfalt acceptabil.",
        km: "15 km",
        elev: "+240m",
      },
      {
        title: "Vultureni -> Feiurdeni",
        note: "Platouri agricole și coborâri line.",
        km: "12 km",
        elev: "+120m",
      },
      {
        title: "Feiurdeni -> Chinteni",
        note: "Ultima urcare moderată și retur la mașină.",
        km: "11 km",
        elev: "+160m",
      },
    ],
  },
  "mamut-alba-iulia": {
    title: "Pista Dealul Mamut & Cetatea Alba Iulia",
    subtitle: "Circuit mixt • Pădure + urban istoric",
    photo: photoAlba,
    caption: "Alba Carolina, Alba",
    weather: { place: "Alba Iulia", text: "23°C Însorit" },
    pitStops: [
      { name: "Bistro Cetate", kind: "Cafea & Brunch", icon: "stars" },
      { name: "Terasa Mamut", kind: "Gustări", icon: "restaurant_menu" },
    ],
    pitStopsLink: "https://www.google.com/maps/search/restaurante+Alba+Iulia",
    parking: {
      name: "Parcare Cetatea Alba Carolina",
      note: "Parcare la intrarea în cetate, start pentru Traseul Celor Trei Fortificații.",
      mapsQuery: "Cetatea Alba Carolina parcare",
    },
    gear: ["Orice bicicletă", "1.5L Apă", "Lacăt", "Kit Pană"],
    stages: [
      {
        title: "Cetate -> Pista Dealul Mamut",
        note: "Urcare lină pe pista dedicată de biciclete din pădurea Mamut (asfaltată și iluminată).",
        km: "8 km",
        elev: "+280m",
      },
      {
        title: "Coborâre spre centru",
        note: "Coborâre rapidă în oraș pe drum asfaltat.",
        km: "6 km",
        elev: "-280m",
      },
      {
        title: "Turul Cetății Alba Carolina",
        note: "Rulare lejeră pe aleile pietonale și fortificații.",
        km: "8 km",
        elev: "+70m",
      },
    ],
  },
};

export function getGuide(id: string) {
  return guides[id];
}

const LAST_ROUTE_KEY = "ditrip:last-route";

export function rememberRoute(id: string) {
  try {
    localStorage.setItem(LAST_ROUTE_KEY, id);
  } catch {
    /* ignore */
  }
}

export function getLastRouteId() {
  try {
    const id = localStorage.getItem(LAST_ROUTE_KEY);
    if (id && routes.some((r) => r.id === id)) return id;
  } catch {
    /* ignore */
  }
  return routes[0].id;
}
