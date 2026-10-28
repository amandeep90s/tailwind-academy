import { Check, Copy, RotateCcw, Save, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { CodeEditor } from '@/components/playground/CodeEditor';
import { LivePreview } from '@/components/playground/LivePreview';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/ui/feedback';
import { Input, Label } from '@/components/ui/input';
import { XP_REWARDS } from '@/constants/gamification';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useProgressStore } from '@/store/progressStore';
import { useSnippetStore } from '@/store/snippetStore';
import { toast } from '@/store/toastStore';
import { formatRelative } from '@/utils/date';
import { DEFAULT_PLAYGROUND_CODE } from './defaults';

export default function PlaygroundPage() {
  useDocumentTitle('Playground');
  const [code, setCode] = useState(DEFAULT_PLAYGROUND_CODE);
  const [title, setTitle] = useState('');
  const { snippets, saveSnippet, deleteSnippet } = useSnippetStore();
  const awardXp = useProgressStore((s) => s.awardXp);
  const { copied, copy } = useCopyToClipboard();

  const onSave = (event: FormEvent) => {
    event.preventDefault();
    const snippet = saveSnippet(title, code);
    awardXp(XP_REWARDS.snippetSaved);
    toast({
      tone: 'success',
      title: 'Snippet saved',
      description: `“${snippet.title}” +${XP_REWARDS.snippetSaved} XP`,
    });
    setTitle('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Playground"
        title="Interactive playground"
        description="Write HTML with Tailwind classes and see the result instantly in a sandboxed preview."
        actions={
          <>
            <Button variant="outline" onClick={() => setCode(DEFAULT_PLAYGROUND_CODE)}>
              <RotateCcw aria-hidden="true" /> Reset
            </Button>
            <Button variant="outline" onClick={() => copy(code)}>
              {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}{' '}
              {copied ? 'Copied' : 'Copy code'}
            </Button>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <section aria-label="Editor" className="overflow-hidden rounded-xl border bg-card">
          <h2 className="border-b px-4 py-2 text-sm font-medium">index.html</h2>
          <CodeEditor
            value={code}
            onChange={setCode}
            label="HTML editor"
            className="h-[28rem] lg:h-[34rem]"
          />
        </section>
        <section aria-label="Live preview" className="overflow-hidden rounded-xl border bg-card">
          <h2 className="border-b px-4 py-2 text-sm font-medium">Live preview</h2>
          <LivePreview html={code} className="h-[28rem] lg:h-[34rem]" />
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Save snippet</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSave} className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="snippet-title">Snippet name</Label>
                <Input
                  id="snippet-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="My profile card"
                  maxLength={60}
                />
              </div>
              <Button type="submit" className="w-full">
                <Save aria-hidden="true" /> Save snippet
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Saved snippets ({snippets.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {snippets.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Saved snippets are stored in your browser.
              </p>
            ) : (
              <ul className="divide-y">
                {snippets.map((snippet) => (
                  <li key={snippet.id} className="flex items-center justify-between gap-3 py-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{snippet.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatRelative(snippet.createdAt)}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      <Button size="sm" variant="outline" onClick={() => setCode(snippet.code)}>
                        Load
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-8"
                        aria-label={`Delete ${snippet.title}`}
                        onClick={() => deleteSnippet(snippet.id)}
                      >
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
