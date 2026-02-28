"use client";

import { ParkingSpot, SpotStatus } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { StatusBadge } from './StatusBadge';
import { Button } from '@/components/ui/button';
import { Battery, Accessibility, Car, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SpotCardProps {
  spot: ParkingSpot;
  onToggleStatus?: (id: string, current: SpotStatus) => void;
  isAdmin?: boolean;
}

export function SpotCard({ spot, onToggleStatus, isAdmin }: SpotCardProps) {
  const TypeIcon = {
    standard: Car,
    'EV charging': Zap,
    accessible: Accessibility,
    compact: Battery,
  }[spot.type];

  return (
    <Card className={cn(
      "overflow-hidden transition-all duration-300 hover:shadow-md border-2",
      spot.status === 'available' ? "border-primary/10" : "border-muted"
    )}>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-xl font-bold font-headline">{spot.id}</h3>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">{spot.zoneId}</p>
          </div>
          <StatusBadge status={spot.status} />
        </div>
        
        <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
          <TypeIcon className="h-4 w-4" />
          <span className="capitalize">{spot.type}</span>
        </div>
        
        <p className="text-xs italic text-muted-foreground mb-4 line-clamp-1">
          {spot.locationDescription}
        </p>

        {isAdmin && onToggleStatus && (
          <Button 
            variant={spot.status === 'available' ? "destructive" : "default"}
            size="sm"
            className="w-full"
            onClick={() => onToggleStatus(spot.id, spot.status)}
          >
            Mark as {spot.status === 'available' ? 'Occupied' : 'Available'}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}