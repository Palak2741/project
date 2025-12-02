import { Radio, Zap, Shield, Target, TrendingUp } from 'lucide-react';

function FeaturedProjectFluid() {
  return (
    <section className="py-32 bg-gradient-to-b from-slate-900 via-gray-900 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-2xl">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-cyan-500/20 border border-cyan-500/40 rounded-full mb-6">
            <span className="text-cyan-300 font-semibold text-sm">FEATURED PROJECT</span>
          </div>
          <h2 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Under-Barrel <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Drone Jammer</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Compact tactical counter-UAS system for rapid threat neutralization
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-3xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl border border-gray-700/50 p-12 flex items-center justify-center min-h-96">
              <div className="text-center space-y-8">
                <Radio className="w-24 h-24 text-cyan-400 mx-auto animate-pulse" />
                <div className="flex gap-6 justify-center">
                  <div className="flex flex-col items-center">
                    <Zap className="w-8 h-8 text-blue-400 animate-float mb-2" />
                    <span className="text-xs text-gray-400">Multi-Band RF</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Shield className="w-8 h-8 text-cyan-400 animate-float-delay-1 mb-2" />
                    <span className="text-xs text-gray-400">Military Grade</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Target className="w-8 h-8 text-blue-400 animate-float-delay-2 mb-2" />
                    <span className="text-xs text-gray-400">Precision Targeting</span>
                  </div>
                </div>
                <p className="text-gray-500 text-sm">[Product visualization]</p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">Innovative Counter-UAS Solution</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Our under-barrel drone jammer represents a breakthrough in portable counter-UAS technology. Designed for tactical deployment, this compact system provides frontline personnel with immediate drone threat neutralization capability.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Built to military-grade specifications, the system integrates seamlessly with standard infantry weapons platforms while maintaining operational effectiveness in harsh environmental conditions.
              </p>
            </div>

            <div className="space-y-4">
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                <div className="relative p-4 pl-6 border-l-2 border-cyan-500/50 group-hover:border-cyan-500 transition-colors duration-300">
                  <h4 className="text-white font-semibold mb-1">Compact Design</h4>
                  <p className="text-gray-400 text-sm">Weapon-mountable form factor for tactical mobility</p>
                </div>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                <div className="relative p-4 pl-6 border-l-2 border-blue-500/50 group-hover:border-blue-500 transition-colors duration-300">
                  <h4 className="text-white font-semibold mb-1">Multi-Band RF</h4>
                  <p className="text-gray-400 text-sm">Broad spectrum jamming capability with intelligent signal processing</p>
                </div>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                <div className="relative p-4 pl-6 border-l-2 border-cyan-500/50 group-hover:border-cyan-500 transition-colors duration-300">
                  <h4 className="text-white font-semibold mb-1">Rugged Build</h4>
                  <p className="text-gray-400 text-sm">Military-grade durability for field operations</p>
                </div>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                <div className="relative p-4 pl-6 border-l-2 border-blue-500/50 group-hover:border-blue-500 transition-colors duration-300">
                  <h4 className="text-white font-semibold mb-1">Instant Deploy</h4>
                  <p className="text-gray-400 text-sm">Rapid threat response system ready for immediate action</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-300 font-semibold">Project Status: 75% Complete</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjectFluid;
