import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/coldWarData';
import { calculateQuizSummary } from '../utils/archiveLogic';

export function QuizSection() {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const totalCount = QUIZ_QUESTIONS.length;
  const isCompleted = answeredCount === totalCount;
  const summary = calculateQuizSummary(QUIZ_QUESTIONS, answers);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => {
      if (prev[questionId] !== undefined) {
        return prev;
      }
      return {
        ...prev,
        [questionId]: optionIndex,
      };
    });
  };

  const handleReset = () => {
    setAnswers({});
  };

  return (
    <section
      id="test"
      className="bg-[#F2EFE9] py-16 text-[#121316] sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#121316]/20 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-archival text-xs tracking-widest text-[#6E737B] uppercase">
              04. Weryfikacja wiedzy
            </p>
            <h2 className="font-serif-editorial mt-2 text-3xl font-bold tracking-tight text-[#121316] sm:text-4xl">
              Test Historyczny
            </h2>
          </div>

          <div className="font-mono-archival text-xs text-[#121316]/75 tabular-nums">
            Udzielono odpowiedzi: {answeredCount} / {totalCount}
          </div>
        </div>

        {/* Questions Stack */}
        <div className="mt-10 space-y-6">
          {QUIZ_QUESTIONS.map((q, qIndex) => {
            const selectedOption = answers[q.id];
            const isAnswered = selectedOption !== undefined;
            const isCorrect = selectedOption === q.correctIndex;

            const headingId = `quiz-question-${q.id}`;

            return (
              <div
                key={q.id}
                role="group"
                aria-labelledby={headingId}
                className="border border-[#121316]/20 bg-[#EAE5DC]/60 p-6"
              >
                <div className="font-mono-archival flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E737B]">
                  <span>Pytanie {qIndex + 1} z {totalCount}</span>
                  <span>{q.sourceRef}</span>
                </div>

                <h3
                  id={headingId}
                  className="font-serif-editorial mt-2 text-lg font-bold leading-snug text-[#121316] sm:text-xl"
                >
                  {q.question}
                </h3>

                <div className="mt-5 grid grid-cols-1 gap-2.5">
                  {q.options.map((option, optIdx) => {
                    const isPicked = selectedOption === optIdx;
                    const isRightOption = q.correctIndex === optIdx;

                    let buttonStyle =
                      'border-[#121316]/25 bg-[#F2EFE9] text-[#121316] hover:border-[#121316]';
                    if (isAnswered) {
                      if (isRightOption) {
                        buttonStyle =
                          'border-[#1F5E3B] bg-[#E3EFE8] text-[#121316] font-semibold';
                      } else if (isPicked) {
                        buttonStyle =
                          'border-[#D9381E] bg-[#F7E3DF] text-[#121316]';
                      } else {
                        buttonStyle =
                          'border-[#121316]/15 bg-[#F2EFE9]/60 text-[#121316]/60';
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        className={`flex min-h-11 w-full items-center justify-between gap-3 border px-4 py-3 text-left text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121316] disabled:cursor-default ${buttonStyle}`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono-archival text-xs font-semibold text-[#6E737B]">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span>{option}</span>
                        </span>

                        {isAnswered && isRightOption && (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#1F5E3B]"
                            aria-hidden="true"
                          />
                        )}
                        {isAnswered && isPicked && !isRightOption && (
                          <XCircle
                            className="h-4 w-4 shrink-0 text-[#D9381E]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Instant Feedback Box */}
                {isAnswered && (
                  <div
                    role="status"
                    className={`mt-4 border p-4 ${
                      isCorrect
                        ? 'border-[#1F5E3B]/40 bg-[#E3EFE8]'
                        : 'border-[#D9381E]/40 bg-[#F7E3DF]'
                    }`}
                  >
                    <p
                      className={`font-mono-archival flex items-center gap-2 text-xs font-semibold uppercase ${
                        isCorrect ? 'text-[#1F5E3B]' : 'text-[#D9381E]'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Poprawna odpowiedź</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Błędna odpowiedź</span>
                        </>
                      )}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#121316]/90">
                      {q.explanation}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Final Score & Historical Rank Card */}
        {isCompleted && (
          <div
            role="region"
            aria-label="Wynik końcowy testu historycznego"
            className="mt-10 border-2 border-[#121316] bg-[#121316] p-6 text-[#F2EFE9] sm:p-8"
          >
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <div className="font-mono-archival flex items-center gap-2 text-xs tracking-wider text-[#F0644E] uppercase">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>Certyfikat archiwalny · Wynik testu</span>
                </div>
                <h3 className="font-serif-editorial mt-2 text-2xl font-bold text-[#F2EFE9] sm:text-3xl">
                  Przyznany stopień: {summary.rank}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#F2EFE9]/80 sm:text-base">
                  {summary.rankDescription}
                </p>
              </div>

              <div className="shrink-0 border border-[#F2EFE9]/20 bg-[#1A1C21] px-6 py-4 text-center">
                <p className="font-mono-archival text-xs text-[#6E737B] uppercase">
                  Wynik
                </p>
                <p className="font-mono-archival mt-1 text-3xl font-bold text-[#F2EFE9] tabular-nums">
                  {summary.score} / {summary.total}
                </p>
                <p className="font-mono-archival mt-0.5 text-xs text-[#F0644E] tabular-nums">
                  {summary.percentage}%
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F2EFE9]/15 pt-5">
              <p className="font-mono-archival text-xs text-[#6E737B]">
                Skala ocen: 0–1 Obywatel · 2–3 Dysydent · 4–5 Historyk Zimnej Wojny
              </p>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-11 items-center gap-2 border border-[#F2EFE9] bg-[#F2EFE9] px-5 py-2.5 text-xs font-semibold text-[#121316] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EAE5DC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EFE9]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Rozwiąż test ponownie</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
