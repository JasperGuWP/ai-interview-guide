function latest(items: string[]): string[] {
  const seen = new Map<string, string>();
  const best = new Map<string, { version: number; status: string }>();
  for (const item of items) {
    const [ticket, raw, status] = item.split(":");
    const version = Number(raw);
    const key = ticket + ":" + version;
    if (seen.has(key) && seen.get(key) !== status) return ["CONFLICT"];
    seen.set(key, status);
    if (!best.has(ticket) || version > best.get(ticket)!.version)
      best.set(ticket, { version, status });
  }
  return Array.from(best, ([t, { version, status }]) =>
    [t, version, status].join(":"),
  );
}
for (const line of latest(process.argv.slice(2))) console.log(line);
