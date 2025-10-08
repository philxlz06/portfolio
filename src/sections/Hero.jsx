import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import photo from '../assets/photo.jpg';

const Hero = () => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  // Text tear away effect - fade and move in opposite directions
  const line1Opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const line1X = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  const line2Opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const line2X = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  const line3Opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const line3X = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  // Parallax effect for photo - moves slower than scroll
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-12 py-20 lg:py-0 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 items-center">

        {/* Left side - Text */}
        <div className="space-y-4 sm:space-y-6 lg:space-y-8 text-center lg:text-left">
          <motion.h1
            style={{ opacity: line1Opacity, x: line1X }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-gray-900 tracking-tight leading-tight"
          >
            Hi, I'm Philip.
          </motion.h1>

          <motion.h2
            style={{ opacity: line2Opacity, x: line2X }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-gray-700 tracking-tight leading-tight"
          >
            I'm a 2nd year student.
          </motion.h2>

          <motion.h2
            style={{ opacity: line3Opacity, x: line3X }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-gray-700 tracking-tight leading-tight"
          >
            I just build stuff.
          </motion.h2>
        </div>

        {/* Right side - Photo with Apple-style presentation */}
        <motion.div
          style={{ y: photoY }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.02, y: -8 }}
          className="relative group mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative">
            <img
              src={photo}
              alt="Philip"
              className="w-full aspect-square object-cover rounded-3xl sm:rounded-[2.5rem] shadow-xl transition-shadow duration-300 group-hover:shadow-2xl"
            />
            {/* Subtle gradient overlay on hover */}
            <div className="absolute inset-0 rounded-3xl sm:rounded-[2.5rem] bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
