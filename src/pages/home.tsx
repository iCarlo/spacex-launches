import { Header } from "@/components/header";
import { LaunchList } from "@/components/launch-list";

export function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <LaunchList />
      </main>
    </div>
  );
}
