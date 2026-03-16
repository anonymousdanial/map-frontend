import { Camera } from "lucide-react";

export default function CameraPlaceholder() {
  return (
    <div className="border border-border bg-background flex flex-col items-center justify-center gap-2 p-6 min-h-[160px]">
      <Camera className="w-10 h-10 text-muted-foreground" />
      <span className="text-[10px] tracking-[0.2em] text-muted-foreground font-sans uppercase">
        CAMERA MODULE
      </span>
      <span className="font-mono text-xs text-muted-foreground">
        NO FEED AVAILABLE
      </span>
    </div>
  );
}
