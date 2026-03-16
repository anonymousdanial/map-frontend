import { useState, useRef } from "react";
import type { Detection } from "@/lib/mockData";

interface SearchBarProps {
  detections: Detection[];
  onFound: (detection: Detection | null) => void;
}

export default function SearchBar({ detections, onFound }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [flashing, setFlashing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = () => {
    const q = query.trim().toUpperCase();
    if (!q) {
      onFound(null);
      return;
    }
    const found = detections.find((d) => d.licensePlate.toUpperCase().includes(q));
    if (found) {
      setFlashing(true);
      setTimeout(() => setFlashing(false), 200);
    }
    onFound(found || null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  const handleClear = () => {
    setQuery("");
    onFound(null);
  };

  return (
    <div className="flex gap-px">
      <input
        ref={inputRef}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="SEARCH LICENSE PLATE"
        className={`flex-1 bg-surface border border-border px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors ${flashing ? "search-flash" : ""}`}
      />
      <button
        onClick={handleSearch}
        className="bg-surface border border-border px-6 py-3 font-mono text-xs tracking-[0.15em] text-foreground hover:text-primary hover:border-primary transition-colors"
      >
        LOCATE
      </button>
      {query && (
        <button
          onClick={handleClear}
          className="bg-surface border border-border px-4 py-3 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          CLEAR
        </button>
      )}
    </div>
  );
}
