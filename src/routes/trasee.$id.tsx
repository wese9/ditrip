import { createFileRoute, Link,  useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ensureCustomGuidesRegistered, subscribeGuides } from "@/lib/custom-guides";
import { getRoute } from "@/lib/routes-data";
import { getGuide, rememberRoute } from "@/lib/guide-data";
import { useWeather } from "@/lib/use-weather";
import { routeDirectionsUrl, seededRotation } from "@/lib/utils";

export const Route = createFileRoute("/trasee/$id")({
  loader: ({ params }) => ({ id: params.id }),
  head: ({ loaderData }) => {
    const route = loaderData ? getRoute(loaderData.id) : undefined;
    const guide = loaderData ? getGuide(loaderData.id) : undefined;
    if (!route) {
      return {
        meta: [{ title: "Traseu indisponibil | DiTrip" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${guide?.title ?? route.name} | DiTrip - Ghid Traseu`;
    const description = `Ghid de traseu: ${route.distanceKm} km și ${route.elevationM} m diferență de nivel în ${route.region}. Etape, logistică de start și echipament necesar.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        ...(guide ? [{ property: "og:image", content: guide.photo }] : []),
        ...(guide ? [{ name: "twitter:image", content: guide.photo }] : []),
      ],
      links: [{ rel: "canonical", href: `/trasee/${route.id}` }],
    };
  },
  component: GuidePage,
  errorComponent: () => <Fallback text="Ghidul nu s-a încărcat." />,
  notFoundComponent: () => <Fallback text="Traseul căutat nu există în jurnal." />,
});

function Fallback({ text }: { text: string }) {
  return (
    <div className="p-6">
      <div className="sketch-border bg-white/50 p-6 text-center">
        <p className="font-headline text-lg font-bold">{text}</p>
        <Link to="/" className="font-label mt-4 inline-flex border-2 border-charcoal px-4 py-2 text-xs">
          Înapoi la trasee
        </Link>
      </div>
    </div>
  );
}

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

function GuidePage() {
  const { id } = Route.useLoaderData();
  const router = useRouter();
  const [, setTick] = useState(0);

  useEffect(() => {
    ensureCustomGuidesRegistered();
    setTick((t) => t + 1);
    return subscribeGuides(() => setTick((t) => t + 1));
  }, []);

  const route = getRoute(id);
  const guide = getGuide(id);

  useEffect(() => {
    if (getRoute(id)) rememberRoute(id);
  }, [id]);

  const weather = useWeather(
    id,
    route?.center[0] ?? 0,
    route?.center[1] ?? 0,
    { text: guide?.weather.text ?? "", icon: "sunny" },
  );

  if (!route || !guide) return <Fallback text="Traseul căutat nu există în jurnal." />;

  return (
    <div className="pb-10">
      <header className="flex items-center justify-between px-6 pb-4 pt-6">
        <button
          onClick={() => router.history.back()}
          className="rounded border border-charcoal p-2 active:bg-charcoal active:text-parchment"
          aria-label="Înapoi"
        >
          <Icon name="west" />
        </button>
        <h1 className="font-headline text-lg font-bold">Ghid Traseu</h1>
        <span className="w-10" />
      </header>

      {/* Hero */}
      <section className="p-6">
        <div className="flex flex-col items-center">
          <div className="relative mb-8 rotate-[-2deg] bg-white px-3 pb-10 pt-3 shadow-[3px_3px_10px_rgba(0,0,0,0.15)]">
            <span className="tape-strip" />
            <div className="absolute -right-6 -top-4 z-20 rotate-[5deg] border border-dashed border-charcoal bg-white px-3 py-2 shadow-[2px_2px_0_rgba(0,0,0,0.05)]">
              <div className="flex items-center gap-2">
                <Icon name={weather.icon} className="text-amber-500" />
                <div>
                  <p className="font-label text-[10px] uppercase leading-none">{guide.weather.place}</p>
                  <p className="font-headline mt-1 text-sm font-bold leading-none">{weather.text}</p>
                </div>
              </div>
            </div>
            <img
              src={guide.photo}
              alt={`Vedere de pe traseul ${route.name}`}
              loading="lazy"
              className="h-64 w-64 object-cover brightness-110 contrast-125 grayscale"
            />
            <p className="font-label mt-4 text-center text-xs italic opacity-60">{guide.caption}</p>
          </div>
          <div className="text-center">
            <h2 className="font-headline mb-2 text-3xl font-bold">{guide.title}</h2>
            <p className="font-label text-xs uppercase tracking-[0.2em] opacity-60">{guide.subtitle}</p>
          </div>
        </div>
      </section>


      {/* Metrics */}
      <section className="px-6 py-8">
        <div className="grid grid-cols-2 gap-4">
          <div className="sketch-border rotate-[-1deg] bg-white/40 p-4 text-center shadow-[4px_4px_0_rgba(0,0,0,0.1)]">
            <p className="font-label text-[10px] uppercase opacity-60">Distanță Totală</p>
            <p className="font-headline text-3xl font-bold">
              {route.distanceKm}
              <span className="ml-1 text-lg opacity-60">km</span>
            </p>
          </div>
          <div className="sketch-border rotate-[1deg] bg-white/40 p-4 text-center shadow-[4px_4px_0_rgba(0,0,0,0.1)]">
            <p className="font-label text-[10px] uppercase opacity-60">Diferență Nivel</p>
            <p className="font-headline text-3xl font-bold">
              {route.elevationM}
              <span className="ml-1 text-lg opacity-60">m</span>
            </p>
          </div>
        </div>
      </section>

      {/* Navigation action */}
      <section className="mb-10 px-6">
        <a
          href={routeDirectionsUrl(route.path, route.center)}
          target="_blank"
          rel="noreferrer"
          className="font-headline flex w-full items-center justify-center gap-3 border-2 border-charcoal bg-charcoal py-4 tracking-wide text-parchment"
        >
          <Icon name="directions_walk" />
          NAVIGARE GOOGLE MAPS
        </a>
      </section>

      {/* Timeline */}
      <section className="border-y border-charcoal/10 bg-white/20 px-6 py-10">
        <h3 className="font-headline mb-8 inline-block border-b-2 border-charcoal/10 text-xl font-bold">
          Jurnal de Etapă
        </h3>
        <div className="relative">
          <div className="absolute bottom-4 left-[15px] top-4 border-l-2 border-dashed border-charcoal/30" />
          {guide.stages.map((stage, i) => (
            <div
              key={stage.title}
              className={`relative pl-12 ${i === guide.stages.length - 1 ? "" : "pb-10"}`}
            >
              <div className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-charcoal bg-white text-xs font-bold">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div
                className="sketch-border inline-block w-fit max-w-full bg-white/60 px-4 py-3"
                style={{ transform: `rotate(${seededRotation(`${id}-${i}-${stage.title}`, 1.5)}deg)` }}
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h4 className="font-headline text-sm font-bold">{stage.title}</h4>
                  <span className="font-label text-[10px] opacity-60">
                    {stage.km} &middot; {stage.elev}
                  </span>
                </div>
                <p className="font-body mt-1 text-xs opacity-80">{stage.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Archival info */}
      <section className="grid grid-cols-1 items-start gap-6 p-6 md:grid-cols-2 xl:grid-cols-3">
        <div className="sketch-border rotate-[0.5deg] border-dashed bg-white/40 p-6">
          <div className="mb-4 flex items-center gap-2">
            <Icon name="restaurant" />
            <h3 className="font-headline text-lg font-bold">Pit Stop &amp; Reumplere</h3>
          </div>
          <div className="mb-6 space-y-4">
            {guide.pitStops.map((stop) => (
              <div key={stop.name} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold">{stop.name}</p>
                  <p className="font-label text-[10px] opacity-60">{stop.kind}</p>
                </div>
                <Icon name={stop.icon} className="text-sm opacity-60" />
              </div>
            ))}
          </div>
          <a
            href={guide.pitStopsLink}
            target="_blank"
            rel="noreferrer"
            className="font-label block w-full border border-charcoal py-2 text-center text-xs"
          >
            Vezi restaurantele din zonă
          </a>
        </div>

        <div className="sketch-border graph-paper rotate-[-0.5deg] bg-white/40 p-6">
          <h3 className="font-headline mb-4 border-b border-charcoal/20 pb-2 text-lg font-bold">
            Logistica de Start
          </h3>
          <div className="flex items-start gap-2">
            <Icon name="local_parking" className="text-terracotta" />
            <div>
              <p className="text-sm font-bold">{guide.parking.name}</p>
              <p className="font-body mt-1 text-xs opacity-80">{guide.parking.note}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(guide.parking.mapsQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="font-label mt-3 inline-flex items-center gap-1 border border-charcoal px-3 py-1 text-[10px]"
              >
                <Icon name="pin_drop" className="text-[14px]" />
                Vezi parcarea pe hartă
              </a>
            </div>
          </div>
        </div>

        <div className="sketch-border rotate-[1deg] bg-white/40 p-6">
          <p className="font-label mb-4 text-[10px] uppercase opacity-60">Required Gear</p>
          <div className="grid grid-cols-2 gap-3">
            {guide.gear.map((item) => (
              <div key={item} className="font-label flex items-center gap-2 text-xs">
                <Icon name="check_circle" className="text-sm" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
