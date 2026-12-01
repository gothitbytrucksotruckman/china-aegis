// src/store/useTelemetryStore.ts
import { create } from 'zustand';
import { API_URL, mockTelemetry } from '../mockBackend';

export interface DiagnosticInfo {
  oem_part?: string;
  failure_mode?: string;
  mitigation_steps?: string[];
}

export interface TelemetryData {
  engine_rpm?: number;
  hydraulic_pressure?: number;
  vibration_rms?: number;
  temperature?: number;
  workload_stress_pct?: number;
  health_score?: number;
  fault_detected?: boolean;
  diagnostic?: DiagnosticInfo;
  timestamp?: number;
  telemetry?: {
    rpm?: number;
    hydraulic_press?: number;
    vibration_rms?: number;
    temperature?: number;
  };
}

interface TelemetryStore {
  data: TelemetryData | null;
  isConnected: boolean;
  connect: () => void;
}

export const useTelemetryStore = create<TelemetryStore>((set) => {
  let socket: WebSocket | null = null;
  let simulating = false;

  return {
    data: null,
    isConnected: false,
    connect: () => {
      if (socket || simulating) return;

      const simulate = () => {
        simulating = true;
        set({ data: mockTelemetry(), isConnected: true });
        setInterval(() => set({ data: mockTelemetry() }), 1000);
      };

      if (!API_URL) return simulate();

      let opened = false;
      socket = new WebSocket(API_URL.replace(/^http/, 'ws') + '/ws/telemetry');

      socket.onopen = () => {
        opened = true;
        set({ isConnected: true });
      };

      socket.onmessage = (event) => {
        try {
          const parsedData = JSON.parse(event.data);
          set({ data: parsedData });
        } catch (err) {
          console.error('Failed to parse telemetry JSON', err);
        }
      };

      socket.onclose = () => {
        set({ isConnected: false });
        socket = null;
        if (!opened) simulate(); // backend never answered: fall back to in-browser data
      };
    },
  };
});