export function CANMessageFeed({ messages }: { messages: any[] }) {
  return (
    <div className="h-full flex flex-col p-3">
      <h2 className="text-primary text-sm mb-2">CAN message feed</h2>
      <div className="flex-1 overflow-auto text-xs space-y-1">
        {messages.length === 0 && <p className="text-muted-foreground">Start fuzzing to see traffic.</p>}
        {messages.map(m => (
          <div key={m.id} className={`flex gap-3 ${m.type === 'fuzzed' ? 'text-warning' : ''}`}>
            <span className="text-muted-foreground">{m.timestamp.slice(11, 23)}</span>
            <span className="w-12">{m.canId}</span>
            <span className="whitespace-nowrap">{m.data}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
