import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import presentPhoto from '../assets/present.jpg';

const Research = () => {
  const photoRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ['start end', 'end start'],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const highlights = [
    'Collected performance data across RSA, AES (varying key sizes), and Hill Cipher',
    'Built linear regression model to predict encryption performance',
    'Analyzed data from Raspberry Pi and AWS EC2 platforms',
    'Explored energy-efficient encryption configurations through ML',
  ];

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-12 py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl w-full">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: '-50px' }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold mb-10 sm:mb-16 lg:mb-20 text-center text-gray-900 px-2"
        >
          Research
        </motion.h2>

        {/* Research Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col lg:grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center"
        >
          {/* Left side - Photo */}
          <motion.div
            ref={photoRef}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <motion.div
              style={{ y: photoY }}
              className="relative rounded-3xl overflow-hidden border border-gray-200 shadow-[0_4px_6px_rgba(0,0,0,0.07)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.15)] transition-shadow duration-300"
            >
              <img
                src={presentPhoto}
                alt="Presenting research to judges"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                style={{
                  transform: 'translateZ(0)',
                  backfaceVisibility: 'hidden',
                }}
              />

              {/* Green glow effect for environmental theme */}
              <div className="absolute -inset-1 bg-gradient-to-r from-green-600 to-emerald-500 rounded-3xl blur-2xl opacity-20 -z-10"></div>
            </motion.div>
          </motion.div>

          {/* Right side - Content */}
          <div className="space-y-4 sm:space-y-6 order-1 lg:order-2 w-full">
            {/* Research Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.05, x: 5 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-500 px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
            >
              <motion.svg
                whileHover={{ y: [0, -3, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="w-5 h-5 text-gray-900"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
              </motion.svg>
              <span className="text-gray-900 font-semibold text-sm">Research Experience</span>
            </motion.div>

            {/* Title & Organization */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="px-2"
            >
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Energy-Efficient Cryptography Research
              </h3>
              <p className="text-base sm:text-lg text-gray-500 mb-1">
                Bergen Community College STEM Research Center
              </p>
              <p className="text-sm text-emerald-400 font-medium">May 2025 - Aug 2025</p>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="space-y-3 sm:space-y-4 px-2"
            >
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                Investigated whether optimizing encryption choices—algorithm type, key size, and
                hardware platform—could significantly reduce energy consumption and environmental
                impact.
              </p>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                Collected performance data across multiple encryption algorithms (RSA, AES with
                varying key sizes, Hill Cipher) on different platforms including Raspberry Pi and
                AWS EC2.
              </p>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                Built a linear regression model to predict encryption performance based on collected
                metrics, exploring whether energy-efficient encryption configurations could be
                identified through machine learning.
              </p>
            </motion.div>

            {/* Research Goal */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 border border-green-800/50 rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-sm mx-2"
            >
              <h4 className="text-emerald-600 font-semibold mb-2 flex items-center gap-2 text-sm sm:text-base">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M6.672 1.911a1 1 0 10-1.932.518l.259.966a1 1 0 001.932-.518l-.26-.966zM2.429 4.74a1 1 0 10-.517 1.932l.966.259a1 1 0 00.517-1.932l-.966-.26zm8.814-.569a1 1 0 00-1.415-1.414l-.707.707a1 1 0 101.415 1.415l.707-.708zm-7.071 7.072l.707-.707A1 1 0 003.465 9.12l-.708.707a1 1 0 001.415 1.415zm3.2-5.171a1 1 0 00-1.3 1.3l4 10a1 1 0 001.823.075l1.38-2.759 3.018 3.02a1 1 0 001.414-1.415l-3.019-3.02 2.76-1.379a1 1 0 00-.076-1.822l-10-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Research Goal
              </h4>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                Determine if optimal encryption setups could save energy across millions of devices
                and reduce the environmental footprint of cryptographic operations.
              </p>
            </motion.div>

            {/* Key Highlights */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
              className="space-y-2 sm:space-y-3 px-2"
            >
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-2 sm:gap-3"
                >
                  <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-green-600 to-emerald-500 flex items-center justify-center mt-0.5">
                    <svg
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-gray-900"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{highlight}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Research;
