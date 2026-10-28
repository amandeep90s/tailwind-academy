/**
 * Domain model for Tailwind Academy.
 * Types are framework-agnostic so they can be shared with a future Node/PostgreSQL backend.
 */

export type ID = string;
export type ISODate = string;

/* ----------------------------- Users & auth ----------------------------- */

export interface User {
  id: ID;
  name: string;
  email: string;
  bio?: string;
  avatarColor: string;
  createdAt: ISODate;
}

export interface Credentials {
  email: string;
  password: string;
}

export interface RegisterPayload extends Credentials {
  name: string;
}

export interface AuthSession {
  user: User;
  token: string;
}

/* ------------------------------- Theming -------------------------------- */

export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

/* --------------------------- Learning content --------------------------- */

export type Difficulty = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface LearningPath {
  id: Difficulty;
  title: string;
  description: string;
  lessonIds: ID[];
}

export type ContentBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'code'; code: string; language?: 'html' | 'css' | 'js' | 'bash' }
  | { type: 'callout'; tone: 'info' | 'tip' | 'warning'; text: string };

export interface CodeExample {
  title: string;
  description: string;
  code: string;
}

/** A live preview where learners swap utility classes on a template. */
export interface InteractivePreview {
  instructions: string;
  /** HTML template; `{{controlId}}` placeholders are replaced with the selected classes. */
  template: string;
  controls: PreviewControl[];
}

export interface PreviewControl {
  id: string;
  label: string;
  options: string[];
  defaultValue: string;
}

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: ID;
  prompt: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface Quiz {
  id: ID;
  title: string;
  questions: QuizQuestion[];
}

export interface Lesson {
  id: ID;
  pathId: Difficulty;
  order: number;
  title: string;
  description: string;
  durationMinutes: number;
  tags: string[];
  theory: ContentBlock[];
  examples: CodeExample[];
  preview: InteractivePreview;
  quiz: Quiz;
  summary: string[];
}

/* ------------------------------ Challenges ------------------------------ */

export type ValidationRule =
  | { kind: 'element'; selector: string; min?: number; message: string }
  | { kind: 'class'; selector?: string; anyOf: string[]; message: string }
  | { kind: 'text'; includes: string; message: string };

export interface Challenge {
  id: ID;
  title: string;
  difficulty: Difficulty;
  summary: string;
  instructions: string[];
  targetHtml: string;
  starterCode: string;
  rules: ValidationRule[];
  xp: number;
  estimatedMinutes: number;
}

export interface RuleResult {
  rule: ValidationRule;
  passed: boolean;
}

export interface ValidationReport {
  results: RuleResult[];
  score: number;
  passed: boolean;
}

/* ------------------------------- Projects ------------------------------- */

export interface ProjectStep {
  id: ID;
  title: string;
  description: string;
  hint?: string;
}

export interface DesignAssets {
  palette: { name: string; className: string; hex: string }[];
  typography: string[];
  icons: string[];
}

export interface Project {
  id: ID;
  title: string;
  difficulty: Difficulty;
  description: string;
  requirements: string[];
  assets: DesignAssets;
  steps: ProjectStep[];
  previewHtml: string;
  xp: number;
}

/* --------------------------- Utility explorer --------------------------- */

export type UtilityCategory =
  | 'Layout'
  | 'Flexbox'
  | 'Grid'
  | 'Spacing'
  | 'Sizing'
  | 'Typography'
  | 'Colors'
  | 'Borders'
  | 'Effects'
  | 'Transitions'
  | 'Interactivity';

export interface UtilityClass {
  className: string;
  category: UtilityCategory;
  css: string;
  description: string;
  /** Static HTML demonstrating the utility. */
  example: string;
}

/* --------------------------- Component library -------------------------- */

export type ComponentCategory =
  'Buttons' | 'Cards' | 'Forms' | 'Tables' | 'Modals' | 'Alerts' | 'Navigation' | 'Dashboards';

export interface ComponentOption {
  id: string;
  label: string;
  /** Map of option label → literal class string injected into the template. */
  values: Record<string, string>;
  defaultValue: string;
}

export interface ComponentExample {
  id: ID;
  name: string;
  category: ComponentCategory;
  description: string;
  /** HTML template using `{{optionId}}` placeholders. */
  template: string;
  options: ComponentOption[];
}

/* ---------------------------- Gamification ------------------------------ */

export type AchievementIcon =
  'sparkles' | 'flame' | 'trophy' | 'grid' | 'brain' | 'rocket' | 'crown' | 'target';

export interface Achievement {
  id: ID;
  title: string;
  description: string;
  icon: AchievementIcon;
  xpReward: number;
}

export interface UnlockedAchievement {
  id: ID;
  unlockedAt: ISODate;
}

/* ------------------------------- Progress ------------------------------- */

export interface QuizAttempt {
  score: number;
  total: number;
  attemptedAt: ISODate;
}

export interface DailyActivity {
  xp: number;
  minutes: number;
}

export interface Streak {
  current: number;
  longest: number;
  lastActiveDate: string | null;
}

export interface ProgressRecord {
  xp: number;
  completedLessons: Record<ID, ISODate>;
  quizScores: Record<ID, QuizAttempt>;
  challengeScores: Record<ID, number>;
  projectSteps: Record<ID, ID[]>;
  completedProjects: Record<ID, ISODate>;
  achievements: UnlockedAchievement[];
  recentlyViewed: ID[];
  activity: Record<string, DailyActivity>;
  streak: Streak;
  learningMinutes: number;
}

/* ------------------------------ Playground ------------------------------ */

export interface Snippet {
  id: ID;
  title: string;
  code: string;
  createdAt: ISODate;
}

/* ------------------------------ Assistant ------------------------------- */

export interface AssistantMessage {
  id: ID;
  role: 'user' | 'assistant';
  content: string;
}
