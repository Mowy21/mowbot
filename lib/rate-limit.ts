import "server-only";

import { getCloudflareContext } from "@opennextjs/cloudflare";

type RateLimitBinding = {
  limit(options: { key: string; delta?: number }): Promise<{ success: boolean }>;
};

/**
 * Uses Cloudflare's per-location, approximate Workers Rate Limiting API.
 * Production fails closed if the binding is unavailable; local development
 * remains usable without a deployed Cloudflare binding.
 */
export async function checkWorkerRateLimit(key: string, delta = 1): Promise<boolean> {
  try {
    const { env } = getCloudflareContext();
    const binding = (env as unknown as { MOWBOT_API_LIMITER?: RateLimitBinding }).MOWBOT_API_LIMITER;

    if (!binding) return process.env.NODE_ENV !== "production";

    const result = await binding.limit({ key, delta });
    return result.success;
  } catch {
    return process.env.NODE_ENV !== "production";
  }
}
