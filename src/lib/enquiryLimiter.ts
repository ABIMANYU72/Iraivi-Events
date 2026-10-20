import { createRateLimiter } from "@/lib/rateLimit";

/**
 * 5 submissions per IP per 10 minutes. Held in process memory, so it resets on restart and is
 * not shared between processes (see README, "Rate limiting"). Kept out of route.ts because
 * Next.js route files may only export route handlers.
 */
export const enquiryLimiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });
