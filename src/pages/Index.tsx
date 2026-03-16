import { useState, useEffect, useCallback } from "react";
import MapBlock from "@/components/MapBlock";
import InstrumentPanel from "@/components/InstrumentPanel";
import SearchBar from "@/components/SearchBar";
import TargetAcquired from "@/components/TargetAcquired";
import LidarRadar from "@/components/LidarRadar";
import CameraPlaceholder from "@/components/CameraPlaceholder";
import { generateMockData, type Detection } from "@/lib/mockData";

const Index = () => {
  const [detections, setDetections] = useState<Detection[]>([]);
  const [focusedDetection, setFocusedDetection] = useState<Detection | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = useCallback(() => {
    setRefreshing(true);
    const { detections: d } = generateMockData();
    setDetections(d);
    setTimeout(() => setRefreshing(false), 400);
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const handleSearchResult = (detection: Detection | null) => {
    setFocusedDetection(detection);
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-background">
      {/* Map */}
      <div className="h-[40vh] w-full flex-shrink-0">
        <MapBlock detections={detections} focusedDetection={focusedDetection} />
      </div>

      {/* Bottom section */}
      <div className="flex-1 flex flex-col overflow-y-auto bg-surface">
        {/* Header */}
        <div className="px-4 pt-4 pb-2 flex items-baseline justify-between">
          <h1 className="font-mono text-xs tracking-[0.3em] text-muted-foreground">
            ESP32 VEHICLE DETECTION SYSTEM
          </h1>
          <span className="font-mono text-[10px] text-primary">● LIVE</span>
        </div>

        {/* Sensor readings */}
        <div className="px-4">
          <InstrumentPanel refreshing={refreshing} />
        </div>

        {/* LiDAR + Camera row */}
        <div className="px-4 pt-4 grid grid-cols-2 gap-4">
          <LidarRadar />
          <CameraPlaceholder />
        </div>

        {/* Search */}
        <div className="px-4 pt-4">
          <SearchBar detections={detections} onFound={handleSearchResult} />
        </div>

        {/* Target acquired */}
        {focusedDetection && (
          <div className="px-4 pt-4 pb-4">
            <TargetAcquired detection={focusedDetection} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
