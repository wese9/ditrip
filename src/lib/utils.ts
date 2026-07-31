import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Rotation (in degrees) for the taped note cards.
 * The magnitude is pseudo-random (derived from the seed) but the direction
 * alternates strictly: even index tilts left, odd index tilts right.
 */
export function seededRotation(seed: string, max = 3, index = 0) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 100000;
  const min = max * 0.4;
  const magnitude = min + ((h % 1000) / 1000) * (max - min);
  const sign = index % 2 === 0 ? -1 : 1;
  return Math.round(sign * magnitude * 10) / 10;
}


/** Google Maps directions link that draws the whole route with intermediate stops. */
export function routeDirectionsUrl(path: [number, number][], center: [number, number]) {
  const points = path && path.length >= 2 ? path : [center, center];
  const origin = points[0];
  const destination = points[points.length - 1];
  const waypoints = points.slice(1, -1).slice(0, 9);
  const params = new URLSearchParams({
    api: "1",
    origin: `${origin[0]},${origin[1]}`,
    destination: `${destination[0]},${destination[1]}`,
    travelmode: "walking",
  });
  if (waypoints.length) params.set("waypoints", waypoints.map((p) => `${p[0]},${p[1]}`).join("|"));
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
