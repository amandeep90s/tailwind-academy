import { CheckCircle2, FolderKanban } from 'lucide-react';
import { Link } from 'react-router';
import { DifficultyBadge } from '@/components/ui/difficulty-badge';
import { EmptyState, ErrorState, PageHeader, Skeleton } from '@/components/ui/feedback';
import { Progress } from '@/components/ui/progress';
import { ROUTES } from '@/constants/navigation';
import { useProjects } from '@/hooks/useContent';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useUserProgress } from '@/store/progressStore';

export default function ProjectsPage() {
  useDocumentTitle('Projects');
  const { data, isPending, isError, refetch } = useProjects();
  const progress = useUserProgress();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Practice"
        title="Guided projects"
        description="Build real interfaces step by step. Each project includes requirements, design assets and a checklist."
      />
      {isError ? (
        <ErrorState message="Could not load projects." onRetry={() => refetch()} />
      ) : isPending ? (
        <Skeleton className="h-72" />
      ) : data.length === 0 ? (
        <EmptyState icon={FolderKanban} title="No projects yet" />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {data.map((project) => {
            const done = progress.projectSteps[project.id]?.length ?? 0;
            const percent = Math.round((done / project.steps.length) * 100);
            const completed = Boolean(progress.completedProjects[project.id]);
            return (
              <li key={project.id}>
                <Link
                  to={ROUTES.project(project.id)}
                  className="flex h-full flex-col rounded-xl border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <DifficultyBadge difficulty={project.difficulty} />
                    {completed && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
                        <CheckCircle2 className="size-4" aria-hidden="true" /> Completed
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 font-semibold">{project.title}</h2>
                  <p className="mt-1 flex-1 text-sm text-muted-foreground">{project.description}</p>
                  <div className="mt-4 space-y-1">
                    <Progress value={percent} label={`${project.title} progress`} />
                    <p className="text-xs text-muted-foreground">
                      {done}/{project.steps.length} steps · {project.xp} XP
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
