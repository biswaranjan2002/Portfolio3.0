import { useState, useEffect } from "react";
import { SplashScreen } from "@/components/SplashScreen";
import { CustomCursor } from "@/components/CustomCursor";
import { Navigation } from "@/components/Navigation";
import { Hero3D } from "@/components/Hero3D";
import { EyeFollower } from "@/components/EyeFollower";
import { Interactive3DShape } from "@/components/Interactive3DShape";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Prevent scrolling during splash screen
    if (showSplash) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showSplash]);

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      
      {!showSplash && (
        <>
          <CustomCursor />
          <Navigation />
          <main>
            <Hero3D />
            <Interactive3DShape />
            <EyeFollower />
            <About />
            <Projects />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
};

export default Index;
