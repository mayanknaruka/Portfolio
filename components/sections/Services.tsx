'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiUsers, FiStar, FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import Link from 'next/link';

const services = [
  {
    title: 'Mentorship & Guidance',
    icon: FiUsers,
    price: 'Free',
    description: 'Helping IT students and freshers launch their careers with guidance and support',
    features: [
      'Career guidance & roadmap',
      'Technical skill development',
      'Resume review & tips',
      'Interview preparation',
      'Project guidance',
      'Resource recommendations',
      'Community support',
      'Q&A sessions',
    ],
    color: 'from-primary-500 to-accent-600',
    popular: true,
  },
];


export default function Services() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="services" className="py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Mentorship <span className="gradient-text">Services</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Helping IT students and freshers launch their careers with personalized guidance
          </p>
        </motion.div>

        {/* Service Card */}
        <div className="max-w-2xl mx-auto mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-primary-200"
            >
              <div className={`absolute top-0 left-0 right-0 bg-gradient-to-r ${service.color} text-white text-center py-2 text-sm font-semibold`}>
                ⭐ Available Now
              </div>

              <div className="p-8 pt-14">
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.color} text-white mb-6`}>
                  <service.icon size={32} />
                </div>

                {/* Title & Price */}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className={`text-4xl font-bold bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>
                    {service.price}
                  </span>
                </div>

                <p className="text-gray-600 mb-6">{service.description}</p>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <FiCheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Link
                  href="#contact"
                  className={`block w-full py-4 px-6 bg-gradient-to-r ${service.color} text-white text-center rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}
                >
                  Get In Touch
                  <FiArrowRight className="inline ml-2" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 p-8 rounded-2xl max-w-4xl mx-auto border border-primary-100">
            <h4 className="text-xl font-bold text-gray-900 mb-4">Why Choose My Mentorship?</h4>
            <p className="text-gray-700 leading-relaxed">
              I believe in creating a peaceful, collaborative learning environment where every question matters. 
              My approach focuses on practical, real-world skills and helping you build confidence in your abilities. 
              Whether you&apos;re just starting out or looking to level up, I&apos;m here to guide you every step of the way.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

