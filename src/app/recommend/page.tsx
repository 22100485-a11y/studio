import { ParkingProvider } from '@/lib/parking-store';
import { Navbar } from '@/components/layout/Navbar';
import { RecommendationTool } from '@/components/ai/RecommendationTool';

export default function RecommendPage() {
  return (
    <ParkingProvider>
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-black font-headline tracking-tight text-primary">Spot Finder</h1>
            <p className="text-muted-foreground mt-2">Get personalized recommendations powered by AI.</p>
          </div>
          <RecommendationTool />
        </main>
      </div>
    </ParkingProvider>
  );
}