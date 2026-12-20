import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Flag,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  MCQ_BANK,
  SUBJECTIVE_BANK,
  TEST_DEFINITIONS,
} from '../data/testsData';
import { SUBJECTS } from '../data/subjectsData';
import {
  SubjectId,
  TestAttempt,
  TestCategory,
  TestDefinition,
} from '../types/study';

interface OnlineTestsViewProps {
  initialSubjectId?: SubjectId | 'all';
  autoStartTestId?: string | null;
  testAttempts: TestAttempt[];
  onClearAutoStart: () => void;
  onSaveAttempt: (attempt: TestAttempt) => void;
}

const TEST_CATEGORY_TABS: { id: TestCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Tests' },
  { id: 'daily', label: 'Daily Live' },
  { id: 'chapter', label: 'Chapter Wise' },
  { id: 'objective', label: 'Objective MCQ' },
  { id: 'subjective', label: 'Subjective' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'full', label: 'Full Syllabus' },
];

function formatTimer(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const OnlineTestsView: React.FC<OnlineTestsViewProps> = ({
  initialSubjectId = 'all',
  autoStartTestId = null,
  testAttempts,
  onClearAutoStart,
  onSaveAttempt,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<TestCategory | 'all'>('all');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>(initialSubjectId);

  // Active exam runner state
  const [activeTest, setActiveTest] = useState<TestDefinition | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [markedIds, setMarkedIds] = useState<string[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startedAtSec, setStartedAtSec] = useState(0);
  const [resultAttempt, setResultAttempt] = useState<TestAttempt | null>(null);
  const [revealedSubjectiveIds, setRevealedSubjectiveIds] = useState<string[]>([]);

  const startTest = (test: TestDefinition) => {
    setActiveTest(test);
    setCurrentIdx(0);
    setAnswers({});
    setMarkedIds([]);
    setResultAttempt(null);
    setRevealedSubjectiveIds([]);
    const totalSec = test.durationMinutes * 60;
    setSecondsLeft(totalSec);
    setStartedAtSec(totalSec);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    setSubjectFilter(initialSubjectId);
  }, [initialSubjectId]);

  useEffect(() => {
    if (!autoStartTestId) return;
    const found = TEST_DEFINITIONS.find((t) => t.id === autoStartTestId);
    if (found) {
      startTest(found);
    }
    onClearAutoStart();
  }, [autoStartTestId, onClearAutoStart]);

  const activeQuestions = useMemo(() => {
    if (!activeTest) return [];
    return activeTest.questionIds
      .map((id) => MCQ_BANK.find((q) => q.id === id))
      .filter((q): q is NonNullable<typeof q> => Boolean(q));
  }, [activeTest]);

  const activeSubjectiveItems = useMemo(() => {
    if (!activeTest || !activeTest.subjectiveIds) return [];
    return activeTest.subjectiveIds
      .map((id) => SUBJECTIVE_BANK.find((q) => q.id === id))
      .filter((q): q is NonNullable<typeof q> => Boolean(q));
  }, [activeTest]);

  const submitObjectiveTest = () => {
    if (!activeTest) return;
    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;

    for (const q of activeQuestions) {
      const picked = answers[q.id];
      if (picked === undefined) {
        unansweredCount++;
      } else if (picked === q.correctIndex) {
        correctCount++;
      } else {
        wrongCount++;
      }
    }

    const totalQuestions = activeQuestions.length || 1;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    const nowLabel = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
    });
    const timeStr = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const attempt: TestAttempt = {
      id: `attempt-${Date.now()}`,
      testId: activeTest.id,
      testTitle: activeTest.title,
      categoryLabel: activeTest.categoryLabel,
      subjectId: activeTest.subjectId,
      submittedAt: `${nowLabel} · ${timeStr}`,
      correctCount,
      wrongCount,
      unansweredCount,
      totalQuestions,
      percentage,
      timeTakenSec: Math.max(1, startedAtSec - secondsLeft),
      answers: { ...answers },
    };

    onSaveAttempt(attempt);
    setResultAttempt(attempt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!activeTest || resultAttempt || activeTest.category === 'subjective') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeTest, resultAttempt]);

  useEffect(() => {
    if (
      activeTest &&
      !resultAttempt &&
      activeTest.category !== 'subjective' &&
      secondsLeft === 0 &&
      startedAtSec > 0
    ) {
      submitObjectiveTest();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  const filteredTests = useMemo(() => {
    return TEST_DEFINITIONS.filter((t) => {
      const catOk = categoryFilter === 'all' || t.category === categoryFilter;
      const subOk =
        subjectFilter === 'all' ||
        t.subjectId === 'all' ||
        t.subjectId === subjectFilter;
      return catOk && subOk;
    });
  }, [categoryFilter, subjectFilter]);

  // VIEW 1: Subjective Practice Test Mode
  if (activeTest && activeTest.category === 'subjective') {
    return (
      <div className="space-y-8 pt-6">
        <button
          type="button"
          onClick={() => setActiveTest(null)}
          className="text-sm font-medium text-[#475569] hover:text-[#0F172A] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Tests
        </button>

        <div className="space-y-2 border-b border-[#E2E8F0] pb-6">
          <p className="text-xs font-medium text-[#B07D18]">
            Subjective Practice Test · Self Evaluation
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
            {activeTest.title}
          </h1>
          <p className="text-sm text-[#475569]">
            पहले उत्तर अपनी कॉपी में लिखें, फिर “Show Model Answer” पर क्लिक करके मुख्य बिंदुओं का मिलान करें।
          </p>
        </div>

        <div className="space-y-5">
          {activeSubjectiveItems.map((item, idx) => {
            const sub = SUBJECTS.find((s) => s.id === item.subjectId);
            const revealed = revealedSubjectiveIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                  <span>
                    Q{idx + 1} <span aria-hidden="true">·</span> {sub?.nameHi}{' '}
                    <span aria-hidden="true">·</span> {item.yearTag}
                  </span>
                  <span className="font-mono font-semibold text-[#B07D18] tabular-nums">
                    {item.marks} Marks
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-[#0F172A] leading-relaxed">
                  {item.question}
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setRevealedSubjectiveIds((prev) =>
                      prev.includes(item.id)
                        ? prev.filter((id) => id !== item.id)
                        : [...prev, item.id]
                    )
                  }
                  className="px-4 py-2 text-xs font-semibold text-[#1E2952] bg-[#EEF1F8] rounded-lg hover:bg-[#E2E8F5] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {revealed ? 'Hide Model Answer' : 'Show Model Answer'}
                </button>

                {revealed && (
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-5 space-y-3">
                    <p className="text-sm text-[#1E293B] whitespace-pre-line leading-relaxed">
                      {item.answer}
                    </p>
                    <p className="text-xs text-[#475569] pt-2 border-t border-[#E2E8F0]">
                      <span className="font-semibold text-[#0F172A]">Key Scoring Terms:</span>{' '}
                      {item.keyTerms.join(' · ')}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // VIEW 2: Instant Test Result & Answer Key Review
  if (activeTest && resultAttempt) {
    return (
      <div className="space-y-8 pt-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              setActiveTest(null);
              setResultAttempt(null);
            }}
            className="text-sm font-medium text-[#475569] hover:text-[#0F172A] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            All Tests
          </button>
          <button
            type="button"
            onClick={() => startTest(activeTest)}
            className="px-4 py-2 text-xs font-semibold text-[#1E2952] bg-[#EEF1F8] rounded-lg hover:bg-[#E2E8F5] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Retake Test
          </button>
        </div>

        {/* Result Summary */}
        <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#059669]">
              तुरंत परिणाम (Instant Result) · {resultAttempt.categoryLabel}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
              {resultAttempt.testTitle}
            </h1>
            <p className="text-sm text-[#475569]">
              {resultAttempt.percentage >= 80
                ? 'उत्कृष्ट प्रदर्शन! आप बिहार बोर्ड परीक्षा में शीर्ष अंकों की दिशा में हैं।'
                : resultAttempt.percentage >= 50
                ? 'अच्छा प्रयास! नीचे दिए गए गलत प्रश्नों की व्याख्या एक बार ध्यान से दोहराएँ।'
                : 'अभ्यास जारी रखें! नीचे सही उत्तर पढ़कर पुनः टेस्ट दें।'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-[#E2E8F0]">
            <div>
              <p className="text-xs text-[#64748B]">Final Score</p>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#1E2952] tabular-nums">
                {resultAttempt.percentage}%
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Correct</p>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#059669] tabular-nums">
                {resultAttempt.correctCount}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Wrong</p>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#DC2626] tabular-nums">
                {resultAttempt.wrongCount}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Time Taken</p>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#0F172A] tabular-nums">
                {formatTimer(resultAttempt.timeTakenSec)}
              </p>
            </div>
          </div>
        </section>

        {/* Detailed Answer Key */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
            सही उत्तर एवं व्याख्या (Answer Key)
          </h2>
          <div className="space-y-4">
            {activeQuestions.map((q, idx) => {
              const userChoice = resultAttempt.answers[q.id];
              const isCorrect = userChoice === q.correctIndex;
              const isSkipped = userChoice === undefined;

              return (
                <div
                  key={q.id}
                  className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 space-y-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-[#64748B]">
                        Question {idx + 1}
                        {q.yearTag ? ` · ${q.yearTag}` : ''}
                      </p>
                      <h3 className="text-base font-semibold text-[#0F172A] leading-relaxed">
                        {q.question}
                      </h3>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                        isCorrect
                          ? 'text-[#059669]'
                          : isSkipped
                          ? 'text-[#64748B]'
                          : 'text-[#DC2626]'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" /> Correct
                        </>
                      ) : isSkipped ? (
                        'Skipped'
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" /> Wrong
                        </>
                      )}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isRightOpt = optIdx === q.correctIndex;
                      const isUserWrong = userChoice === optIdx && !isRightOpt;
                      return (
                        <div
                          key={optIdx}
                          className={`px-3.5 py-2.5 text-sm rounded-lg border flex items-center justify-between gap-2 ${
                            isRightOpt
                              ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46] font-medium'
                              : isUserWrong
                              ? 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                              : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569]'
                          }`}
                        >
                          <span>
                            {String.fromCharCode(65 + optIdx)}. {opt}
                          </span>
                          {isRightOpt && <span className="text-[11px] font-semibold">सही उत्तर</span>}
                          {isUserWrong && <span className="text-[11px] font-semibold">आपका चयन</span>}
                        </div>
                      );
                    })}
                  </div>

                  <p className="text-xs sm:text-sm text-[#334155] bg-[#F8FAFC] rounded-lg px-4 py-3 border border-[#E2E8F0] leading-relaxed">
                    <span className="font-semibold text-[#1E2952]">व्याख्या:</span> {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // VIEW 3: Active Objective Exam Runner
  if (activeTest && activeQuestions.length > 0) {
    const q = activeQuestions[currentIdx];
    const selectedOption = answers[q.id];
    const isMarked = markedIds.includes(q.id);
    const answeredCount = Object.keys(answers).length;

    return (
      <div className="space-y-6 pt-6">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#64748B]">{activeTest.categoryLabel}</p>
            <h1 className="font-display text-lg sm:text-xl font-semibold text-[#0F172A] truncate">
              {activeTest.title}
            </h1>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <span
              className={`font-mono text-sm font-semibold tabular-nums inline-flex items-center gap-1.5 ${
                secondsLeft < 60 ? 'text-[#DC2626]' : 'text-[#1E2952]'
              }`}
            >
              <Clock className="w-4 h-4" />
              {formatTimer(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={submitObjectiveTest}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#1E2952] rounded-lg hover:bg-[#161F3E] cursor-pointer"
            >
              Submit Test
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Question Card */}
          <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-4 text-xs text-[#64748B]">
              <span className="font-mono tabular-nums">
                Question {currentIdx + 1} of {activeQuestions.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setMarkedIds((prev) =>
                    prev.includes(q.id)
                      ? prev.filter((id) => id !== q.id)
                      : [...prev, q.id]
                  )
                }
                className={`inline-flex items-center gap-1 font-medium cursor-pointer ${
                  isMarked ? 'text-[#B07D18]' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {isMarked ? 'Marked for Review' : 'Mark for Review'}
              </button>
            </div>

            <div className="space-y-2">
              {q.yearTag && (
                <p className="text-xs text-[#B07D18] font-medium">{q.yearTag}</p>
              )}
              <h2 className="text-lg sm:text-xl font-semibold text-[#0F172A] leading-relaxed">
                {q.question}
              </h2>
            </div>

            <div className="space-y-3">
              {q.options.map((opt, optIdx) => {
                const picked = selectedOption === optIdx;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [q.id]: optIdx,
                      }))
                    }
                    className={`w-full text-left px-4 py-3.5 rounded-lg border text-sm sm:text-[15px] transition-colors flex items-center gap-3 cursor-pointer ${
                      picked
                        ? 'bg-[#EEF1F8] border-[#1E2952] text-[#1E2952] font-semibold'
                        : 'bg-white border-[#E2E8F0] text-[#0F172A] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-md font-mono text-xs font-semibold flex items-center justify-center shrink-0 ${
                        picked
                          ? 'bg-[#1E2952] text-white'
                          : 'bg-[#F1F5F9] text-[#475569]'
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2 text-xs font-medium text-[#475569] border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Previous
              </button>

              {currentIdx < activeQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1E2952] rounded-lg hover:bg-[#161F3E] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  Next Question
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={submitObjectiveTest}
                  className="px-5 py-2 text-xs font-semibold text-white bg-[#059669] rounded-lg hover:bg-[#047857] cursor-pointer"
                >
                  Finish & See Result
                </button>
              )}
            </div>
          </div>

          {/* Question Palette */}
          <aside className="lg:col-span-4 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#0F172A]">Question Palette</h3>
              <span className="text-xs text-[#64748B] tabular-nums">
                {answeredCount}/{activeQuestions.length} Answered
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {activeQuestions.map((item, idx) => {
                const isAns = answers[item.id] !== undefined;
                const isMark = markedIds.includes(item.id);
                const isCurr = idx === currentIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-10 rounded-md font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer border ${
                      isCurr
                        ? 'border-[#1E2952] bg-[#1E2952] text-white'
                        : isMark
                        ? 'border-[#E9D49B] bg-[#FAF4E6] text-[#B07D18]'
                        : isAns
                        ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#059669]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#F1F5F9] space-y-1.5 text-xs text-[#64748B]">
              <p>हरे रंग = उत्तर दिया गया · सुनहरा = समीक्षा हेतु चिह्नित</p>
              <button
                type="button"
                onClick={() => setActiveTest(null)}
                className="text-xs text-[#DC2626] hover:underline pt-1 cursor-pointer"
              >
                Exit Test without saving
              </button>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // VIEW 4: Main Online Tests Catalog
  return (
    <div className="space-y-8 pt-6">
      <div className="space-y-2">
        <p className="text-xs font-medium text-[#B07D18]">Daily · Weekly · Monthly · Full Syllabus</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F172A]">
          Online Test & Exam Center
        </h1>
        <p className="text-sm sm:text-base text-[#475569] max-w-2xl">
          Daily Live Test, Chapter Wise Test, Objective MCQ, Subjective Practice एवं Full Syllabus Test — तुरंत रिजल्ट और सही व्याख्या सहित।
        </p>
      </div>

      {/* Category & Subject Filters */}
      <div className="space-y-3">
        <div className="flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg overflow-x-auto no-scrollbar w-fit max-w-full">
          {TEST_CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategoryFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                categoryFilter === tab.id
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setSubjectFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
              subjectFilter === 'all'
                ? 'bg-[#1E2952] text-white'
                : 'bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            All Subjects
          </button>
          {SUBJECTS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSubjectFilter(s.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                subjectFilter === s.id
                  ? 'bg-[#1E2952] text-white'
                  : 'bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {s.nameHi}
            </button>
          ))}
        </div>
      </div>

      {/* Test Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredTests.map((test) => {
          const prevAttempts = testAttempts.filter((a) => a.testId === test.id);
          const bestPct =
            prevAttempts.length > 0
              ? Math.max(...prevAttempts.map((a) => a.percentage))
              : null;

          return (
            <article
              key={test.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2">
                <p className="text-xs text-[#64748B]">
                  {test.categoryLabel} <span aria-hidden="true">·</span> {test.difficulty}{' '}
                  <span aria-hidden="true">·</span> {test.scheduleText}
                </p>
                <h2 className="font-display text-xl font-semibold text-[#0F172A] leading-snug">
                  {test.title}
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed">{test.subtitle}</p>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#F1F5F9]">
                <div className="text-xs text-[#475569] tabular-nums">
                  <span>
                    {test.category === 'subjective'
                      ? `${test.subjectiveIds?.length || 0} Written Qs`
                      : `${test.questionIds.length} MCQ`}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span>{test.durationMinutes} min</span>
                  {bestPct !== null && (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span className="font-semibold text-[#059669]">Best {bestPct}%</span>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => startTest(test)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1E2952] rounded-lg hover:bg-[#161F3E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {test.category === 'subjective' ? 'Open Practice' : 'Start Test'}
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Attempt History Table */}
      <section className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
            Test Result History
          </h2>
          <span className="text-xs text-[#64748B] tabular-nums">
            {testAttempts.length} Attempts Saved
          </span>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-x-auto">
          {testAttempts.length === 0 ? (
            <div className="p-6 text-sm text-[#64748B]">
              अभी तक कोई टेस्ट सबमिट नहीं हुआ है। ऊपर किसी भी टेस्ट को चुनकर शुरुआत करें।
            </div>
          ) : (
            <table className="w-full text-left text-sm min-w-[600px]">
              <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-medium text-[#64748B]">
                <tr>
                  <th className="py-3.5 px-5">Test Name</th>
                  <th className="py-3.5 px-4">Type</th>
                  <th className="py-3.5 px-4">Submitted</th>
                  <th className="py-3.5 px-4">Correct</th>
                  <th className="py-3.5 px-5 text-right">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {testAttempts.map((a) => (
                  <tr key={a.id} className="hover:bg-[#F8FAFC]/60">
                    <td className="py-3.5 px-5 font-medium text-[#0F172A]">{a.testTitle}</td>
                    <td className="py-3.5 px-4 text-[#475569]">{a.categoryLabel}</td>
                    <td className="py-3.5 px-4 text-[#64748B] tabular-nums">{a.submittedAt}</td>
                    <td className="py-3.5 px-4 text-[#0F172A] font-mono tabular-nums">
                      {a.correctCount}/{a.totalQuestions}
                    </td>
                    <td
                      className={`py-3.5 px-5 text-right font-mono font-semibold tabular-nums ${
                        a.percentage >= 70
                          ? 'text-[#059669]'
                          : a.percentage >= 40
                          ? 'text-[#B07D18]'
                          : 'text-[#DC2626]'
                      }`}
                    >
                      {a.percentage}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
};
