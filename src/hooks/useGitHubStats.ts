import { useQuery } from '@tanstack/react-query';

interface GitHubStats {
  user: {
    username: string;
    name: string;
    bio: string;
    location: string;
    blog: string;
    avatar_url: string;
    public_repos: number;
    followers: number;
    following: number;
    created_at: string;
  };
  stats: {
    total_repos: number;
    total_stars: number;
    total_forks: number;
    top_languages: Array<{
      language: string;
      count: number;
    }>;
  };
  repositories: Array<{
    name: string;
    description: string;
    language: string;
    stars: number;
    forks: number;
    updated_at: string;
    html_url: string;
    homepage: string;
    topics: string[];
  }>;
}

export const useGitHubStats = (username: string) => {
  return useQuery<GitHubStats>({
    queryKey: ['github-stats', username],
    queryFn: async () => {
      const response = await fetch(
        `/api/github-stats?username=${encodeURIComponent(username)}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch GitHub stats');
      }
      
      return response.json();
    },
    staleTime: 1000 * 60 * 15, // 15 minutes
    gcTime: 1000 * 60 * 60, // 1 hour
    retry: 2,
  });
};