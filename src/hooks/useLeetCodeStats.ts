import { useQuery } from '@tanstack/react-query';

interface LeetCodeStats {
  user: {
    username: string;
    ranking: number;
    reputation: number;
    contribution_points: number;
  };
  stats: {
    total_solved: number;
    total_questions: number;
    acceptance_rate: number;
    easy_solved: number;
    total_easy: number;
    medium_solved: number;
    total_medium: number;
    hard_solved: number;
    total_hard: number;
  };
  recent_submissions: Array<{
    title: string;
    difficulty: string;
    status: string;
    language: string;
    timestamp: string;
  }>;
  badges: Array<{
    name: string;
    icon: string;
    description: string;
  }>;
}

export const useLeetCodeStats = (username: string) => {
  return useQuery<LeetCodeStats>({
    queryKey: ['leetcode-stats', username],
    queryFn: async () => {
      const response = await fetch(
        `/api/leetcode-stats?username=${encodeURIComponent(username)}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch LeetCode stats');
      }
      
      return response.json();
    },
    staleTime: 1000 * 60 * 30, // 30 minutes
    gcTime: 1000 * 60 * 60 * 2, // 2 hours
    retry: 2,
  });
};