import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Trophy,
  Target,
  TrendingUp,
  Award,
  CheckCircle,
  Clock,
} from "lucide-react";
import { useLeetCodeStats } from "@/hooks/useLeetCodeStats";

interface LeetCodeStatsProps {
  username: string;
}

export const LeetCodeStats: React.FC<LeetCodeStatsProps> = ({ username }) => {
  const { data, isLoading, error } = useLeetCodeStats(username);

  if (!data) return null;
  const stats = data;

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-24 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <Card className="bg-glass border-white/1 backdrop-blur-xl">
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">Failed to load LeetCode stats</p>
        </CardContent>
      </Card>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "text-emerald-400 bg-emerald-500/20";
      case "medium":
        return "text-amber-400 bg-amber-500/20";
      case "hard":
        return "text-red-400 bg-red-500/20";
      default:
        return "text-primary bg-primary/20";
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Overall Stats */}
      <motion.div variants={itemVariants}>
        <Card className="bg-glass border-white/1 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary" />
              LeetCode Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {stats.stats.total_solved}
                </div>
                <div className="text-sm text-muted-foreground">Solved</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">
                  {stats.user.ranking.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">Ranking</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">
                  {stats.stats.acceptance_rate}%
                </div>
                <div className="text-sm text-muted-foreground">Acceptance</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">
                  {stats.user.reputation}
                </div>
                <div className="text-sm text-muted-foreground">Reputation</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Difficulty Breakdown */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {/* Easy */}
        <motion.div variants={itemVariants}>
          <Card className="bg-glass border-white/1 backdrop-blur-xl">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                Easy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold">
                    {stats.stats.easy_solved}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    / {stats.stats.total_easy}
                  </span>
                </div>
                <Progress
                  value={
                    (stats.stats.easy_solved / stats.stats.total_easy) * 100
                  }
                  className="h-2"
                />
                <div className="text-xs text-muted-foreground">
                  {Math.round(
                    (stats.stats.easy_solved / stats.stats.total_easy) * 100
                  )}
                  % completed
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Medium */}
        <motion.div variants={itemVariants}>
          <Card className="bg-glass border-white/1 backdrop-blur-xl">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                Medium
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold">
                    {stats.stats.medium_solved}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    / {stats.stats.total_medium}
                  </span>
                </div>
                <Progress
                  value={
                    (stats.stats.medium_solved / stats.stats.total_medium) * 100
                  }
                  className="h-2"
                />
                <div className="text-xs text-muted-foreground">
                  {Math.round(
                    (stats.stats.medium_solved / stats.stats.total_medium) * 100
                  )}
                  % completed
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Hard */}
        <motion.div variants={itemVariants}>
          <Card className="bg-glass border-white/1 backdrop-blur-xl">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                Hard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold">
                    {stats.stats.hard_solved}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    / {stats.stats.total_hard}
                  </span>
                </div>
                <Progress
                  value={
                    (stats.stats.hard_solved / stats.stats.total_hard) * 100
                  }
                  className="h-2"
                />
                <div className="text-xs text-muted-foreground">
                  {Math.round(
                    (stats.stats.hard_solved / stats.stats.total_hard) * 100
                  )}
                  % completed
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Recent Submissions */}
      {stats.recent_submissions.length > 0 && (
        <motion.div variants={itemVariants}>
          <Card className="bg-glass border-white/1 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Recent Submissions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats.recent_submissions.map((submission, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-white/5 rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-sm">
                          {submission.title}
                        </h4>
                        <Badge
                          variant="outline"
                          className={`text-xs ${getDifficultyColor(
                            submission.difficulty
                          )}`}
                        >
                          {submission.difficulty}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">
                          {submission.language}
                        </span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(submission.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs text-emerald-400">
                        {submission.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Badges */}
      {stats.badges.length > 0 && (
        <motion.div variants={itemVariants}>
          <Card className="bg-glass border-white/1 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Award className="w-5 h-5" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {stats.badges.map((badge, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-white/5 rounded-lg"
                  >
                    <div className="text-2xl">{badge.icon}</div>
                    <div>
                      <h4 className="font-medium text-sm">{badge.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {badge.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
};
