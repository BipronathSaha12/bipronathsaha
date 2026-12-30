import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { TypeAnimation } from 'react-type-animation';
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaProjectDiagram,
  FaCode,
  FaUsers,
  FaAward,
  FaPython,
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3,
  FaWind,
  FaGitAlt,
  FaMicrochip,
  FaNodeJs,
  SiDjango,
  SiAdobephotoshop,
  SiC,
} from '../components/Icons';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

const STATS = [
  { icon: FaCode, target: 5, suffix: '+ Years', desc: 'Experience' },
  { icon: FaProjectDiagram, target: 30, suffix: '+', desc: 'Projects' },
  { icon: FaUsers, target: 25, suffix: '+', desc: 'Happy Clients' },
  { icon: FaAward, target: 5, suffix: '+', desc: 'Awards' },
];

const Home = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [countProgress, setCountProgress] = useState(1);
  const statsRef = useRef(null);
  const hasAnimatedRef = useRef(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    setIsMounted(true);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    let rafId;
    let observer;

    if (!mq.matches && typeof IntersectionObserver !== 'undefined' && statsRef.current) {
      setCountProgress(0);

      const startCountUp = () => {
        if (hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        const duration = 1400;
        const start = performance.now();

        const tick = (now) => {
          const elapsed = now - start;
          const t = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setCountProgress(eased);
          if (t < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setCountProgress(1);
          }
        };

        rafId = requestAnimationFrame(tick);
      };

      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            startCountUp();
            observer.disconnect();
          }
        },
        { threshold: 0.25 }
      );
      observer.observe(statsRef.current);
    }

    return () => {
      mq.removeEventListener('change', onChange);
      observer?.disconnect();
      if (rafId !== undefined) cancelAnimationFrame(rafId);
    };
  }, []);

  const featuredProjects = projects
    .filter((p) => p.featured)
    .sort((a, b) => b.id - a.id);

  return (
    <div className="bg-dark-900 min-h-screen">
      {/* Hero Section (Pure-CSS background for 0 KB JS overhead) */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0 pointer-events-none hero-glow" aria-hidden="true" />
        <div className="absolute inset-0 z-0 pointer-events-none hero-bg-grid" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-4">
            <span className="inline-block px-4 py-2 bg-primary-500/20 text-primary-500 rounded-full text-sm font-mono">
              Welcome to my portfolio
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
            Hi, I'm <span className="text-primary-500">Bipronath Saha</span>
          </h1>

          <div className="text-2xl md:text-3xl lg:text-4xl text-gray-300 mb-8 font-semibold min-h-[3rem] flex items-center justify-center">
            {!isMounted || prefersReducedMotion ? (
              <span className="text-primary-400">Full Stack Web Developer</span>
            ) : (
              <TypeAnimation
                sequence={[
                  'Full Stack Web Developer', 1200,
                  'Python Django Expert', 1200,
                  'MERN Stack Developer', 1200,
                  'React Developer', 1200
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-primary-400"
              />
            )}
          </div>

          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10">
            Full Stack Web Developer specializing in building modern,
            scalable web applications with React, Django, and the MERN stack.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/projects" className="inline-flex items-center justify-center px-8 py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-all duration-300 shadow-lg hover:shadow-primary-500/30">
              <FaProjectDiagram className="mr-2" /> View Projects
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center px-8 py-3 border-2 border-primary-500 text-primary-500 rounded-lg font-semibold hover:bg-primary-500 hover:text-white transition-all duration-300">
              <FaEnvelope className="mr-2" /> Contact Me
            </Link>
          </div>

          <div className="flex justify-center gap-6 mt-12">
            <a href="https://linkedin.com/in/bipronath-saha" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="text-white text-3xl hover:text-primary-500 transition-transform hover:-translate-y-1">
              <FaLinkedin />
            </a>
            <a href="https://github.com/BipronathSaha12" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="text-white text-3xl hover:text-primary-500 transition-transform hover:-translate-y-1">
              <FaGithub />
            </a>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-dark-800 below-fold-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                About <span className="text-primary-500">Me</span>
              </h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                I'm a passionate Full Stack Web Developer with expertise in building
                robust and scalable web applications using React, Django, Node.js, and PostgreSQL/MongoDB.
              </p>
              <Link to="/about" className="inline-flex items-center text-primary-500 hover:text-primary-400 font-semibold transition-colors">
                Learn More &rarr;
              </Link>
            </div>
            <div ref={statsRef} className="grid grid-cols-2 gap-4">
              {STATS.map((stat, i) => {
                const value = Math.round(stat.target * countProgress);
                return (
                  <div key={i} className="bg-dark-700 p-6 rounded-xl text-center hover:-translate-y-2 transition-transform duration-300">
                    <stat.icon className="text-4xl text-primary-500 mx-auto mb-4" />
                    <h3 className="text-white font-bold text-xl tabular-nums">
                      {`${value}${stat.suffix}`}
                    </h3>
                    <p className="text-gray-400 text-sm">{stat.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Preview */}
      <section className="py-20 bg-dark-900 below-fold-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              My <span className="text-primary-500">Skills</span>
            </h2>
            <p className="text-gray-400">Technologies and tools I work with.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { icon: FaPython, name: "Python" },
              { icon: SiDjango, name: "Django" },
              { icon: FaReact, name: "React" },
              { icon: FaNodeJs, name: "Node.js" },
              { icon: FaJs, name: "JavaScript" },
              { icon: FaHtml5, name: "HTML5" },
              { icon: FaCss3, name: "CSS3" },
              { icon: FaWind, name: "Tailwind" },
              { icon: FaGitAlt, name: "Git" },
              { icon: FaMicrochip, name: "Arduino" },
              { icon: SiC, name: "C / C++" },
              { icon: SiAdobephotoshop, name: "Photoshop" },
            ].map((skill, i) => (
              <div key={i} className="bg-dark-800 p-6 rounded-xl flex flex-col items-center justify-center hover:-translate-y-2 transition-transform duration-300 border border-dark-700 hover:border-primary-500 group">
                <skill.icon className="text-4xl text-primary-500 mb-3 group-hover:scale-110 transition-transform" />
                <span className="text-white font-medium text-sm">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-dark-800 below-fold-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Featured <span className="text-primary-500">Projects</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Selected full-stack and engineering highlights.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} isFeatured />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/projects" className="inline-flex items-center px-8 py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors shadow-lg hover:shadow-primary-500/30">
              View All {projects.length} Projects &rarr;
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
