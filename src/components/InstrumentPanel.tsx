interface InstrumentPanelProps {
  refreshing: boolean;
}

export default function InstrumentPanel({ refreshing }: InstrumentPanelProps) {
  const readings = [
    { label: "ULTRASONIC", value: "2.4m" },
    { label: "SERVO POS", value: "90°" },
    { label: "BATTERY", value: "85%" },
  ];

  return (
    <div className={`grid grid-cols-3 gap-px bg-border ${refreshing ? "data-refresh" : ""}`}>
      {readings.map((r) => (
        <div key={r.label} className="bg-surface p-4 flex flex-col gap-1">
          <span className="text-[10px] tracking-[0.2em] text-muted-foreground font-sans uppercase">
            {r.label}
          </span>
          <span className="font-mono text-sm text-foreground">{r.value}</span>
        </div>
      ))}
    </div>
  );
}
