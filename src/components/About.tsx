import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { label: "Experience", value: "1+ Yr" },
  { label: "Projects Built", value: "10+" },
  { label: "Tech Stack", value: "10+" },
  { label: "Performance Boost", value: "50%" },
];

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-card" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 md:px-12 relative z-10" ref={ref}>
        <motion.h2
          className="text-4xl md:text-6xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            className="space-y-6 text-lg text-muted-foreground"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <p>
              I'm an Associate Software Engineer at Raymedis Medical Technologies, 
              specializing in JavaFX desktop applications and full-stack web development. 
              I'm passionate about optimizing performance and creating efficient, scalable solutions.
            </p>

            <p>
              Currently, I'm working on reducing application load times, implementing modern 
              concurrency with Java 21 virtual threads, and developing microservices with 
              Spring Boot and Docker. I've successfully optimized medical imaging applications 
              and reduced storage requirements by 50%.
            </p>

            <p>
              With expertise in React, Node.js, Java, and modern DevOps practices, I combine 
              technical precision with creative problem-solving to build exceptional digital 
              experiences. I'm a B.Tech graduate from Parala Maharaja Engineering College, 
              Berhampur.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="glass-effect p-6 rounded-2xl text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
