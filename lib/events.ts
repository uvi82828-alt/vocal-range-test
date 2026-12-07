export function trackEvent(name: string, props: Record<string, string | number | boolean> = {}) {
  const body = JSON.stringify({ name, path: location.pathname, props });
  if (navigator.sendBeacon) navigator.sendBeacon('/api/_site/events', new Blob([body], { type: 'application/json' }));
  else void fetch('/api/_site/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true });
}
