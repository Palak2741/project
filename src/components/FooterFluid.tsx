import { Shield, Linkedin, Mail, ExternalLink } from 'lucide-react';

function FooterFluid() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800/50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <a href="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center group-hover:shadow-lg group-hover:shadow-cyan-500/50 transition-all duration-300">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-white font-bold">Nanoverge</p>
                <p className="text-gray-500 text-xs">Technologies LLP</p>
              </div>
            </a>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-sm">
              Innovating next-generation defense, electronics, and automation solutions for national security and critical infrastructure.
            </p>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800/50 rounded-full flex items-center justify-center hover:bg-cyan-500 transition-all duration-300 group hover:shadow-lg hover:shadow-cyan-500/50"
              >
                <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              </a>
              <a
                href="mailto:info@nanovergetech.in"
                className="w-10 h-10 bg-gray-800/50 rounded-full flex items-center justify-center hover:bg-cyan-500 transition-all duration-300 group hover:shadow-lg hover:shadow-cyan-500/50"
              >
                <Mail className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Navigation</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/#about' },
                { label: 'Projects', href: '/projects' },
                { label: 'Careers', href: '/careers' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-1 group"
                  >
                    {item.label}
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Solutions</h4>
            <ul className="space-y-3">
              {[
                'Defense Systems',
                'Surveillance Tech',
                'RF Systems',
                'Automation',
                'Aerospace',
              ].map((item) => (
                <li key={item} className="text-gray-400 text-sm">{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800/50 pt-8">
          <div className="grid md:grid-cols-2 gap-4 md:gap-8">
            <p className="text-gray-500 text-sm">
              © 2025 Nanoverge Technologies LLP. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm text-center md:text-right">
              455, 2nd Floor, Block DA, Shalimar Bagh, North West Delhi, Delhi, 110088
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default FooterFluid;
