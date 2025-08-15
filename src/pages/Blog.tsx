import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Calendar,
  Clock,
  Tag,
  BookOpen,
  TrendingUp,
  Star,
  ArrowRight,
} from "lucide-react";
import { SEO } from "@/components/SEO";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  readTime: number;
  tags: string[];
  featured: boolean;
  views: number;
}

const Blog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Mock blog posts data
  const blogPosts: BlogPost[] = [
    {
      id: "1",
      title: "Building Scalable React Applications with TypeScript",
      excerpt:
        "Learn best practices for structuring large React applications with TypeScript, including component organization, type safety, and performance optimization.",
      content: "",
      author: "Vaibhav Kumar",
      publishedAt: "2024-01-15",
      readTime: 8,
      tags: ["React", "TypeScript", "Architecture", "Best Practices"],
      featured: true,
      views: 1250,
    },
    {
      id: "2",
      title: "Modern CSS Techniques for Better User Interfaces",
      excerpt:
        "Explore advanced CSS features including Grid, Flexbox, custom properties, and animations to create stunning user interfaces.",
      content: "",
      author: "Vaibhav Kumar",
      publishedAt: "2024-01-10",
      readTime: 6,
      tags: ["CSS", "UI/UX", "Web Design", "Animation"],
      featured: false,
      views: 890,
    },
    {
      id: "3",
      title: "API Design Principles for RESTful Services",
      excerpt:
        "Guidelines for designing clean, maintainable, and scalable REST APIs that follow industry standards and best practices.",
      content: "",
      author: "Vaibhav Kumar",
      publishedAt: "2024-01-05",
      readTime: 10,
      tags: ["API", "Backend", "REST", "Architecture"],
      featured: true,
      views: 2100,
    },
    {
      id: "4",
      title: "Optimizing Web Performance with Core Web Vitals",
      excerpt:
        "A comprehensive guide to improving website performance by focusing on Core Web Vitals metrics and modern optimization techniques.",
      content: "",
      author: "Vaibhav Kumar",
      publishedAt: "2024-01-01",
      readTime: 12,
      tags: ["Performance", "Web Vitals", "Optimization", "SEO"],
      featured: false,
      views: 1680,
    },
    {
      id: "5",
      title: "State Management in React: Context vs Redux vs Zustand",
      excerpt:
        "Compare different state management solutions for React applications and learn when to use each approach for optimal results.",
      content: "",
      author: "Vaibhav Kumar",
      publishedAt: "2023-12-28",
      readTime: 15,
      tags: ["React", "State Management", "Redux", "Context API"],
      featured: false,
      views: 1420,
    },
    {
      id: "6",
      title: "Building Accessible Web Applications",
      excerpt:
        "Essential techniques for creating inclusive web experiences that work for users of all abilities, including ARIA, semantic HTML, and keyboard navigation.",
      content: "",
      author: "Vaibhav Kumar",
      publishedAt: "2023-12-20",
      readTime: 9,
      tags: ["Accessibility", "ARIA", "Inclusive Design", "Web Standards"],
      featured: false,
      views: 950,
    },
  ];

  // Get all unique tags
  const allTags = Array.from(new Set(blogPosts.flatMap((post) => post.tags)));

  // Filter posts based on search and tag
  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesTag = !selectedTag || post.tags.includes(selectedTag);

    return matchesSearch && matchesTag;
  });

  const featuredPosts = filteredPosts.filter((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => !post.featured);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      <SEO
        title="Blog - Development Insights & Tutorials"
        description="Technical blog posts about web development, React, TypeScript, and modern programming practices. Learn from real-world experiences and tutorials."
        keywords={[
          "web development blog",
          "React tutorials",
          "TypeScript guides",
          "programming articles",
        ]}
      />

      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Development Blog
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Insights, tutorials, and thoughts on modern web development,
                React, TypeScript, and software engineering.
              </p>
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-primary" />
                  <span>{blogPosts.length} Articles</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  <span>Regular Updates</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-amber-400" />
                  <span>{allTags.length} Topics</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search articles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-glass border-white/10 backdrop-blur-xl"
                  />
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                <Button
                  variant={selectedTag === null ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTag(null)}
                  className="h-8"
                >
                  All
                </Button>
                {allTags.map((tag) => (
                  <Button
                    key={tag}
                    variant={selectedTag === tag ? "default" : "outline"}
                    size="sm"
                    onClick={() =>
                      setSelectedTag(selectedTag === tag ? null : tag)
                    }
                    className="h-8"
                  >
                    {tag}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <section className="py-8">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-2xl font-bold mb-8 flex items-center gap-2"
                >
                  <Star className="w-6 h-6 text-amber-400" />
                  Featured Articles
                </motion.h2>

                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12"
                >
                  {featuredPosts.map((post) => (
                    <motion.div key={post.id} variants={cardVariants}>
                      <Card className="h-full bg-glass border-white/10 backdrop-blur-xl hover:border-primary/30 transition-all duration-300 group cursor-pointer">
                        <CardHeader>
                          <div className="flex items-start justify-between mb-2">
                            <Badge
                              variant="outline"
                              className="bg-amber-500/20 text-amber-400 border-amber-500/30"
                            >
                              Featured
                            </Badge>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <TrendingUp className="w-3 h-3" />
                              {post.views.toLocaleString()} views
                            </div>
                          </div>
                          <CardTitle className="text-xl group-hover:text-primary transition-colors">
                            {post.title}
                          </CardTitle>
                          <CardDescription className="text-muted-foreground">
                            {post.excerpt}
                          </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                          {/* Meta Info */}
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(post.publishedAt).toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {post.readTime} min read
                            </div>
                          </div>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-1">
                            {post.tags.map((tag) => (
                              <Badge
                                key={tag}
                                variant="secondary"
                                className="text-xs"
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          {/* Read More */}
                          <Button
                            variant="ghost"
                            className="p-0 h-auto group-hover:text-primary transition-colors"
                          >
                            Read Article
                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </section>
        )}

        {/* Regular Posts */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              {regularPosts.length > 0 && (
                <>
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-2xl font-bold mb-8"
                  >
                    Latest Articles
                  </motion.h2>

                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  >
                    {regularPosts.map((post) => (
                      <motion.div key={post.id} variants={cardVariants}>
                        <Card className="h-full bg-glass border-white/10 backdrop-blur-xl hover:border-primary/30 transition-all duration-300 group cursor-pointer">
                          <CardHeader>
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <TrendingUp className="w-3 h-3" />
                                {post.views.toLocaleString()}
                              </div>
                            </div>
                            <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                              {post.title}
                            </CardTitle>
                            <CardDescription className="text-sm line-clamp-3">
                              {post.excerpt}
                            </CardDescription>
                          </CardHeader>

                          <CardContent className="space-y-4">
                            {/* Meta Info */}
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {new Date(post.publishedAt).toLocaleDateString(
                                  "en-US",
                                  { month: "short", day: "numeric" }
                                )}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {post.readTime}m
                              </div>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-1">
                              {post.tags.slice(0, 3).map((tag) => (
                                <Badge
                                  key={tag}
                                  variant="secondary"
                                  className="text-xs"
                                >
                                  {tag}
                                </Badge>
                              ))}
                              {post.tags.length > 3 && (
                                <Badge variant="secondary" className="text-xs">
                                  +{post.tags.length - 3}
                                </Badge>
                              )}
                            </div>

                            {/* Read More */}
                            <Button
                              variant="ghost"
                              size="sm"
                              className="p-0 h-auto group-hover:text-primary transition-colors"
                            >
                              Read More
                              <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                            </Button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </motion.div>
                </>
              )}

              {filteredPosts.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <BookOpen className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-medium mb-2">
                    No articles found
                  </h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search or filter criteria.
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Blog;
