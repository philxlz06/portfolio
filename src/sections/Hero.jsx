import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import stickFigure from '../assets/stick.jpg';

const Hero = () => {
  const sectionRef = useRef(null);
  const [isClicked, setIsClicked] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  // Text tear away effect - fade and move in opposite directions (disabled on mobile)
  const line1Opacity = useTransform(scrollYProgress, [0, 0.5], [1, isMobile ? 1 : 0]);
  const line1X = useTransform(scrollYProgress, [0, 0.5], [0, isMobile ? 0 : -100]);

  const line2Opacity = useTransform(scrollYProgress, [0, 0.5], [1, isMobile ? 1 : 0]);
  const line2X = useTransform(scrollYProgress, [0, 0.5], [0, isMobile ? 0 : 100]);

  const line3Opacity = useTransform(scrollYProgress, [0, 0.5], [1, isMobile ? 1 : 0]);
  const line3X = useTransform(scrollYProgress, [0, 0.5], [0, isMobile ? 0 : -100]);

  // Parallax effect for photo - moves slower than scroll (reduced on mobile)
  const photoY = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 50 : 200]);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-0 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl w-full flex flex-col lg:grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-24 items-center">

        {/* Text - Shows first on mobile */}
        <div className="space-y-3 sm:space-y-4 md:space-y-6 lg:space-y-8 text-center lg:text-left w-full order-1 lg:order-1">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ opacity: line1Opacity, x: line1X }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold text-gray-900 tracking-tight leading-tight px-2"
          >
            Hi, I'm Philip.
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ opacity: line2Opacity, x: line2X }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium text-gray-700 tracking-tight leading-tight px-2"
          >
            I'm a 2nd year student.
          </motion.h2>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ opacity: line3Opacity, x: line3X }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium text-gray-700 tracking-tight leading-tight px-2"
          >
            I just build stuff.
          </motion.h2>
        </div>

        {/* Stick Figure - Shows second on mobile, smaller size */}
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
          className="relative mx-auto w-full max-w-[280px] sm:max-w-xs md:max-w-sm lg:max-w-md xl:max-w-none cursor-pointer order-2 lg:order-2"
        >
          <div className="relative">
            <img
              src={stickFigure}
              alt="Stick figure representation"
              loading="eager"
              decoding="async"
              className="w-full aspect-square object-contain rounded-2xl sm:rounded-3xl lg:rounded-[2.5rem] bg-white transition-transform duration-300"
              style={{
                transform: 'translateZ(0)',
                backfaceVisibility: 'hidden',
              }}
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
