import { ParticlesBackground } from '@/components/ParticlesBackground';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/sections/Hero';
import { NetworkInfrastructure } from '@/sections/NetworkInfrastructure';
import { SecurityProtocols } from '@/sections/SecurityProtocols';
import { OperatingSystems } from '@/sections/OperatingSystems';
import { TechFeatures } from '@/sections/TechFeatures';
import { Footer } from '@/sections/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Particles background */}
      <ParticlesBackground />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main content */}
      <main className="relative z-10">
        <div id="hero">
          <Hero />
        </div>
        
        <div id="network-infra">
          <NetworkInfrastructure />
        </div>
        
        <div id="security">
          <SecurityProtocols />
        </div>
        
        <div id="os-section">
          <OperatingSystems />
        </div>
        
        <TechFeatures />
        
        <Footer />
      </main>
    </div>
  );
}

export default App;
