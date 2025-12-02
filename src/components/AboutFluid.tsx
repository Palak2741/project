import { Target, Zap, Award } from 'lucide-react';

function AboutFluid() {
  return (
    <section id="about" className="py-32 bg-gradient-to-b from-gray-900 via-slate-900 to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -top-40 left-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-20">
          <h2 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            About <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Nanoverge</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            We pioneer cutting-edge defense electronics, software automation, and security solutions that protect national interests and drive technological innovation forward.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div>
              <p className="text-gray-300 text-lg leading-relaxed mb-4">
                Nanoverge Technologies LLP is a pioneering firm specializing in the design, development, manufacturing, and supply of advanced electronic, software, automation, and defense-oriented solutions.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                We cater to critical national security needs through innovative defense systems, sophisticated surveillance technologies, and robust communication platforms.
              </p>
            </div>

            <div className="space-y-4">
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur"></div>
                <div className="relative p-6 bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-cyan-500/30 transition-all duration-300">
                  <Target className="w-8 h-8 text-cyan-400 mb-3" />
                  <h3 className="text-lg font-bold text-white mb-2">Our Mission</h3>
                  <p className="text-gray-400">Developing cutting-edge defense technologies ensuring national security</p>
                </div>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur"></div>
                <div className="relative p-6 bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-cyan-500/30 transition-all duration-300">
                  <Zap className="w-8 h-8 text-blue-400 mb-3" />
                  <h3 className="text-lg font-bold text-white mb-2">Our Expertise</h3>
                  <p className="text-gray-400">RF systems, surveillance, automation, and tactical defense equipment</p>
                </div>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur"></div>
                <div className="relative p-6 bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-cyan-500/30 transition-all duration-300">
                  <Award className="w-8 h-8 text-cyan-400 mb-3" />
                  <h3 className="text-lg font-bold text-white mb-2">Our Commitment</h3>
                  <p className="text-gray-400">Delivering reliable, mission-critical solutions for defense operations</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-3xl blur-2xl opacity-50"></div>
            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl border border-gray-700/50 p-12 min-h-96 flex flex-col justify-center">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-1 h-16 bg-gradient-to-b from-cyan-400 to-transparent rounded-full"></div>
                  <div>
                    <h4 className="text-white font-semibold text-lg mb-2">Defense & Security</h4>
                    <p className="text-gray-400">Innovations protecting critical infrastructure and national assets</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-1 h-16 bg-gradient-to-b from-blue-400 to-transparent rounded-full"></div>
                  <div>
                    <h4 className="text-white font-semibold text-lg mb-2">Electronics & RF</h4>
                    <p className="text-gray-400">Advanced technologies for next-generation military systems</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-1 h-16 bg-gradient-to-b from-cyan-400 to-transparent rounded-full"></div>
                  <div>
                    <h4 className="text-white font-semibold text-lg mb-2">Custom Solutions</h4>
                    <p className="text-gray-400">Tailored systems for government and aerospace applications</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutFluid;
