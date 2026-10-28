/** Replace `{{key}}` placeholders. Unknown keys are replaced with an empty string. */
export function fillTemplate(template: string, values: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => values[key] ?? '');
}

/** Collapse redundant whitespace inside class attributes produced by templating. */
export function tidyClasses(html: string): string {
  return html.replace(/class="([^"]*)"/g, (_, classes: string) => {
    const tidy = classes.split(/\s+/).filter(Boolean).join(' ');
    return `class="${tidy}"`;
  });
}

export function renderTemplate(template: string, values: Record<string, string>): string {
  return tidyClasses(fillTemplate(template, values));
}
