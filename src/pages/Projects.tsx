import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { siteData } from '@/content/siteData';

const ProjectsHero = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">
            My Projects
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            A collection of projects that showcase my skills and passion for creating innovative solutions
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const ProjectFilters = ({ 
  selectedCategory, 
  onCategoryChange, 
  searchTerm, 
  onSearchChange,
  onClearFilters 
}: {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onClearFilters: () => void;
}) => {
  const categories = ['All', ...new Set(siteData.projects.flatMap(p => p.category))];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-12"
    >
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="relative w-full lg:w-80">
          <Input
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="glass-subtle pl-4 pr-10"
          />
          {searchTerm && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSearchChange('')}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => onCategoryChange(category)}
              className={`glass-subtle ${
                selectedCategory === category ? 'glow' : ''
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Clear filters */}
        {(selectedCategory !== 'All' || searchTerm) && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="glass-subtle"
          >
            <Filter className="mr-2 h-4 w-4" />
            Clear Filters
          </Button>
        )}
      </div>
    </motion.div>
  );
};

const ProjectCard = ({ project, index }: { project: typeof siteData.projects[0]; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      layout
    >
      <Card 
        className="glass-card hover:glow transition-all duration-300 h-full group overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CardContent className="p-0">
          {/* Project Image/Preview */}
          <div className="aspect-video bg-gradient-ai relative overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-black/20 flex items-center justify-center"
              initial={false}
              animate={{ 
                scale: isHovered ? 1.05 : 1,
                opacity: isHovered ? 0.9 : 1 
              }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-white font-bold text-3xl">
                {project.title.charAt(0)}
              </span>
            </motion.div>
            
            {/* Status badge */}
            <div className="absolute top-4 right-4">
              <Badge 
                variant={project.status === 'completed' ? 'default' : 'secondary'}
                className="text-xs glass-subtle"
              >
                {project.status}
              </Badge>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold text-xl group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              {project.featured && (
                <Badge variant="secondary" className="text-xs">
                  Featured
                </Badge>
              )}
            </div>
            
            <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
              {project.description}
            </p>
            
            {/* Tech stack */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tech) => (
                <Badge key={tech} variant="outline" className="text-xs glass-subtle">
                  {tech}
                </Badge>
              ))}
            </div>
            
            {/* Action buttons */}
            <div className="flex gap-3">
              {project.liveUrl && (
                <Button variant="outline" size="sm" asChild className="glass-subtle flex-1">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </a>
                </Button>
              )}
              {project.repoUrl && (
                <Button variant="outline" size="sm" asChild className="glass-subtle flex-1">
                  <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    Source Code
                  </a>
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const ProjectGrid = ({ projects }: { projects: typeof siteData.projects }) => {
  return (
    <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <AnimatePresence mode="popLayout">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = siteData.projects.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category.includes(selectedCategory);
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.tech.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const clearFilters = () => {
    setSelectedCategory('All');
    setSearchTerm('');
  };

  return (
    <div>
      <ProjectsHero />
      
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <ProjectFilters
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            onClearFilters={clearFilters}
          />

          {filteredProjects.length > 0 ? (
            <ProjectGrid projects={filteredProjects} />
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">No projects found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search or filter criteria
              </p>
              <Button variant="outline" onClick={clearFilters} className="glass-card">
                Clear All Filters
              </Button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}