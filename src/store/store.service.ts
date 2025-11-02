import { Injectable } from '@nestjs/common';

export type DeviceState = {
  deviceId: string;
  ts: number; // Date.now()
  levelPct: number;
  turbidityPct: number;
  rawLevel: number;
  rssi?: number;
};

@Injectable()
export class StoreService {
  private last = new Map<string, DeviceState>();

  set(deviceId: string, state: Omit<DeviceState, 'deviceId'>) {
    this.last.set(deviceId, { deviceId, ...state });
  }

  get(deviceId: string) {
    return this.last.get(deviceId) || null;
  }

  getAll() {
    return [...this.last.values()];
  }
}
