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
import { Badge } from "@/components/ui/badge";
import { Code, Play, Save, RotateCcw, TestTube } from "lucide-react";
import { SEO } from "@/components/SEO";

const Playground: React.FC = () => {
  const challenges = [
    {
      id: "polyfills-call-apply-bind",
      title: "Polyfills: call, apply, bind",
      description:
        "Implement JavaScript's call, apply, and bind methods from scratch",
      difficulty: "Medium",
      type: "Polyfill",
      topics: ["Function methods", "this binding", "Arguments handling"],
    },
    {
      id: "debounce-throttle",
      title: "Debounce & Throttle",
      description: "Implement debounce and throttle utility functions",
      difficulty: "Medium",
      type: "Utility",
      topics: ["Performance", "Event handling", "Timing"],
    },
    {
      id: "stepper-component",
      title: "Stepper Component",
      description: "Build a multi-step form component with navigation",
      difficulty: "Easy",
      type: "Component",
      topics: ["React", "State management", "UI/UX"],
    },
    {
      id: "otp-component",
      title: "OTP Input Component",
      description: "Create an OTP input with auto-focus and validation",
      difficulty: "Medium",
      type: "Component",
      topics: ["Input handling", "Focus management", "Validation"],
    },
    {
      id: "pagination",
      title: "Pagination Component",
      description: "Build a flexible pagination component with various options",
      difficulty: "Easy",
      type: "Component",
      topics: ["Navigation", "State", "Math calculations"],
    },
    {
      id: "infinite-scroll",
      title: "Infinite Scroll",
      description: "Implement infinite scrolling with intersection observer",
      difficulty: "Medium",
      type: "Feature",
      topics: ["Observer API", "Performance", "Loading states"],
    },
    {
      id: "autocomplete",
      title: "Autocomplete",
      description: "Build an autocomplete component with search and filtering",
      difficulty: "Medium",
      type: "Component",
      topics: ["Search", "Filtering", "Dropdown", "Accessibility"],
    },
    {
      id: "modal-manager",
      title: "Modal Manager",
      description:
        "Create a modal system with stacking and backdrop management",
      difficulty: "Hard",
      type: "System",
      topics: ["Portal", "Z-index", "Focus trap", "Escape handling"],
    },
    {
      id: "tabs-component",
      title: "Tabs Component",
      description: "Build accessible tabs with keyboard navigation",
      difficulty: "Easy",
      type: "Component",
      topics: ["Accessibility", "Keyboard navigation", "ARIA"],
    },
    {
      id: "virtualized-list",
      title: "Virtualized List",
      description: "Implement a virtualized list for large datasets",
      difficulty: "Hard",
      type: "Performance",
      topics: ["Virtualization", "Performance", "Scrolling", "Memory"],
    },
    {
      id: "drag-drop-sortable",
      title: "Drag & Drop Sortable",
      description: "Create a sortable list with drag and drop functionality",
      difficulty: "Hard",
      type: "Interaction",
      topics: ["Drag API", "Sorting", "Visual feedback", "Touch support"],
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
      case "Medium":
        return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      case "Hard":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      default:
        return "bg-primary/20 text-primary border-primary/30";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Polyfill":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "Component":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "Utility":
        return "bg-cyan-500/20 text-cyan-400 border-cyan-500/30";
      case "Feature":
        return "bg-pink-500/20 text-pink-400 border-pink-500/30";
      case "System":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30";
      case "Performance":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "Interaction":
        return "bg-indigo-500/20 text-indigo-400 border-indigo-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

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
        title="Playground - Coding Challenges"
        description="Interactive coding playground with machine coding challenges. Practice JavaScript, React, and web development skills with real-time feedback."
        keywords={[
          "coding challenges",
          "JavaScript playground",
          "React challenges",
          "web development practice",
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
                Coding Playground
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Practice machine coding challenges with real-time feedback.
                Build, test, and perfect your solutions.
              </p>
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Code className="w-4 h-4 text-primary" />
                  <span>Live Editor</span>
                </div>
                <div className="flex items-center gap-2">
                  <TestTube className="w-4 h-4 text-emerald-400" />
                  <span>Test Runner</span>
                </div>
                <div className="flex items-center gap-2">
                  <Save className="w-4 h-4 text-amber-400" />
                  <span>Auto Save</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Challenges Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {challenges.map((challenge) => (
                <motion.div key={challenge.id} variants={cardVariants}>
                  <Card className="h-full bg-glass border-white/1 backdrop-blur-xl hover:border-primary/30 transition-all duration-300 group">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <CardTitle className="text-lg leading-tight">
                          {challenge.title}
                        </CardTitle>
                        <div className="flex gap-2 shrink-0">
                          <Badge
                            variant="outline"
                            className={`${getDifficultyColor(
                              challenge.difficulty
                            )} text-xs`}
                          >
                            {challenge.difficulty}
                          </Badge>
                          <Badge
                            variant="outline"
                            className={`${getTypeColor(
                              challenge.type
                            )} text-xs`}
                          >
                            {challenge.type}
                          </Badge>
                        </div>
                      </div>
                      <CardDescription className="text-sm text-muted-foreground">
                        {challenge.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      {/* Topics */}
                      <div className="flex flex-wrap gap-1">
                        {challenge.topics.map((topic) => (
                          <Badge
                            key={topic}
                            variant="secondary"
                            className="text-xs"
                          >
                            {topic}
                          </Badge>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <Button
                          className="flex-1 group-hover:bg-primary/90 transition-colors"
                          onClick={() => {
                            // Navigate to challenge route
                            window.location.href = `/playground/${challenge.id}`;
                          }}
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Start Challenge
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl font-bold text-center mb-12"
              >
                Playground Features
              </motion.h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <Code className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Live Editor</h3>
                  <p className="text-sm text-muted-foreground">
                    Real-time code editing with syntax highlighting
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <TestTube className="w-6 h-6 text-emerald-400" />
                  </div>
                  <h3 className="font-semibold mb-2">Test Runner</h3>
                  <p className="text-sm text-muted-foreground">
                    Instant feedback with comprehensive test suites
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <Save className="w-6 h-6 text-amber-400" />
                  </div>
                  <h3 className="font-semibold mb-2">Auto Save</h3>
                  <p className="text-sm text-muted-foreground">
                    Your progress is automatically saved locally
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <RotateCcw className="w-6 h-6 text-red-400" />
                  </div>
                  <h3 className="font-semibold mb-2">Reset Option</h3>
                  <p className="text-sm text-muted-foreground">
                    Start fresh with template code anytime
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Playground;
