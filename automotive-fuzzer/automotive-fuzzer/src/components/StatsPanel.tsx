export function StatsPanel({ stats }: { stats: { totalMessages: number; fuzzedMessages: number; vulnerabilitiesFound: number; errorRate: number } }) {
  const rows = [
    ['Total messages', stats.totalMessages],
    ['Fuzzed messages', stats.fuzzedMessages],
    ['Vulnerabilities', stats.vulnerabilitiesFound],
    ['Error rate', `${stats.errorRate.toFixed(1)}%`],
  ];
  return (
    <div className="h-full overflow-auto p-3">
      <h2 className="text-primary text-sm mb-2">Statistics</h2>
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between border-b border-primary/20 py-2 text-sm">
          <span className="text-muted-foreground">{label}</span><span>{value}</span>
        </div>
      ))}
    </div>
  );
}
