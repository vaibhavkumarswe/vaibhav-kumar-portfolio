import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeEditor } from "@/components/playground/CodeEditor";
import { TestRunner } from "@/components/playground/TestRunner";
import { SEO } from "@/components/SEO";
import {
  playgroundChallenges,
  PlaygroundChallenge,
} from "@/data/playgroundChallenges";
import {
  Code,
  BookOpen,
  Play,
  RotateCcw,
  Eye,
  EyeOff,
  Lightbulb,
} from "lucide-react";

const ChallengeePage: React.FC = () => {
  const { challengeId } = useParams<{ challengeId: string }>();
  const [challenge, setChallenge] = useState<PlaygroundChallenge | null>(null);
  const [userCode, setUserCode] = useState("");
  const [showSolution, setShowSolution] = useState(false);
  const [activeTab, setActiveTab] = useState("code");

  useEffect(() => {
    const foundChallenge = playgroundChallenges.find(
      (c) => c.id === challengeId
    );
    if (foundChallenge) {
      setChallenge(foundChallenge);

      // Load saved code from localStorage
      const savedCode = localStorage.getItem(`playground-${challengeId}`);
      setUserCode(savedCode || foundChallenge.starterCode);
    }
  }, [challengeId]);

  useEffect(() => {
    // Save code to localStorage whenever it changes
    if (challenge && userCode !== challenge.starterCode) {
      localStorage.setItem(`playground-${challengeId}`, userCode);
    }
  }, [userCode, challenge, challengeId]);

  const resetCode = () => {
    if (challenge) {
      setUserCode(challenge.starterCode);
      localStorage.removeItem(`playground-${challengeId}`);
    }
  };

  const toggleSolution = () => {
    if (challenge) {
      if (showSolution) {
        setUserCode(challenge.starterCode);
        setShowSolution(false);
      } else {
        setUserCode(challenge.solution);
        setShowSolution(true);
      }
    }
  };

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
      case "Array":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  if (!challenge) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Challenge Not Found</h1>
          <p className="text-muted-foreground">
            The challenge you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={`${challenge.title} - Coding Challenge`}
        description={challenge.description}
        keywords={["coding challenge", "JavaScript", ...challenge.topics]}
      />

      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">{challenge.title}</h1>
                <p className="text-muted-foreground mb-4">
                  {challenge.description}
                </p>
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={getDifficultyColor(challenge.difficulty)}
                  >
                    {challenge.difficulty}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={getTypeColor(challenge.type)}
                  >
                    {challenge.type}
                  </Badge>
                  {challenge.topics.map((topic) => (
                    <Badge key={topic} variant="secondary" className="text-xs">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button onClick={resetCode} variant="outline" size="sm">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
                <Button
                  onClick={toggleSolution}
                  variant={showSolution ? "destructive" : "secondary"}
                  size="sm"
                >
                  {showSolution ? (
                    <>
                      <EyeOff className="w-4 h-4 mr-2" />
                      Hide Solution
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4 mr-2" />
                      Show Solution
                    </>
                  )}
                </Button>
              </div>
            </div>

            {showSolution && (
              <Card className="bg-amber-500/10 border-amber-500/30">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 text-amber-400">
                    <Lightbulb className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      Solution is now displayed in the editor
                    </span>
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Panel - Instructions & Tests */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="instructions">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Instructions
                  </TabsTrigger>
                  <TabsTrigger value="tests">
                    <Play className="w-4 h-4 mr-2" />
                    Tests
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="instructions" className="mt-4">
                  <Card className="bg-glass border-white/1 backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle className="text-lg">
                        Challenge Instructions
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="prose prose-sm max-w-none text-foreground">
                        <pre className="whitespace-pre-wrap text-sm leading-relaxed">
                          {challenge.instructions}
                        </pre>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="tests" className="mt-4">
                  <TestRunner
                    tests={challenge.testCases}
                    userCode={userCode}
                    functionName={challenge.functionName}
                  />
                </TabsContent>
              </Tabs>
            </motion.div>

            {/* Right Panel - Code Editor */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-glass border-white/1 backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="w-5 h-5 text-primary" />
                    Code Editor
                    {showSolution && (
                      <Badge variant="secondary" className="text-xs">
                        Solution
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <CodeEditor
                    value={userCode}
                    onChange={setUserCode}
                    language="javascript"
                    height="600px"
                  />
                </CardContent>
              </Card>

              <div className="mt-4 text-center text-sm text-muted-foreground">
                Press Ctrl+Enter to run tests • Code is auto-saved
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChallengeePage;
