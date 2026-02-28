export type SpotStatus = 'available' | 'occupied';
export type SpotType = 'standard' | 'EV charging' | 'accessible' | 'compact';

export interface ParkingSpot {
  id: string;
  zoneId: string;
  status: SpotStatus;
  type: SpotType;
  locationDescription: string;
}

export interface ParkingZone {
  id: string;
  name: string;
}

export interface UserPreferences {
  carType?: string;
  desiredProximity?: string;
  durationHours?: number;
  requiresEvCharging?: boolean;
  requiresAccessible?: boolean;
}