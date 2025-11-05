'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiClock, FiTag, FiArrowRight } from 'react-icons/fi';
import Link from 'next/link';

const blogPosts = [
  {
    title: 'Debugging Complex MERN Stack Applications',
    excerpt: 'Learn effective strategies and tools for debugging full-stack JavaScript applications, from frontend React issues to backend Node.js problems.',
    date: 'Oct 28, 2024',
    readTime: '8 min read',
    category: 'Web Development',
    tags: ['MERN', 'Debugging', 'JavaScript'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Understanding Stock Markets for Tech Professionals',
    excerpt: 'A beginner-friendly guide to stock market basics, investment strategies, and how tech professionals can start building wealth.',
    date: 'Oct 15, 2024',
    readTime: '12 min read',
    category: 'Finance',
    tags: ['Stocks', 'Investment', 'Finance'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Building Inclusive Tech Workplaces',
    excerpt: 'Discussing the importance of safety, fairness, and inclusivity in tech companies, especially for underrepresented groups.',
    date: 'Oct 5, 2024',
    readTime: '10 min read',
    category: 'Career',
    tags: ['Diversity', 'Workplace', 'Tech Culture'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Data Management Best Practices',
    excerpt: 'Essential techniques for organizing, storing, and managing data in modern web applications using MongoDB and SQL databases.',
    date: 'Sep 20, 2024',
    readTime: '15 min read',
    category: 'Database',
    tags: ['MongoDB', 'SQL', 'Data'],
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'Effective Mentorship: A Guide',
    excerpt: 'Insights from mentoring 100+ students on how to be an effective mentor and help others succeed in their tech careers.',
    date: 'Sep 8, 2024',
    readTime: '7 min read',
    category: 'Mentorship',
    tags: ['Teaching', 'Career', 'Learning'],
    color: 'from-yellow-500 to-orange-500',
  },
  {
    title: 'Mastering React Hooks in 2024',
    excerpt: 'A comprehensive guide to React Hooks, including useState, useEffect, custom hooks, and advanced patterns.',
    date: 'Aug 25, 2024',
    readTime: '20 min read',
    category: 'Web Development',
    tags: ['React', 'JavaScript', 'Frontend'],
    color: 'from-indigo-500 to-blue-500',
  },
];

export default function Blog() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="blog" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Blog & <span className="gradient-text">Insights</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Thoughts on web development, mentorship, data, and tech industry
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:-translate-y-2"
            >
              {/* Category Badge */}
              <div className={`h-2 bg-gradient-to-r ${post.color}`}></div>

              <div className="p-6 space-y-4">
                {/* Meta Info */}
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <FiClock size={14} />
                    <span>{post.readTime}</span>
                  </div>
                  <span>{post.date}</span>
                </div>

                {/* Category */}
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                  <FiTag size={14} />
                  {post.category}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Read More */}
                <Link
                  href="#"
                  className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all duration-300 group/link"
                >
                  Read More
                  <FiArrowRight className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Link
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-medium"
          >
            View All Articles
            <FiArrowRight />
          </Link>
        </motion.div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-8 lg:p-12 text-center text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Subscribe to My Newsletter
            </h3>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Get weekly insights on web development, mentorship tips, and career advice delivered straight to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-white text-primary-600 rounded-full font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="text-white/70 text-sm mt-4">
              No spam, unsubscribe anytime.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

