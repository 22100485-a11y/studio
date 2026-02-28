"use client";

import { useState, useMemo } from 'react';
import { useParking } from '@/lib/parking-store';
import { SpotCard } from './SpotCard';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, CarFront } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function Dashboard() {
  const { spots, zones } = useParking();
  const [search, setSearch] = useState('');
  const [zoneFilter, setZoneFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredSpots = useMemo(() => {
    return spots.filter(spot => {
      const matchesSearch = spot.id.toLowerCase().includes(search.toLowerCase()) || 
                           spot.locationDescription.toLowerCase().includes(search.toLowerCase());
      const matchesZone = zoneFilter === 'all' || spot.zoneId === zoneFilter;
      const matchesStatus = statusFilter === 'all' || spot.status === statusFilter;
      return matchesSearch && matchesZone && matchesStatus;
    });
  }, [spots, search, zoneFilter, statusFilter]);

  const stats = useMemo(() => {
    const total = spots.length;
    const available = spots.filter(s => s.status === 'available').length;
    return { total, available, percent: Math.round((available / total) * 100) };
  }, [spots]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium opacity-80">Total Available</p>
              <h2 className="text-4xl font-bold font-headline">{stats.available}</h2>
            </div>
            <div className="p-3 bg-white/20 rounded-full">
              <CarFront className="h-8 w-8" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground">Occupancy Rate</p>
            <h2 className="text-4xl font-bold font-headline text-accent">{100 - stats.percent}%</h2>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground">Total Capacity</p>
            <h2 className="text-4xl font-bold font-headline">{stats.total}</h2>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-end bg-white p-4 rounded-xl border shadow-sm">
        <div className="flex-1 space-y-2">
          <label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
            <Search className="h-3 w-3" /> Search Spots
          </label>
          <Input 
            placeholder="Search by ID or location..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-muted/50 border-none"
          />
        </div>
        <div className="w-full md:w-48 space-y-2">
          <label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
            <Filter className="h-3 w-3" /> Zone
          </label>
          <Select value={zoneFilter} onValueChange={setZoneFilter}>
            <SelectTrigger className="bg-muted/50 border-none">
              <SelectValue placeholder="All Zones" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Zones</SelectItem>
              {zones.map(z => <SelectItem key={z.id} value={z.id}>{z.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="w-full md:w-48 space-y-2">
          <label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
            Status
          </label>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="bg-muted/50 border-none">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="available">Available</SelectItem>
              <SelectItem value="occupied">Occupied</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredSpots.map(spot => (
          <SpotCard key={spot.id} spot={spot} />
        ))}
        {filteredSpots.length === 0 && (
          <div className="col-span-full py-20 text-center text-muted-foreground">
            <p className="text-lg">No parking spots found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}