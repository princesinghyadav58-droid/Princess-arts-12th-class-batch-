import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  Search,
  XCircle,
} from 'lucide-react';
import { STUDY_NOTES, SUBJECTS } from '../data/subjectsData';
import { MCQ_BANK, SUBJECTIVE_BANK } from '../data/testsData';
import { SubjectId } from '../types/study';

interface StudyMaterialViewProps {
  initialSubjectId?: SubjectId | 'all';
  bookmarkedNoteIds: string[];
  onToggleBookmark: (noteId: string) => void;
}

type MaterialTab = 'notes' | 'objectives' | 'subjective' | 'model-pyq' | 'saved';

export const StudyMaterialView: React.FC<StudyMaterialViewProps> = ({
  initialSubjectId = 'all',
  bookmarkedNoteIds,
  onToggleBookmark,
}) => {
  const [activeTab, setActiveTab] = useState<MaterialTab>('notes');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>(initialSubjectId);
  const [query, setQuery] = useState('');
  const [selectedNoteId, setSelectedNoteId] = useState<string>(STUDY_NOTES[0].id);
  const [quickAnswers, setQuickAnswers] = useState<Record<string, number>>({});
  const [revealedSubIds, setRevealedSubIds] = useState<string[]>([]);

  useEffect(() => {
    setSubjectFilter(initialSubjectId);
  }, [initialSubjectId]);

  const lowerQ = query.trim().toLowerCase();

  const filteredNotes = useMemo(() => {
    return STUDY_NOTES.filter((note) => {
      const subOk = subjectFilter === 'all' || note.subjectId === subjectFilter;
      const tabOk =
        activeTab === 'saved'
          ? bookmarkedNoteIds.includes(note.id)
          : activeTab === 'model-pyq'
          ? note.type === 'model-paper' || note.type === 'pyq'
          : true;
      const qOk =
        !lowerQ ||
        note.title.toLowerCase().includes(lowerQ) ||
        note.summary.toLowerCase().includes(lowerQ);
      return subOk && tabOk && qOk;
    });
  }, [subjectFilter, activeTab, bookmarkedNoteIds, lowerQ]);

  const activeNote =
    filteredNotes.find((n) => n.id === selectedNoteId) ||
    filteredNotes[0] ||
    null;

  const filteredMcqs = useMemo(() => {
    return MCQ_BANK.filter((q) => {
      const subOk = subjectFilter === 'all' || q.subjectId === subjectFilter;
      const qOk = !lowerQ || q.question.toLowerCase().includes(lowerQ);
      return subOk && qOk;
    });
  }, [subjectFilter, lowerQ]);

  const filteredSubjective = useMemo(() => {
    return SUBJECTIVE_BANK.filter((s) => {
      const subOk = subjectFilter === 'all' || s.subjectId === subjectFilter;
      const qOk = !lowerQ || s.question.toLowerCase().includes(lowerQ);
      return subOk && qOk;
    });
  }, [subjectFilter, lowerQ]);

  return (
    <div className="space-y-8 pt-6">
      <div className="space-y-2">
        <p className="text-xs font-medium text-[#B07D18]">Notes · Objective · Subjective · PYQ</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F172A]">
          Study Material & Model Papers
        </h1>
        <p className="text-sm sm:text-base text-[#475569] max-w-2xl">
          Chapter Wise Notes, महत्वपूर्ण प्रश्न एवं उत्तर, 4-Option Objective MCQ, Subjective मॉडल उत्तर एवं बिहार बोर्ड PYQ संकलन।
        </p>
      </div>

      {/* Controls: Tab Switch + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg overflow-x-auto no-scrollbar w-fit max-w-full">
          {(
            [
              { id: 'notes', label: 'Chapter Notes' },
              { id: 'objectives', label: 'Objective MCQs' },
              { id: 'subjective', label: 'Subjective Q&A' },
              { id: 'model-pyq', label: 'Model & PYQ' },
              { id: 'saved', label: `Saved (${bookmarkedNoteIds.length})` },
            ] as { id: MaterialTab; label: string }[]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === t.id
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="अध्याय या प्रश्न खोजें..."
            aria-label="Search study material"
            className="w-full pl-9 pr-3.5 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A]"
          />
        </div>
      </div>

      {/* Subject Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => setSubjectFilter('all')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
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
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
              subjectFilter === s.id
                ? 'bg-[#1E2952] text-white'
                : 'bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {s.nameHi}
          </button>
        ))}
      </div>

      {/* TAB: Notes / Model & PYQ / Saved */}
      {(activeTab === 'notes' || activeTab === 'model-pyq' || activeTab === 'saved') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0]">
            {filteredNotes.length === 0 ? (
              <div className="p-6 text-sm text-[#64748B]">
                {activeTab === 'saved'
                  ? 'अभी कोई नोट बुकमार्क नहीं किया गया है। किसी भी नोट पर “Save Note” बटन दबाएँ।'
                  : 'इस फ़िल्टर के लिए कोई अध्ययन सामग्री नहीं मिली।'}
              </div>
            ) : (
              filteredNotes.map((note) => {
                const sub = SUBJECTS.find((s) => s.id === note.subjectId);
                const selected = activeNote?.id === note.id;
                const saved = bookmarkedNoteIds.includes(note.id);
                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => setSelectedNoteId(note.id)}
                    className={`w-full text-left p-4 transition-colors cursor-pointer space-y-1 ${
                      selected ? 'bg-[#EEF1F8]' : 'hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs text-[#64748B]">
                      <span>
                        {sub?.nameHi} <span aria-hidden="true">·</span> {note.typeLabel}
                      </span>
                      {saved && <BookmarkCheck className="w-3.5 h-3.5 text-[#B07D18]" />}
                    </div>
                    <p
                      className={`text-sm leading-snug ${
                        selected
                          ? 'text-[#1E2952] font-semibold'
                          : 'text-[#0F172A] font-medium'
                      }`}
                    >
                      {note.title}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      {note.readTime} <span aria-hidden="true">·</span> {note.updatedLabel}
                    </p>
                  </button>
                );
              })
            )}
          </div>

          <article className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-6">
            {activeNote ? (
              <>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
                  <div className="space-y-2">
                    <p className="text-xs text-[#64748B]">
                      {SUBJECTS.find((s) => s.id === activeNote.subjectId)?.nameHi}{' '}
                      <span aria-hidden="true">·</span> {activeNote.typeLabel}{' '}
                      <span aria-hidden="true">·</span> {activeNote.updatedLabel}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A] leading-snug">
                      {activeNote.title}
                    </h2>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {activeNote.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(activeNote.id)}
                    className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                      bookmarkedNoteIds.includes(activeNote.id)
                        ? 'bg-[#FAF4E6] text-[#B07D18] border border-[#E9D49B]'
                        : 'bg-[#1E2952] text-white hover:bg-[#161F3E]'
                    }`}
                  >
                    {bookmarkedNoteIds.includes(activeNote.id) ? (
                      <>
                        <BookmarkCheck className="w-4 h-4" />
                        Saved
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-4 h-4" />
                        Save Note
                      </>
                    )}
                  </button>
                </div>

                {activeNote.quickFacts && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 px-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    {activeNote.quickFacts.map((fact, idx) => (
                      <div key={idx}>
                        <p className="text-xs text-[#64748B]">{fact.label}</p>
                        <p className="font-mono text-base font-semibold text-[#1E2952] tabular-nums mt-0.5">
                          {fact.value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-6">
                  {activeNote.sections.map((section, idx) => (
                    <section key={idx} className="space-y-3">
                      <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                        0{idx + 1}. {section.heading}
                      </h3>
                      <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                        {section.points.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5">
                            <span className="text-[#B07D18] font-bold mt-0.5">•</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-sm text-[#64748B]">
                देखने के लिए बाईं ओर से कोई अध्ययन सामग्री चुनें।
              </p>
            )}
          </article>
        </div>
      )}

      {/* TAB: Interactive 4-Option Objective MCQs */}
      {activeTab === 'objectives' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>किसी भी विकल्प पर क्लिक करें और तुरंत सही उत्तर व व्याख्या देखें</span>
            <span className="tabular-nums">{filteredMcqs.length} Questions</span>
          </div>
          {filteredMcqs.map((q, idx) => {
            const sub = SUBJECTS.find((s) => s.id === q.subjectId);
            const picked = quickAnswers[q.id];
            const answered = picked !== undefined;
            const correct = picked === q.correctIndex;

            return (
              <div
                key={q.id}
                className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-[#64748B]">
                      Q{idx + 1} <span aria-hidden="true">·</span> {sub?.nameHi}
                      {q.yearTag ? ` · ${q.yearTag}` : ''}
                    </p>
                    <h3 className="text-base font-semibold text-[#0F172A] leading-relaxed">
                      {q.question}
                    </h3>
                  </div>
                  {answered && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                        correct ? 'text-[#059669]' : 'text-[#DC2626]'
                      }`}
                    >
                      {correct ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" /> सही
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" /> गलत
                        </>
                      )}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const isRight = optIdx === q.correctIndex;
                    const isPickedWrong = picked === optIdx && !isRight;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() =>
                          setQuickAnswers((prev) => ({
                            ...prev,
                            [q.id]: optIdx,
                          }))
                        }
                        className={`text-left px-3.5 py-2.5 text-sm rounded-lg border transition-colors cursor-pointer ${
                          answered && isRight
                            ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46] font-semibold'
                            : isPickedWrong
                            ? 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                            : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A] hover:bg-[#EEF1F8]'
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}. {opt}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <p className="text-xs sm:text-sm text-[#334155] bg-[#F8FAFC] px-4 py-3 rounded-lg border border-[#E2E8F0] leading-relaxed">
                    <span className="font-semibold text-[#1E2952]">व्याख्या:</span> {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB: Subjective Questions with Answers */}
      {activeTab === 'subjective' && (
        <div className="space-y-4">
          {filteredSubjective.map((item, idx) => {
            const sub = SUBJECTS.find((s) => s.id === item.subjectId);
            const revealed = revealedSubIds.includes(item.id);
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
                    setRevealedSubIds((prev) =>
                      prev.includes(item.id)
                        ? prev.filter((id) => id !== item.id)
                        : [...prev, item.id]
                    )
                  }
                  className="px-4 py-2 text-xs font-semibold text-[#1E2952] bg-[#EEF1F8] rounded-lg hover:bg-[#E2E8F5] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {revealed ? 'Hide Answer' : 'View Model Answer'}
                </button>
                {revealed && (
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-5 space-y-3">
                    <p className="text-sm text-[#1E293B] whitespace-pre-line leading-relaxed">
                      {item.answer}
                    </p>
                    <p className="text-xs text-[#475569] pt-2 border-t border-[#E2E8F0]">
                      <span className="font-semibold text-[#0F172A]">प्रमुख बिंदु:</span>{' '}
                      {item.keyTerms.join(' · ')}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
