import { useEffect, useState, useRef } from 'react';
import { ChevronDown, Cpu, Network, Shield } from 'lucide-react';

export function Hero() {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Sistemas Informáticos y Redes';
  const [showCursor, setShowCursor] = useState(true);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let index = 0;
    const typeInterval = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(typeInterval);
      }
    }, 80);

    return () => clearInterval(typeInterval);
  }, []);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);

    return () => clearInterval(cursorInterval);
  }, []);

  const scrollToContent = () => {
    const nextSection = document.getElementById('network-infra');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.jpg"
          alt="Technology background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
      </div>

      {/* Animated grid overlay */}
      <div className="absolute inset-0 grid-pattern opacity-50 z-[1]" />

      {/* Floating elements */}
      <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 border border-cyan-500/20 rounded-lg animate-float"
          style={{ animationDelay: '0s' }} />
        <div className="absolute top-40 right-20 w-16 h-16 border border-purple-500/20 rounded-full animate-float"
          style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-40 left-1/4 w-12 h-12 border border-cyan-500/20 rotate-45 animate-float"
          style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-20 right-1/3 w-24 h-24 border border-purple-500/20 rounded-lg animate-float"
          style={{ animationDelay: '0.5s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-slide-up">
          <Cpu className="w-4 h-4 text-cyan-400" />
          <span className="text-sm text-cyan-400 font-medium">TECNOLOGÍA & INNOVACIÓN</span>
        </div>

        {/* Main title */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-slide-up"
          style={{ animationDelay: '0.1s' }}>
          <span className="gradient-text">TECNOLOGÍA</span>
          <br />
          <span className="text-white">INNOVACIÓN</span>
        </h1>

        {/* Typed subtitle */}
        <div className="h-12 md:h-16 flex items-center justify-center mb-8 animate-slide-up"
          style={{ animationDelay: '0.2s' }}>
          <p className="text-xl md:text-2xl lg:text-3xl text-gray-300 font-light">
            {typedText}
            <span className={`inline-block w-0.5 h-6 md:h-8 bg-cyan-400 ml-1 ${showCursor ? 'opacity-100' : 'opacity-0'}`} />
          </p>
        </div>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 animate-slide-up"
          style={{ animationDelay: '0.3s' }}>
          Desvelando la convergencia esencial entre hardware y software en la era digital.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up"
          style={{ animationDelay: '0.4s' }}>
          <button
            onClick={scrollToContent}
            className="btn-primary flex items-center gap-2 text-lg"
          >
            <Network className="w-5 h-5" />
            Explorar Infraestructura
          </button>
          <button
            onClick={() => document.getElementById('os-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 rounded-lg border border-cyan-500/30 text-cyan-400 font-medium
              hover:bg-cyan-500/10 hover:border-cyan-500/60 transition-all duration-300
              flex items-center gap-2"
          >
            <Shield className="w-5 h-5" />
            Conocer Sistemas Operativos
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-20 max-w-2xl mx-auto animate-slide-up"
          style={{ animationDelay: '0.5s' }}>
          {[
            { value: '5', label: 'Sistemas Operativos' },
            { value: '4', label: 'Tipos de Red' },
            { value: '7', label: 'Protocolos' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <button
          onClick={scrollToContent}
          className="p-2 rounded-full glass hover:bg-white/10 transition-colors"
        >
          <ChevronDown className="w-6 h-6 text-cyan-400" />
        </button>
      </div>
    </section>
  );
}
