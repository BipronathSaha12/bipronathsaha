import { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'React / Django', 'MERN', 'React', 'Python', 'Arduino'];

  const filteredProjects = projects
    .filter((project) => {
      if (filter === 'All') return true;
      return project.category.includes(filter);
    })
    .sort((a, b) => b.id - a.id);

  return (
    <div className="pt-32 pb-20 bg-dark-800 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 hero-reveal">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-primary-500">Projects</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A collection of {projects.length} projects showcasing expertise across full-stack web, AI, and embedded systems.
          </p>
        </div>

        {/* Filters */}
        <div className="flex overflow-x-auto justify-start md:justify-center gap-3 md:gap-4 mb-12 sticky top-20 z-30 bg-dark-800/90 backdrop-blur-md py-4 px-2 sm:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={filter === cat}
              onClick={() => setFilter(cat)}
              className={`whitespace-nowrap flex-shrink-0 px-5 md:px-6 py-2 rounded-full font-medium transition-all duration-300 ${filter === cat ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30' : 'bg-dark-700 text-gray-300 hover:bg-dark-600'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} eagerCount={3} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
