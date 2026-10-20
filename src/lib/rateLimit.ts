export type RateLimiterOptions = {
  limit: number;
  windowMs: number;
  now?: () => number;
};

/**
 * Sliding-window limiter held in process memory. It resets on restart and is not shared
 * between processes, which is acceptable for a single-process Node deployment.
 */
export function createRateLimiter({ limit, windowMs, now = Date.now }: RateLimiterOptions) {
  const hits = new Map<string, number[]>();

  function prune(key: string, current: number): number[] {
    const recent = (hits.get(key) ?? []).filter((time) => current - time < windowMs);
    if (recent.length > 0) hits.set(key, recent);
    else hits.delete(key);
    return recent;
  }

  return {
    /** Records an attempt. Returns false when the key is over the limit. */
    consume(key: string): boolean {
      const current = now();
      const recent = prune(key, current);
      if (recent.length >= limit) return false;
      hits.set(key, [...recent, current]);
      return true;
    },
    reset(): void {
      hits.clear();
    },
  };
}

export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers.get("x-real-ip")?.trim() || "unknown";
}
