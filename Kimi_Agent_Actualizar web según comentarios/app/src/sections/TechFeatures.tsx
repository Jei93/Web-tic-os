import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Layers, Shield, Globe, Cpu, Code, Database, Lock, Zap } from 'lucide-react';

const features = [
  {
    icon: Layers,
    title: 'Arquitectura en Capas',
    description: 'Diseño modular que separa hardware, kernel, servicios y aplicaciones para máxima eficiencia.',
    color: 'cyan',
  },
  {
    icon: Zap,
    title: 'Alto Rendimiento',
    description: 'Optimización de recursos y gestión eficiente de procesos para respuesta instantánea.',
    color: 'yellow',
  },
  {
    icon: Shield,
    title: 'Seguridad Integral',
    description: 'Protección multicapa con cifrado, autenticación y control de acceso granular.',
    color: 'emerald',
  },
  {
    icon: Globe,
    title: 'Conectividad Global',
    description: 'Protocolos estándar que permiten comunicación sin fronteras en cualquier red.',
    color: 'blue',
  },
  {
    icon: Cpu,
    title: 'Gestión de Procesos',
    description: 'Planificación inteligente de tareas para aprovechar al máximo el hardware.',
    color: 'purple',
  },
  {
    icon: Code,
    title: 'Código Abierto',
    description: 'Transparencia total con la libertad de modificar y distribuir el software.',
    color: 'orange',
  },
  {
    icon: Database,
    title: 'Almacenamiento',
    description: 'Sistemas de archivos avanzados con journaling y compresión integrada.',
    color: 'pink',
  },
  {
    icon: Lock,
    title: 'Privacidad',
    description: 'Control total sobre tus datos con mínima recolección de información.',
    color: 'red',
  },
];

export function TechFeatures() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section className="relative py-24 px-4 bg-background">
      {/* Background effects */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      
      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-cyan-400 font-medium">CARACTERÍSTICAS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Pilares de la</span>
            <br />
            <span className="gradient-text">Tecnología Moderna</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Los fundamentos que hacen posible la computación y las redes en la era digital.
          </p>
        </div>

        {/* Features grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group relative glass rounded-2xl p-6 hover-lift transition-all duration-500 ${
                  gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 75}ms` }}
              >
                {/* Hover glow */}
                <div className={`absolute inset-0 rounded-2xl bg-${feature.color}-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className={`relative w-14 h-14 rounded-xl bg-${feature.color}-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-7 h-7 text-${feature.color}-400`} />
                </div>

                {/* Content */}
                <h3 className="relative text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="relative text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Corner accent */}
                <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-${feature.color}-500/20 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity`} />
              </div>
            );
          })}
        </div>


      </div>
    </section>
  );
}
