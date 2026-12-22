import { existsSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
test.each(['index.html', 'office.html', 'projects.html', 'public/404.html'])(
  '%s points to the OA icons, and each one exists',
  (page) => {
    const html = readFileSync(page, 'utf8');
    const icons = [
      ...html.matchAll(/<link rel="(?:apple-touch-)?icon"[^>]*href="\/([^"?]+)\?v=3"/g),
    ];
    expect(icons.map(([, file]) => file)).toEqual([
      'favicon.ico',
      'favicon.svg',
      'apple-touch-icon.png',
    ]);
    for (const [, file] of icons) expect(existsSync('public/' + file)).toBe(true);
    expect(html).not.toContain('favicon.png');
  },
);
