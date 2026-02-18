import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Shield, Lock, Key, Server, FileCheck, Globe2, Database, Code } from 'lucide-react';

const securityProtocols = [
  {
    icon: Lock,
    name: 'SSL/TLS',
    description: 'Cifra la comunicación web para proteger datos sensibles.',
    color: 'cyan',
  },
  {
    icon: Key,
    name: 'VPN',
    description: 'Conexión segura en redes públicas mediante túneles cifrados.',
    color: 'purple',
  },
  {
    icon: Shield,
    name: 'Firewall',
    description: 'Filtra tráfico de red para bloquear accesos no autorizados.',
    color: 'emerald',
  },
  {
    icon: Database,
    name: 'Encriptación',
    description: 'Hace ilegible la información para protegerla de accesos indebidos.',
    color: 'orange',
  },
];

const transmissionProtocols = [
  {
    icon: Code,
    name: 'TCP/IP',
    description: 'Base de Internet; garantiza entrega confiable de datos.',
    highlight: 'Fundamental',
  },
  {
    icon: Globe2,
    name: 'HTTP/HTTPS',
    description: 'Para navegación web; HTTPS es la versión segura con cifrado.',
    highlight: 'Web',
  },
  {
    icon: Server,
    name: 'DNS',
    description: 'Traduce nombres de dominio a direcciones IP numéricas.',
    highlight: 'Resolución',
  },
  {
    icon: FileCheck,
    name: 'FTP/SFTP',
    description: 'Transferencia de archivos; SFTP añade capa de seguridad.',
    highlight: 'Archivos',
  },
];

export function SecurityProtocols() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section className="relative py-24 px-4 bg-background">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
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
            <Shield className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-cyan-400 font-medium">SEGURIDAD</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Seguridad y Transmisión</span>
            <br />
            <span className="gradient-text-purple">en Redes</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            La forma en que protegemos y enviamos los datos es crucial en cualquier infraestructura de red. Los protocolos actúan como las reglas de tráfico.
          </p>
        </div>

        {/* Main content grid */}
        <div
          ref={contentRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Security Protocols */}
          <div
            className={`glass rounded-3xl p-8 transition-all duration-700 ${
              contentVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Protocolos de Seguridad</h3>
                <p className="text-gray-500 text-sm">Protección de datos</p>
              </div>
            </div>

            <div className="space-y-4">
              {securityProtocols.map((protocol, index) => {
                const Icon = protocol.icon;
                return (
                  <div
                    key={protocol.name}
                    className="group flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className={`w-10 h-10 rounded-lg bg-${protocol.color}-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-5 h-5 text-${protocol.color}-400`} />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                        {protocol.name}
                      </h4>
                      <p className="text-gray-400 text-sm">{protocol.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Transmission Protocols */}
          <div
            className={`glass rounded-3xl p-8 transition-all duration-700 delay-200 ${
              contentVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Code className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Protocolos de Transmisión</h3>
                <p className="text-gray-500 text-sm">Envío de datos</p>
              </div>
            </div>

            <div className="space-y-4">
              {transmissionProtocols.map((protocol, index) => {
                const Icon = protocol.icon;
                return (
                  <div
                    key={protocol.name}
                    className="group flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-purple-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors">
                          {protocol.name}
                        </h4>
                        <span className="px-2 py-0.5 text-xs rounded-full bg-purple-500/20 text-purple-400">
                          {protocol.highlight}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm">{protocol.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Security image */}
        <div
          className={`mt-12 relative rounded-2xl overflow-hidden transition-all duration-700 delay-400 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="aspect-[21/9]">
            <img
              src="/security.jpg"
              alt="Security visualization"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          </div>
          
          {/* Floating stats */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-4">
            {[
              { label: 'Protocolos', value: '7+' },
              { label: 'Capas OSI', value: '7' },
              { label: 'Estándares', value: 'ISO/IEC' },
            ].map((stat) => (
              <div key={stat.label} className="glass px-4 py-2 rounded-lg">
                <span className="text-cyan-400 font-bold">{stat.value}</span>
                <span className="text-gray-400 text-sm ml-2">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
