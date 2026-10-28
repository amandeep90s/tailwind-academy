import type { DailyActivity, ProgressRecord } from '@/types';
import { lastNDays } from './date';

/** Daily XP/minutes for the last `days` days (oldest first), filling gaps with zero. */
export function buildActivitySeries(
  activity: Record<string, DailyActivity>,
  days = 14,
  today = new Date(),
) {
  return lastNDays(days, today).map((key) => ({
    day: key.slice(5),
    xp: activity[key]?.xp ?? 0,
    minutes: activity[key]?.minutes ?? 0,
  }));
}

export function minutesToday(record: ProgressRecord, today: string) {
  return record.activity[today]?.minutes ?? 0;
}
