import type { QuizQuestion, TimelineCategory, TimelineEvent } from '../data/coldWarData';
import type { HistoricalSource, SourceCategory } from '../data/sourcesData';

export type HistoricalRankTitle =
  | 'Obywatel'
  | 'Dysydent'
  | 'Historyk Zimnej Wojny';

export interface QuizSummary {
  score: number;
  total: number;
  percentage: number;
  rank: HistoricalRankTitle;
  rankDescription: string;
}

export function filterTimelineEvents(
  events: TimelineEvent[],
  category: TimelineCategory
): TimelineEvent[] {
  if (category === 'Wszystkie') {
    return events;
  }
  return events.filter((event) => event.category === category);
}

export function getHistoricalRank(score: number, total: number): {
  rank: HistoricalRankTitle;
  description: string;
} {
  if (total <= 0) {
    return {
      rank: 'Obywatel',
      description: 'Rozpocznij test archiwalny, aby uzyskać stopień historyczny.',
    };
  }
  const ratio = score / total;
  if (ratio >= 0.8) {
    return {
      rank: 'Historyk Zimnej Wojny',
      description:
        'Bezbłędne rozeznanie w realiach powojennego podziału Europy, kryzysów międzynarodowych i oporu społecznego.',
    };
  }
  if (ratio >= 0.4) {
    return {
      rank: 'Dysydent',
      description:
        'Dobra znajomość faktów zza Żelaznej Kurtyny. Warto ponownie zajrzeć do wybranych teczek archiwalnych.',
    };
  }
  return {
    rank: 'Obywatel',
    description:
      'Podstawowa wiedza o zimnej wojnie. Przejrzyj mapę „Dwa Światy” oraz teczki „Życia za Kurtyną” i spróbuj ponownie.',
  };
}

export function calculateQuizSummary(
  questions: QuizQuestion[],
  answers: Record<string, number>
): QuizSummary {
  const total = questions.length;
  let score = 0;
  for (const q of questions) {
    if (answers[q.id] === q.correctIndex) {
      score += 1;
    }
  }
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const { rank, description } = getHistoricalRank(score, total);
  return {
    score,
    total,
    percentage,
    rank,
    rankDescription: description,
  };
}

export function clampComparisonSplit(value: number): number {
  if (Number.isNaN(value)) {
    return 50;
  }
  return Math.min(85, Math.max(15, Math.round(value)));
}

export function filterSources(
  sources: HistoricalSource[],
  category: SourceCategory
): HistoricalSource[] {
  if (category === 'Wszystkie') {
    return sources;
  }
  return sources.filter((source) => source.category === category);
}

export function formatSourceCitation(source: HistoricalSource): string {
  const base = `${source.authorOrInstitution}, „${source.title}”, ${source.publicationInfo}`;
  if (source.url && source.accessDate) {
    return `${base}, ${source.url} [dostęp: ${source.accessDate}].`;
  }
  return `${base}.`;
}
