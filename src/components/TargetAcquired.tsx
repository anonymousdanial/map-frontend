import type { Detection } from "@/lib/mockData";

interface TargetAcquiredProps {
  detection: Detection;
}

export default function TargetAcquired({ detection }: TargetAcquiredProps) {
  return (
    <div className="border border-primary bg-surface p-4">
      <div className="text-[10px] tracking-[0.3em] text-primary font-sans mb-3">
        TARGET ACQUIRED
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-sm">
        <div>
          <div className="text-[10px] tracking-[0.15em] text-muted-foreground font-sans mb-1">PLATE</div>
          <div className="text-primary font-bold">{detection.licensePlate}</div>
        </div>
        <div>
          <div className="text-[10px] tracking-[0.15em] text-muted-foreground font-sans mb-1">COORDINATES</div>
          <div className="text-foreground">{detection.lat.toFixed(4)}, {detection.lng.toFixed(4)}</div>
        </div>
        <div>
          <div className="text-[10px] tracking-[0.15em] text-muted-foreground font-sans mb-1">DETECTED</div>
          <div className="text-foreground">{new Date(detection.timestamp).toLocaleString()}</div>
        </div>
        <div>
          <div className="text-[10px] tracking-[0.15em] text-muted-foreground font-sans mb-1">DISTANCE</div>
          <div className="text-foreground">{detection.sensorData.ultrasonic}m</div>
        </div>
      </div>
    </div>
  );
}
