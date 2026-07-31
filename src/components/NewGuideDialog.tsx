import { useRef, useState } from "react";
import { useRouter } from "@tanstack/react-router";
import {
  COUNTY_OPTIONS,
  DIFFICULTY_OPTIONS,
  GUIDE_JSON_TEMPLATE,
  saveCustomGuide,
  slugify,
  validateGuideJson,
  type GuideJson,
  type GuideJsonStage,
} from "@/lib/custom-guides";

type Form = {
  name: string;
  county: string;
  distanceKm: string;
  elevationM: string;
  difficulty: string;
  hours: string;
  region: string;
  subtitle: string;
  photo: string;
  weatherPlace: string;
  lat: string;
  lng: string;
  gear: string;
  pitStops: string;
  pitStopsLink: string;
  parkingName: string;
  parkingNote: string;
  parkingQuery: string;
  stages: GuideJsonStage[];
};

const EMPTY: Form = {
  name: "",
  county: "Cluj (CJ)",
  distanceKm: "",
  elevationM: "",
  difficulty: "MEDIU",
  hours: "",
  region: "",
  subtitle: "",
  photo: "",
  weatherPlace: "",
  lat: "",
  lng: "",
  gear: "",
  pitStops: "",
  pitStopsLink: "",
  parkingName: "",
  parkingNote: "",
  parkingQuery: "",
  stages: [{ title: "", note: "", km: "", elev: "" }],
};

const inputCls =
  "font-body w-full border border-charcoal/40 bg-white/70 px-2 py-1.5 text-sm outline-none focus:border-charcoal";
const labelCls = "font-label mb-1 block text-[10px] uppercase tracking-wide opacity-70";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className={labelCls}>
        {label} {required && <span className="text-terracotta">*</span>}
      </span>
      {children}
    </label>
  );
}

export function NewGuideDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<Form>(EMPTY);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [password, setPassword] = useState("");

  if (!open) return null;

  const set = (k: keyof Form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const setStage = (i: number, k: keyof GuideJsonStage, v: string) =>
    setForm((f) => ({
      ...f,
      stages: f.stages.map((s, idx) => (idx === i ? { ...s, [k]: v } : s)),
    }));

  const fromJson = (g: GuideJson) =>
    setForm({
      name: g.name ?? "",
      county: COUNTY_OPTIONS.includes(g.county) ? g.county : "",
      distanceKm: String(g.distanceKm ?? ""),
      elevationM: String(g.elevationM ?? ""),
      difficulty: DIFFICULTY_OPTIONS.includes((g.difficulty ?? "").toUpperCase())
        ? (g.difficulty ?? "").toUpperCase()
        : "MEDIU",
      hours: g.hours ?? "",
      region: g.region ?? "",
      subtitle: g.subtitle ?? "",
      photo: g.photo ?? "",
      weatherPlace: g.weatherPlace ?? "",
      lat: g.lat != null ? String(g.lat) : "",
      lng: g.lng != null ? String(g.lng) : "",
      gear: (g.gear ?? []).join(", "),
      pitStops: (g.pitStops ?? []).map((p) => `${p.name} | ${p.kind ?? ""}`).join("\n"),
      pitStopsLink: g.pitStopsLink ?? "",
      parkingName: g.parking?.name ?? "",
      parkingNote: g.parking?.note ?? "",
      parkingQuery: g.parking?.mapsQuery ?? "",
      stages:
        g.stages?.length > 0
          ? g.stages.map((s) => ({ title: s.title ?? "", note: s.note ?? "", km: s.km ?? "", elev: s.elev ?? "" }))
          : EMPTY.stages,
    });

  const handleFile = async (file: File) => {
    setError("");
    try {
      const parsed = JSON.parse(await file.text());
      const res = validateGuideJson(parsed);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      fromJson(res.value);
    } catch {
      setError("Fișierul nu este un JSON valid.");
    }
  };

  const downloadTemplate = () => {
    const blob = new Blob([JSON.stringify(GUIDE_JSON_TEMPLATE, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ditrip-ghid-template.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: GuideJson = {
      name: form.name.trim(),
      county: form.county.trim(),
      distanceKm: Number(form.distanceKm),
      elevationM: Number(form.elevationM),
      difficulty: form.difficulty.trim() || undefined,
      hours: form.hours.trim() || undefined,
      region: form.region.trim() || undefined,
      subtitle: form.subtitle.trim() || undefined,
      photo: form.photo.trim() || undefined,
      weatherPlace: form.weatherPlace.trim() || undefined,
      lat: form.lat ? Number(form.lat) : undefined,
      lng: form.lng ? Number(form.lng) : undefined,
      gear: form.gear
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      pitStops: form.pitStops
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [name, kind] = line.split("|").map((s) => s.trim());
          return { name, kind };
        }),
      pitStopsLink: form.pitStopsLink.trim() || undefined,
      parking: {
        name: form.parkingName.trim() || undefined,
        note: form.parkingNote.trim() || undefined,
        mapsQuery: form.parkingQuery.trim() || undefined,
      },
      stages: form.stages.filter((s) => s.title?.trim()),
    };

    const res = validateGuideJson(payload);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setSaving(true);
    try {
      const saved = await saveCustomGuide(payload, password);
      setForm(EMPTY);
      setPassword("");
      setError("");
      onClose();
      router.navigate({ to: "/trasee/$id", params: { id: saved.id ?? slugify(payload.name) } });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Nu am putut salva ghidul.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center overflow-y-auto bg-black/50 p-4">
      <div className="sketch-border my-6 w-full max-w-3xl bg-parchment p-5 shadow-[8px_8px_0_rgba(0,0,0,0.3)]">
        <div className="mb-4 flex items-center justify-between border-b border-charcoal/20 pb-3">
          <h2 className="font-headline text-xl font-bold">Ghid nou</h2>
          <button onClick={onClose} aria-label="Închide" className="border border-charcoal p-1">
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="font-label border-2 border-charcoal px-3 py-1.5 text-[11px]"
          >
            Încarcă JSON
          </button>
          <button
            type="button"
            onClick={downloadTemplate}
            className="font-label border-2 border-dashed border-charcoal px-3 py-1.5 text-[11px]"
          >
            Descarcă template JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
              e.target.value = "";
            }}
          />
        </div>

        {error && (
          <p className="font-label mb-4 border border-terracotta bg-terracotta/10 px-3 py-2 text-[11px] text-terracotta">
            {error}
          </p>
        )}

        <form onSubmit={submit} className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Nume traseu" required>
              <input className={inputCls} value={form.name} onChange={(e) => set("name", e.target.value)} required maxLength={90} />
            </Field>
            <Field label="Județ" required>
              <select className={inputCls} value={form.county} onChange={(e) => set("county", e.target.value)} required>
                <option value="">Alege județul</option>
                {COUNTY_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Distanță (km)" required>
              <input className={inputCls} type="number" step="0.1" value={form.distanceKm} onChange={(e) => set("distanceKm", e.target.value)} required />
            </Field>
            <Field label="Diferență nivel (m)" required>
              <input className={inputCls} type="number" value={form.elevationM} onChange={(e) => set("elevationM", e.target.value)} required />
            </Field>
            <Field label="Dificultate">
              <select className={inputCls} value={form.difficulty} onChange={(e) => set("difficulty", e.target.value)}>
                {DIFFICULTY_OPTIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Durată estimată">
              <input className={inputCls} placeholder="~2h30" value={form.hours} onChange={(e) => set("hours", e.target.value)} maxLength={20} />
            </Field>
            <Field label="Regiune / masiv">
              <input className={inputCls} value={form.region} onChange={(e) => set("region", e.target.value)} maxLength={80} />
            </Field>
            <Field label="Subtitlu ghid">
              <input className={inputCls} value={form.subtitle} onChange={(e) => set("subtitle", e.target.value)} maxLength={80} />
            </Field>
            <Field label="URL fotografie">
              <input className={inputCls} type="url" value={form.photo} onChange={(e) => set("photo", e.target.value)} />
            </Field>
            <Field label="Oraș pentru vreme">
              <input className={inputCls} value={form.weatherPlace} onChange={(e) => set("weatherPlace", e.target.value)} maxLength={40} />
            </Field>
            <Field label="Latitudine start">
              <input className={inputCls} type="number" step="any" value={form.lat} onChange={(e) => set("lat", e.target.value)} />
            </Field>
            <Field label="Longitudine start">
              <input className={inputCls} type="number" step="any" value={form.lng} onChange={(e) => set("lng", e.target.value)} />
            </Field>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Parcare - nume">
              <input className={inputCls} value={form.parkingName} onChange={(e) => set("parkingName", e.target.value)} maxLength={80} />
            </Field>
            <Field label="Parcare - căutare Google Maps">
              <input className={inputCls} value={form.parkingQuery} onChange={(e) => set("parkingQuery", e.target.value)} maxLength={120} />
            </Field>
            <Field label="Link pit stops (Google Maps)">
              <input className={inputCls} type="url" value={form.pitStopsLink} onChange={(e) => set("pitStopsLink", e.target.value)} />
            </Field>
            <Field label="Parcare - notă">
              <input className={inputCls} value={form.parkingNote} onChange={(e) => set("parkingNote", e.target.value)} maxLength={160} />
            </Field>
            <Field label="Echipament (separat prin virgulă)">
              <input className={inputCls} value={form.gear} onChange={(e) => set("gear", e.target.value)} />
            </Field>
            <Field label="Pit stops (Nume | Tip, unul per rând)">
              <textarea className={`${inputCls} h-[62px]`} value={form.pitStops} onChange={(e) => set("pitStops", e.target.value)} />
            </Field>
          </div>

          <div>
            <p className={labelCls}>
              Etape <span className="text-terracotta">*</span>
            </p>
            <div className="space-y-3">
              {form.stages.map((s, i) => (
                <div key={i} className="grid gap-2 border border-dashed border-charcoal/40 p-3 sm:grid-cols-[1fr_90px_90px_2fr]">
                  <input className={inputCls} placeholder="Titlu etapă" value={s.title} onChange={(e) => setStage(i, "title", e.target.value)} />
                  <input className={inputCls} placeholder="12 km" value={s.km} onChange={(e) => setStage(i, "km", e.target.value)} />
                  <input className={inputCls} placeholder="+180m" value={s.elev} onChange={(e) => setStage(i, "elev", e.target.value)} />
                  <input className={inputCls} placeholder="Notă de teren" value={s.note} onChange={(e) => setStage(i, "note", e.target.value)} />
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setForm((f) => ({ ...f, stages: [...f.stages, { title: "", note: "", km: "", elev: "" }] }))}
              className="font-label mt-3 border border-charcoal px-3 py-1 text-[11px]"
            >
              + Adaugă etapă
            </button>
          </div>

          <div className="border-t border-charcoal/20 pt-4">
            <div className="max-w-xs">
              <Field label="Parolă publicare" required>
                <input
                  className={inputCls}
                  type="password"
                  autoComplete="off"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </Field>
              <p className="font-label mt-1 text-[10px] opacity-60">
                Ghidurile noi pot fi publicate doar cu parola de acces.
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-charcoal/20 pt-4">
            <button type="button" onClick={onClose} className="font-label border-2 border-charcoal px-4 py-2 text-xs">
              Renunță
            </button>
            <button
              type="submit"
              disabled={saving}
              className="font-label border-2 border-charcoal bg-charcoal px-4 py-2 text-xs text-parchment disabled:opacity-60"
            >
              {saving ? "Se salvează…" : "Salvează ghidul"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
