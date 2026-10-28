import { useMutation } from '@tanstack/react-query';
import { Bot, Send } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import type { AssistantMessage } from '@/types';
import { cn } from '@/utils/cn';
import { createId } from '@/utils/id';

const SUGGESTIONS = [
  'How do I center a div?',
  'What does justify-between do?',
  'Explain dark mode',
  'Responsive grid',
];

const WELCOME: AssistantMessage = {
  id: 'welcome',
  role: 'assistant',
  content: 'Hi! I am your Tailwind tutor. Ask me about utilities, layouts or concepts.',
};

export function AssistantPanel({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [messages, setMessages] = useState<AssistantMessage[]>([WELCOME]);
  const [input, setInput] = useState('');
  const listRef = useRef<HTMLOListElement>(null);

  const ask = useMutation({
    // Loaded on demand so the tutor's knowledge base stays out of the main bundle.
    mutationFn: async (question: string) =>
      (await import('@/services/aiService')).aiService.ask(question),
    onSuccess: (answer) =>
      setMessages((m) => [...m, { id: createId('msg'), role: 'assistant', content: answer }]),
    onError: () =>
      setMessages((m) => [
        ...m,
        {
          id: createId('msg'),
          role: 'assistant',
          content: 'Sorry, I could not answer that right now.',
        },
      ]),
  });

  useEffect(() => {
    listRef.current?.lastElementChild?.scrollIntoView({ block: 'end' });
  }, [messages, ask.isPending]);

  const send = (text: string) => {
    const question = text.trim();
    if (!question || ask.isPending) return;
    setMessages((m) => [...m, { id: createId('msg'), role: 'user', content: question }]);
    setInput('');
    ask.mutate(question);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent side="right" className="gap-0 p-0">
        <div className="border-b p-5 pr-12">
          <DialogTitle className="flex items-center gap-2">
            <Bot className="size-5 text-primary" aria-hidden="true" /> AI Tutor
          </DialogTitle>
          <DialogDescription>Mock assistant grounded in the course content.</DialogDescription>
        </div>
        <ol ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-5">
          {messages.map((m) => (
            <li
              key={m.id}
              className={cn('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}
            >
              <div
                className={cn(
                  'max-w-[85%] rounded-2xl px-4 py-2 text-sm whitespace-pre-line',
                  m.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted',
                )}
              >
                <span className="sr-only">{m.role === 'user' ? 'You:' : 'Tutor:'} </span>
                {m.content}
              </div>
            </li>
          ))}
          {ask.isPending && (
            <li className="text-sm text-muted-foreground" role="status">
              Tutor is typing…
            </li>
          )}
        </ol>
        <div className="space-y-3 border-t p-4">
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="rounded-full border px-3 py-1 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {s}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Tailwind…"
              aria-label="Your question"
            />
            <Button
              type="submit"
              size="icon"
              aria-label="Send question"
              disabled={!input.trim() || ask.isPending}
            >
              <Send aria-hidden="true" />
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
