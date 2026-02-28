import { ParkingProvider } from '@/lib/parking-store';
import { Navbar } from '@/components/layout/Navbar';
import { AdminPanel } from '@/components/parking/AdminPanel';

export default function AdminPage() {
  return (
    <ParkingProvider>
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8">
          <AdminPanel />
        </main>
      </div>
    </ParkingProvider>
  );
}