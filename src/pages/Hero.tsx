import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteData } from "@/content/siteData";

export const Hero = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % siteData.profile.roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          {/* Greeting */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-muted-foreground">
              👋 Hello, I'm
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold mb-4 gradient-text"
          >
            {siteData.profile.name}
          </motion.h1>

          {/* Animated Role */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="text-title text-muted-foreground mb-2">
              I'm a{" "}
              <motion.span
                key={currentRoleIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="gradient-text font-bold"
              >
                {siteData.profile.roles[currentRoleIndex]}
              </motion.span>
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-body text-muted-foreground mb-8 max-w-2xl mx-auto"
          >
            {siteData.profile.tagline}
          </motion.p>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12 max-w-2xl mx-auto"
          >
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text">
                {siteData.stats.yearsExperience}+
              </div>
              <div className="text-caption">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text">
                {siteData.stats.projectsCompleted}+
              </div>
              <div className="text-caption">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text">
                {siteData.stats.awardsReceived}
              </div>
              <div className="text-caption">Awards</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text">
                {siteData.stats.githubStars}+
              </div>
              <div className="text-caption">GitHub Stars</div>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button variant="hero" size="lg" asChild>
              <a href="/projects">
                View My Work
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>

            <div className="flex items-center gap-3">
              <Button variant="glass" size="lg" asChild>
                <a
                  href={siteData.profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Resume
                </a>
              </Button>

              <Button
                variant="ghost"
                size="lg"
                asChild
                className="w-12 h-12 p-0"
              >
                <a
                  href={siteData.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
              </Button>

              <Button
                variant="ghost"
                size="lg"
                asChild
                className="w-12 h-12 p-0"
              >
                <a
                  href={siteData.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1 h-3 bg-muted-foreground rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
};
