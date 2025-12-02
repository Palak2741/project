import { Cpu, Cog, FlaskConical, Users } from 'lucide-react';

function CapabilitiesFluid() {
  const capabilities = [
    {
      icon: Cpu,
      title: 'Advanced Electronics',
      description: 'Cutting-edge electronic systems and RF technologies',
      items: ['RF & microwave design', 'Digital signal processing', 'Power electronics', 'Embedded systems']
    },
    {
      icon: Cog,
      title: 'Software & Automation',
      description: 'Intelligent automation and control platforms',
      items: ['Real-time control systems', 'IoT automation', 'Firmware development', 'System integration']
    },
    {
      icon: FlaskConical,
      title: 'R&D Excellence',
      description: 'Innovation-driven research and development',
      items: ['Custom development', 'Prototype engineering', 'Innovation labs', 'Testing & validation']
    },
    {
      icon: Users,
      title: 'Defense Contracts',
      description: 'Government procurement and strategic partnerships',
      items: ['Government projects', 'Custom solutions', 'Security systems', 'Aerospace tech']
    }
  ];

  return (
    <section id="capabilities" className="py-32 bg-gradient-to-b from-slate-900 via-gray-900 to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -top-40 right-1/3 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-20">
          <h2 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Core <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Capabilities</span>
          </h2>
          <p className="text-xl text-gray-400">
            Comprehensive expertise across electronics, software, automation, and defense technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {capabilities.map((capability, index) => (
            <div
              key={index}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl blur"></div>
              <div className="relative p-8 bg-gray-800/40 backdrop-blur-sm rounded-3xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300">
                <capability.icon className="w-12 h-12 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-bold text-white mb-2">{capability.title}</h3>
                <p className="text-gray-400 mb-6">{capability.description}</p>
                <ul className="space-y-3">
                  {capability.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full"></div>
                      <span className="text-gray-300 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
          <div className="relative bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-sm rounded-3xl border border-gray-700/50 p-12 text-center">
            <h3 className="text-4xl font-bold text-white mb-4">
              Join Our <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Team</span>
            </h3>
            <p className="text-gray-300 text-lg mb-8 max-w-3xl mx-auto">
              We're seeking talented engineers and innovators passionate about cutting-edge defense technology. Be part of projects that shape the future of national security.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/careers"
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full font-medium hover:shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300"
              >
                View Positions
              </a>
              <a
                href="#contact"
                className="px-8 py-3 bg-white/10 backdrop-blur-sm text-white rounded-full font-medium border border-white/20 hover:border-cyan-500/50 hover:bg-white/20 transform hover:scale-105 transition-all duration-300"
              >
                Submit Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CapabilitiesFluid;
