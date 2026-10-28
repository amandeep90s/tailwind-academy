import { Link, useParams } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CodeBlock } from '@/components/ui/code-block';
import { DifficultyBadge } from '@/components/ui/difficulty-badge';
import { ErrorState, Skeleton } from '@/components/ui/feedback';
import { Progress } from '@/components/ui/progress';
import { StaticPreview } from '@/components/ui/static-preview';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ROUTES } from '@/constants/navigation';
import { useProject } from '@/hooks/useContent';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useProgressStore, useUserProgress } from '@/store/progressStore';
import { cn } from '@/utils/cn';

export default function ProjectDetailPage() {
  const { id = '' } = useParams();
  const { data: project, isPending, isError, refetch } = useProject(id);
  const progress = useUserProgress();
  const toggleStep = useProgressStore((s) => s.toggleProjectStep);
  useDocumentTitle(project?.title ?? 'Project');

  if (isError)
    return <ErrorState message="This project could not be found." onRetry={() => refetch()} />;
  if (isPending) return <Skeleton className="h-[60vh]" />;

  const doneSteps = progress.projectSteps[project.id] ?? [];
  const percent = Math.round((doneSteps.length / project.steps.length) * 100);

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link to={ROUTES.projects} className="hover:text-foreground">
          Projects
        </Link>{' '}
        / <span aria-current="page">{project.title}</span>
      </nav>

      <header className="space-y-3">
        <DifficultyBadge difficulty={project.difficulty} />
        <h1 className="text-3xl font-bold tracking-tight">{project.title}</h1>
        <p className="text-muted-foreground">{project.description}</p>
        <div className="max-w-md space-y-1">
          <Progress value={percent} label="Project completion" showValue />
          <p className="text-xs text-muted-foreground">
            {doneSteps.length} of {project.steps.length} steps · {project.xp} XP on completion
          </p>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-6">
          <section aria-labelledby="steps-heading" className="space-y-3">
            <h2 id="steps-heading" className="text-lg font-semibold">
              Steps
            </h2>
            <ol className="space-y-3">
              {project.steps.map((step, i) => {
                const checked = doneSteps.includes(step.id);
                const inputId = `step-${step.id}`;
                return (
                  <li
                    key={step.id}
                    className={cn(
                      'rounded-xl border bg-card p-4 transition',
                      checked && 'border-success/50 bg-success/5',
                    )}
                  >
                    <div className="flex gap-3">
                      <input
                        id={inputId}
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          toggleStep(project.id, step.id, project.steps.length, project.xp)
                        }
                        className="mt-1 size-4 accent-primary"
                      />
                      <div>
                        <label
                          htmlFor={inputId}
                          className={cn(
                            'font-medium',
                            checked && 'line-through decoration-success/60',
                          )}
                        >
                          {i + 1}. {step.title}
                        </label>
                        <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
                        {step.hint && (
                          <p className="mt-2 text-xs text-muted-foreground">💡 {step.hint}</p>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <section aria-labelledby="reference-heading" className="space-y-3">
            <h2 id="reference-heading" className="text-lg font-semibold">
              Reference design
            </h2>
            <Tabs defaultValue="preview">
              <TabsList aria-label="Reference view">
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="code">Code</TabsTrigger>
              </TabsList>
              <TabsContent value="preview">
                <StaticPreview html={project.previewHtml} label={`${project.title} reference`} />
              </TabsContent>
              <TabsContent value="code">
                <CodeBlock code={project.previewHtml} />
              </TabsContent>
            </Tabs>
          </section>
        </div>

        <aside className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Requirements</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-1.5 pl-5 text-sm">
                {project.requirements.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Design assets</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <h3 className="mb-2 text-sm font-medium">Palette</h3>
                <ul className="grid grid-cols-2 gap-2">
                  {project.assets.palette.map((color) => (
                    <li key={color.name} className="flex items-center gap-2 text-xs">
                      <span
                        className={cn('size-6 shrink-0 rounded-md border', color.className)}
                        aria-hidden="true"
                      />
                      <span>
                        <span className="block font-medium">{color.name}</span>
                        <span className="font-mono text-muted-foreground">{color.hex}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-2 text-sm font-medium">Typography</h3>
                <ul className="space-y-1 font-mono text-xs text-muted-foreground">
                  {project.assets.typography.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-2 text-sm font-medium">Icons</h3>
                <p className="text-xs text-muted-foreground">{project.assets.icons.join(', ')}</p>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
