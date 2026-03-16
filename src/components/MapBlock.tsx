import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Detection } from "@/lib/mockData";

interface MapBlockProps {
  detections: Detection[];
  focusedDetection: Detection | null;
}

function createMarkerIcon(active: boolean) {
  const color = active ? "#1a8a4a" : "#333333";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12">
    <rect width="12" height="12" fill="${color}"/>
  </svg>`;
  return L.divIcon({
    html: `<div style="width:12px;height:12px;background:${color};${active ? 'box-shadow:0 0 12px #00FF41;' : ''}">${active ? '<div class="marker-pulse" style="position:absolute;inset:-4px;"></div>' : ''}</div>`,
    className: "",
    iconSize: [12, 12],
    iconAnchor: [6, 6],
  });
}

export default function MapBlock({ detections, focusedDetection }: MapBlockProps) {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, {
      center: [4.9403, 114.9480],
      zoom: 10,
      zoomControl: true,
    });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; OSM',
    }).addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update markers
  // Markers disabled for now

  // Focus on detection
  useEffect(() => {
    if (!focusedDetection || !mapRef.current) return;
    mapRef.current.setView([focusedDetection.lat, focusedDetection.lng], 14, { animate: false });
  }, [focusedDetection]);

  return <div ref={containerRef} className="w-full h-full" />;
}
