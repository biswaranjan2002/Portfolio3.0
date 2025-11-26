import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls, Float, RoundedBox } from "@react-three/drei";
import { motion, useInView } from "framer-motion";
import { useState, useRef, useCallback } from "react";
import * as THREE from "three";
import { Code2, Database, Globe, GitBranch, Smartphone, Boxes } from "lucide-react";
import phoneScreen from "@/assets/phone-screen.jpg";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code2,
    gradient: "from-blue-500 to-cyan-500",
    skills: [
      { name: "React/React Native", level: 92 },
      { name: "JavaScript/TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Three.js", level: 85 },
    ],
  },
  {
    title: "Backend",
    icon: Database,
    gradient: "from-purple-500 to-pink-500",
    skills: [
      { name: "Java/Spring Boot", level: 88 },
      { name: "Node.js/Express", level: 87 },
      { name: "MongoDB", level: 85 },
      { name: "SQL/MySQL", level: 83 },
    ],
  },
  {
    title: "Tools & DevOps",
    icon: GitBranch,
    gradient: "from-orange-500 to-red-500",
    skills: [
      { name: "Git/GitHub", level: 93 },
      { name: "Docker", level: 82 },
      { name: "IntelliJ/VS Code", level: 95 },
      { name: "ELK Stack", level: 80 },
    ],
  },
];

const PhoneModel = () => {
  const texture = useLoader(THREE.TextureLoader, phoneScreen);
  
  return (
    <Float
      speed={1.5}
      rotationIntensity={0.3}
      floatIntensity={0.4}
    >
      <group scale={1.8}>
        {/* Phone body */}
        <RoundedBox args={[1.8, 3.5, 0.3]} radius={0.15} smoothness={4}>
          <meshStandardMaterial
            color="#6B5440"
            roughness={0.3}
            metalness={0.8}
          />
        </RoundedBox>
        
        {/* Screen with texture */}
        <mesh position={[0, 0, 0.151]}>
          <boxGeometry args={[1.6, 3.2, 0.01]} />
          <meshStandardMaterial
            map={texture}
            roughness={0.1}
            metalness={0.5}
            emissive="#6366f1"
            emissiveIntensity={0.2}
          />
        </mesh>
        
        {/* Camera notch */}
        <mesh position={[0, 1.4, 0.16]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.03, 0.15, 4, 8]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
        
        {/* Volume buttons */}
        <mesh position={[-0.91, 0.8, 0]}>
          <boxGeometry args={[0.02, 0.15, 0.05]} />
          <meshStandardMaterial color="#0a0a0a" />
        </mesh>
        <mesh position={[-0.91, 0.5, 0]}>
          <boxGeometry args={[0.02, 0.15, 0.05]} />
          <meshStandardMaterial color="#0a0a0a" />
        </mesh>
        
        {/* Power button */}
        <mesh position={[0.91, 0.6, 0]}>
          <boxGeometry args={[0.02, 0.2, 0.05]} />
          <meshStandardMaterial color="#0a0a0a" />
        </mesh>
      </group>
    </Float>
  );
};

export const Interactive3DShape = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef(null);
  const rafRef = useRef<number>();
  const isInView = useInView(skillsRef, { once: true, margin: "-100px" });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    
    rafRef.current = requestAnimationFrame(() => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        setMousePosition({ x, y });
      }
    });
  }, []);

  return (
    <section 
      id="skills"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen py-32 overflow-hidden bg-gradient-to-b from-background via-card to-background"
    >
      {/* Ambient background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      
      {/* Radial gradient spotlight effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle 600px at ${(mousePosition.x + 1) * 50}% ${(1 - mousePosition.y) * 50}%, rgba(99, 102, 241, 0.15), transparent 40%)`,
        }}
      />

      {/* Glow effects */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 -right-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Title */}
        <motion.h2
          className="text-4xl md:text-6xl font-bold mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Skills & <span className="gradient-text">Expertise</span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* 3D Canvas Section */}
          <motion.div 
            className="relative h-[500px] order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Canvas
              camera={{ position: [0, 0, 8], fov: 50 }}
              style={{ background: 'transparent' }}
            >
              <ambientLight intensity={0.5} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
              <pointLight position={[-10, -10, -10]} intensity={0.5} />
              
              <PhoneModel />
              
              <OrbitControls 
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.5}
                target={[mousePosition.x * 0.5, mousePosition.y * 0.5, 0]}
              />
            </Canvas>

            {/* Floating particles */}
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-primary/30 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0.2, 0.5, 0.2],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </motion.div>

          {/* Skills Section */}
          <div className="order-1 lg:order-2" ref={skillsRef}>
            <motion.p
              className="text-muted-foreground text-lg mb-8 text-center lg:text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Interact with the 3D phone while exploring my technical expertise
            </motion.p>

            <div className="grid gap-4 sm:grid-cols-1">
              {skillCategories.map((category, categoryIndex) => {
                const Icon = category.icon;
                return (
                  <motion.div
                    key={category.title}
                    className="relative group"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: categoryIndex * 0.15 }}
                  >
                    {/* Card with gradient border effect */}
                    <div 
                         className={`absolute -inset-0.5 bg-gradient-to-r ${category.gradient} opacity-0 group-hover:opacity-100 transition duration-300 blur rounded-xl`}
                    />
                    
                    <div className="relative glass-effect p-6 rounded-xl border border-border/50 backdrop-blur-xl">
                      {/* Header with icon */}
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-2.5 rounded-lg bg-gradient-to-br ${category.gradient}`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-bold gradient-text">
                          {category.title}
                        </h3>
                      </div>

                      {/* Skills grid */}
                      <div className="grid grid-cols-2 gap-3">
                        {category.skills.map((skill, skillIndex) => (
                          <motion.div
                            key={skill.name}
                            className="relative"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: categoryIndex * 0.15 + skillIndex * 0.08 }}
                          >
                            <div className="p-3 rounded-lg bg-card/50 border border-border/30 hover:border-primary/50 transition-colors">
                              <div className="flex items-center justify-between mb-1.5">
                                <span className="text-foreground text-xs font-medium truncate pr-1">
                                  {skill.name}
                                </span>
                                <span className={`text-xs font-bold bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}>
                                  {skill.level}%
                                </span>
                              </div>
                              <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                                <motion.div
                                  className={`h-full bg-gradient-to-r ${category.gradient}`}
                                  initial={{ width: 0 }}
                                  animate={isInView ? { width: `${skill.level}%` } : {}}
                                  transition={{
                                    delay: categoryIndex * 0.15 + skillIndex * 0.08 + 0.3,
                                    duration: 1,
                                    ease: "easeOut",
                                  }}
                                />
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
