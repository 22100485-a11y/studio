"use client";

import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { ParkingSpot, ParkingZone, SpotStatus, SpotType } from './types';

interface ParkingContextType {
  spots: ParkingSpot[];
  zones: ParkingZone[];
  updateSpotStatus: (spotId: string, status: SpotStatus) => void;
  addSpot: (spot: Omit<ParkingSpot, 'id'>) => void;
  removeSpot: (spotId: string) => void;
  addZone: (name: string) => void;
  removeZone: (zoneId: string) => void;
}

const ParkingContext = createContext<ParkingContextType | undefined>(undefined);

const INITIAL_ZONES: ParkingZone[] = [
  { id: 'z1', name: 'East Garage' },
  { id: 'z2', name: 'West Lot' },
  { id: 'z3', name: 'Premium P1' },
];

const INITIAL_SPOTS: ParkingSpot[] = [
  { id: 'A1', zoneId: 'z1', status: 'available', type: 'standard', locationDescription: 'Near Level 1 Exit' },
  { id: 'A2', zoneId: 'z1', status: 'occupied', type: 'EV charging', locationDescription: 'Charging station 1, Level 1' },
  { id: 'A3', zoneId: 'z1', status: 'available', type: 'accessible', locationDescription: 'Near elevator bank A' },
  { id: 'B1', zoneId: 'z2', status: 'occupied', type: 'compact', locationDescription: 'Close to shopping mall entrance' },
  { id: 'B2', zoneId: 'z2', status: 'available', type: 'standard', locationDescription: 'Row 4, near lamp post 12' },
  { id: 'C1', zoneId: 'z3', status: 'available', type: 'standard', locationDescription: 'VIP Entrance A' },
];

export function ParkingProvider({ children }: { children: React.ReactNode }) {
  const [zones, setZones] = useState<ParkingZone[]>(INITIAL_ZONES);
  const [spots, setSpots] = useState<ParkingSpot[]>(INITIAL_SPOTS);

  const updateSpotStatus = useCallback((spotId: string, status: SpotStatus) => {
    setSpots((prev) => prev.map((s) => (s.id === spotId ? { ...s, status } : s)));
  }, []);

  const addSpot = useCallback((spot: Omit<ParkingSpot, 'id'>) => {
    const id = `${spot.zoneId.slice(-1).toUpperCase()}${Math.floor(Math.random() * 100)}`;
    setSpots((prev) => [...prev, { ...spot, id }]);
  }, []);

  const removeSpot = useCallback((spotId: string) => {
    setSpots((prev) => prev.filter((s) => s.id !== spotId));
  }, []);

  const addZone = useCallback((name: string) => {
    const id = `z${Date.now()}`;
    setZones((prev) => [...prev, { id, name }]);
  }, []);

  const removeZone = useCallback((zoneId: string) => {
    setZones((prev) => prev.filter((z) => z.id !== zoneId));
    setSpots((prev) => prev.filter((s) => s.zoneId !== zoneId));
  }, []);

  const value = useMemo(() => ({
    spots,
    zones,
    updateSpotStatus,
    addSpot,
    removeSpot,
    addZone,
    removeZone
  }), [spots, zones, updateSpotStatus, addSpot, removeSpot, addZone, removeZone]);

  return <ParkingContext.Provider value={value}>{children}</ParkingContext.Provider>;
}

export function useParking() {
  const context = useContext(ParkingContext);
  if (!context) throw new Error('useParking must be used within a ParkingProvider');
  return context;
}