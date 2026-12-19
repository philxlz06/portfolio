import { motion } from 'framer-motion';
import rag1 from '../assets/RAG1.png';
import rag8 from '../assets/RAG8.png';

const Projects = () => {
  const techCategories = [
    {
      category: 'Frontend',
      techs: ['Next.js', 'React'],
      color: 'from-gray-700 to-gray-900',
    },
    {
      category: 'Backend',
      techs: ['FastAPI', 'Python'],
      color: 'from-green-600 to-teal-500',
    },
    {
      category: 'AI/ML',
      techs: ['OpenAI GPT', 'FAISS'],
      color: 'from-purple-600 to-pink-500',
    },
    {
      category: 'Tools',
      techs: ['Docker', 'REST APIs'],
      color: 'from-blue-600 to-cyan-500',
    },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-12 py-16 sm:py-20 lg:py-24 bg-[#fbfbfd]">
      <div className="max-w-7xl w-full">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: '-50px' }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold mb-10 sm:mb-16 lg:mb-20 text-center text-gray-900 px-2"
        >
          Projects
        </motion.h2>

        {/* Project Content - Side by Side Layout */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col lg:grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center"
        >
          {/* Left side - Screenshots */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1 w-full"
          >
            {/* Screenshots Grid */}
            <div className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative rounded-3xl overflow-hidden border border-gray-200 shadow-[0_4px_6px_rgba(0,0,0,0.07)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.15)] transition-shadow duration-300"
              >
                <img
                  src={rag1}
                  alt="RAG Pipeline Interface - Document Upload"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover"
                  style={{
                    transform: 'translateZ(0)',
                    backfaceVisibility: 'hidden',
                  }}
                />
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative rounded-3xl overflow-hidden border border-gray-200 shadow-[0_4px_6px_rgba(0,0,0,0.07)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.15)] transition-shadow duration-300"
              >
                <img
                  src={rag8}
                  alt="RAG Pipeline Interface - Query Processing"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover"
                  style={{
                    transform: 'translateZ(0)',
                    backfaceVisibility: 'hidden',
                  }}
                />
              </motion.div>
            </div>

            {/* Purple glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl blur-2xl opacity-20 -z-10"></div>
          </motion.div>

          {/* Right side - Content */}
          <div className="space-y-4 sm:space-y-6 order-1 lg:order-2 w-full">
            {/* Title & Subtitle */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="px-2"
            >
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                RAG Pipeline
              </h3>
              <p className="text-base sm:text-lg text-purple-500 font-medium">
                Full-Stack Retrieval-Augmented Generation System
              </p>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="px-2"
            >
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                Built an end-to-end RAG system combining document processing, vector search, and
                AI-powered responses. Features an interactive Next.js frontend for real-time
                document upload and query processing, backed by a scalable FastAPI service.
              </p>
            </motion.div>

            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="px-2 space-y-3"
            >
              <h4 className="text-lg sm:text-xl font-semibold text-gray-900">Tech Stack</h4>

              <div className="space-y-2">
                {techCategories.map((category, catIndex) => (
                  <div key={category.category} className="flex items-start gap-3">
                    <span className="text-sm font-medium text-gray-500 min-w-[80px]">
                      {category.category}:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {category.techs.map((tech, techIndex) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.3,
                            delay: 0.6 + catIndex * 0.1 + techIndex * 0.05,
                          }}
                          viewport={{ once: true }}
                          whileHover={{ scale: 1.05, y: -2 }}
                          className={`px-3 py-1 bg-gradient-to-r ${category.color} rounded-full text-white text-xs sm:text-sm font-medium shadow-md hover:shadow-lg transition-shadow duration-300`}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* GitHub Link */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="px-2"
            >
              <motion.a
                href="https://github.com/philxlz06/RAG"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 bg-white text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium hover:bg-gray-200 hover:shadow-md transition-all duration-300 text-sm sm:text-base min-h-[44px]"
              >
                View on GitHub
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clipRule="evenodd"
                  />
                </svg>
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
