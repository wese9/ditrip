import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const stageSchema = z.object({
  title: z.string().min(1).max(160),
  note: z.string().max(1200).optional(),
  km: z.string().max(40).optional(),
  elev: z.string().max(40).optional(),
});

const guideSchema = z
  .object({
    id: z.string().max(120).optional(),
    name: z.string().min(1).max(120),
    county: z.string().min(1).max(60),
    distanceKm: z.number(),
    elevationM: z.number(),
    stages: z.array(stageSchema).min(1),
  })
  .passthrough();

const inputSchema = z.object({
  password: z.string().max(200),
  slug: z.string().min(1).max(120),
  guide: guideSchema,
});

/** Constant-time-ish comparison so the password can't be probed by timing. */
function matches(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export const publishGuide = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => inputSchema.parse(data))
  .handler(async ({ data }) => {
    const expected = process.env.GUIDE_POST_PASSWORD;
    if (!expected) throw new Error("Publicarea ghidurilor nu este configurată.");
    if (!matches(data.password, expected)) {
      return { ok: false as const, error: "Parolă incorectă." };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const payload = { ...data.guide, id: data.slug };
    const { error } = await supabaseAdmin
      .from("guides")
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .insert({ slug: data.slug, name: data.guide.name, data: payload as any });

    if (error) {
      if (error.code === "23505") {
        return {
          ok: false as const,
          error: "Există deja un ghid cu acest nume. Alege alt nume sau alt id.",
        };
      }
      return { ok: false as const, error: error.message || "Nu am putut salva ghidul." };
    }

    return { ok: true as const };
  });
