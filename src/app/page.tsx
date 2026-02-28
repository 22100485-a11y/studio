import { ParkingProvider } from '@/lib/parking-store';
import { Navbar } from '@/components/layout/Navbar';
import { Dashboard } from '@/components/parking/Dashboard';

export default function Home() {
  return (
    <ParkingProvider>
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-black font-headline tracking-tight text-primary">Live Parking Feed</h1>
            <p className="text-muted-foreground mt-2">Real-time occupancy status across all facility zones.</p>
          </div>
          <Dashboard />
        </main>
        <footer className="border-t py-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} SpotCheck Systems. All rights reserved.
        </footer>
      </div>
    </ParkingProvider>
  );
}