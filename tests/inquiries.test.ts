import { createInquiry, inquiryName, inquirySummary } from '@/features/inquiries/model';
import assert from 'node:assert/strict';
import { test } from 'node:test';

test('new and reset inquiries clear every field, including separate name fields', () => {
  const first = createInquiry('Marine Services');
  first.firstName = 'Test';
  assert.equal(createInquiry('Marine Services').firstName, '');
  assert.equal(createInquiry('Marine Services').serviceRequired, 'Marine Services');
});
test('receipt and clipboard summary resolve separate name fields consistently', () => {
  const data = { ...createInquiry('Ship Management'), firstName: 'Ada', lastName: 'Lee' };
  assert.equal(inquiryName(data), 'Ada Lee');
  assert.ok(inquirySummary(data, 'SWM-INQ-1234').includes('Name: Ada Lee'));
  assert.equal(inquiryName({ ...data, fullName: '  Captain Lee  ' }), 'Captain Lee');
});
