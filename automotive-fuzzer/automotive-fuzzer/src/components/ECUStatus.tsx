export function ECUStatus({ messages }: { messages: any[] }) {
  return (
    <div className="h-full overflow-auto p-3">
      <h2 className="text-primary text-sm mb-2">ECU status</h2>
      {['Engine ECU', 'Transmission ECU', 'ABS ECU', 'Airbag ECU'].map(ecu => {
        const own = messages.filter(m => m.ecu === ecu);
        return (
          <div key={ecu} className="border border-primary/20 p-2 mb-2 text-xs">
            <div className="flex justify-between gap-2">
              <span>{ecu}</span>
              <span className={own.length ? 'text-primary' : 'text-muted-foreground'}>{own.length ? 'Online' : 'Waiting'}</span>
            </div>
            <div className="text-muted-foreground">{own.length} recent messages</div>
          </div>
        );
      })}
    </div>
  );
}
