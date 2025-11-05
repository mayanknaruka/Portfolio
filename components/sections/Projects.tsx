'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import Link from 'next/link';

const projects = [
  {
    title: 'Food Website',
    description: 'A modern food delivery website with interactive UI and responsive design. Built with HTML, CSS, and JavaScript.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/mayanknaruka/Food-website',
    live: '#',
    image: '🍔',
    color: 'from-orange-400 to-red-500',
  },
  {
    title: 'GYM Management System',
    description: 'A comprehensive gym management system with member tracking, workout plans, and progress monitoring.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/mayanknaruka/GYM-',
    live: '#',
    image: '💪',
    color: 'from-green-400 to-cyan-500',
  },
  {
    title: 'Recipe Explorer',
    description: 'A recipe website showcasing various dishes with step-by-step cooking instructions and ingredients.',
    tech: ['HTML', 'CSS'],
    github: 'https://github.com/mayanknaruka/odin-recipes',
    live: '#',
    image: '👨‍🍳',
    color: 'from-purple-400 to-pink-500',
  },
  {
    title: 'Flexbox Layouts',
    description: 'Demonstration of modern CSS Flexbox techniques for creating responsive and flexible layouts.',
    tech: ['HTML', 'CSS', 'Flexbox'],
    github: 'https://github.com/mayanknaruka/flex',
    live: '#',
    image: '📐',
    color: 'from-blue-400 to-indigo-500',
  },
  {
    title: 'MERN E-Commerce',
    description: 'Full-stack e-commerce platform with user authentication, product management, and payment integration.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    github: '#',
    live: '#',
    image: '🛒',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    title: 'Data Dashboard',
    description: 'Interactive data visualization dashboard for analyzing business metrics and generating insights.',
    tech: ['React', 'Chart.js', 'Tailwind CSS'],
    github: '#',
    live: '#',
    image: '📊',
    color: 'from-teal-400 to-green-500',
  },
];

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="projects" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A showcase of my recent work and personal projects
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              {/* Project Image/Icon */}
              <div className={`relative h-32 bg-gradient-to-br ${project.color} flex items-center justify-center overflow-hidden`}>
                <div className="text-5xl transform group-hover:scale-110 transition-transform duration-300">
                  {project.image}
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              </div>

              {/* Project Info */}
              <div className="p-4 space-y-3">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-xs leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-primary-50 text-primary-700 text-xs font-medium rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-2 pt-3">
                  {project.github !== '#' && (
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-xs font-medium"
                    >
                      <FiGithub size={14} />
                      Code
                    </Link>
                  )}
                  {project.live !== '#' && (
                    <Link
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-xs font-medium"
                    >
                      <FiExternalLink size={14} />
                      Live
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Link
            href="https://github.com/mayanknaruka"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-medium"
          >
            <FiGithub size={20} />
            View All Projects on GitHub
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

