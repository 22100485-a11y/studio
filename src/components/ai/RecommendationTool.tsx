"use client";

import { useState } from 'react';
import { useParking } from '@/lib/parking-store';
import { spotRecommendation, SpotRecommendationOutput } from '@/ai/flows/ai-spot-recommendation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Sparkles, Loader2, CheckCircle2, MapPin } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function RecommendationTool() {
  const { spots } = useParking();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SpotRecommendationOutput | null>(null);
  
  // Preferences state
  const [carType, setCarType] = useState('Standard SUV');
  const [proximity, setProximity] = useState('Closest to main entrance');
  const [duration, setDuration] = useState(2);
  const [ev, setEv] = useState(false);
  const [accessible, setAccessible] = useState(false);

  const handleRecommend = async () => {
    setLoading(true);
    setResult(null);
    try {
      const recommendation = await spotRecommendation({
        userPreferences: {
          carType,
          desiredProximity: proximity,
          durationHours: Number(duration),
          requiresEvCharging: ev,
          requiresAccessible: accessible
        },
        availableSpots: spots.filter(s => s.status === 'available').map(s => ({
          id: s.id,
          zone: s.zoneId,
          type: s.type,
          locationDescription: s.locationDescription
        }))
      });
      setResult(recommendation);
    } catch (error) {
      console.error("Failed to get recommendation:", error);
    } finally {
      setLoading(false);
    }
  };

  const recommendedSpot = spots.find(s => s.id === result?.recommendedSpotId);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <div className="flex items-center gap-2 text-primary">
            <Sparkles className="h-5 w-5" />
            <CardTitle>AI Parking Assistant</CardTitle>
          </div>
          <CardDescription>Tell us what you need, and we'll find the perfect spot for you.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="car-type">Car Type</Label>
              <Input 
                id="car-type" 
                value={carType} 
                onChange={e => setCarType(e.target.value)}
                placeholder="e.g. Tesla Model 3, Ford F-150"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Estimated Stay (Hours)</Label>
              <Input 
                id="duration" 
                type="number" 
                value={duration} 
                onChange={e => setDuration(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="proximity">Desired Proximity</Label>
            <Input 
              id="proximity" 
              value={proximity} 
              onChange={e => setProximity(e.target.value)}
              placeholder="e.g. Near mall entrance, close to elevator"
            />
          </div>

          <div className="flex flex-col gap-4 pt-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="ev-charging" className="flex flex-col gap-1">
                <span>Requires EV Charging</span>
                <span className="text-xs text-muted-foreground font-normal">Show only spots with charging stations</span>
              </Label>
              <Switch id="ev-charging" checked={ev} onCheckedChange={setEv} />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="accessible" className="flex flex-col gap-1">
                <span>Accessible Parking</span>
                <span className="text-xs text-muted-foreground font-normal">Show only ADA compliant spots</span>
              </Label>
              <Switch id="accessible" checked={accessible} onCheckedChange={setAccessible} />
            </div>
          </div>

          <Button 
            className="w-full text-lg h-12" 
            onClick={handleRecommend}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Analyzing Available Spots...
              </>
            ) : (
              'Find Best Spot'
            )}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Alert className="border-emerald-200 bg-emerald-50 text-emerald-900">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <AlertTitle className="text-lg font-bold">Recommendation Ready!</AlertTitle>
            <AlertDescription className="mt-4">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-medium uppercase text-emerald-700">Recommended Spot:</span>
                    <span className="text-3xl font-black font-headline text-emerald-900">{result.recommendedSpotId}</span>
                  </div>
                  <div className="p-4 bg-white/50 rounded-lg border border-emerald-100 italic text-emerald-800">
                    "{result.reasoning}"
                  </div>
                </div>
                {recommendedSpot && (
                  <div className="w-full md:w-48 p-4 bg-emerald-100 rounded-lg flex flex-col items-center justify-center text-center gap-2">
                    <MapPin className="h-8 w-8 text-emerald-600" />
                    <span className="text-xs font-bold uppercase tracking-widest">{recommendedSpot.zoneId}</span>
                    <span className="text-xs leading-tight">{recommendedSpot.locationDescription}</span>
                  </div>
                )}
              </div>
            </AlertDescription>
          </Alert>
        </div>
      )}
    </div>
  );
}