import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

function Frontend() {
  useEffect(() => {
    const mapContainer = document.getElementById("map");
    if (!mapContainer) return;

    const map = L.map("map").setView([4.9031, 114.9398], 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
    }).addTo(map);

    L.marker([4.9031, 114.9398])
      .addTo(map)
      .bindPopup("ESP32 Location")
      .openPopup();

    return () => map.remove();
  }, []);

  return (
    <div
      id="map"
      style={{
        height: "100%", // important
        width: "100%",
        minHeight: "200px", // fallback in case flex container collapses
      }}
    />
  );
}

export default Frontend;