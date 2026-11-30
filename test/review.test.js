import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { example, makeExcerpt, parseReview, reviewPrompt } from '../src/review.js';

test('cloud draft omits private lines while preserving the actionable request', () => {
  const approved = makeExcerpt(example);
  assert.match(approved, /reorder button/);
  assert.doesNotMatch(approved, /casey|INT-4821|launch date/);
  assert.ok(!reviewPrompt(approved).includes('casey'));
  assert.equal(makeExcerpt('  pRiVaTe : confidential'), '');
});

test('cloud draft masks common identifiers outside private lines', () => {
  assert.equal(makeExcerpt('Ask casey@example.test at +1 (555) 123-4567 about TASK-42'),
    'Ask [email removed] at [number removed] about [reference removed]');
});

test('results require each review field and a concrete follow-up question', () => {
  const sample = {summary:'Add reorder.',user:'Returning shoppers.',outcome:'Faster reorders.',metric:'Missing.',scope:'Campaign deadline is vague.',questions:['Which date is the deadline?']};
  assert.deepEqual(parseReview('```json\n' + JSON.stringify(sample) + '\n```'), sample);
  assert.throws(() => parseReview(JSON.stringify({...sample,metric:''})), /incomplete|complete review/);
  assert.throws(() => parseReview(JSON.stringify({...sample,questions:[]})), /review questions/);
});
