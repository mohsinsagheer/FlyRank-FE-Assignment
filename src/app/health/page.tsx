import { useEffect, useState } from 'react';
import { fetchHealth, type HealthData } from '@/lib/health';
import Container from '@/components/ui/Container';
import { Card, CardContent, CardTitle, CardDescription } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

function StatusDot({ status }: { status: HealthData['status'] }) {
  const classes = {
    ok: 'bg-success',
    degraded: 'bg-warning',
    down: 'bg-destructive',
  };
  const labels = { ok: 'Operational', degraded: 'Degraded', down: 'Down' };
  return (
    <span className="flex items-center gap-2">
      <span className={['h-2.5 w-2.5 rounded-full', classes[status]].join(' ')} aria-hidden />
      <span>{labels[status]}</span>
    </span>
  );
}

function UptimeBar({ pct }: { pct: number }) {
  return (
    <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden">
      <div
        className="h-full rounded-full bg-success transition-all duration-700"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function formatUptime(seconds: number) {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return `${d}d ${h}h ${m}m`;
}

export default function HealthPage() {
  const [data, setData] = useState<HealthData | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    fetchHealth()
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        setFetchError(err instanceof Error ? err.message : 'Unknown error');
        setLoading(false);
      });
  }, []);

  const overallBadge: Record<HealthData['status'], 'success' | 'warning' | 'destructive'> = {
    ok: 'success',
    degraded: 'warning',
    down: 'destructive',
  };

  return (
    <div className="section">
      <Container size="md">
        <div className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            System Status
          </h1>
          <p className="text-muted-foreground text-lg">
            Real-time health of all ShopAI infrastructure services.
          </p>
        </div>

        {loading && (
          <div className="py-12 flex justify-center">
            <LoadingSpinner size="lg" label="Fetching health data…" />
          </div>
        )}

        {fetchError && (
          <Card variant="outlined" className="border-red-200 bg-red-50 mb-8">
            <CardContent>
              <div className="flex items-start gap-3">
                <span className="text-2xl">❌</span>
                <div>
                  <CardTitle className="text-red-700 mb-1">Health check failed</CardTitle>
                  <CardDescription className="text-red-600">{fetchError}</CardDescription>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {data && (
          <>
            <Card className="mb-6 shadow-md">
              <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-xl mb-1">Overall Status</CardTitle>
                  <div className="text-2xl font-bold">
                    <StatusDot status={data.status} />
                  </div>
                </div>
                <div className="flex flex-col gap-2 sm:text-right text-sm text-muted-foreground">
                  <div>
                    <span className="font-medium text-foreground">Version</span>{' '}
                    <Badge variant="outline">{data.version}</Badge>
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Uptime:</span>{' '}
                    {formatUptime(data.uptime)}
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Last checked:</span>{' '}
                    {new Date(data.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </CardContent>
            </Card>

            <h2 className="text-xl font-semibold text-foreground mb-4">Services</h2>
            <div className="space-y-3">
              {data.services.map((svc) => (
                <Card key={svc.name} variant="outlined">
                  <CardContent className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={[
                          'h-8 w-8 rounded-lg flex items-center justify-center text-white text-sm flex-shrink-0',
                          svc.status === 'ok' ? 'bg-success' :
                            svc.status === 'degraded' ? 'bg-warning' : 'bg-destructive',
                        ].join(' ')}
                      >
                        {svc.status === 'ok' ? '✓' : svc.status === 'degraded' ? '!' : '✕'}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-foreground text-sm">{svc.name}</p>
                        <div className="w-32 mt-1">
                          <UptimeBar pct={svc.status === 'ok' ? 100 : svc.status === 'degraded' ? 70 : 0} />
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 flex-shrink-0 text-sm">
                      {svc.latencyMs !== undefined && (
                        <span className="text-muted-foreground hidden sm:block">
                          {svc.latencyMs}ms
                        </span>
                      )}
                      <Badge
                        variant={
                          svc.status === 'ok' ? 'success' :
                            svc.status === 'degraded' ? 'warning' : 'destructive'
                        }
                      >
                        {svc.status === 'ok' ? 'Operational' : svc.status === 'degraded' ? 'Degraded' : 'Down'}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-sm text-muted-foreground mb-2">Overall system health</p>
              <Badge variant={overallBadge[data.status]} className="text-base px-4 py-1.5">
                {data.status.toUpperCase()}
              </Badge>
            </div>
          </>
        )}
      </Container>
    </div>
  );
}
