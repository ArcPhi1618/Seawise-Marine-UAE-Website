import { PageContent } from '@/app/PageContent';
import type { CanonicalPageId } from '@/config/navigation';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// Reviewed baseline for the consolidated content; intentional copy changes require review.
const baseline = JSON.parse(
  readFileSync(new URL('./fixtures/page-content.json', import.meta.url), 'utf8'),
);
const routes: Record<string, CanonicalPageId> = {
  Home: 'home',
  About: 'about',
  ShipManagement: 'ship-management',
  MaritimeTrading: 'maritime-trading',
  MarineServices: 'marine-services',
  Contact: 'contact',
};
const text = (value: string) =>
  value
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
for (const [name, currentPage] of Object.entries(routes)) {
  test(name + ' matches the reviewed content structure', () => {
    const html = renderToStaticMarkup(
      createElement(PageContent, {
        currentPage,
        onNavigate: () => {},
        onRequestConsultation: () => {},
      }),
    );
    const actual = {
      headings: [...html.matchAll(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/g)].map((match) =>
        text(match[1]),
      ),
      sections: (html.match(/<section\b/g) ?? []).length,
      images: [...html.matchAll(/<img\b[^>]*src="([^"]+)"/g)].map((match) => match[1]),
      buttons: [...html.matchAll(/<button\b[^>]*>([\s\S]*?)<\/button>/g)].map((match) =>
        text(match[1]),
      ),
    };
    assert.deepEqual(actual, baseline[name]);
  });
}
