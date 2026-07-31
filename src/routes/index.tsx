import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ensureCustomGuidesRegistered, subscribeGuides } from "@/lib/custom-guides";
import { counties, routes, type Route as RouteType } from "@/lib/routes-data";
import { getGuide } from "@/lib/guide-data";
import { seededRotation } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Trasee Cicloturism | DiTrip" },
      {
        name: "description",
        content:
          "Ghid de cicloturism în Transilvania: trasee cu distanță, elevație și note de teren din jurnalul exploratorului.",
      },
      { property: "og:title", content: "Trasee Cicloturism | DiTrip" },
      {
        property: "og:description",
        content: "Ghid de cicloturism în Transilvania: trasee cu distanță, elevație și note de teren din jurnalul exploratorului.",
      },
    ],
  }),
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
  }),
  component: Trasee,
});

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

function RouteCard({ route, index }: { route: RouteType; index: number }) {
  const tone = route.difficultyTone === "terracotta" ? "text-terracotta border-terracotta/30" : "text-sun-faded-ink border-sun-faded-ink/30";

  return (
    <Link
      to="/trasee/$id"
      params={{ id: route.id }}
      className={`note-card sketch-border relative block bg-white/80 p-4 shadow-[4px_4px_0_rgba(0,0,0,0.1)] transition-all active:scale-[0.98] ${
        route.align === "end" ? "self-end" : "self-start"
      }`}
      style={{ transform: `rotate(${seededRotation(route.id, 3, index)}deg)`, width: route.width }}
    >
      <span
        className="tape-strip"
        style={{
          width: route.tape.width,
          height: route.tape.height,
          top: route.tape.top,
          left: route.tape.left,
          background: route.tape.bg,
          transform:
            route.tape.left === "50%"
              ? `translateX(-50%) rotate(${route.tape.rotate}deg)`
              : `rotate(${route.tape.rotate}deg)`,
        }}
      />
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="font-headline text-xl font-bold leading-tight">{route.name}</h3>
          <p className="font-label flex items-center gap-1 text-[11px] opacity-70">
            <Icon name="map" className="text-[14px]" /> {route.county}
          </p>
        </div>
        <span className={`tape-tag font-label border text-[9px] font-bold ${tone}`}>
          {route.difficulty}
        </span>
      </div>
      <div className="grid grid-cols-2 border-t border-charcoal/10 pt-4">
        <div className="flex items-center gap-3">
          <Icon name="straighten" />
          <div>
            <p className="font-label text-[9px] opacity-60">Distanță</p>
            <p className="font-label text-sm">{route.distanceKm.toFixed(1)} km</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Icon name="terrain" />
          <div>
            <p className="font-label text-[9px] opacity-60">Elevatie</p>
            <p className="font-label text-sm">{route.elevationM} m</p>
          </div>
        </div>
      </div>
    </Link>
  );
}

function searchIndex(r: RouteType) {
  const g = getGuide(r.id);
  return [
    r.name,
    r.county,
    r.difficulty,
    r.region,
    g?.title,
    g?.subtitle,
    g?.caption,
    g?.parking?.name,
    g?.parking?.note,
    ...(g?.gear ?? []),
    ...(g?.pitStops ?? []).map((p) => `${p.name} ${p.kind}`),
    ...(g?.stages ?? []).map((s) => `${s.title} ${s.note}`),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function Trasee() {
  const { q: query } = Route.useSearch();
  const [filter, setFilter] = useState("Toate");
  const [, setTick] = useState(0);

  useEffect(() => {
    ensureCustomGuidesRegistered();
    setTick((t) => t + 1);
    return subscribeGuides(() => setTick((t) => t + 1));
  }, []);

  const q = query.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const visible = routes.filter((r) => {
    const byCounty =
      filter === "Toate" || r.county.toLowerCase().startsWith(filter.split(" ")[0].toLowerCase());
    const byQuery = !q || searchIndex(r).includes(q);
    return byCounty && byQuery;
  });

  return (
    <>
      <section className="p-6">
        <div className="sketch-border graph-paper bg-white/30 p-5 shadow-[8px_8px_0_rgba(0,0,0,0.2)]">
          <p className="font-label mb-1 text-[10px] uppercase tracking-[0.2em] opacity-60">
            Rezumat ghiduri
          </p>
          <h1 className="font-headline mb-6 inline-block border-b-2 border-charcoal/20 text-2xl font-bold">
            Ghid Cicloturism
          </h1>
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-charcoal/20 bg-white/40 p-3">
              <span className="font-headline text-3xl font-bold">
                {String(routes.length).padStart(2, "0")}
              </span>
              <p className="font-label mt-1 text-[10px] uppercase">Rute Active</p>
            </div>
            <div className="border border-charcoal/20 bg-white/40 p-3">
              <span className="font-headline text-3xl font-bold">
                {Math.round(routes.reduce((sum, r) => sum + r.distanceKm, 0))}
              </span>
              <span className="font-label ml-1 text-xs">km</span>
              <p className="font-label mt-1 text-[10px] uppercase">Total Parcurs</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 px-6">
        <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
          {counties.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`font-label whitespace-nowrap border-2 border-charcoal px-4 py-1 text-xs ${
                filter === c ? "bg-charcoal text-parchment" : "text-charcoal"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>


      <section className="grid grid-cols-1 items-start gap-12 px-6 pb-10 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((r, i) => (
          <RouteCard key={r.id} route={r} index={i} />
        ))}
      </section>

      {visible.length === 0 && (
        <p className="font-label px-6 pb-10 text-center text-xs opacity-60">
          Niciun traseu găsit pentru „{query}”.
        </p>
      )}
    </>
  );
}
