import { useState } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Monitor, Terminal, Smartphone, Apple, Cpu, Check } from 'lucide-react';

const operatingSystems = [
  {
    id: 'windows',
    name: 'Windows NT',
    company: 'Microsoft',
    icon: Monitor,
    image: '/windows.jpg',
    color: 'blue',
    gradient: 'from-blue-500 to-cyan-500',
    description: 'El ecosistema de escritorio dominante. Un sistema robusto y versátil que impulsa desde tu PC de casa hasta grandes servidores empresariales.',
    features: [
      { icon: Check, text: 'Interfaz amigable y gran compatibilidad' },
      { icon: Check, text: 'Amplio ecosistema de aplicaciones' },
      { icon: Check, text: 'Arquitectura robusta con microkernel híbrido' },
      { icon: Check, text: 'Redes seguras (SMB 3.1.1)' },
      { icon: Check, text: 'Gestión corporativa (Active Directory)' },
    ],
    useCases: ['Uso Diario', 'Empresas', 'Gaming', 'Servidores'],
    stats: { marketShare: '70%', users: '1.4B+' },
  },
  {
    id: 'linux',
    name: 'GNU/Linux',
    company: 'Open Source',
    icon: Terminal,
    image: '/linux.jpg',
    color: 'emerald',
    gradient: 'from-emerald-500 to-green-500',
    description: 'La columna vertebral de servidores y sistemas embebidos. El sistema operativo de código abierto por excelencia.',
    features: [
      { icon: Check, text: 'Arquitectura modular con kernel monolítico' },
      { icon: Check, text: 'Networking avanzado con Netfilter' },
      { icon: Check, text: 'Seguridad robusta (SSH, SELinux)' },
      { icon: Check, text: 'Soporte para VLAN y agregación' },
      { icon: Check, text: 'Control total y personalización' },
    ],
    useCases: ['Servidores', 'Supercomputadoras', 'IoT', 'Embebidos'],
    stats: { marketShare: '96%', users: 'Server' },
  },
  {
    id: 'android',
    name: 'Android',
    company: 'Google',
    icon: Smartphone,
    image: '/android.jpg',
    color: 'green',
    gradient: 'from-green-500 to-lime-500',
    description: 'El universo móvil basado en Linux. El sistema operativo móvil más popular del mundo.',
    features: [
      { icon: Check, text: 'Basado en kernel de Linux' },
      { icon: Check, text: 'Conectividad avanzada (5G, Wi-Fi)' },
      { icon: Check, text: 'Vasto ecosistema de apps' },
      { icon: Check, text: 'Seguridad con sandboxing' },
      { icon: Check, text: 'Plataforma flexible y personalizable' },
    ],
    useCases: ['Móviles', 'Tablets', 'Wearables', 'TV'],
    stats: { marketShare: '71%', users: '3B+' },
  },
  {
    id: 'ios',
    name: 'iOS',
    company: 'Apple',
    icon: Apple,
    image: '/ios.jpg',
    color: 'gray',
    gradient: 'from-gray-400 to-slate-500',
    description: 'Innovación y seguridad en el ecosistema móvil. Reconocido por su interfaz pulida y fuerte enfoque en privacidad.',
    features: [
      { icon: Check, text: 'Integración perfecta hardware-software' },
      { icon: Check, text: 'Cifrado APFS robusto' },
      { icon: Check, text: 'Conexiones HTTPS/TLS obligatorias' },
      { icon: Check, text: 'Sandboxing de aplicaciones' },
      { icon: Check, text: 'Rendimiento optimizado' },
    ],
    useCases: ['iPhone', 'iPad', 'Premium', 'Enterprise'],
    stats: { marketShare: '28%', users: '2B+' },
  },
  {
    id: 'freedos',
    name: 'FreeDOS',
    company: 'Open Source',
    icon: Cpu,
    image: '/freedos.jpg',
    color: 'amber',
    gradient: 'from-amber-500 to-yellow-500',
    description: 'Clave en sistemas de legado. Crucial para hardware especializado y entornos que exigen máxima estabilidad.',
    features: [
      { icon: Check, text: 'Ideal para equipos industriales (CNC)' },
      { icon: Check, text: 'Sistemas embebidos' },
      { icon: Check, text: 'Control directo al hardware' },
      { icon: Check, text: 'Acceso a puertos de E/S' },
      { icon: Check, text: 'Estabilidad superior' },
    ],
    useCases: ['Industrial', 'Embebidos', 'Legado', 'Críticos'],
    stats: { marketShare: 'Niche', users: 'Specialized' },
  },
];

export function OperatingSystems() {
  const [activeOS, setActiveOS] = useState(operatingSystems[0]);
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="os-section" className="relative py-24 px-4 bg-background">
      {/* Background */}
      <div className="absolute inset-0 dot-pattern opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-cyan-400 font-medium">SISTEMAS OPERATIVOS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Los Gigantes</span>
            <br />
            <span className="text-white">de la Computación</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Explora los sistemas operativos que impulsan nuestro mundo digital, desde servidores hasta dispositivos móviles.
          </p>
        </div>

        {/* OS Selector */}
        <div
          ref={contentRef}
          className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-700 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {operatingSystems.map((os) => {
            const Icon = os.icon;
            const isActive = activeOS.id === os.id;
            return (
              <button
                key={os.id}
                onClick={() => setActiveOS(os)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? `bg-gradient-to-r ${os.gradient} text-white shadow-lg shadow-${os.color}-500/30`
                    : 'glass text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{os.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active OS Display */}
        <div
          className={`glass rounded-3xl overflow-hidden transition-all duration-700 delay-200 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image side */}
            <div className="relative aspect-[4/3] lg:aspect-auto">
              <img
                src={activeOS.image}
                alt={activeOS.name}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/90 lg:bg-gradient-to-l" />
              
              {/* Stats overlay */}
              <div className="absolute bottom-6 left-6 flex gap-4">
                <div className="glass px-4 py-2 rounded-lg">
                  <div className="text-2xl font-bold gradient-text">{activeOS.stats.marketShare}</div>
                  <div className="text-xs text-gray-400">Market Share</div>
                </div>
                <div className="glass px-4 py-2 rounded-lg">
                  <div className="text-2xl font-bold gradient-text-purple">{activeOS.stats.users}</div>
                  <div className="text-xs text-gray-400">Usuarios</div>
                </div>
              </div>
            </div>

            {/* Content side */}
            <div className="p-8 lg:p-12">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${activeOS.gradient} flex items-center justify-center`}>
                  <activeOS.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white">{activeOS.name}</h3>
                  <p className="text-gray-500">{activeOS.company}</p>
                </div>
              </div>

              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                {activeOS.description}
              </p>

              {/* Features */}
              <div className="mb-8">
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                  Características Principales
                </h4>
                <ul className="space-y-3">
                  {activeOS.features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-gray-300"
                      >
                        <div className={`w-5 h-5 rounded-full bg-${activeOS.color}-500/20 flex items-center justify-center flex-shrink-0 mt-0.5`}>
                          <Icon className={`w-3 h-3 text-${activeOS.color}-400`} />
                        </div>
                        <span className="text-sm">{feature.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Use cases */}
              <div>
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                  Casos de Uso
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeOS.useCases.map((useCase) => (
                    <span
                      key={useCase}
                      className={`px-3 py-1.5 text-sm rounded-full bg-${activeOS.color}-500/10 text-${activeOS.color}-400 border border-${activeOS.color}-500/20`}
                    >
                      {useCase}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick navigation cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
          {operatingSystems.map((os, index) => {
            const Icon = os.icon;
            const isActive = activeOS.id === os.id;
            return (
              <button
                key={os.id}
                onClick={() => setActiveOS(os)}
                className={`glass rounded-xl p-4 text-left transition-all duration-300 hover-lift ${
                  isActive ? 'ring-2 ring-cyan-500/50' : ''
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <Icon className={`w-6 h-6 mb-2 ${isActive ? 'text-cyan-400' : 'text-gray-500'}`} />
                <p className={`text-sm font-medium ${isActive ? 'text-white' : 'text-gray-400'}`}>
                  {os.name}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
