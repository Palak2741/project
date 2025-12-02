import { Shield, Radio, Cpu, ChevronDown } from 'lucide-react';

function HeroFluid() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900">
        <div className="absolute inset-0 opacity-40">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="blur">
                <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
              </filter>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <path d="M0,200 Q250,100 500,200 T1000,200" stroke="url(#grad1)" strokeWidth="2" fill="none" filter="url(#blur)" />
            <path d="M0,400 Q250,300 500,400 T1000,400" stroke="url(#grad1)" strokeWidth="2" fill="none" filter="url(#blur)" />
            <path d="M0,600 Q250,500 500,600 T1000,600" stroke="url(#grad1)" strokeWidth="2" fill="none" filter="url(#blur)" />
          </svg>
        </div>

        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="mb-8 flex items-center justify-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full flex items-center justify-center animate-float">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full flex items-center justify-center animate-float-delay-1">
            <Radio className="w-6 h-6 text-white" />
          </div>
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full flex items-center justify-center animate-float-delay-2">
            <Cpu className="w-6 h-6 text-white" />
          </div>
        </div>

        <h1 className="text-7xl md:text-8xl font-bold text-white mb-6 tracking-tight leading-tight">
          Innovating
          <span className="block mt-2 bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Next-Gen Defense
          </span>
        </h1>

        <p className="text-2xl md:text-3xl text-gray-300 mb-8 font-light max-w-4xl mx-auto leading-relaxed">
          Advanced Electronic, Software, Automation & Defense Solutions for National Security
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href="#contact"
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full font-medium hover:shadow-2xl hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300"
          >
            Partner With Us
          </a>
          <a
            href="/projects"
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-medium border border-white/20 hover:border-cyan-500/50 hover:bg-white/20 transform hover:scale-105 transition-all duration-300"
          >
            Explore Projects
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
          <div className="group relative p-6 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
            <Shield className="w-10 h-10 text-cyan-400 mb-4 mx-auto relative z-10" />
            <h3 className="text-white font-semibold mb-2 relative z-10">Defense Systems</h3>
            <p className="text-gray-400 text-sm relative z-10">Next-gen security technology</p>
          </div>
          <div className="group relative p-6 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
            <Radio className="w-10 h-10 text-blue-400 mb-4 mx-auto relative z-10" />
            <h3 className="text-white font-semibold mb-2 relative z-10">RF Systems</h3>
            <p className="text-gray-400 text-sm relative z-10">Advanced communications</p>
          </div>
          <div className="group relative p-6 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
            <Cpu className="w-10 h-10 text-cyan-400 mb-4 mx-auto relative z-10" />
            <h3 className="text-white font-semibold mb-2 relative z-10">Automation</h3>
            <p className="text-gray-400 text-sm relative z-10">Smart electronics control</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-cyan-400" />
      </div>
    </section>
  );
}

export default HeroFluid;
