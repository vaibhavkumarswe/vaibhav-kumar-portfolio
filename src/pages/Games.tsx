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
import { Play, Trophy, Clock, Star } from "lucide-react";
import { siteData } from "@/content/siteData";
import { SEO } from "@/components/SEO";

interface GameScore {
  score: number;
  timestamp: number;
  game: string;
}

const Games: React.FC = () => {
  const [scores, setScores] = useState<GameScore[]>(() => {
    const saved = localStorage.getItem("portfolio-game-scores");
    return saved ? JSON.parse(saved) : [];
  });

  const saveScore = (gameId: string, score: number) => {
    const newScore: GameScore = {
      score,
      timestamp: Date.now(),
      game: gameId,
    };
    const newScores = [...scores, newScore];
    setScores(newScores);
    localStorage.setItem("portfolio-game-scores", JSON.stringify(newScores));
  };

  const getHighScore = (gameId: string) => {
    const gameScores = scores.filter((s) => s.game === gameId);
    return gameScores.length > 0
      ? Math.max(...gameScores.map((s) => s.score))
      : 0;
  };

  const games = [
    {
      id: "flappy-bird",
      title: "Flappy Bird Clone",
      description: "Navigate through pipes in this HTML5 Canvas game",
      tech: ["Canvas", "JavaScript", "Physics"],
      difficulty: "Medium",
      status: "Ready",
    },
    {
      id: "snake",
      title: "Snake Game",
      description: "Classic snake game with modern styling",
      tech: ["Grid", "Collision Detection", "State Management"],
      difficulty: "Easy",
      status: "Ready",
    },
    {
      id: "number-guess",
      title: "Number Guessing",
      description: "Logic-based number guessing with hints",
      tech: ["Algorithms", "Logic", "UI/UX"],
      difficulty: "Easy",
      status: "Ready",
    },
    {
      id: "typing-test",
      title: "Typing Speed Test",
      description: "Test your WPM and accuracy",
      tech: ["Real-time", "Statistics", "Timer"],
      difficulty: "Easy",
      status: "Ready",
    },
    {
      id: "tetris",
      title: "Tetris",
      description: "Block puzzle game with line clearing",
      tech: ["Matrix", "Rotation", "Animation"],
      difficulty: "Hard",
      status: "Ready",
    },
    {
      id: "memory-pairs",
      title: "Memory Pairs",
      description: "Match pairs of cards to win",
      tech: ["Memory", "Animation", "Timer"],
      difficulty: "Easy",
      status: "Ready",
    },
  ];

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

  return (
    <>
      <SEO
        title="Games - Interactive Browser Games"
        description="Play browser games built with HTML5 Canvas and modern web technologies. Test your skills with Flappy Bird, Snake, Tetris and more."
        keywords={[
          "browser games",
          "HTML5 games",
          "JavaScript games",
          "web development games",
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
                Interactive Games
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Browser games built with modern web technologies. Test your
                skills and compete for high scores!
              </p>
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-400" />
                  <span>High Scores Saved</span>
                </div>
                <div className="flex items-center gap-2">
                  <Play className="w-4 h-4 text-emerald-400" />
                  <span>Instant Play</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-primary" />
                  <span>Responsive Design</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Games Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {games.map((game) => (
                <motion.div key={game.id} variants={cardVariants}>
                  <Card className="h-full bg-glass border-white/1 backdrop-blur-xl hover:border-primary/30 transition-all duration-300 group">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl mb-2">
                            {game.title}
                          </CardTitle>
                          <CardDescription className="text-muted-foreground">
                            {game.description}
                          </CardDescription>
                        </div>
                        <Badge
                          variant="outline"
                          className={`${getDifficultyColor(
                            game.difficulty
                          )} shrink-0`}
                        >
                          {game.difficulty}
                        </Badge>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-1">
                        {game.tech.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="text-xs"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      {/* High Score */}
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">
                          High Score:
                        </span>
                        <span className="font-mono text-primary">
                          {getHighScore(game.id).toLocaleString()}
                        </span>
                      </div>

                      {/* Play Button */}
                      <Button
                        className="w-full group-hover:bg-primary/90 transition-colors"
                        onClick={() => {
                          // Navigate to game route
                          window.location.href = `/games/${game.id}`;
                        }}
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Play Game
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Recent Scores */}
        {scores.length > 0 && (
          <section className="py-12">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="max-w-2xl mx-auto"
              >
                <h2 className="text-2xl font-bold mb-6 text-center">
                  Recent Scores
                </h2>
                <Card className="bg-glass border-white/1 backdrop-blur-xl">
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      {scores
                        .sort((a, b) => b.timestamp - a.timestamp)
                        .slice(0, 5)
                        .map((score, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                          >
                            <div className="flex items-center gap-3">
                              <Trophy className="w-4 h-4 text-amber-400" />
                              <span className="capitalize">
                                {score.game.replace("-", " ")}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="font-mono text-primary">
                                {score.score.toLocaleString()}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {new Date(score.timestamp).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </section>
        )}
      </div>
    </>
  );
};

export default Games;
