import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import socialVid from "@/assets/social media.mp4";
import weatherVid from "@/assets/WeatherApp.mp4";
import movieVid from "@/assets/bmsvid.mp4";
import portfolio from "@/assets/portfolio2.mp4";
import videoApp from "@/assets/VideoStremingApp.mp4";
import cakeVid from "@/assets/cake buffet.mp4";



const projects = [
  {
    title: "Movie Streaming App",
    description: "Cross-platform streaming application with Appwrite backend, smooth animations, and intuitive UI for seamless user experience.",
    tech: ["React Native", "Appwrite", "Node.js", "TypeScript"],
    color: "from-primary to-accent",
    video: videoApp,
    date: "Nov 2025 – Present",
    link: ""
  },
  {
    title: "BookMyShow: Movie Booking System",
    description: "Implemented a full-stack movie booking platform with user authentication, real-time seat selection, and payment integration. Handled 1,000+ concurrent users.",
    tech: ["SpringBoot", "Spring Security", "Spring JPA", "MySQL", "REST APIs"],
    color: "from-primary to-accent",
    video: movieVid,
    date: "Oct 2025 – Nov 2025",
    link: "https://github.com/biswaranjan2002/BookMyShow"
  },
  {
    title: "Weather App: Weather Forecasting",
    description: "Developed a responsive weather application using React and OpenWeatherMap API. Features include current weather, 7-day forecast.",
    tech: ["React", "SpringBoot", "SpringWeb", "REST APIs"],
    color: "from-primary to-accent",
    video: weatherVid,
    date: "Aug 2025 – Sept 2025",
    link: "https://github.com/biswaranjan2002/Weather-App"
  },
  {
    title: "SocialPulse: Modern Social Media App",
    description: "Full-stack social platform with post creation, editing, liking, and deletion. Supports 500+ posts and 100+ users with real-time sync.",
    tech: ["React", "Node.js", "MongoDB", "REST APIs"],
    color: "from-primary to-accent",
    video: socialVid,
    date: "Mar 2024 – May 2024",
    link: "https://github.com/biswaranjan2002/Simple-social-media-app"
  },
  {
    title: "Personal Portfolio Website",
    description: "Fully responsive personal website with 6+ project showcases, Three.js 3D elements, smooth animations, and interactive contact form.",
    tech: ["ReactJS", "Three.js", "Tailwind CSS", "JavaScript"],
    color: "from-accent to-primary",
    video: portfolio,
    date: "Aug 2024 – Sep 2024",
    link: "https://biswaranjan2002.netlify.app/"
  },
  {
    title: "Cake Buffet: Cake Shop Landing Page",
    description: "Cake shop landing page with modern design, responsive layout, and interactive elements. Showcases products, testimonials.",
    tech: ["ReactJs", "Tailwind CSS", "Node.js"],
    color: "from-primary to-accent",
    video: cakeVid,
    date: "Oct 2024 – Present",
    link: "https://cakebuffet.netlify.app/"
  }
];

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl md:text-6xl font-bold mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
          >
            Featured <span className="gradient-text">Projects</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              
              <motion.div
                key={project.title}
                onClick={()=>window.open(project.link,"_blank")}
                className="glass-effect rounded-2xl group hover:border-primary transition-all duration-500 cursor-pointer overflow-hidden"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                {/* Project Image */}
                <div className="relative h-64  md:h-80 overflow-hidden">
                  <video 
                    src={project.video} 
                    autoPlay 
                    loop 
                    muted
                    className="w-full h-full object-fit group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-20`} />
                </div>

                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs text-muted-foreground">{project.date}</span>
                  </div>

                  <p className="text-muted-foreground mb-6">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-secondary text-secondary-foreground rounded-lg text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
