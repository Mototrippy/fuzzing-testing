type Props = { isFuzzing: boolean; onToggleFuzzing: () => void };
export function FuzzingControls({ isFuzzing, onToggleFuzzing }: Props) {
  return (
    <div className="h-full flex flex-col p-3 gap-3">
      <h2 className="text-primary text-sm">Fuzzing controls</h2>
      <button onClick={onToggleFuzzing}
        className={`border rounded-sm py-3 cursor-pointer ${isFuzzing ? 'border-destructive text-destructive' : 'border-primary text-primary'}`}>
        {isFuzzing ? 'Stop fuzzing' : 'Start fuzzing'}
      </button>
      <p className="text-xs text-muted-foreground">Simulation only. No messages are sent to real hardware.</p>
    </div>
  );
}
