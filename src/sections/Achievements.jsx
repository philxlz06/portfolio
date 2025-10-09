import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import hack1 from '../assets/hack1.png';
import hack2 from '../assets/hack2.png';
import hack3 from '../assets/hack3.png';

const Achievements = () => {
  const galleryRef = useRef(null);

  // Track scroll progress through the gallery section
  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ["start end", "end start"]
  });

  // Horizontal scroll effect - photos slide from right to left
  // Start at 0 to show first photo fully, adjusted end value to prevent blank space
  const x = useTransform(scrollYProgress, [0.2, 0.9], [0, -1600]);

  return (
    <>
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-4xl w-full">

          {/* Section Title */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold mb-8 sm:mb-12 lg:mb-16 text-center text-gray-900 px-2"
          >
            Achievements
          </motion.h2>

          {/* DivHacks Achievement Card - Centered Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02, y: -4 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="bg-white/50 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 border border-gray-200 text-center space-y-4 sm:space-y-6 shadow-[0_4px_6px_rgba(0,0,0,0.07)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.12)] transition-shadow duration-300 cursor-pointer"
          >

            {/* Award Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.1, rotate: [0, -3, 3, 0] }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer">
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
              </div>
            </motion.div>

            {/* Title */}
            <div className="px-2">
              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-2 sm:mb-3">
                Columbia DivHacks 2025
              </h3>
              <p className="text-lg sm:text-xl md:text-2xl text-cyan-400 font-medium">
                Emerging Technology Track
              </p>
            </div>

            {/* Project Name */}
            <div className="px-2">
              <h4 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 mb-3 sm:mb-4">
                Recall
              </h4>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
                Small businesses lose customers from missed calls. Recall detects missed calls,
                reaches back out, reschedules automatically, and updates calendars in real time -
                creating a seamless, human-like coordination experience.
              </p>
            </div>

            {/* Devpost Link - Larger touch target on mobile */}
            <motion.a
              href="https://lnkd.in/g86zH8YA"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-white text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium hover:bg-gray-200 hover:shadow-md transition-all duration-300 text-sm sm:text-base min-h-[44px]"
            >
              View on Devpost
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </motion.a>

          </motion.div>

        </div>
      </section>

      {/* Horizontal Scroll Photo Gallery - All 3 Photos */}
      <section
        ref={galleryRef}
        className="h-[250vh] sm:h-[300vh] lg:h-[350vh] relative bg-gray-50"
      >
        <div className="sticky top-0 h-screen flex items-center overflow-hidden px-4 sm:px-6 lg:px-12">
          <motion.div
            style={{ x }}
            className="flex gap-4 sm:gap-6 lg:gap-8"
          >
            {[
              { src: hack1, alt: "Hackathon moment 1" },
              { src: hack2, alt: "Hackathon moment 2" },
              { src: hack3, alt: "Hackathon moment 3" },
            ].map((photo, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -8 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="flex-shrink-0 w-[85vw] sm:w-[75vw] md:w-[65vw] lg:w-[50vw] cursor-pointer"
              >
                <motion.img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-[60vh] sm:h-[65vh] md:h-[70vh] lg:h-[75vh] object-cover rounded-2xl sm:rounded-3xl border border-gray-200 shadow-[0_8px_16px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)] transition-shadow duration-300"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Achievements;
