import { CheckCircle2, RotateCcw, Send, XCircle } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { CodeEditor } from '@/components/playground/CodeEditor';
import { LivePreview } from '@/components/playground/LivePreview';
import { Button } from '@/components/ui/button';
import { DifficultyBadge } from '@/components/ui/difficulty-badge';
import { ErrorState, Skeleton } from '@/components/ui/feedback';
import { Progress } from '@/components/ui/progress';
import { StaticPreview } from '@/components/ui/static-preview';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ROUTES } from '@/constants/navigation';
import { useChallenge } from '@/hooks/useContent';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useProgressStore, useUserProgress } from '@/store/progressStore';
import type { Challenge, ValidationReport } from '@/types';
import { cn } from '@/utils/cn';
import { validateSolution } from '@/utils/challengeValidator';

function ChallengeWorkspace({ challenge }: { challenge: Challenge }) {
  const [code, setCode] = useState(challenge.starterCode);
  const [report, setReport] = useState<ValidationReport | null>(null);
  const [xpGained, setXpGained] = useState(0);
  const recordChallenge = useProgressStore((s) => s.recordChallenge);
  const best = useUserProgress().challengeScores[challenge.id];

  const submit = () => {
    const result = validateSolution(code, challenge.rules);
    setReport(result);
    setXpGained(recordChallenge(challenge.id, result.score, challenge.xp));
  };

  const reset = () => {
    setCode(challenge.starterCode);
    setReport(null);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <section
          aria-labelledby="instructions-heading"
          className="space-y-3 rounded-xl border bg-card p-5"
        >
          <h2 id="instructions-heading" className="font-semibold">
            Instructions
          </h2>
          <ol className="list-decimal space-y-1.5 pl-5 text-sm">
            {challenge.instructions.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          {best !== undefined && (
            <p className="text-sm text-muted-foreground">Your best score: {best}%</p>
          )}
        </section>
        <section aria-labelledby="target-heading" className="space-y-3">
          <h2 id="target-heading" className="font-semibold">
            Target design
          </h2>
          <StaticPreview html={challenge.targetHtml} label="Target design" />
        </section>
      </div>

      <Tabs defaultValue="editor">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <TabsList aria-label="Workspace view" className="lg:hidden">
            <TabsTrigger value="editor">Editor</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>
          <div className="ml-auto flex gap-2">
            <Button variant="outline" onClick={reset}>
              <RotateCcw aria-hidden="true" /> Reset
            </Button>
            <Button onClick={submit}>
              <Send aria-hidden="true" /> Submit solution
            </Button>
          </div>
        </div>
        {/* On large screens both panes are visible side-by-side; on small screens they become tabs. */}
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <TabsContent
            value="editor"
            forceMount
            className="mt-0 overflow-hidden rounded-xl border bg-card data-[state=inactive]:hidden lg:data-[state=inactive]:block"
          >
            <CodeEditor
              value={code}
              onChange={setCode}
              label="Solution editor"
              className="h-[26rem]"
            />
          </TabsContent>
          <TabsContent
            value="preview"
            forceMount
            className="mt-0 overflow-hidden rounded-xl border bg-card data-[state=inactive]:hidden lg:data-[state=inactive]:block"
          >
            <LivePreview html={code} title="Your solution preview" className="h-[26rem]" />
          </TabsContent>
        </div>
      </Tabs>

      <div aria-live="polite">
        {report && (
          <section
            aria-label="Results"
            className={cn(
              'space-y-4 rounded-xl border p-5',
              report.passed ? 'border-success/50 bg-success/5' : 'bg-card',
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold">
                {report.passed ? 'Challenge passed! 🎉' : `Score: ${report.score}%`}
              </h2>
              {xpGained > 0 && <span className="font-semibold text-primary">+{xpGained} XP</span>}
            </div>
            <Progress
              value={report.score}
              label="Challenge score"
              indicatorClassName={report.passed ? 'bg-success' : undefined}
            />
            <ul className="space-y-2">
              {report.results.map(({ rule, passed }) => (
                <li key={rule.message} className="flex items-start gap-2 text-sm">
                  {passed ? (
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-success"
                      aria-label="Passed"
                    />
                  ) : (
                    <XCircle
                      className="mt-0.5 size-4 shrink-0 text-destructive"
                      aria-label="Failed"
                    />
                  )}
                  {rule.message}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}

export default function ChallengeDetailPage() {
  const { id = '' } = useParams();
  const { data: challenge, isPending, isError, refetch } = useChallenge(id);
  useDocumentTitle(challenge?.title ?? 'Challenge');

  if (isError)
    return <ErrorState message="This challenge could not be found." onRetry={() => refetch()} />;
  if (isPending) return <Skeleton className="h-[60vh]" />;

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link to={ROUTES.challenges} className="hover:text-foreground">
          Challenges
        </Link>{' '}
        / <span aria-current="page">{challenge.title}</span>
      </nav>
      <header className="space-y-2">
        <DifficultyBadge difficulty={challenge.difficulty} />
        <h1 className="text-3xl font-bold tracking-tight">{challenge.title}</h1>
        <p className="text-muted-foreground">{challenge.summary}</p>
      </header>
      <ChallengeWorkspace key={challenge.id} challenge={challenge} />
    </div>
  );
}
