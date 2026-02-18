import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Wifi, Building2, Globe, Cloud } from 'lucide-react';

const networkTypes = [
  {
    icon: Wifi,
    title: 'LAN',
    subtitle: 'Red de Área Local',
    description: 'Conecta dispositivos en tu casa u oficina. Comunicación rápida y privada.',
    standards: ['Ethernet', 'Wi-Fi'],
    color: 'cyan',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Building2,
    title: 'MAN',
    subtitle: 'Red de Área Metropolitana',
    description: 'Interconecta redes LAN a nivel de ciudad (ej. campus universitarios). Alta velocidad y baja latencia.',
    standards: ['Metro Ethernet', 'MPLS'],
    color: 'purple',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Globe,
    title: 'WAN',
    subtitle: 'Red de Área Extensa',
    description: 'La red global que conecta el mundo. Incluye Internet y sedes de empresas a nivel transcontinental.',
    standards: ['BGP', 'OSPF'],
    color: 'emerald',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Cloud,
    title: 'Cloud',
    subtitle: 'Red de Nube',
    description: 'Infraestructura virtualizada y escalable que permite acceso a recursos y servicios bajo demanda desde cualquier lugar.',
    standards: ['AWS', 'Azure', 'GCP'],
    color: 'orange',
    gradient: 'from-orange-500 to-amber-500',
  },
];

export function NetworkInfrastructure() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="network-infra" className="relative py-24 px-4 bg-background">
      {/* Background decoration */}
      <div className="absolute inset-0 dot-pattern opacity-30" />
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
            <Globe className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-cyan-400 font-medium">INFRAESTRUCTURA</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Infraestructura de Red:</span>
            <br />
            <span className="text-white">Conectando el Mundo Digital</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Las redes son la columna vertebral de la comunicación moderna. Descubre las arquitecturas clave que nos mantienen conectados.
          </p>
        </div>

        {/* Network visualization */}
        <div
          className={`relative mb-16 rounded-2xl overflow-hidden transition-all duration-700 delay-200 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="relative aspect-video">
            <img
              src="/network-infra.jpg"
              alt="Network Infrastructure"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />
          </div>
        </div>

        {/* Network type cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {networkTypes.map((network, index) => {
            const Icon = network.icon;
            return (
              <div
                key={network.title}
                className={`group relative glass rounded-2xl p-6 hover-lift transition-all duration-500 ${
                  cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Glow effect on hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${network.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${network.gradient} p-0.5 mb-6`}>
                  <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                    <Icon className={`w-7 h-7 text-${network.color}-400`} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-1">{network.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{network.subtitle}</p>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  {network.description}
                </p>

                {/* Standards */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {network.standards.map((standard) => (
                    <span
                      key={standard}
                      className={`px-3 py-1 text-xs rounded-full bg-${network.color}-500/10 text-${network.color}-400 border border-${network.color}-500/20`}
                    >
                      {standard}
                    </span>
                  ))}
                </div>


              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
