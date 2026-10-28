import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Button } from '@/components/ui/button';
import UtilityExplorerPage from '@/features/explorer/UtilityExplorerPage';
import LoginPage from '@/features/auth/LoginPage';
import LessonDetailPage from '@/features/lessons/LessonDetailPage';
import { Quiz } from '@/features/quizzes/Quiz';
import { ProtectedRoute } from '@/routes/guards';
import { useAuthStore } from '@/store/authStore';
import { useProgressStore } from '@/store/progressStore';
import type { Quiz as QuizModel } from '@/types';
import { renderWithProviders, signIn } from '../test-utils';

describe('Button', () => {
  it('renders as a button by default and forwards clicks', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onClick).toHaveBeenCalledOnce();
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('renders its child element when asChild is set', () => {
    render(
      <Button asChild>
        <a href="/x">Link</a>
      </Button>,
    );
    expect(screen.getByRole('link', { name: 'Link' })).toHaveAttribute('href', '/x');
  });
});

describe('Quiz', () => {
  const quiz: QuizModel = {
    id: 'flex-quiz',
    title: 'Flex quiz',
    questions: [
      {
        id: 'q1',
        prompt: 'Which utility applies display:flex?',
        options: [
          { id: 'a', label: 'flex' },
          { id: 'b', label: 'grid' },
          { id: 'c', label: 'block' },
          { id: 'd', label: 'inline' },
        ],
        correctOptionId: 'a',
        explanation: 'flex sets display: flex.',
      },
      {
        id: 'q2',
        prompt: 'Which utility applies display:grid?',
        options: [
          { id: 'a', label: 'flex' },
          { id: 'b', label: 'grid' },
        ],
        correctOptionId: 'b',
        explanation: 'grid sets display: grid.',
      },
    ],
  };

  it('gives instant feedback, explanations and a final score', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn().mockReturnValue(10);
    render(<Quiz quiz={quiz} onComplete={onComplete} />);

    expect(screen.getByRole('button', { name: 'Next question' })).toBeDisabled();
    await user.click(screen.getByRole('radio', { name: /flex/ }));
    expect(screen.getByText('Correct!')).toBeInTheDocument();
    expect(screen.getByText('flex sets display: flex.')).toBeInTheDocument();
    // Answers lock after selection.
    expect(screen.getByRole('radio', { name: /grid/ })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Next question' }));
    await user.click(screen.getByRole('radio', { name: /flex/ }));
    expect(screen.getByText('Not quite.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'See results' }));
    expect(onComplete).toHaveBeenCalledWith(1, 2);
    expect(screen.getByRole('status')).toHaveTextContent('1/2');
    expect(screen.getByText('+10 XP')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /try again/i }));
    expect(screen.getByText('Question 1 of 2')).toBeInTheDocument();
  });
});

describe('LoginPage', () => {
  beforeEach(() => useAuthStore.setState({ user: null, token: null }));

  it('validates fields accessibly', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LoginPage />);
    await user.click(await screen.findByRole('button', { name: 'Log in' }));
    const email = screen.getByLabelText('Email');
    expect(email).toHaveAttribute('aria-invalid', 'true');
    expect(email).toHaveAccessibleDescription('Email is required');
    expect(screen.getByText('Password is required')).toBeInTheDocument();
  });

  it('shows a server error for bad credentials', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LoginPage />);
    await user.type(await screen.findByLabelText('Email'), 'nobody@example.com');
    await user.type(screen.getByLabelText('Password'), 'whatever');
    await user.click(screen.getByRole('button', { name: 'Log in' }));
    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });

  it('logs in with the demo account and redirects to the dashboard', async () => {
    const user = userEvent.setup();
    const { router } = renderWithProviders(<LoginPage />, {
      routes: [{ path: '/dashboard', element: <p>Dashboard</p> }],
    });
    await user.click(await screen.findByRole('button', { name: 'Use demo account' }));
    await user.click(screen.getByRole('button', { name: 'Log in' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/dashboard'));
    expect(useAuthStore.getState().user?.email).toBe('demo@tailwind.academy');
  });
});

describe('ProtectedRoute', () => {
  it('redirects anonymous users to login', async () => {
    useAuthStore.setState({ user: null, token: null });
    const { router } = renderWithProviders(<ProtectedRoute />, {
      routes: [{ path: '/login', element: <p>Login screen</p> }],
    });
    expect(await screen.findByText('Login screen')).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/login');
  });
});

describe('UtilityExplorerPage', () => {
  it('searches utilities as the user types', async () => {
    const user = userEvent.setup();
    renderWithProviders(<UtilityExplorerPage />);
    await user.type(screen.getByRole('searchbox', { name: 'Search utilities' }), 'justify');
    await waitFor(() =>
      expect(screen.queryByRole('heading', { name: 'grid-cols-3' })).not.toBeInTheDocument(),
    );
    expect(screen.getByRole('heading', { name: 'justify-between' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'justify-center' })).toBeInTheDocument();
  });

  it('filters by category', async () => {
    const user = userEvent.setup();
    renderWithProviders(<UtilityExplorerPage />);
    await user.click(screen.getByRole('button', { name: 'Grid' }));
    expect(screen.getByRole('button', { name: 'Grid' })).toHaveAttribute('aria-pressed', 'true');
    await waitFor(() =>
      expect(screen.queryByRole('heading', { name: 'justify-between' })).not.toBeInTheDocument(),
    );
  });
});

describe('LessonDetailPage', () => {
  beforeEach(() => {
    signIn();
    useProgressStore.setState({ records: {} });
  });

  it('renders the lesson, records the view and marks it complete', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LessonDetailPage />, { route: '/lessons/flexbox', path: '/lessons/:id' });
    expect(await screen.findByRole('heading', { level: 1, name: 'Flexbox' })).toBeInTheDocument();
    expect(useProgressStore.getState().records['user-test'].recentlyViewed).toEqual(['flexbox']);

    await user.click(screen.getByRole('button', { name: 'Mark as complete' }));
    expect(screen.getByRole('button', { name: 'Lesson completed' })).toBeDisabled();
    expect(useProgressStore.getState().records['user-test'].completedLessons.flexbox).toBeDefined();
  });

  it('shows an error state for unknown lessons', async () => {
    renderWithProviders(<LessonDetailPage />, { route: '/lessons/nope', path: '/lessons/:id' });
    expect(await screen.findByText('This lesson could not be found.')).toBeInTheDocument();
  });
});
