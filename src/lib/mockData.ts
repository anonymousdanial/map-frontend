export interface Detection {
  id: string;
  licensePlate: string;
  lat: number;
  lng: number;
  timestamp: string;
  sensorData: {
    ultrasonic: number;
    lidar: "ACTIVE" | "IDLE" | "ERROR";
    camera: "DETECTING" | "STANDBY" | "OFFLINE";
    servoAngle: number;
    battery: number;
  };
}

const plates = ["ABC-1234", "XYZ-5678", "DEF-9012", "GHI-3456", "JKL-7890", "MNO-2345", "PQR-6789", "STU-0123"];

const baseDetections: Detection[] = [
  { id: "d1", licensePlate: "ABC-1234", lat: 4.9403, lng: 114.9480, timestamp: "", sensorData: { ultrasonic: 1.2, lidar: "ACTIVE", camera: "DETECTING", servoAngle: 45, battery: 87 } },
  { id: "d2", licensePlate: "XYZ-5678", lat: 4.9780, lng: 114.8640, timestamp: "", sensorData: { ultrasonic: 3.5, lidar: "ACTIVE", camera: "DETECTING", servoAngle: 90, battery: 72 } },
  { id: "d3", licensePlate: "DEF-9012", lat: 4.8903, lng: 114.9420, timestamp: "", sensorData: { ultrasonic: 0.8, lidar: "IDLE", camera: "STANDBY", servoAngle: 0, battery: 95 } },
  { id: "d4", licensePlate: "GHI-3456", lat: 5.0120, lng: 115.0630, timestamp: "", sensorData: { ultrasonic: 2.1, lidar: "ACTIVE", camera: "DETECTING", servoAngle: 135, battery: 63 } },
  { id: "d5", licensePlate: "JKL-7890", lat: 4.9340, lng: 114.7680, timestamp: "", sensorData: { ultrasonic: 4.7, lidar: "ACTIVE", camera: "DETECTING", servoAngle: 60, battery: 41 } },
  { id: "d6", licensePlate: "MNO-2345", lat: 4.8530, lng: 114.9310, timestamp: "", sensorData: { ultrasonic: 1.9, lidar: "ERROR", camera: "OFFLINE", servoAngle: 180, battery: 12 } },
];

export function generateMockData(): { detections: Detection[]; systemStatus: SystemStatus } {
  const now = new Date();
  const detections = baseDetections.map((d, i) => ({
    ...d,
    timestamp: new Date(now.getTime() - i * 300000).toISOString(),
    sensorData: {
      ...d.sensorData,
      ultrasonic: +(d.sensorData.ultrasonic + (Math.random() - 0.5) * 0.3).toFixed(1),
      servoAngle: Math.min(180, Math.max(0, d.sensorData.servoAngle + Math.floor((Math.random() - 0.5) * 10))),
      battery: Math.max(0, d.sensorData.battery - Math.floor(Math.random() * 2)),
    },
  }));

  return {
    detections,
    systemStatus: {
      ultrasonic: +(1.5 + Math.random() * 3).toFixed(1),
      lidar: Math.random() > 0.1 ? "ACTIVE" : "IDLE",
      camera: Math.random() > 0.15 ? "DETECTING" : "STANDBY",
      servoAngle: Math.floor(Math.random() * 181),
      battery: Math.max(0, 85 - Math.floor(Math.random() * 5)),
    },
  };
}

export interface SystemStatus {
  ultrasonic: number;
  lidar: "ACTIVE" | "IDLE" | "ERROR";
  camera: "DETECTING" | "STANDBY" | "OFFLINE";
  servoAngle: number;
  battery: number;
}
