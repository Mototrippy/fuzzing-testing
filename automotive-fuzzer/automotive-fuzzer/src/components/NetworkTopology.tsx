export function NetworkTopology({ isFuzzing }: { isFuzzing: boolean }) {
  return (
    <div className="h-full flex flex-col p-3">
      <h2 className="text-primary text-sm mb-2">Network topology</h2>
      <div className="flex-1 flex flex-col justify-center text-xs text-center">
        <div className="self-center border border-warning text-warning px-3 py-1">Fuzzer</div>
        <div className="self-center h-4 border-l border-primary" />
        <div className={`border-t-2 border-primary ${isFuzzing ? 'animate-pulse' : ''}`} />
        <div className="grid grid-cols-4 gap-1">
          {['Engine', 'Trans.', 'ABS', 'Airbag'].map(n => (
            <div key={n} className="flex flex-col items-center">
              <div className="h-4 border-l border-primary" />
              <div className="border border-primary/50 w-full py-1">{n}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
