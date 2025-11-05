'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  SiReact, 
  SiNodedotjs, 
  SiMongodb, 
  SiExpress, 
  SiJavascript, 
  SiTypescript, 
  SiTailwindcss,
  SiHtml5,
  SiCss3,
  SiGit,
  SiMysql,
} from 'react-icons/si';

const skillCategories = [
  {
    title: 'Frontend Developer',
    skills: [
      { name: 'HTML', icon: SiHtml5, level: 'Basic' },
      { name: 'TailwindCSS', icon: SiTailwindcss, level: 'Advanced' },
      { name: 'CSS', icon: SiCss3, level: 'Advanced' },
      { name: 'Git', icon: SiGit, level: 'Advanced' },
      { name: 'Javascript', icon: SiJavascript, level: 'Advanced' },
      { name: 'React', icon: SiReact, level: 'Advanced' },
    ],
  },
  {
    title: 'Backend Developer',
    skills: [
      { name: 'Node Js', icon: SiNodedotjs, level: 'Basic' },
      { name: 'MongoDB', icon: SiMongodb, level: 'Intermediate' },
      { name: 'Express', icon: SiExpress, level: 'Intermediate' },
      { name: 'Firebase', icon: SiMongodb, level: 'Intermediate' },
      { name: 'Python', icon: SiTypescript, level: 'Intermediate' },
      { name: 'Digital Marketing', icon: SiGit, level: 'Intermediate' },
    ],
  },
];

const softSkills = [
  'Problem Solving',
  'Mentoring & Teaching',
  'Communication',
  'Team Collaboration',
  'Data Analysis',
  'Business Insights',
];

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="skills" className="py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Skills
          </h2>
          <p className="text-gray-600 text-lg">
            My technical level
          </p>
        </motion.div>

        {/* Technical Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-20">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-5 h-5 rounded-full border-2 border-primary-600 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-primary-600"></div>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{skill.name}</h4>
                      <p className="text-sm text-gray-500">{skill.level}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Soft Skills & <span className="gradient-text">Interests</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {softSkills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 font-medium"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 p-8 rounded-2xl max-w-4xl mx-auto border border-primary-100">
            <p className="text-gray-700 text-lg leading-relaxed">
              I&apos;m constantly learning and expanding my skillset. Currently exploring advanced DSA concepts, 
              deepening my understanding of databases, and staying updated with the latest web development trends.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

