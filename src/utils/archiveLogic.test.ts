import test from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTIONS, TIMELINE_EVENTS } from '../data/coldWarData';
import { HISTORICAL_SOURCES } from '../data/sourcesData';
import {
  calculateQuizSummary,
  clampComparisonSplit,
  filterSources,
  filterTimelineEvents,
  formatSourceCitation,
  getHistoricalRank,
} from './archiveLogic';

test('filterTimelineEvents returns all 9 events when category is Wszystkie', () => {
  const result = filterTimelineEvents(TIMELINE_EVENTS, 'Wszystkie');
  assert.equal(result.length, 9);
});

test('filterTimelineEvents filters accurately by each category', () => {
  const polityka = filterTimelineEvents(TIMELINE_EVENTS, 'Polityka');
  const kryzysy = filterTimelineEvents(TIMELINE_EVENTS, 'Kryzysy');
  const opor = filterTimelineEvents(TIMELINE_EVENTS, 'Opór i Solidarność');
  const upadek = filterTimelineEvents(TIMELINE_EVENTS, 'Upadek');

  assert.equal(polityka.length, 2);
  assert.equal(kryzysy.length, 2);
  assert.equal(opor.length, 3);
  assert.equal(upadek.length, 2);
  assert.ok(polityka.every((e) => e.category === 'Polityka'));
  assert.ok(opor.some((e) => e.title.includes('Solidarności')));
});

test('getHistoricalRank assigns Obywatel, Dysydent, and Historyk Zimnej Wojny properly', () => {
  assert.equal(getHistoricalRank(0, 5).rank, 'Obywatel');
  assert.equal(getHistoricalRank(1, 5).rank, 'Obywatel');
  assert.equal(getHistoricalRank(2, 5).rank, 'Dysydent');
  assert.equal(getHistoricalRank(3, 5).rank, 'Dysydent');
  assert.equal(getHistoricalRank(4, 5).rank, 'Historyk Zimnej Wojny');
  assert.equal(getHistoricalRank(5, 5).rank, 'Historyk Zimnej Wojny');
});

test('calculateQuizSummary scores answers correctly', () => {
  const allCorrect: Record<string, number> = {};
  for (const q of QUIZ_QUESTIONS) {
    allCorrect[q.id] = q.correctIndex;
  }
  const fullResult = calculateQuizSummary(QUIZ_QUESTIONS, allCorrect);
  assert.equal(fullResult.score, 5);
  assert.equal(fullResult.total, 5);
  assert.equal(fullResult.percentage, 100);
  assert.equal(fullResult.rank, 'Historyk Zimnej Wojny');

  const partialResult = calculateQuizSummary(QUIZ_QUESTIONS, {
    [QUIZ_QUESTIONS[0].id]: QUIZ_QUESTIONS[0].correctIndex,
    [QUIZ_QUESTIONS[1].id]: QUIZ_QUESTIONS[1].correctIndex,
  });
  assert.equal(partialResult.score, 2);
  assert.equal(partialResult.percentage, 40);
  assert.equal(partialResult.rank, 'Dysydent');
});

test('clampComparisonSplit keeps split percentage within [15, 85]', () => {
  assert.equal(clampComparisonSplit(5), 15);
  assert.equal(clampComparisonSplit(95), 85);
  assert.equal(clampComparisonSplit(50), 50);
  assert.equal(clampComparisonSplit(Number.NaN), 50);
});

test('filterSources filters sources by category and preserves all entries for Wszystkie', () => {
  const all = filterSources(HISTORICAL_SOURCES, 'Wszystkie');
  const primary = filterSources(HISTORICAL_SOURCES, 'Źródła pierwotne');
  const books = filterSources(HISTORICAL_SOURCES, 'Literatura naukowa');

  assert.equal(all.length, HISTORICAL_SOURCES.length);
  assert.ok(primary.length >= 2);
  assert.ok(books.length >= 3);
  assert.ok(primary.every((s) => s.category === 'Źródła pierwotne'));
});

test('every online source includes a current access date and formats citation cleanly', () => {
  const onlineSources = HISTORICAL_SOURCES.filter((s) => Boolean(s.url));
  assert.ok(onlineSources.length >= 9);
  for (const src of onlineSources) {
    assert.equal(src.accessDate, '30.11.2026');
    const citation = formatSourceCitation(src);
    assert.ok(citation.includes('[dostęp: 30.11.2026]'));
    assert.ok(citation.includes(src.url!));
  }
});
