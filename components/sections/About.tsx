'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import { FiAward, FiUsers, FiCode, FiHeart } from 'react-icons/fi';

const stats = [
  { icon: FiCode, value: '30', label: 'Projects Completed' },
  { icon: FiUsers, value: '20', label: 'Students Mentored' },
  { icon: FiAward, value: '2', label: 'Years Experience' },
  { icon: FiHeart, value: '∞', label: 'Passion for Teaching' },
];

const timeline = [
  {
    year: '2025',
    title: 'Software Developer & Mentor',
    description: 'Building data-driven web applications and providing mentorship to IT students and freshers.',
  },
  {
    year: '2023 - 2025',
    title: 'Full Stack Development',
    description: 'Mastered MERN stack and modern web development technologies.',
  },
  {
    year: '2023 - 2025',
    title: 'Started Learning Journey',
    description: 'Began exploring web development, DSA, and database management.',
  },
];

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Passionate developer and mentor from Jaipur, Rajasthan
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Left - Image/Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto">
              <div className="aspect-square rounded-2xl shadow-2xl overflow-hidden border-8 border-primary-100 bg-gradient-to-br from-primary-400 to-accent-500 relative">
                <Image
                  src="/images/profile.jpg"
                  alt="Mayank Naruka"
                  width={500}
                  height={500}
                  className="object-cover w-full h-full"
                  priority
                  onError={(e) => {
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      const fallback = parent.querySelector('.fallback-initials') as HTMLElement;
                      if (fallback) {
                        fallback.style.display = 'flex';
                      }
                      e.currentTarget.style.display = 'none';
                    }
                  }}
                />
                {/* Fallback if image fails to load */}
                <div className="fallback-initials absolute inset-0 hidden items-center justify-center bg-gradient-to-br from-primary-400 to-accent-500">
                  <span className="text-9xl font-bold text-white">MN</span>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent-400 rounded-full opacity-20 blur-2xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary-400 rounded-full opacity-20 blur-2xl"></div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
              Hi, I&apos;m Mayank Naruka
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              I&apos;m a passionate software developer and mentor based in <span className="font-semibold text-primary-600">Jaipur, Rajasthan</span>. 
              I specialize in building data-driven web applications using the MERN stack and helping IT students and freshers 
              launch their careers.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              What drives me is the joy of solving real-world problems through code and the satisfaction of seeing my 
              mentees succeed. I believe in creating peaceful, collaborative environments where learning thrives.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Beyond coding, I&apos;m interested in data management, stock markets, business insights, and advocating for 
              fairness and safety in the tech industry, especially for underrepresented groups.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">MERN Stack</span>
              <span className="px-4 py-2 bg-accent-100 text-accent-700 rounded-full text-sm font-medium">Digital Marketing</span>
              <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">Data Management</span>
              <span className="px-4 py-2 bg-accent-100 text-accent-700 rounded-full text-sm font-medium">Mentorship</span>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-20"
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="bg-gradient-to-br from-primary-50 to-accent-50 p-6 lg:p-8 rounded-2xl text-center shadow-lg hover:shadow-xl transition-shadow"
              >
                <IconComponent className="w-8 h-8 lg:w-10 lg:h-10 mx-auto mb-4 text-primary-600" />
                <p className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{stat.value}</p>
                <p className="text-gray-600 text-sm lg:text-base">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-12">
            My <span className="gradient-text">Journey</span>
          </h3>
          <div className="max-w-3xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={`${item.year}-${index}`}
                initial={{ opacity: 0, x: -50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="relative pl-8 pb-12 last:pb-0"
              >
                {/* Timeline line */}
                {index < timeline.length - 1 && (
                  <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-600 to-accent-600"></div>
                )}
                {/* Timeline dot */}
                <div className="absolute left-0 top-0 w-4 h-4 -ml-2 bg-primary-600 rounded-full border-4 border-white shadow-lg"></div>
                
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-l-4 border-primary-600">
                  <p className="text-primary-600 font-semibold text-sm mb-2">{item.year}</p>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

