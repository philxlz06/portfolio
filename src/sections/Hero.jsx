import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import stickFigure from '../assets/stick.jpg';

const Hero = () => {
  const sectionRef = useRef(null);
  const [isClicked, setIsClicked] = useState(false);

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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ opacity: line1Opacity, x: line1X }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-gray-900 tracking-tight leading-tight"
          >
            Hi, I'm Philip.
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ opacity: line2Opacity, x: line2X }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-gray-700 tracking-tight leading-tight"
          >
            I'm a 2nd year student.
          </motion.h2>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ opacity: line3Opacity, x: line3X }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-gray-700 tracking-tight leading-tight"
          >
            I just build stuff.
          </motion.h2>
        </div>

        {/* Right side - Stick Figure with playful animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isClicked ? {
            opacity: 1,
            scale: [1, 1.2, 1],
            rotate: [0, 360, 360],
            y: [0, -50, 0]
          } : {
            opacity: 1,
            scale: 1,
            y: [0, -10, 0]
          }}
          whileHover={{
            rotate: [0, -5, 5, -5, 0],
            transition: { duration: 0.5 }
          }}
          onAnimationComplete={() => {
            if (isClicked) setIsClicked(false);
          }}
          transition={{
            opacity: { duration: 1.4, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] },
            scale: isClicked ? { duration: 1, ease: "easeInOut" } : { duration: 1.4, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] },
            rotate: isClicked ? { duration: 1, ease: "easeInOut" } : {},
            y: isClicked ? { duration: 1, ease: "easeOut" } : { duration: 2, delay: 2, repeat: Infinity, ease: "easeInOut" }
          }}
          style={{ y: photoY }}
          onClick={() => setIsClicked(true)}
          className="relative mx-auto w-full max-w-md lg:max-w-none cursor-pointer"
        >
          <div className="relative">
            <img
              src={stickFigure}
              alt="Stick figure representation"
              className="w-full aspect-square object-contain rounded-3xl sm:rounded-[2.5rem] bg-white transition-transform duration-300"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
