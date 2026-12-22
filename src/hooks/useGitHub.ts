import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

export interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  size: number;
}

export interface GitHubData {
  status: 'loading' | 'live' | 'cached';
  profile: {
    login: string;
    name: string;
    bio: string;
    public_repos: number;
    followers: number;
    html_url: string;
    location: string;
  };
  repos: GitHubRepo[];
}

const FALLBACK_DATA: Omit<GitHubData, 'status'> = {
  profile: {
    login: 'hammad66b1',
    name: PROFILE.name,
    bio: PROFILE.githubBio,
    public_repos: 4,
    followers: 0,
    html_url: PROFILE.githubUrl,
    location: 'Lahore, Pakistan',
  },
  repos: [
    {
      name: 'cssage-ai-study-platform',
      description:
        'AI-powered MERN study platform for CSS aspirants, featuring smart notes, OCR, quizzes, answer evaluation, study planning, current affairs, an AI tutor, secure authentication, and admin controls.',
      html_url: 'https://github.com/hammad66b1/cssage-ai-study-platform',
      language: 'JavaScript',
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-07-21T06:02:41Z',
      size: 6109,
    },
    {
      name: 'penmind-word-ai-add-in',
      description:
        'Local-first AI writing assistant add-in for Microsoft Word combining Office.js, Node.js Express, Python FastAPI, Ollama, and SQLite.',
      html_url: 'https://github.com/hammad66b1/penmind-word-ai-add-in',
      language: 'TypeScript',
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-08-13T16:10:35Z',
      size: 55,
    },
    {
      name: 'student-management-system',
      description:
        'OOP command-line Student Management System in Python with custom validation exceptions, CSV recovery, and GPA analytics.',
      html_url: 'https://github.com/hammad66b1/student-management-system',
      language: 'Python',
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-08-03T13:05:51Z',
      size: 55,
    },
    {
      name: 'zero-to-ml-engineer',
      description: 'My 4-month journey to becoming job-ready',
      html_url: 'https://github.com/hammad66b1/zero-to-ml-engineer',
      language: 'Python',
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-08-03T12:43:54Z',
      size: 30,
    },
  ],
};

let memoryCache: GitHubData | null = null;

export function useGitHub(): GitHubData {
  const [data, setData] = useState<GitHubData>(() =>
    memoryCache ?? { ...FALLBACK_DATA, status: 'loading' }
  );

  useEffect(() => {
    if (memoryCache?.status === 'live') return;

    let cancelled = false;
    async function load() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch('https://api.github.com/users/hammad66b1'),
          fetch('https://api.github.com/users/hammad66b1/repos?sort=updated&per_page=20'),
        ]);
        if (!userRes.ok || !reposRes.ok) throw new Error('GitHub API unavailable');
        const userJson = await userRes.json();
        const reposJson: GitHubRepo[] = await reposRes.json();

        const next: GitHubData = {
          status: 'live',
          profile: {
            login: userJson.login ?? 'hammad66b1',
            name: userJson.name ?? PROFILE.name,
            bio: userJson.bio ?? PROFILE.githubBio,
            public_repos: userJson.public_repos ?? reposJson.length,
            followers: userJson.followers ?? 0,
            html_url: userJson.html_url ?? PROFILE.githubUrl,
            location: userJson.location ?? 'Lahore, Pakistan',
          },
          repos: reposJson.length ? reposJson : FALLBACK_DATA.repos,
        };
        memoryCache = next;
        if (!cancelled) setData(next);
      } catch {
        const fallback: GitHubData = { ...FALLBACK_DATA, status: 'cached' };
        memoryCache = fallback;
        if (!cancelled) setData(fallback);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return data;
}
