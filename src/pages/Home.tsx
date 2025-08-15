import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  ExternalLink,
  Github,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SEO } from "@/components/SEO";
import { siteData } from "@/content/siteData";
import { Link } from "react-router-dom";
import { Hero } from "./Hero";

// const Hero = () => {
//   return (
//     <section className="min-h-[90vh] flex items-center justify-center relative">
//       <div className="container mx-auto px-4 text-center">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, ease: 'easeOut' }}
//           className="max-w-4xl mx-auto"
//         >
//           {/* Avatar */}
//           <motion.div
//             initial={{ scale: 0 }}
//             animate={{ scale: 1 }}
//             transition={{ delay: 0.2, duration: 0.6, type: 'spring' }}
//             className="mb-8"
//           >
//             <div className="w-32 h-32 mx-auto rounded-full bg-gradient-ai p-1 animate-pulse-glow">
//               <div className="w-full h-full rounded-full bg-background flex items-center justify-center text-4xl font-bold gradient-text">
//                 {siteData.profile.name.split(' ').map(n => n[0]).join('')}
//               </div>
//             </div>
//           </motion.div>

//           {/* Name and Title */}
// <motion.h1
//   initial={{ opacity: 0, y: 20 }}
//   animate={{ opacity: 1, y: 0 }}
//   transition={{ delay: 0.4, duration: 0.6 }}
//   className="text-5xl md:text-7xl font-bold mb-4 gradient-text"
// >
//   {siteData.profile.name}
// </motion.h1>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.6, duration: 0.6 }}
//             className="text-xl md:text-2xl text-muted-foreground mb-2"
//           >
//             {siteData.profile.title}
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.8, duration: 0.6 }}
//             className="flex items-center justify-center text-muted-foreground mb-8"
//           >
//             <MapPin className="w-4 h-4 mr-2" />
//             {siteData.profile.location}
//           </motion.div>

//           {/* Animated Role Text */}
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 1, duration: 0.6 }}
//             className="text-lg text-muted-foreground mb-8 h-8"
//           >
//             <span>I'm a </span>
//             <motion.span
//               className="font-semibold text-primary"
//               key={siteData.profile.roles[0]}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//             >
//               {siteData.profile.roles[0]}
//             </motion.span>
//           </motion.div>

//           {/* Tagline */}
//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 1.2, duration: 0.6 }}
//             className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto"
//           >
//             {siteData.profile.tagline}
//           </motion.p>

//           {/* CTA Buttons */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 1.4, duration: 0.6 }}
//             className="flex flex-col sm:flex-row gap-4 justify-center"
//           >
//             <Button variant="hero" size="lg" asChild className="group">
//               <Link to="/projects">
//                 View My Work
//                 <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
//               </Link>
//             </Button>

//             <Button variant="glass" size="lg" asChild>
//               <a href={siteData.profile.resumeUrl} target="_blank" rel="noopener noreferrer">
//                 <Download className="mr-2 h-4 w-4" />
//                 Download Resume
//               </a>
//             </Button>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

const QuickLinks = () => {
  const links = [
    {
      title: "GitHub",
      url: siteData.links.github,
      icon: Github,
      description: "Open source projects",
    },
    {
      title: "LinkedIn",
      url: siteData.links.linkedin,
      icon: ExternalLink,
      description: "Professional network",
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Connect With Me</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Let's build something amazing together
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {links.map((link, index) => (
            <motion.div
              key={link.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card hover:glow transition-all duration-300 group">
                <CardContent className="p-6">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4"
                  >
                    <div className="p-3 rounded-lg bg-gradient-ai text-white">
                      <link.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold group-hover:text-primary transition-colors">
                        {link.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {link.description}
                      </p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: "Years Experience", value: siteData.stats.yearsExperience },
    { label: "Projects Completed", value: siteData.stats.projectsCompleted },
    { label: "Happy Clients", value: siteData.stats.happyClients },
    {
      label: "Coding Hours",
      value: `${(siteData.stats.codingHours / 1000).toFixed(1)}K`,
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {stat.value}+
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeaturedProjects = () => {
  const featuredProjects = siteData.projects
    .filter((p) => p.featured)
    .slice(0, 3);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Some of my recent work that I'm particularly proud of
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card hover:glow transition-all duration-300 h-full group">
                <CardContent className="p-6">
                  <div className="aspect-video bg-gradient-ai rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {project.title.charAt(0)}
                    </span>
                  </div>

                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground text-sm mb-4">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    {project.liveUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="glass-subtle"
                      >
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="w-3 h-3 mr-1" />
                          Live
                        </a>
                      </Button>
                    )}
                    {project.repoUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="glass-subtle"
                      >
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="w-3 h-3 mr-1" />
                          Code
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" asChild className="glass-card">
            <Link to="/projects">
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <div>
      <SEO />
      <Hero />
      <Stats />
      <FeaturedProjects />
      <QuickLinks />
    </div>
  );
}
