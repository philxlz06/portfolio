import { motion } from 'framer-motion';
import hack1 from '../assets/hack1.png'; // The prize/award photo

const Achievements = () => {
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
          Achievements
        </motion.h2>

        {/* Achievement Content - Side by Side Layout */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col lg:grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center"
        >
          {/* Left side - Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-3xl overflow-hidden border border-gray-200 shadow-[0_4px_6px_rgba(0,0,0,0.07)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.15)] transition-shadow duration-300">
              <img
                src={hack1}
                alt="DivHacks 2025 winning team with trophy"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                style={{
                  transform: 'translateZ(0)',
                  backfaceVisibility: 'hidden',
                }}
              />

              {/* Blue glow effect for award theme */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl blur-2xl opacity-20 -z-10"></div>
            </div>
          </motion.div>

          {/* Right side - Content */}
          <div className="space-y-4 sm:space-y-6 order-1 lg:order-2 w-full">
            {/* Award Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.05, x: 5 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
            >
              <motion.svg
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-5 h-5 text-gray-900"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </motion.svg>
              <span className="text-gray-900 font-semibold text-sm">Winner</span>
            </motion.div>

            {/* Title & Event */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="px-2"
            >
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Columbia DivHacks 2025
              </h3>
              <p className="text-base sm:text-lg text-cyan-400 font-medium">
                Emerging Technology Track
              </p>
            </motion.div>

            {/* Project Name & Description */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="space-y-3 sm:space-y-4 px-2"
            >
              <h4 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900">
                Recall
              </h4>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                Small businesses lose customers from missed calls. Recall detects missed calls,
                reaches back out, reschedules automatically, and updates calendars in real time -
                creating a seamless, human-like coordination experience.
              </p>
            </motion.div>

            {/* Devpost Link */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="px-2"
            >
              <motion.a
                href="https://lnkd.in/g86zH8YA"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 bg-white text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium hover:bg-gray-200 hover:shadow-md transition-all duration-300 text-sm sm:text-base min-h-[44px]"
              >
                View on Devpost
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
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

export default Achievements;
