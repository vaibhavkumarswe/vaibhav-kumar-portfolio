import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Star,
  GitFork,
  Book,
  Users,
  Activity,
  ExternalLink,
} from "lucide-react";
import { useGitHubStats } from "@/hooks/useGitHubStats";

interface GitHubStatsProps {
  username: string;
}

export const GitHubStats: React.FC<GitHubStatsProps> = ({ username }) => {
  const { data, isLoading, error } = useGitHubStats(username);

  if (!data) return null;
  const stats = data;

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-24 w-full" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <Card className="bg-glass border-white/1 backdrop-blur-xl">
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">Failed to load GitHub stats</p>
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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* User Info Card */}
      <motion.div variants={itemVariants}>
        <Card className="bg-glass border-white/1 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              GitHub Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <img
                src={stats.user.avatar_url}
                alt={stats.user.name}
                className="w-16 h-16 rounded-full border-2 border-primary/20"
              />
              <div className="flex-1">
                <h3 className="text-lg font-semibold">{stats.user.name}</h3>
                <p className="text-muted-foreground">@{stats.user.username}</p>
                {stats.user.bio && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {stats.user.bio}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <motion.div variants={itemVariants}>
          <Card className="bg-glass border-white/1 backdrop-blur-xl text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-500/20 rounded-lg mx-auto mb-2">
                <Book className="w-5 h-5 text-blue-400" />
              </div>
              <div className="text-2xl font-bold">
                {stats.stats.total_repos}
              </div>
              <div className="text-sm text-muted-foreground">Repositories</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="bg-glass border-white/1 backdrop-blur-xl text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center w-10 h-10 bg-yellow-500/20 rounded-lg mx-auto mb-2">
                <Star className="w-5 h-5 text-yellow-400" />
              </div>
              <div className="text-2xl font-bold">
                {stats.stats.total_stars}
              </div>
              <div className="text-sm text-muted-foreground">Stars</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="bg-glass border-white/1 backdrop-blur-xl text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center w-10 h-10 bg-green-500/20 rounded-lg mx-auto mb-2">
                <GitFork className="w-5 h-5 text-green-400" />
              </div>
              <div className="text-2xl font-bold">
                {stats.stats.total_forks}
              </div>
              <div className="text-sm text-muted-foreground">Forks</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="bg-glass border-white/1 backdrop-blur-xl text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center w-10 h-10 bg-purple-500/20 rounded-lg mx-auto mb-2">
                <Users className="w-5 h-5 text-purple-400" />
              </div>
              <div className="text-2xl font-bold">{stats.user.followers}</div>
              <div className="text-sm text-muted-foreground">Followers</div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Top Languages */}
      {stats.stats.top_languages.length > 0 && (
        <motion.div variants={itemVariants}>
          <Card className="bg-glass border-white/1 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-lg">Top Languages</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {stats.stats.top_languages.map((lang, index) => (
                  <Badge
                    key={lang.language}
                    variant="secondary"
                    className="text-xs"
                  >
                    {lang.language} ({lang.count})
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Recent Repositories */}
      {stats.repositories.length > 0 && (
        <motion.div variants={itemVariants}>
          <Card className="bg-glass border-white/1 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-lg">Recent Repositories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats.repositories.slice(0, 5).map((repo) => (
                  <div
                    key={repo.name}
                    className="border-b border-white/5 last:border-0 pb-3 last:pb-0"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-sm">{repo.name}</h4>
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-primary transition-colors"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        {repo.description && (
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                            {repo.description}
                          </p>
                        )}
                        <div className="flex items-center gap-3 mt-2">
                          {repo.language && (
                            <Badge variant="outline" className="text-xs">
                              {repo.language}
                            </Badge>
                          )}
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Star className="w-3 h-3" />
                            {repo.stars}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <GitFork className="w-3 h-3" />
                            {repo.forks}
                          </div>
                        </div>
                      </div>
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
