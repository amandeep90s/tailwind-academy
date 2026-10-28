import { zodResolver } from '@hookform/resolvers/zod';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { PageHeader } from '@/components/ui/feedback';
import { FormField } from '@/components/ui/form-field';
import { Input, Select, Textarea } from '@/components/ui/input';
import { FormError } from '@/features/auth/AuthLayout';
import { profileSchema, type ProfileValues } from '@/features/auth/schemas';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useAuthStore } from '@/store/authStore';
import { usePreferencesStore } from '@/store/preferencesStore';
import { useProgressStore } from '@/store/progressStore';
import { useThemeStore } from '@/store/themeStore';
import { toast } from '@/store/toastStore';
import type { ThemeMode } from '@/types';
import { cn } from '@/utils/cn';

const THEMES: { value: ThemeMode; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
];

function ProfileForm() {
  const user = useAuthStore((s) => s.user)!;
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user.name, email: user.email, bio: user.bio ?? '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    try {
      await updateProfile(values);
      reset(values);
      toast({ tone: 'success', title: 'Profile updated' });
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'Could not update profile');
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <FormError message={serverError} />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Full name" error={errors.name?.message}>
          <Input autoComplete="name" {...register('name')} />
        </FormField>
        <FormField label="Email" error={errors.email?.message}>
          <Input type="email" autoComplete="email" {...register('email')} />
        </FormField>
      </div>
      <FormField label="Bio" error={errors.bio?.message} hint="Up to 200 characters.">
        <Textarea {...register('bio')} />
      </FormField>
      <Button type="submit" disabled={isSubmitting || !isDirty}>
        {isSubmitting ? 'Saving…' : 'Save changes'}
      </Button>
    </form>
  );
}

export default function SettingsPage() {
  useDocumentTitle('Settings');
  const { mode, setMode } = useThemeStore();
  const { dailyGoalMinutes, editorFontSize, reduceMotion, setPreferences } = usePreferencesStore();
  const resetProgress = useProgressStore((s) => s.resetProgress);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        eyebrow="Account"
        title="Settings"
        description="Manage your profile, appearance and learning preferences."
      />

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>This information is shown on your profile.</CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle id="theme-heading">Appearance</CardTitle>
          <CardDescription>Your choice is saved on this device.</CardDescription>
        </CardHeader>
        <CardContent>
          <div role="radiogroup" aria-labelledby="theme-heading" className="grid grid-cols-3 gap-3">
            {THEMES.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={mode === value}
                onClick={() => setMode(value)}
                className={cn(
                  'flex flex-col items-center gap-2 rounded-xl border p-4 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                  mode === value ? 'border-primary bg-primary/10 text-primary' : 'hover:bg-muted',
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Learning preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Daily goal">
              <Select
                value={dailyGoalMinutes}
                onChange={(e) => setPreferences({ dailyGoalMinutes: Number(e.target.value) })}
              >
                {[10, 20, 30, 45, 60].map((m) => (
                  <option key={m} value={m}>
                    {m} minutes
                  </option>
                ))}
              </Select>
            </FormField>
            <FormField label="Editor font size">
              <Select
                value={editorFontSize}
                onChange={(e) => setPreferences({ editorFontSize: Number(e.target.value) })}
              >
                {[12, 13, 14, 16, 18].map((s) => (
                  <option key={s} value={s}>
                    {s}px
                  </option>
                ))}
              </Select>
            </FormField>
          </div>
          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={reduceMotion}
              onChange={(e) => setPreferences({ reduceMotion: e.target.checked })}
              className="size-4 accent-primary"
            />
            Reduce motion and animations
          </label>
        </CardContent>
      </Card>

      <Card className="border-destructive/40">
        <CardHeader>
          <CardTitle>Danger zone</CardTitle>
          <CardDescription>
            Reset all XP, streaks, scores and achievements. This cannot be undone.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="destructive">Reset progress</Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogTitle>Reset all progress?</DialogTitle>
              <DialogDescription>
                Your XP, achievements, quiz and challenge scores will be permanently cleared.
              </DialogDescription>
              <div className="mt-6 flex justify-end gap-2">
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button
                    variant="destructive"
                    onClick={() => {
                      resetProgress();
                      toast({ title: 'Progress reset' });
                    }}
                  >
                    Yes, reset
                  </Button>
                </DialogClose>
              </div>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </div>
  );
}
