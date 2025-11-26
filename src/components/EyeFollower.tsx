import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";

export const EyeFollower = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [eyePositions, setEyePositions] = useState([
    { x: 0, y: 0 },
    { x: 0, y: 0 },
  ]);
  const rafRef = useRef<number>();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = requestAnimationFrame(() => {
        setMousePosition({ x: e.clientX, y: e.clientY });

        const leftEye = document.getElementById("left-eye");
        const rightEye = document.getElementById("right-eye");

        if (leftEye && rightEye) {
          const calculateEyePosition = (eye: HTMLElement) => {
            const rect = eye.getBoundingClientRect();
            const eyeCenterX = rect.left + rect.width / 2;
            const eyeCenterY = rect.top + rect.height / 2;

            const angle = Math.atan2(
              e.clientY - eyeCenterY,
              e.clientX - eyeCenterX
            );
            
            const distance = Math.min(
              Math.sqrt(
                Math.pow(e.clientX - eyeCenterX, 2) +
                Math.pow(e.clientY - eyeCenterY, 2)
              ) / 50,
              8
            );

            return {
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance,
            };
          };

          setEyePositions([
            calculateEyePosition(leftEye),
            calculateEyePosition(rightEye),
          ]);
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Animated Gradient Background - Matching Hero */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background" />
      
      {/* Glow Effects - Matching Hero */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 -right-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container mx-auto px-6 md:px-12 relative z-10"
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.h3
            className="text-3xl md:text-5xl font-bold mb-6 "
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            I'm Watching You 👀
          </motion.h3>

          <motion.p 
            className="text-muted-foreground mb-16 text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Move your cursor and see what happens!
          </motion.p>

          {/* Eyes Container */}
          <div className="flex justify-center items-center gap-20 md:gap-32 relative z-20">
            {/* Left Eye */}
            <motion.div
              id="left-eye"
              className="relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-white flex items-center justify-center group shadow-2xl"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              {/* Outer Glow Ring */}
              <div className="absolute -inset-4 bg-gradient-to-br from-primary via-accent to-primary rounded-full opacity-30 blur-xl group-hover:opacity-50 transition-opacity duration-500" />
              
              {/* Eye White */}
              <div className="relative w-full h-full rounded-full flex items-center justify-center border-4 border-gray-200 bg-white shadow-lg">
                <div className="absolute inset-0 bg-white rounded-full" />
                
                {/* Iris & Pupil */}
                <motion.div
                  className="relative w-14 h-14 md:w-16 md:h-16 rounded-full z-10"
                  animate={{
                    x: eyePositions[0].x,
                    y: eyePositions[0].y,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {/* Iris */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full shadow-glow" />
                  
                  {/* Pupil */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 md:w-7 md:h-7 bg-black rounded-full border-2 border-primary/30" />
                  
                  {/* Light Reflection */}
                  <div className="absolute top-3 left-3 w-3 h-3 bg-foreground/80 rounded-full blur-sm" />
                </motion.div>
              </div>
            </motion.div>

            {/* Right Eye */}
            <motion.div
              id="right-eye"
              className="relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-white flex items-center justify-center group shadow-2xl"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              {/* Outer Glow Ring */}
              <div className="absolute -inset-4 bg-gradient-to-br from-primary via-accent to-primary rounded-full opacity-30 blur-xl group-hover:opacity-50 transition-opacity duration-500" />
              
              {/* Eye White */}
              <div className="relative w-full h-full rounded-full flex items-center justify-center border-4 border-gray-200 bg-white shadow-lg">
                <div className="absolute inset-0 bg-white rounded-full" />
                
                {/* Iris & Pupil */}
                <motion.div
                  className="relative w-14 h-14 md:w-16 md:h-16 rounded-full z-10"
                  animate={{
                    x: eyePositions[1].x,
                    y: eyePositions[1].y,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {/* Iris */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full shadow-glow" />
                  
                  {/* Pupil */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 md:w-7 md:h-7 bg-black rounded-full border-2 border-primary/30" />
                  
                  {/* Light Reflection */}
                  <div className="absolute top-3 left-3 w-3 h-3 bg-foreground/80 rounded-full blur-sm" />
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Fun Message */}
          <motion.p
            className="mt-16 text-base md:text-lg text-muted-foreground/80 italic"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            "I see you exploring my portfolio... Nice cursor moves!" 😄
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
};
