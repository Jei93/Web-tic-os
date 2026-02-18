import { Cpu, ExternalLink } from 'lucide-react';

const footerLinks = [
  {
    title: 'Infraestructura',
    links: ['LAN', 'MAN', 'WAN', 'Cloud', 'Protocolos'],
  },
  {
    title: 'Sistemas',
    links: ['Windows', 'Linux', 'Android', 'iOS', 'FreeDOS'],
  },
  {
    title: 'Seguridad',
    links: ['SSL/TLS', 'VPN', 'Firewall', 'Encriptación'],
  },
];

export function Footer() {
  return (
    <footer className="relative py-16 px-4 border-t border-white/5">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
                <Cpu className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-white font-semibold mb-4">{group.title}</h4>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 text-sm hover:text-cyan-400 transition-colors flex items-center gap-1 group"
                    >
                      {link}
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="section-divider mb-8" />
      </div>
    </footer>
  );
}
