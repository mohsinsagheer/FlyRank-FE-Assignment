export interface HealthData {
  status: 'ok' | 'degraded' | 'down';
  uptime: number;     // seconds
  version: string;
  timestamp: string;  // ISO-8601
  services: {
    name: string;
    status: 'ok' | 'degraded' | 'down';
    latencyMs?: number;
  }[];
}

const START_TIME = Date.now();

/**
 * Fetch health status from the configured endpoint.
 * Falls back to a realistic mock when VITE_HEALTH_URL is unset.
 */
export async function fetchHealth(): Promise<HealthData> {
  const url = (import.meta as any).env?.VITE_HEALTH_URL;

  if (url) {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Health endpoint returned ${res.status}`);
    }
    return res.json() as Promise<HealthData>;
  }

  // Mock data
  await new Promise((r) => setTimeout(r, 80));
  const uptimeSeconds = Math.floor((Date.now() - START_TIME) / 1000) + 86400;

  return {
    status: 'ok',
    uptime: uptimeSeconds,
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    services: [
      { name: 'API Gateway', status: 'ok', latencyMs: 12 },
      { name: 'Database', status: 'ok', latencyMs: 5 },
      { name: 'Cache (Redis)', status: 'ok', latencyMs: 2 },
      { name: 'Search Index', status: 'degraded', latencyMs: 450 },
      { name: 'AI Engine', status: 'ok', latencyMs: 80 },
    ],
  };
}
