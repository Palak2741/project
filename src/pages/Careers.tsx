import { Briefcase, MapPin, Users, Zap } from 'lucide-react';
import Navigation from '../components/Navigation';
import FooterFluid from '../components/FooterFluid';

function Careers() {
  const openPositions = [
    {
      title: 'Senior RF Engineer',
      department: 'Electronics & RF Systems',
      location: 'Delhi, India',
      experience: '5+ years',
      description: 'Design and develop cutting-edge RF systems for defense applications'
    },
    {
      title: 'Embedded Systems Developer',
      department: 'Software & Automation',
      location: 'Delhi, India',
      experience: '3+ years',
      description: 'Create embedded firmware for military-grade defense systems'
    },
    {
      title: 'Defense Systems Architect',
      department: 'Systems Integration',
      location: 'Delhi, India',
      experience: '7+ years',
      description: 'Lead architecture design for complex defense technology solutions'
    },
    {
      title: 'Signal Processing Specialist',
      department: 'R&D',
      location: 'Delhi, India',
      experience: '4+ years',
      description: 'Develop advanced signal processing algorithms for surveillance systems'
    },
    {
      title: 'Senior Software Engineer',
      department: 'Software Development',
      location: 'Delhi, India',
      experience: '5+ years',
      description: 'Build robust software platforms for defense and automation systems'
    },
    {
      title: 'Hardware Test Engineer',
      department: 'Quality & Testing',
      location: 'Delhi, India',
      experience: '3+ years',
      description: 'Test and validate hardware systems in military-grade environments'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation />

      <section className="pt-32 pb-16 bg-gradient-to-b from-gray-900 via-slate-900 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl mb-12">
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Join Our <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Team</span>
            </h1>
            <p className="text-xl text-gray-400">
              Shape the future of defense technology and national security with innovative talent
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="group relative p-6 bg-gray-800/40 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              <div className="relative z-10">
                <Briefcase className="w-8 h-8 text-cyan-400 mb-3" />
                <p className="text-gray-400 text-sm mb-1">Open Positions</p>
                <p className="text-3xl font-bold text-white">{openPositions.length}</p>
              </div>
            </div>
            <div className="group relative p-6 bg-gray-800/40 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              <div className="relative z-10">
                <Users className="w-8 h-8 text-blue-400 mb-3" />
                <p className="text-gray-400 text-sm mb-1">Team Size</p>
                <p className="text-3xl font-bold text-white">50+</p>
              </div>
            </div>
            <div className="group relative p-6 bg-gray-800/40 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              <div className="relative z-10">
                <Zap className="w-8 h-8 text-cyan-400 mb-3" />
                <p className="text-gray-400 text-sm mb-1">Departments</p>
                <p className="text-3xl font-bold text-white">6</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Open Positions</h2>
            <p className="text-gray-400">Find your next opportunity in cutting-edge defense technology</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {openPositions.map((position, index) => (
              <div
                key={index}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl blur"></div>
                <div className="relative bg-gray-800/40 backdrop-blur-sm rounded-3xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 p-8">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-white mb-2">{position.title}</h3>
                    <p className="text-cyan-400 font-medium text-sm mb-3">{position.department}</p>
                  </div>

                  <p className="text-gray-300 mb-6 leading-relaxed">{position.description}</p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-gray-400">
                      <MapPin className="w-4 h-4 text-cyan-400" />
                      <span className="text-sm">{position.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-400">
                      <Briefcase className="w-4 h-4 text-cyan-400" />
                      <span className="text-sm">{position.experience} experience</span>
                    </div>
                  </div>

                  <button className="w-full px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full font-medium hover:shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
            <div className="relative bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-sm rounded-3xl border border-gray-700/50 p-12 text-center">
              <h3 className="text-4xl font-bold text-white mb-4">Didn't find a match?</h3>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                Send us your resume and let us know about your expertise. We're always looking for exceptional talent.
              </p>
              <a
                href="/#contact"
                className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full font-medium hover:shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300"
              >
                Send Your Resume
              </a>
            </div>
          </div>
        </div>
      </section>

      <FooterFluid />
    </div>
  );
}

export default Careers;
