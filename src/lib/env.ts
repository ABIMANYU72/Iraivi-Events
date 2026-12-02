import { z } from "zod";

const optionalString = z
  .string()
  .optional()
  .transform((v) => (v && v.trim() ? v.trim() : undefined));

const booleanString = z
  .enum(["true", "false"])
  .optional()
  .transform((v) => v === "true");

const baseSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  NEXT_PUBLIC_SITE_URL: z.string().url().default("https://iraivievents.in"),
  SITE_INDEXABLE: booleanString,
  NEXT_PUBLIC_GTM_ID: optionalString,
  NEXT_PUBLIC_GA4_ID: optionalString,
  NEXT_PUBLIC_CLARITY_ID: optionalString,
  NEXT_PUBLIC_GSC_VERIFICATION: optionalString,
  SMTP_HOST: optionalString,
  SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(465),
  SMTP_USER: optionalString,
  SMTP_PASS: optionalString,
  SMTP_SECURE: z
    .enum(["true", "false"])
    .default("true")
    .transform((v) => v === "true"),
  ENQUIRY_TO_EMAIL: z.string().email().default("atozthirukkadaiyur@gmail.com"),
  ENQUIRY_FROM_EMAIL: z.string().email().default("no-reply@iraivievents.in"),
  /** Development only: shows the clearly labelled dev fixtures in the gallery and testimonials. */
  SHOW_DEV_FIXTURES: booleanString,
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"]).default("info"),
});

const productionSchema = baseSchema.superRefine((env, ctx) => {
  if (env.NODE_ENV !== "production") return;
  if (env.SHOW_DEV_FIXTURES) {
    ctx.addIssue({
      code: "custom",
      path: ["SHOW_DEV_FIXTURES"],
      message: "must be false when NODE_ENV=production (the dev fixtures are never published)",
    });
  }
  for (const key of ["SMTP_HOST", "SMTP_USER", "SMTP_PASS"] as const) {
    if (!env[key]) {
      ctx.addIssue({
        code: "custom",
        path: [key],
        message: "is required when NODE_ENV=production",
      });
    }
  }
});

export type Env = z.infer<typeof baseSchema>;

export class EnvValidationError extends Error {
  constructor(public readonly issues: string[]) {
    super(
      `Invalid environment configuration:\n${issues.map((i) => `  - ${i}`).join("\n")}\n` +
        "See .env.example for the list of variables.",
    );
    this.name = "EnvValidationError";
  }
}

/** Pure parser (testable): throws EnvValidationError with a readable message. */
export function parseEnv(source: Record<string, string | undefined>): Env {
  const result = productionSchema.safeParse(source);
  if (!result.success) {
    throw new EnvValidationError(
      result.error.issues.map((i) => `${i.path.join(".") || "env"}: ${i.message}`),
    );
  }
  return result.data;
}

let cached: Env | undefined;

/** Validated environment, memoised. Server-side use. */
export function getEnv(): Env {
  cached ??= parseEnv(process.env);
  return cached;
}

export function resetEnvCache(): void {
  cached = undefined;
}
