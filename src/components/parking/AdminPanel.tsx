"use client";

import { useParking } from '@/lib/parking-store';
import { SpotCard } from './SpotCard';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Settings, ListTree } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export function AdminPanel() {
  const { spots, zones, updateSpotStatus, removeSpot, removeZone } = useParking();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Management</h1>
          <p className="text-muted-foreground">Admin interface for facility operations.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Plus className="h-4 w-4" /> Add Zone
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Add New Spot
          </Button>
        </div>
      </div>

      <Tabs defaultValue="status" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="status" className="gap-2">
            <Settings className="h-4 w-4" /> Quick Status
          </TabsTrigger>
          <TabsTrigger value="manage" className="gap-2">
            <ListTree className="h-4 w-4" /> Infrastructure
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="status" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {spots.map(spot => (
              <SpotCard 
                key={spot.id} 
                spot={spot} 
                isAdmin={true} 
                onToggleStatus={(id, current) => updateSpotStatus(id, current === 'available' ? 'occupied' : 'available')} 
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="manage" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Parking Zones</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Zone Name</TableHead>
                    <TableHead>Spots Count</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {zones.map(zone => (
                    <TableRow key={zone.id}>
                      <TableCell className="font-medium">{zone.name}</TableCell>
                      <TableCell>{spots.filter(s => s.zoneId === zone.id).length}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => removeZone(zone.id)} className="text-destructive hover:bg-destructive/10">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>All Parking Spots</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Spot ID</TableHead>
                    <TableHead>Zone</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {spots.map(spot => (
                    <TableRow key={spot.id}>
                      <TableCell className="font-bold">{spot.id}</TableCell>
                      <TableCell>{zones.find(z => z.id === spot.zoneId)?.name}</TableCell>
                      <TableCell className="capitalize">{spot.type}</TableCell>
                      <TableCell className="text-muted-foreground italic text-xs">{spot.locationDescription}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => removeSpot(spot.id)} className="text-destructive hover:bg-destructive/10">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}