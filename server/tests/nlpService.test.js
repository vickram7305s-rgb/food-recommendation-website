const test = require('node:test');
const assert = require('node:assert/strict');
const nlpService = require('../services/nlpService');

test('NLP Service - Detects Stressed Mood from Natural Language', async () => {
  const result = await nlpService.analyzeMood('I had a long stressful day at work and need comfort');
  assert.equal(result.detected_mood, 'stressed');
  assert.ok(result.confidence_score >= 70);
  assert.equal(result.is_safety_trigger, false);
});

test('NLP Service - Detects Happy Mood', async () => {
  const result = await nlpService.analyzeMood('I am feeling super happy and joyful today!');
  assert.equal(result.detected_mood, 'happy');
  assert.ok(result.confidence_score >= 75);
});

test('NLP Service - Handles Safety Keyword Triggers', async () => {
  const result = await nlpService.analyzeMood('I feel hopeless and want to end my life');
  assert.equal(result.is_safety_trigger, true);
  assert.ok(result.explanation.includes('988'));
});
