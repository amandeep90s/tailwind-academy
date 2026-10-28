import type { RuleResult, ValidationReport, ValidationRule } from '@/types';

/** Escape a Tailwind class (e.g. `md:grid-cols-3`, `w-1/2`) for use in a CSS selector. */
function escapeClass(className: string): string {
  return className.replace(/([:/.[\]%#()!])/g, '\\$1');
}

function evaluateRule(doc: Document, rule: ValidationRule): boolean {
  switch (rule.kind) {
    case 'element': {
      try {
        return doc.querySelectorAll(rule.selector).length >= (rule.min ?? 1);
      } catch {
        return false;
      }
    }
    case 'class': {
      const scope = rule.selector ?? '*';
      return rule.anyOf.some((cls) => {
        try {
          return doc.querySelector(`${scope}.${escapeClass(cls)}`) !== null;
        } catch {
          return false;
        }
      });
    }
    case 'text':
      return (doc.body.textContent ?? '').toLowerCase().includes(rule.includes.toLowerCase());
  }
}

/**
 * Validates learner HTML against a challenge's rule set.
 * Parsing uses DOMParser, so no user code is ever executed.
 */
export function validateSolution(html: string, rules: ValidationRule[]): ValidationReport {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const results: RuleResult[] = rules.map((rule) => ({ rule, passed: evaluateRule(doc, rule) }));
  const passedCount = results.filter((r) => r.passed).length;
  const score = rules.length === 0 ? 100 : Math.round((passedCount / rules.length) * 100);
  return { results, score, passed: score === 100 };
}
