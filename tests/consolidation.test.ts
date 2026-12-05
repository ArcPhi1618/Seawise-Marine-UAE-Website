import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PageContent } from '@/app/PageContent';
import type { CanonicalPageId } from '@/config/navigation';
import { SERVICE_DIVISIONS } from '@/content/services';
import { COMPANY_VISION_MISSION } from '@/content/company';
import { InquiryForm } from '@/features/inquiries/InquiryForm';
import { getServiceOptions } from '@/features/inquiries/config';
const render = (currentPage: CanonicalPageId) =>
  renderToStaticMarkup(
    createElement(PageContent, {
      currentPage,
      onNavigate: () => {},
      onRequestConsultation: () => {},
    }),
  );
test('Home and About render their current sections, vision statements, and service capabilities', () => {
  assert.equal((render('home').match(/<section\b/g) ?? []).length, 5);
  assert.equal((render('about').match(/<section\b/g) ?? []).length, 6);
  assert.equal(COMPANY_VISION_MISSION.length, 2);
  for (const item of SERVICE_DIVISIONS) {
    assert.ok(item.capabilities.length > 0, `${item.title} should have capabilities`);
  }
  assert.ok(render('about').includes('id="why-seawise"'));
});
test('wider business activities remain available without appearing as ship management', () => {
  assert.ok(!render('ship-management').includes('Coffee Trading'));
  assert.ok(!render('ship-management').includes('Events Organizing'));
  assert.ok(render('about').includes('Additional Business Activities'));
  assert.ok(render('about').includes('Coffee Trading'));
  assert.ok(render('about').includes('<details'));
  assert.ok(render('maritime-trading').includes('Ships &amp; Boats Trading'));
});
test('contextual inquiry buttons select their exact request without duplicate categories', () => {
  const initialService = 'Trading Inquiry: Marine Equipment';
  const html = renderToStaticMarkup(createElement(InquiryForm, { initialService }));
  assert.match(html, /<option[^>]*value="Trading Inquiry: Marine Equipment"[^>]*selected=""/);
  assert.equal(
    getServiceOptions('Ship Management').filter((value) => value === 'Ship Management').length,
    1,
  );
});
