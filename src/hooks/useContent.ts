import { useQuery } from '@tanstack/react-query';
import {
  challengeRepository,
  componentRepository,
  lessonRepository,
  pathRepository,
  projectRepository,
  utilityService,
} from '@/services/contentService';

/** Centralised query keys keep caching and invalidation consistent. */
export const queryKeys = {
  lessons: ['lessons'] as const,
  lesson: (id: string) => ['lessons', id] as const,
  paths: ['paths'] as const,
  challenges: ['challenges'] as const,
  challenge: (id: string) => ['challenges', id] as const,
  projects: ['projects'] as const,
  project: (id: string) => ['projects', id] as const,
  components: ['components'] as const,
  utilities: (query: string, category: string) => ['utilities', query, category] as const,
};

// Curriculum content is static per release, so it never needs background refetching.
const STATIC = { staleTime: Infinity } as const;

export const useLessons = () =>
  useQuery({ queryKey: queryKeys.lessons, queryFn: lessonRepository.list, ...STATIC });
export const useLesson = (id: string) =>
  useQuery({ queryKey: queryKeys.lesson(id), queryFn: () => lessonRepository.get(id), ...STATIC });
export const useLearningPaths = () =>
  useQuery({ queryKey: queryKeys.paths, queryFn: pathRepository.list, ...STATIC });
export const useChallenges = () =>
  useQuery({ queryKey: queryKeys.challenges, queryFn: challengeRepository.list, ...STATIC });
export const useChallenge = (id: string) =>
  useQuery({
    queryKey: queryKeys.challenge(id),
    queryFn: () => challengeRepository.get(id),
    ...STATIC,
  });
export const useProjects = () =>
  useQuery({ queryKey: queryKeys.projects, queryFn: projectRepository.list, ...STATIC });
export const useProject = (id: string) =>
  useQuery({
    queryKey: queryKeys.project(id),
    queryFn: () => projectRepository.get(id),
    ...STATIC,
  });
export const useComponentExamples = () =>
  useQuery({ queryKey: queryKeys.components, queryFn: componentRepository.list, ...STATIC });
export const useUtilitySearch = (query: string, category: string) =>
  useQuery({
    queryKey: queryKeys.utilities(query, category),
    queryFn: () => utilityService.search(query, category),
    placeholderData: (prev) => prev,
    ...STATIC,
  });
