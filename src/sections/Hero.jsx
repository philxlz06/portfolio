import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const Hero = () => {
  const sectionRef = useRef(null);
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

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 sm:px-8 lg:px-12 py-32 sm:py-40 lg:py-48 bg-white relative overflow-hidden"
    >
      <div className="max-w-6xl w-full">

        {/* Apple-Style Hero Typography */}
        <div className="space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6 text-center">

          {/* Main Headline - Bold & Prominent */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold text-[#1d1d1f]"
            style={{
              letterSpacing: '-0.025em',
              lineHeight: '1.05',
              opacity: line1Opacity,
              x: line1X
            }}
          >
            Hi, I'm Philip.
          </motion.h1>

          {/* Subheadline - Medium Weight */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-[#424245]"
            style={{
              letterSpacing: '-0.015em',
              lineHeight: '1.1',
              opacity: line2Opacity,
              x: line2X
            }}
          >
            Student. Developer.
          </motion.h2>

          {/* Descriptor - Regular Weight, More Subdued */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal text-[#6e6e73] pt-2 sm:pt-3 lg:pt-4"
            style={{
              letterSpacing: '-0.01em',
              lineHeight: '1.3',
              opacity: line3Opacity,
              x: line3X
            }}
          >
            I like building stuff.
          </motion.p>
        </div>

      </div>
    </section>
  );
};

export default Hero;
