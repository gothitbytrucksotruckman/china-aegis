// In-browser copy of backend/main.py's mock data, used when no backend is reachable (e.g. the static Cloudflare deploy).
import type { TelemetryData } from './store/useTelemetryStore';

// Set VITE_API_URL (e.g. https://api.example.com) to use a real backend; dev defaults to the local FastAPI server.
export const API_URL: string | null =
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:8000' : null);

export const MOCK_INCIDENTS = [
  {
    id: 'INC-001',
    timestamp: '2026-09-18T10:30:00Z',
    equipment_id: 'EXCAVATOR-CAT320',
    title: 'Overheating Hydraulic System',
    severity: 'CRITICAL',
    root_cause: 'Hydraulic Main Relief Valve Leakage & High Temp',
    oem_part: 'CAT-9X3200-VALVE',
    confidence_score: 0.95,
  },
  {
    id: 'INC-002',
    timestamp: '2026-09-18T11:15:00Z',
    equipment_id: 'DUMPTRUCK-KOM730',
    title: 'Abnormal Engine Vibration',
    severity: 'HIGH',
    root_cause: 'Fuel Injector Cylinder #3 Misfire',
    oem_part: 'KOM-6250-INJECTOR',
    confidence_score: 0.88,
  },
  {
    id: 'INC-003',
    timestamp: '2026-09-18T12:00:00Z',
    equipment_id: 'BULLDOZER-CAT-D8T',
    title: 'Track Tension Drop Warning',
    severity: 'MEDIUM',
    root_cause: 'Grease Adjuster Seal Wear',
    oem_part: 'CAT-211-7890-SEAL',
    confidence_score: 0.81,
  },
  {
    id: 'INC-004',
    timestamp: '2026-09-18T12:10:00Z',
    equipment_id: 'LOADER-VOLVO-L250',
    title: 'Minor Transmission Slip',
    severity: 'LOW',
    root_cause: 'Low Transmission Fluid Pressure',
    oem_part: 'VOL-1108-FLUID-KIT',
    confidence_score: 0.76,
  },
];

const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export function mockTelemetry(): TelemetryData {
  return {
    engine_rpm: randInt(1500, 2200),
    hydraulic_pressure: randInt(180, 250),
    vibration_rms: Math.round((0.8 + Math.random() * 3.4) * 100) / 100,
    temperature: randInt(75, 105),
    workload_stress_pct: randInt(65, 92),
    health_score: randInt(85, 100),
    fault_detected: Math.random() < 0.25,
    diagnostic: {
      oem_part: 'CAT-9X3200-VALVE',
      failure_mode: 'Hydraulic Main Relief Valve Leakage & High Temp',
      mitigation_steps: [
        'Inspect main relief valve line pressure',
        'Check hydraulic oil filter for metallic debris',
        'Recalibrate pressure regulator valve',
      ],
    },
  };
}
