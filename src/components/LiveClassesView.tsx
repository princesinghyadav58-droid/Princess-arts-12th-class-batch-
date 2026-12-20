import React, { useState } from 'react';
import { Bell, BellRing, CheckCircle2, Radio, Send } from 'lucide-react';
import { LIVE_SESSIONS } from '../data/liveData';
import { SUBJECTS } from '../data/subjectsData';
import { DoubtEntry, LiveCategory, SubjectId } from '../types/study';
import { ResilientImage } from './ResilientImage';

interface LiveClassesViewProps {
  studentName: string;
  reminderSessionIds: string[];
  doubts: DoubtEntry[];
  onToggleReminder: (sessionId: string) => void;
  onAddDoubt: (payload: {
    studentName: string;
    subjectId: SubjectId;
    chapterLabel: string;
    question: string;
  }) => void;
}

const LIVE_FILTERS: { id: LiveCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Sessions' },
  { id: 'qa', label: 'Live Q&A' },
  { id: 'doubt', label: 'Doubt Clearing' },
  { id: 'special', label: 'Special Classes' },
  { id: 'regular', label: 'Regular Live' },
];

export const LiveClassesView: React.FC<LiveClassesViewProps> = ({
  studentName,
  reminderSessionIds,
  doubts,
  onToggleReminder,
  onAddDoubt,
}) => {
  const [filter, setFilter] = useState<LiveCategory | 'all'>('all');
  const [joinedId, setJoinedId] = useState<string | null>(null);
  const [subjectId, setSubjectId] = useState<SubjectId>('history');
  const [chapterLabel, setChapterLabel] = useState('');
  const [questionText, setQuestionText] = useState('');
  const [submittedBanner, setSubmittedBanner] = useState(false);

  const sessions = LIVE_SESSIONS.filter(
    (s) => filter === 'all' || s.category === filter
  );
  const joinedSession = LIVE_SESSIONS.find((s) => s.id === joinedId) || null;

  const handleDoubtSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;
    onAddDoubt({
      studentName,
      subjectId,
      chapterLabel,
      question: questionText,
    });
    setChapterLabel('');
    setQuestionText('');
    setSubmittedBanner(true);
    window.setTimeout(() => setSubmittedBanner(false), 3500);
  };

  return (
    <div className="space-y-10 pt-6">
      <div className="space-y-2">
        <p className="text-xs font-medium text-[#B07D18]">Daily Live Schedule</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F172A]">
          Live Classes & Doubt Clearing
        </h1>
        <p className="text-sm sm:text-base text-[#475569] max-w-2xl">
          सभी विषयों की लाइव कक्षाएँ, संदेह निवारण सत्र (Doubt Clearing), Live Q&A एवं विशेष बोर्ड परीक्षा कक्षाएँ।
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg overflow-x-auto no-scrollbar w-fit max-w-full">
        {LIVE_FILTERS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              filter === tab.id
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Active Joined Live Room */}
      {joinedSession && (
        <section className="bg-[#0F172A] text-white rounded-xl border border-[#1E293B] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative min-h-[240px]">
              <ResilientImage
                src={joinedSession.image}
                alt={joinedSession.title}
                fallbackTitle={joinedSession.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/40 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FCA5A5]">
                  <Radio className="w-3.5 h-3.5" />
                  <span>LIVE SESSION ACTIVE · {joinedSession.attendeesText}</span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-semibold">
                  {joinedSession.title}
                </h2>
                <p className="text-xs text-[#CBD5E1]">{joinedSession.teacher}</p>
              </div>
            </div>
            <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#F5DC9B]">Today’s Class Agenda</p>
                  <button
                    type="button"
                    onClick={() => setJoinedId(null)}
                    className="text-xs text-[#CBD5E1] hover:text-white underline cursor-pointer"
                  >
                    Leave Room
                  </button>
                </div>
                <ul className="space-y-2.5 text-sm text-[#E2E8F0]">
                  {joinedSession.agenda.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#C9972C] pt-0.5 tabular-nums">
                        0{i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-[#94A3B8]">
                अपना प्रश्न पूछने के लिए नीचे “Ask a Doubt” फ़ॉर्म का उपयोग करें।
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Sessions Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sessions.map((session) => {
          const subject = SUBJECTS.find((s) => s.id === session.subjectId);
          const hasReminder = reminderSessionIds.includes(session.id);
          const isLive = session.status === 'live';

          return (
            <article
              key={session.id}
              className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden flex flex-col"
            >
              <div className="relative h-44 bg-[#1E2952]">
                <ResilientImage
                  src={session.image}
                  alt={session.title}
                  fallbackTitle={session.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                  <span className="font-medium">
                    {subject?.nameHi} <span aria-hidden="true">·</span> {session.categoryLabel}
                  </span>
                  {isLive ? (
                    <span className="font-semibold text-[#FCA5A5] inline-flex items-center gap-1">
                      <Radio className="w-3.5 h-3.5" />
                      LIVE
                    </span>
                  ) : (
                    <span className="text-white/90">{session.dateLabel}</span>
                  )}
                </div>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <p className="text-xs text-[#64748B]">
                    {session.teacher} <span aria-hidden="true">·</span> {session.timeLabel}{' '}
                    <span aria-hidden="true">·</span> {session.attendeesText}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#0F172A] leading-snug">
                    {session.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {session.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-[#F1F5F9]">
                  {isLive ? (
                    <button
                      type="button"
                      onClick={() => setJoinedId(session.id)}
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#1E2952] rounded-lg hover:bg-[#161F3E] transition-colors cursor-pointer"
                    >
                      Join Live Class
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onToggleReminder(session.id)}
                      className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                        hasReminder
                          ? 'bg-[#FAF4E6] text-[#B07D18] border border-[#E9D49B]'
                          : 'bg-[#1E2952] text-white hover:bg-[#161F3E]'
                      }`}
                    >
                      {hasReminder ? (
                        <>
                          <BellRing className="w-3.5 h-3.5" />
                          Reminder Set
                        </>
                      ) : (
                        <>
                          <Bell className="w-3.5 h-3.5" />
                          Set Reminder
                        </>
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setJoinedId(session.id)}
                    className="text-xs font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer"
                  >
                    View Agenda
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Ask a Doubt + Recent Q&A Board */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
        <div className="lg:col-span-5">
          <form
            onSubmit={handleDoubtSubmit}
            className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4"
          >
            <div className="space-y-1">
              <h2 className="font-display text-xl font-semibold text-[#0F172A]">
                Ask a Doubt (प्रश्न पूछें)
              </h2>
              <p className="text-xs text-[#475569]">
                किसी भी अध्याय या प्रश्न में संदेह हो तो यहाँ लिखें।
              </p>
            </div>

            <div>
              <label htmlFor="doubt-subject" className="block text-xs font-medium text-[#475569] mb-1.5">
                विषय (Subject)
              </label>
              <select
                id="doubt-subject"
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value as SubjectId)}
                className="w-full px-3.5 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-[#F8FAFC] text-[#0F172A]"
              >
                {SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nameHi} ({s.nameEn})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="doubt-chapter" className="block text-xs font-medium text-[#475569] mb-1.5">
                अध्याय का नाम (Chapter)
              </label>
              <input
                id="doubt-chapter"
                type="text"
                value={chapterLabel}
                onChange={(e) => setChapterLabel(e.target.value)}
                placeholder="जैसे: Chapter 2 · उसने कहा था"
                className="w-full px-3.5 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-[#F8FAFC] text-[#0F172A]"
              />
            </div>

            <div>
              <label htmlFor="doubt-question" className="block text-xs font-medium text-[#475569] mb-1.5">
                आपका प्रश्न (Your Doubt)
              </label>
              <textarea
                id="doubt-question"
                rows={4}
                required
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                placeholder="अपना प्रश्न हिंदी या अंग्रेजी में स्पष्ट लिखें..."
                className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-lg bg-[#F8FAFC] text-[#0F172A] resize-none"
              />
            </div>

            {submittedBanner && (
              <div className="flex items-center gap-2 text-xs font-medium text-[#059669]">
                <CheckCircle2 className="w-4 h-4" />
                आपका प्रश्न सफलतापूर्वक सहेज लिया गया है।
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#1E2952] rounded-lg hover:bg-[#161F3E] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Submit Doubt
            </button>
          </form>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-[#0F172A]">
              Live Q&A & Doubt Board
            </h2>
            <span className="text-xs text-[#64748B] tabular-nums">
              {doubts.length} Questions
            </span>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0]">
            {doubts.map((d) => {
              const s = SUBJECTS.find((item) => item.id === d.subjectId);
              return (
                <div key={d.id} className="p-5 sm:p-6 space-y-3">
                  <p className="text-xs text-[#64748B]">
                    {d.studentName} <span aria-hidden="true">·</span> {s?.nameHi}{' '}
                    <span aria-hidden="true">·</span> {d.chapterLabel}{' '}
                    <span aria-hidden="true">·</span> {d.createdAt}
                  </p>
                  <p className="text-sm sm:text-[15px] font-semibold text-[#0F172A] leading-relaxed">
                    {d.question}
                  </p>
                  {d.reply ? (
                    <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 space-y-1">
                      <p className="text-xs font-semibold text-[#1E2952]">
                        {d.reply.teacher} <span className="font-normal text-[#64748B]">· {d.reply.repliedAt}</span>
                      </p>
                      <p className="text-sm text-[#334155] leading-relaxed">
                        {d.reply.answer}
                      </p>
                    </div>
                  ) : (
                    <p className="text-xs text-[#B07D18] font-medium">
                      शिक्षक के उत्तर की प्रतीक्षा में — आगामी लाइव Doubt Class में शामिल किया जाएगा।
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
