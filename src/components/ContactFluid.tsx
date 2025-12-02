import { MapPin, Mail, Phone, Send, ArrowRight } from 'lucide-react';

function ContactFluid() {
  return (
    <section id="contact" className="py-32 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-20">
          <h2 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Get In <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-xl text-gray-400">
            Connect with us to discuss your defense and security technology requirements
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-8">Contact Details</h3>
              <div className="space-y-6">
                <a
                  href="#"
                  className="group relative flex items-start gap-4 p-6 bg-gray-800/40 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                  <MapPin className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1 relative z-10" />
                  <div className="relative z-10">
                    <h4 className="text-white font-semibold mb-2">Address</h4>
                    <p className="text-gray-400 leading-relaxed">
                      455, 2nd Floor, Block DA<br />
                      Shalimar Bagh, North West Delhi<br />
                      Delhi, 110088, India
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:info@nanovergetech.in"
                  className="group relative flex items-start gap-4 p-6 bg-gray-800/40 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                  <Mail className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1 relative z-10" />
                  <div className="relative z-10">
                    <h4 className="text-white font-semibold mb-2">Email</h4>
                    <p className="text-cyan-400 hover:text-cyan-300 transition-colors">
                      info@nanovergetech.in
                    </p>
                  </div>
                </a>

                <div className="group relative flex items-start gap-4 p-6 bg-gray-800/40 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                  <Phone className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1 relative z-10" />
                  <div className="relative z-10">
                    <h4 className="text-white font-semibold mb-2">Phone</h4>
                    <p className="text-gray-400">
                      +91 [Contact Number]
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-3xl blur opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
              <div className="relative p-8 bg-gray-800/40 backdrop-blur-sm rounded-3xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300">
                <h4 className="text-white font-semibold mb-4 text-lg">Business Inquiries</h4>
                <p className="text-gray-300 mb-4">
                  For defense procurement, partnerships, and project proposals, reach out through our contact channels.
                </p>
                <p className="text-gray-500 text-sm">
                  All inquiries handled with strict confidentiality and professional discretion.
                </p>
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
            <div className="relative bg-gray-800/40 backdrop-blur-sm rounded-3xl border border-gray-700/50 p-8">
              <h3 className="text-2xl font-bold text-white mb-8">Send Message</h3>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-300 mb-2 font-medium text-sm">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all placeholder-gray-600"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-300 mb-2 font-medium text-sm">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all placeholder-gray-600"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="organization" className="block text-gray-300 mb-2 font-medium text-sm">
                    Organization
                  </label>
                  <input
                    type="text"
                    id="organization"
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all placeholder-gray-600"
                    placeholder="Your organization"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-gray-300 mb-2 font-medium text-sm">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all placeholder-gray-600"
                    placeholder="Brief subject"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-300 mb-2 font-medium text-sm">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all resize-none placeholder-gray-600"
                    placeholder="Your message..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full font-medium hover:shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactFluid;
