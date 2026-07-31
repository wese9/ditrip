import { useEffect, useRef } from "react";

type Props = { center: [number, number]; path: [number, number][] };

export default function RouteMap({ center, path }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let map: { remove: () => void } | undefined;
    let cancelled = false;

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !ref.current) return;
      const instance = L.map(ref.current, {
        zoomControl: false,
        attributionControl: false,
      }).setView(center, 11);
      map = instance;

      L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
        subdomains: "abcd",
        maxZoom: 20,
      }).addTo(instance);

      L.polyline(path, { color: "#2d2d2d", weight: 4, dashArray: "5, 10" }).addTo(instance);
      instance.fitBounds(L.polyline(path).getBounds(), { padding: [24, 24] });
    })();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [center, path]);

  return <div ref={ref} className="h-full w-full" />;
}
