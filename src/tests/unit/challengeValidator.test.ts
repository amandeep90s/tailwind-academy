import { describe, expect, it } from 'vitest';
import { challenges } from '@/data/challenges';
import type { ValidationRule } from '@/types';
import { validateSolution } from '@/utils/challengeValidator';

const rules: ValidationRule[] = [
  { kind: 'element', selector: 'button', message: 'Has a button' },
  { kind: 'class', anyOf: ['rounded-lg', 'rounded-xl'], message: 'Rounded corners' },
  { kind: 'class', selector: 'div', anyOf: ['md:grid-cols-3'], message: 'Responsive grid' },
  { kind: 'text', includes: 'Pro plan', message: 'Mentions the plan' },
];

describe('validateSolution', () => {
  it('passes when every rule is satisfied', () => {
    const html =
      '<div class="grid md:grid-cols-3"><h2>Pro Plan</h2><button class="rounded-xl">Buy</button></div>';
    const report = validateSolution(html, rules);
    expect(report.passed).toBe(true);
    expect(report.score).toBe(100);
    expect(report.results.every((r) => r.passed)).toBe(true);
  });

  it('scores partial solutions proportionally', () => {
    const report = validateSolution('<button class="rounded-lg">Buy</button>', rules);
    expect(report.passed).toBe(false);
    expect(report.score).toBe(50);
    expect(report.results.filter((r) => !r.passed).map((r) => r.rule.message)).toEqual([
      'Responsive grid',
      'Mentions the plan',
    ]);
  });

  it('respects minimum element counts', () => {
    const rule: ValidationRule = {
      kind: 'element',
      selector: 'li',
      min: 3,
      message: 'Three items',
    };
    expect(validateSolution('<ul><li></li><li></li></ul>', [rule]).passed).toBe(false);
    expect(validateSolution('<ul><li></li><li></li><li></li></ul>', [rule]).passed).toBe(true);
  });

  it('escapes special characters in class names', () => {
    const rule: ValidationRule = {
      kind: 'class',
      anyOf: ['w-1/2', 'hover:bg-sky-500'],
      message: 'x',
    };
    expect(validateSolution('<div class="hover:bg-sky-500"></div>', [rule]).passed).toBe(true);
  });

  it('treats invalid selectors as failures instead of throwing', () => {
    const rule: ValidationRule = { kind: 'element', selector: '!!invalid', message: 'x' };
    expect(validateSolution('<div></div>', [rule]).passed).toBe(false);
  });

  it('never executes scripts in learner code', () => {
    const html =
      '<img src="x" onerror="window.__pwned = true"><script>window.__pwned = true</script>';
    validateSolution(html, []);
    expect((window as unknown as { __pwned?: boolean }).__pwned).toBeUndefined();
  });

  it.each(challenges.map((c) => [c.id, c] as const))(
    'starter code for %s does not already pass',
    (_, challenge) => {
      expect(validateSolution(challenge.starterCode, challenge.rules).passed).toBe(false);
    },
  );

  it.each(challenges.map((c) => [c.id, c] as const))(
    'target design for %s passes its own rules',
    (_, challenge) => {
      expect(validateSolution(challenge.targetHtml, challenge.rules).passed).toBe(true);
    },
  );
});
