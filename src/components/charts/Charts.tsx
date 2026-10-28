import type { ReactElement } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { DailyActivity } from '@/types';
import { buildActivitySeries } from '@/utils/progress';

const AXIS = { fontSize: 12, fill: 'var(--color-muted-foreground)' };
const TOOLTIP_STYLE = {
  background: 'var(--color-card)',
  border: '1px solid var(--color-border)',
  borderRadius: 8,
  color: 'var(--color-foreground)',
};

/** Charts are visual; each one also provides a screen-reader summary. */
function ChartFrame({
  summary,
  children,
  height = 240,
}: {
  summary: string;
  children: ReactElement;
  height?: number;
}) {
  return (
    <figure className="w-full" style={{ height }}>
      <figcaption className="sr-only">{summary}</figcaption>
      <div aria-hidden="true" className="size-full">
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </figure>
  );
}

export function XpActivityChart({
  activity,
  days = 14,
}: {
  activity: Record<string, DailyActivity>;
  days?: number;
}) {
  const data = buildActivitySeries(activity, days);
  const total = data.reduce((sum, d) => sum + d.xp, 0);
  return (
    <ChartFrame summary={`XP earned over the last ${days} days: ${total} XP in total.`}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <defs>
          <linearGradient id="xpFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.4} />
            <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
        <XAxis dataKey="day" tick={AXIS} tickLine={false} axisLine={false} />
        <YAxis tick={AXIS} tickLine={false} axisLine={false} allowDecimals={false} />
        <Tooltip contentStyle={TOOLTIP_STYLE} />
        <Area
          type="monotone"
          dataKey="xp"
          name="XP"
          stroke="var(--color-primary)"
          strokeWidth={2}
          fill="url(#xpFill)"
        />
      </AreaChart>
    </ChartFrame>
  );
}

const PATH_COLORS = ['#10b981', '#0ea5e9', '#8b5cf6', '#f59e0b'];

export function PathCompletionChart({ data }: { data: { name: string; percent: number }[] }) {
  return (
    <ChartFrame
      summary={`Path completion: ${data.map((d) => `${d.name} ${d.percent}%`).join(', ')}.`}
    >
      <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
        <XAxis dataKey="name" tick={AXIS} tickLine={false} axisLine={false} />
        <YAxis domain={[0, 100]} tick={AXIS} tickLine={false} axisLine={false} unit="%" />
        <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: 'var(--color-muted)' }} />
        <Bar dataKey="percent" name="Complete" radius={[6, 6, 0, 0]}>
          {data.map((_, i) => (
            <Cell key={i} fill={PATH_COLORS[i % PATH_COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ChartFrame>
  );
}

export function QuizScoreChart({ data }: { data: { name: string; percent: number }[] }) {
  return (
    <ChartFrame
      summary={`Quiz scores: ${data.map((d) => `${d.name} ${d.percent}%`).join(', ') || 'none yet'}.`}
    >
      <BarChart data={data} layout="vertical" margin={{ top: 8, right: 16, left: 8, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
        <XAxis
          type="number"
          domain={[0, 100]}
          tick={AXIS}
          tickLine={false}
          axisLine={false}
          unit="%"
        />
        <YAxis
          type="category"
          dataKey="name"
          width={120}
          tick={AXIS}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: 'var(--color-muted)' }} />
        <Bar dataKey="percent" name="Score" fill="var(--color-primary)" radius={[0, 6, 6, 0]} />
      </BarChart>
    </ChartFrame>
  );
}
