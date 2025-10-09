import { motion } from 'framer-motion';
import { useState } from 'react';
import rag1 from '../assets/RAG1.png';
import rag8 from '../assets/RAG8.png';

const Projects = () => {
  const [activeScreenshot, setActiveScreenshot] = useState(0);

  const screenshots = [
    { src: rag1, alt: "RAG Pipeline Interface 1" },
    { src: rag8, alt: "RAG Pipeline Interface 2" },
  ];

  const techStack = [
    { name: "FastAPI", color: "from-green-600 to-teal-500" },
    { name: "Next.js", color: "from-gray-700 to-gray-900" },
    { name: "OpenAI GPT", color: "from-purple-600 to-pink-500" },
    { name: "FAISS", color: "from-blue-600 to-cyan-500" },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl w-full">

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold mb-10 sm:mb-16 lg:mb-20 text-center text-gray-900 px-2"
        >
          Projects
        </motion.h2>

        {/* RAG Pipeline Project */}
        <div className="space-y-8 sm:space-y-10 lg:space-y-12">

          {/* Project Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center space-y-3 sm:space-y-4 px-2"
          >
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
              RAG Pipeline
            </h3>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-500">
              Full-Stack Retrieval-Augmented Generation System
            </p>
          </motion.div>

          {/* Screenshots Carousel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            {/* Main Screenshot Display */}
            <div className="relative bg-white/50 rounded-3xl border border-gray-200 overflow-hidden shadow-[0_4px_6px_rgba(0,0,0,0.07)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.15)] transition-shadow duration-300">
              <div className="relative aspect-video">
                {screenshots.map((screenshot, index) => (
                  <motion.img
                    key={index}
                    src={screenshot.src}
                    alt={screenshot.alt}
                    loading="lazy"
                    decoding="async"
                    initial={false}
                    animate={{
                      opacity: activeScreenshot === index ? 1 : 0,
                      scale: activeScreenshot === index ? 1 : 0.95,
                    }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{
                      transform: 'translateZ(0)',
                      backfaceVisibility: 'hidden',
                    }}
                  />
                ))}
              </div>

              {/* Screenshot Navigation Dots */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {screenshots.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setActiveScreenshot(index)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      activeScreenshot === index
                        ? 'bg-white w-8'
                        : 'bg-gray-600 hover:bg-gray-400'
                    }`}
                    aria-label={`View screenshot ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl blur-2xl opacity-20 -z-10"></div>
          </motion.div>

          {/* Project Details */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true, margin: "-100px" }}
            className="bg-white/50 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 border border-gray-200 space-y-6 sm:space-y-8 shadow-[0_4px_6px_rgba(0,0,0,0.07)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.12)] hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >

            {/* Key Features */}
            <div className="space-y-3 sm:space-y-4">
              <h4 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 sm:mb-6">Key Features</h4>

              <div className="space-y-3 sm:space-y-4">
                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                      Architected a modular RAG system with document ingestion, intelligent chunking, vector similarity search (FAISS), and GPT integration for context-aware responses
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                      Developed interactive Next.js frontend for real-time document upload, query processing, and response visualization
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                      Engineered scalable FastAPI backend with automated parsing pipelines, embedding optimization, and RESTful API design
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">Tech Stack</h4>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {techStack.map((tech, index) => (
                  <motion.span
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1, rotate: [0, -3, 3, 0] }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r ${tech.color} rounded-full text-gray-900 text-xs sm:text-sm font-medium shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer min-h-[36px] flex items-center`}
                  >
                    {tech.name}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Project Note */}
            <div className="pt-3 sm:pt-4 border-t border-gray-200">
              <p className="text-xs sm:text-sm text-gray-500 italic">
                Interface Showcase — Demonstrates full-stack architecture and design
              </p>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Projects;
