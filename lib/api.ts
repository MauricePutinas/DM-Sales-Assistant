// Kleine Helfer für API-Routen: JSON-Antworten & Zod-Validierung.

import { NextResponse } from "next/server";
import { z, ZodError } from "zod";

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json(data, init);
}

export function fail(message: string, status = 400, extra?: Record<string, unknown>) {
  return NextResponse.json({ error: message, ...extra }, { status });
}

export async function parseBody<S extends z.ZodTypeAny>(
  req: Request,
  schema: S,
): Promise<{ data: z.infer<S>; error: null } | { data: null; error: NextResponse }> {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return { data: null, error: fail("Ungültiger oder leerer Request-Body.", 400) };
  }
  const result = schema.safeParse(json);
  if (!result.success) {
    const err = result.error as ZodError;
    const first = err.issues[0];
    return {
      data: null,
      error: fail(first?.message ?? "Validierungsfehler.", 422, {
        issues: err.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
      }),
    };
  }
  return { data: result.data as z.infer<S>, error: null };
}
