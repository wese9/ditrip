import { routes, type Route } from "./routes-data";
import { guides, type Guide } from "./guide-data";
import { supabase } from "@/integrations/supabase/client";
import { publishGuide } from "./guides.functions";
import fallbackPhoto from "@/assets/trail-toscania.jpg";


export type GuideJsonStage = {
  title: string;
  note?: string;
  km?: string;
  elev?: string;
};

export type GuideJson = {
  /** slug, generat din nume dacă lipsește */
  id?: string;
  name: string;
  county: string;
  distanceKm: number;
  elevationM: number;
  difficulty?: string;
  hours?: string;
  region?: string;
  subtitle?: string;
  caption?: string;
  photo?: string;
  weatherPlace?: string;
  lat?: number;
  lng?: number;
  gear?: string[];
  pitStops?: { name: string; kind?: string }[];
  pitStopsLink?: string;
  parking?: { name?: string; note?: string; mapsQuery?: string };
  stages: GuideJsonStage[];
};

export const COUNTY_OPTIONS = [
  "Alba (AB)",
  "Arad (AR)",
  "Argeș (AG)",
  "Bacău (BC)",
  "Bihor (BH)",
  "Bistrița-Năsăud (BN)",
  "Botoșani (BT)",
  "Brașov (BV)",
  "Brăila (BR)",
  "București (B)",
  "Buzău (BZ)",
  "Caraș-Severin (CS)",
  "Cluj (CJ)",
  "Constanța (CT)",
  "Covasna (CV)",
  "Călărași (CL)",
  "Dolj (DJ)",
  "Dâmbovița (DB)",
  "Galați (GL)",
  "Giurgiu (GR)",
  "Gorj (GJ)",
  "Harghita (HR)",
  "Hunedoara (HD)",
  "Ialomița (IL)",
  "Iași (IS)",
  "Ilfov (IF)",
  "Maramureș (MM)",
  "Mehedinți (MH)",
  "Mureș (MS)",
  "Neamț (NT)",
  "Olt (OT)",
  "Prahova (PH)",
  "Satu Mare (SM)",
  "Sibiu (SB)",
  "Suceava (SV)",
  "Sălaj (SJ)",
  "Teleorman (TR)",
  "Timiș (TM)",
  "Tulcea (TL)",
  "Vaslui (VS)",
  "Vrancea (VN)",
  "Vâlcea (VL)",
];
export const DIFFICULTY_OPTIONS = ["UȘOR", "MEDIU", "AVANSAT", "DIFICIL", "EXPERT", "EPIC"];


export const GUIDE_JSON_TEMPLATE: GuideJson = {
  id: "slug-traseu",
  name: "Nume traseu",
  /** una dintre: Cluj (CJ) | Alba (AB) | Hunedoara (HD) */
  county: "Cluj (CJ)",
  distanceKm: 28,
  elevationM: 380,
  /** una dintre: UȘOR | MEDIU | DIFICIL | EXPERT */
  difficulty: "MEDIU",
  hours: "~2h",
  region: "Zona / masiv",
  subtitle: "Circuit gravel • Munții X",
  caption: "Notă de pe fotografie",
  photo: "https://exemplu.ro/poza.jpg",
  weatherPlace: "Cluj",
  lat: 46.7712,
  lng: 23.6236,
  gear: ["2L Apă", "Kit Pană"],
  pitStops: [{ name: "Han X", kind: "Mâncare tradițională" }],
  pitStopsLink: "https://www.google.com/maps/search/restaurante+Cluj",
  parking: {
    name: "Parcare start",
    note: "Detalii despre parcare",
    mapsQuery: "Parcare start Cluj",
  },
  stages: [
    { title: "Etapa 1", note: "Descriere etapă", km: "12 km", elev: "+180m" },
    { title: "Etapa 2", note: "Adaugă câte etape ai nevoie", km: "16 km", elev: "+200m" },
  ],
};

const KEY = "ditrip:custom-guides";

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[țţ]/g, "t")
    .replace(/[șş]/g, "s")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function loadCustomGuides(): GuideJson[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GuideJson[]) : [];
  } catch {
    return [];
  }
}

/** Salvează ghidul pe server (vizibil pentru toți) + cache local. Necesită parola de publicare. */
export async function saveCustomGuide(guide: GuideJson, password: string) {
  const id = guide.id?.trim() ? slugify(guide.id) : slugify(guide.name);
  const entry: GuideJson = { ...guide, id };

  const res = await publishGuide({
    data: {
      password,
      slug: id,
      guide: { ...entry, distanceKm: Number(entry.distanceKm), elevationM: Number(entry.elevationM) },
    },
  });

  if (!res.ok) throw new Error(res.error);


  const all = loadCustomGuides().filter((g) => g.id !== id);
  all.push(entry);
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* ignore */
  }
  registerGuide(entry);
  notify();
  return entry;
}

/** Aduce ghidurile publicate de toți utilizatorii. */
export async function syncRemoteGuides() {
  const { data, error } = await supabase
    .from("guides")
    .select("slug, data")
    .order("created_at", { ascending: true });
  if (error || !data) return;
  data.forEach((row) => {
    const g = row.data as unknown as GuideJson;
    if (g && typeof g === "object") registerGuide({ ...g, id: row.slug });
  });
  notify();
}

type Listener = () => void;
const listeners = new Set<Listener>();

export function subscribeGuides(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function notify() {
  listeners.forEach((l) => l());
}


function toRoute(g: GuideJson, id: string): Route {
  const lat = g.lat ?? 46.5;
  const lng = g.lng ?? 23.5;
  return {
    id,
    name: g.name,
    county: g.county,
    difficulty: (g.difficulty || "MEDIU").toUpperCase(),
    difficultyTone: /expert|avansat|epic|greu/i.test(g.difficulty || "") ? "terracotta" : "ink",
    distanceKm: Number(g.distanceKm) || 0,
    elevationM: Number(g.elevationM) || 0,
    hours: g.hours || "—",
    region: g.region || g.county,
    center: [lat, lng],
    path: [
      [lat, lng],
      [lat + 0.01, lng + 0.01],
      [lat + 0.02, lng + 0.02],
    ],
    tape: { width: 58, height: 22, top: -10, left: "50%", rotate: 4, bg: "rgba(210, 190, 150, 0.4)" },
    rotate: -2,
    align: "start",
    width: "92%",
    stages: (g.stages || []).map((s) => ({
      title: s.title,
      note: s.note || "",
      time: s.km || "",
    })),
  };
}

function toGuide(g: GuideJson): Guide {
  return {
    title: g.name,
    subtitle: g.subtitle || `${g.difficulty || "Traseu"} • ${g.region || g.county}`,
    photo: g.photo || fallbackPhoto,
    caption: g.caption || g.region || g.county,
    weather: { place: g.weatherPlace || g.county, text: "" },
    pitStops: (g.pitStops || []).map((p, i) => ({
      name: p.name,
      kind: p.kind || "",
      icon: i === 0 ? "stars" : "restaurant_menu",
    })),
    pitStopsLink:
      g.pitStopsLink ||
      `https://www.google.com/maps/search/restaurante+${encodeURIComponent(g.county)}`,
    parking: {
      name: g.parking?.name || "Parcare la punctul de start",
      note: g.parking?.note || "",
      mapsQuery: g.parking?.mapsQuery || g.parking?.name || g.name,
    },
    gear: g.gear || [],
    stages: (g.stages || []).map((s) => ({
      title: s.title,
      note: s.note || "",
      km: s.km || "",
      elev: s.elev || "",
    })),
  };
}

function registerGuide(g: GuideJson) {
  const id = g.id?.trim() ? g.id : slugify(g.name);
  guides[id] = toGuide(g);
  const route = toRoute(g, id);
  const idx = routes.findIndex((r) => r.id === id);
  if (idx >= 0) routes[idx] = route;
  else routes.push(route);
}

let registered = false;

export function registerCustomGuides() {
  if (typeof window === "undefined") return;
  loadCustomGuides().forEach(registerGuide);
  registered = true;
  void syncRemoteGuides();
}

export function ensureCustomGuidesRegistered() {
  if (!registered) registerCustomGuides();
}

export function validateGuideJson(data: unknown): { ok: true; value: GuideJson } | { ok: false; error: string } {
  if (!data || typeof data !== "object") return { ok: false, error: "JSON invalid." };
  const g = data as GuideJson;
  if (!g.name?.trim()) return { ok: false, error: "Câmpul 'name' este obligatoriu." };
  if (!g.county?.trim()) return { ok: false, error: "Câmpul 'county' este obligatoriu." };
  if (!Number.isFinite(Number(g.distanceKm))) return { ok: false, error: "'distanceKm' trebuie să fie număr." };
  if (!Number.isFinite(Number(g.elevationM))) return { ok: false, error: "'elevationM' trebuie să fie număr." };
  if (!Array.isArray(g.stages) || g.stages.length === 0)
    return { ok: false, error: "Adaugă cel puțin o etapă în 'stages'." };
  return { ok: true, value: g };
}
