import { useEffect, useState } from "react";

export type WeatherNow = { text: string; icon: string };

const CACHE_PREFIX = "ditrip:weather:";

function today() {
  return new Date().toISOString().slice(0, 10);
}

function describe(code: number): WeatherNow["text"] {
  if (code === 0) return "Însorit";
  if (code <= 2) return "Parțial noros";
  if (code === 3) return "Noros";
  if (code === 45 || code === 48) return "Ceață";
  if (code >= 51 && code <= 57) return "Burniță";
  if (code >= 61 && code <= 67) return "Ploaie";
  if (code >= 71 && code <= 77) return "Ninsoare";
  if (code >= 80 && code <= 82) return "Averse";
  if (code >= 95) return "Furtună";
  return "Variabil";
}

function iconFor(code: number) {
  if (code === 0) return "sunny";
  if (code <= 2) return "partly_cloudy_day";
  if (code === 3) return "cloud";
  if (code === 45 || code === 48) return "foggy";
  if (code >= 51 && code <= 67) return "rainy";
  if (code >= 71 && code <= 77) return "weather_snowy";
  if (code >= 80 && code <= 82) return "rainy";
  if (code >= 95) return "thunderstorm";
  return "cloud";
}

/** Live forecast for a trail head, refreshed at most once per day (cached locally). */
export function useWeather(id: string, lat: number, lon: number, fallback: WeatherNow) {
  const [weather, setWeather] = useState<WeatherNow>(fallback);

  useEffect(() => {
    const key = `${CACHE_PREFIX}${id}`;
    let cancelled = false;

    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const cached = JSON.parse(raw) as { day: string; data: WeatherNow };
        if (cached.day === today()) {
          setWeather(cached.data);
          return;
        }
      }
    } catch {
      /* ignore */
    }

    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&timezone=auto`,
    )
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("weather"))))
      .then((json) => {
        const temp = Math.round(json?.current?.temperature_2m);
        const code = Number(json?.current?.weather_code ?? -1);
        if (Number.isNaN(temp)) return;
        const data: WeatherNow = { text: `${temp}°C ${describe(code)}`, icon: iconFor(code) };
        if (cancelled) return;
        setWeather(data);
        try {
          localStorage.setItem(key, JSON.stringify({ day: today(), data }));
        } catch {
          /* ignore */
        }
      })
      .catch(() => {
        /* keep fallback */
      });

    return () => {
      cancelled = true;
    };
  }, [id, lat, lon]);

  return weather;
}
