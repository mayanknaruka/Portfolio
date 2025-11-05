'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/mayanknaruka', icon: FiGithub },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/mayank-naruka-779ba3242/', icon: FiLinkedin },
  { name: 'Twitter', href: 'https://x.com/MayankNaruka21', icon: FiTwitter },
];

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-white via-primary-50/30 to-accent-50/20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 -left-20 w-72 h-72 bg-primary-200/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent-200/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-24 relative z-10 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <p className="text-primary-600 font-semibold text-lg mb-2">Hello, I&apos;m</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                Mayank Naruka
              </h1>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold gradient-text">
                Developer & Mentor
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0"
            >
              I build data-driven web applications and help IT students & freshers launch their careers with mentorship and guidance.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link
                href="#projects"
                className="px-8 py-4 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-center font-medium"
              >
                View My Work
              </Link>
              <Link
                href="#contact"
                className="px-8 py-4 bg-white text-primary-600 border-2 border-primary-600 rounded-full hover:bg-primary-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-center font-medium"
              >
                Get In Touch
              </Link>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex gap-4 justify-center lg:justify-start"
            >
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:bg-primary-600 hover:text-white transition-all duration-300 transform hover:-translate-y-1"
                  aria-label={social.name}
                >
                  <social.icon size={24} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Illustration/Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-md mx-auto">
              {/* Profile Image */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-56 h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 mx-auto relative rounded-full shadow-2xl overflow-hidden border-4 border-white bg-gradient-to-br from-primary-400 to-accent-500"
              >
                <Image
                  src="/images/profile.jpg"
                  alt="Mayank Naruka - Developer & Mentor"
                  fill
                  className="object-cover object-center"
                  priority
                  sizes="(max-width: 768px) 224px, (max-width: 1024px) 256px, 288px"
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
                  <span className="text-6xl md:text-7xl lg:text-8xl font-bold text-white">MN</span>
                </div>
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute top-10 -left-10 bg-white p-4 rounded-2xl shadow-xl"
              >
                <p className="text-2xl font-bold text-primary-600">💻</p>
                <p className="text-xs font-semibold mt-1">Web Dev</p>
              </motion.div>

              <motion.div
                animate={{
                  y: [0, 10, 0],
                  rotate: [0, -5, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
                className="absolute top-20 -right-10 bg-white p-4 rounded-2xl shadow-xl"
              >
                <p className="text-2xl font-bold text-accent-600">🎓</p>
                <p className="text-xs font-semibold mt-1">Mentor</p>
              </motion.div>

              <motion.div
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute bottom-20 -left-5 bg-white p-4 rounded-2xl shadow-xl"
              >
                <p className="text-2xl font-bold text-primary-600">📊</p>
                <p className="text-xs font-semibold mt-1">Data</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

