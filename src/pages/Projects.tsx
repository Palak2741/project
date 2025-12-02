import { useState, useEffect } from 'react';
import { CheckCircle2, Clock, Tag, Calendar } from 'lucide-react';
import Navigation from '../components/Navigation';
import FooterFluid from '../components/FooterFluid';
import { createClient } from '@supabase/supabase-js';

interface Project {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'in_progress';
  category: string;
  technologies: string[];
  completion_percentage: number;
  start_date: string;
  end_date: string | null;
}

function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<'all' | 'completed' | 'in_progress'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      const supabase = createClient(
        import.meta.env.VITE_SUPABASE_URL,
        import.meta.env.VITE_SUPABASE_ANON_KEY
      );

      const { data, error } = await supabase.from('projects').select('*');
      if (!error && data) {
        setProjects(data);
      }
      setLoading(false);
    };

    fetchProjects();
  }, []);

  const filteredProjects = projects.filter((project) => {
    if (filter === 'all') return true;
    return project.status === filter;
  });

  const completedCount = projects.filter((p) => p.status === 'completed').length;
  const inProgressCount = projects.filter((p) => p.status === 'in_progress').length;

  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation />

      <section className="pt-32 pb-16 bg-gradient-to-b from-gray-900 via-slate-900 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl mb-12">
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Our <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Projects</span>
            </h1>
            <p className="text-xl text-gray-400">
              Showcasing completed and in-progress initiatives in defense technology, surveillance, and advanced systems
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="group relative p-6 bg-gray-800/40 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              <div className="relative z-10">
                <CheckCircle2 className="w-8 h-8 text-cyan-400 mb-3" />
                <p className="text-gray-400 text-sm mb-1">Completed Projects</p>
                <p className="text-3xl font-bold text-white">{completedCount}</p>
              </div>
            </div>
            <div className="group relative p-6 bg-gray-800/40 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              <div className="relative z-10">
                <Clock className="w-8 h-8 text-blue-400 mb-3" />
                <p className="text-gray-400 text-sm mb-1">In Progress</p>
                <p className="text-3xl font-bold text-white">{inProgressCount}</p>
              </div>
            </div>
            <div className="group relative p-6 bg-gray-800/40 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              <div className="relative z-10">
                <Tag className="w-8 h-8 text-cyan-400 mb-3" />
                <p className="text-gray-400 text-sm mb-1">Total Projects</p>
                <p className="text-3xl font-bold text-white">{projects.length}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mb-12">
            {(['all', 'completed', 'in_progress'] as const).map((filterOption) => (
              <button
                key={filterOption}
                onClick={() => setFilter(filterOption)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                  filter === filterOption
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50'
                    : 'bg-gray-800/50 text-gray-300 border border-gray-700/50 hover:border-cyan-500/50'
                }`}
              >
                {filterOption.charAt(0).toUpperCase() + filterOption.slice(1).replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="text-gray-400">Loading projects...</div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl blur"></div>
                  <div className="relative bg-gray-800/40 backdrop-blur-sm rounded-3xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden">
                    <div className="p-8">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="inline-block px-3 py-1.5 bg-cyan-500/20 border border-cyan-500/40 rounded-full mb-3">
                            <span className="text-cyan-300 font-semibold text-xs">{project.category}</span>
                          </div>
                          <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                        </div>
                        {project.status === 'completed' ? (
                          <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0" />
                        ) : (
                          <Clock className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                        )}
                      </div>

                      <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>

                      <div className="space-y-4 mb-6">
                        <div className="flex items-center gap-3 text-gray-400 text-sm">
                          <Calendar className="w-4 h-4 text-cyan-400" />
                          <span>
                            {new Date(project.start_date).toLocaleDateString()}
                            {project.end_date && ` - ${new Date(project.end_date).toLocaleDateString()}`}
                          </span>
                        </div>

                        {project.status === 'in_progress' && (
                          <div>
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-sm text-gray-400">Progress</span>
                              <span className="text-sm font-semibold text-cyan-400">{project.completion_percentage}%</span>
                            </div>
                            <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
                                style={{ width: `${project.completion_percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-full border border-gray-600/50"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <FooterFluid />
    </div>
  );
}

export default Projects;
