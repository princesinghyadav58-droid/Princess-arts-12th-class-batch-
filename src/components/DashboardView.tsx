import React, { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Play,
  Radio,
} from 'lucide-react';
import {
  NavTab,
  StudyStoreState,
  SubjectId,
} from '../types/study';
import {
  HERO_IMAGE,
  STUDY_NOTES,
  SUBJECTS,
  VIDEO_LESSONS,
} from '../data/subjectsData';
import { LIVE_SESSIONS } from '../data/liveData';
import { TEST_DEFINITIONS } from '../data/testsData';
import { ResilientImage } from './ResilientImage';

interface DashboardViewProps {
  store: StudyStoreState;
  onNavigate: (tab: NavTab) => void;
  onOpenSubject: (subjectId: SubjectId) => void;
  onOpenVideo: (videoId: string) => void;
  onStartTest: (testId: string) => void;
  onUpdateProfile: (name: string, targetPercent: number) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  store,
  onNavigate,
  onOpenSubject,
  onOpenVideo,
  onStartTest,
  onUpdateProfile,
}) => {
  const [editingGoal, setEditingGoal] = useState(false);
  const [nameDraft, setNameDraft] = useState(store.studentName);
  const [targetDraft, setTargetDraft] = useState(store.targetPercent);

  const avgScore =
    store.testAttempts.length > 0
      ? Math.round(
          store.testAttempts.reduce((sum, a) => sum + a.percentage, 0) /
            store.testAttempts.length
        )
      : 0;

  const liveNow = LIVE_SESSIONS.find((s) => s.status === 'live') || LIVE_SESSIONS[0];
  const dailyTest = TEST_DEFINITIONS.find((t) => t.id === 'test-daily-live') || TEST_DEFINITIONS[0];

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(nameDraft, targetDraft);
    setEditingGoal(false);
  };

  return (
    <div className="space-y-14">
      {/* 2-Column Split Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-6 sm:pt-8">
        <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4">
          <div className="space-y-5">
            <p className="text-xs sm:text-sm font-medium text-[#B07D18]">
              Bihar Board Class 12th Arts · Complete Study Batch
            </p>
            <h1 className="font-display text-[clamp(2.15rem,4vw,3.35rem)] font-semibold leading-[1.12] tracking-tight text-[#0F172A] text-balance">
              Princess Arts 12th Class Batch
            </h1>
            <p className="text-base sm:text-[17px] text-[#475569] leading-relaxed max-w-xl">
              बिहार बोर्ड कक्षा 12वीं कला संकाय के सभी 7 विषयों की Chapter Wise Video Classes,
              Online Test (तुरंत रिजल्ट सहित), Live Doubt Sessions एवं Model Papers — सब कुछ एक ही स्थान पर।
            </p>
            <p className="text-xs text-[#64748B]">
              Study Hard <span aria-hidden="true">·</span> Practice Daily{' '}
              <span aria-hidden="true">·</span> Achieve Success
            </p>
          </div>

          <div className="pt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onStartTest(dailyTest.id)}
              className="px-6 py-3 text-sm font-semibold text-white bg-[#1E2952] rounded-lg hover:bg-[#161F3E] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              Start Daily Live Test
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('videos')}
              className="px-4 py-3 text-sm font-medium text-[#1E2952] hover:underline underline-offset-4 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              Watch Video Classes
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-64 sm:h-80 lg:h-full min-h-[300px] rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#1E2952]">
            <ResilientImage
              src={HERO_IMAGE}
              alt="Princess Arts study desk with humanities books and sunlit sandstone window"
              fallbackTitle="Princess Arts 12th Class Batch"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white">
              <p className="text-xs text-white/80 mb-1">
                स्वागत है, {store.studentName} · लक्ष्य {store.targetPercent}% अंक
              </p>
              <div className="flex items-end justify-between gap-4">
                <p className="font-display text-lg sm:text-xl font-medium leading-snug">
                  7 विषय · 41 प्रमुख अध्याय · लाइव एवं रिकॉर्डेड क्लास
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setNameDraft(store.studentName);
                    setTargetDraft(store.targetPercent);
                    setEditingGoal(true);
                  }}
                  className="text-xs font-medium text-[#F5DC9B] hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Edit Goal
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inline Goal Editor */}
      {editingGoal && (
        <form
          onSubmit={handleSaveGoal}
          className="bg-white border border-[#E2E8F0] rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-end gap-4"
        >
          <div className="w-full sm:flex-1">
            <label htmlFor="student-name" className="block text-xs font-medium text-[#475569] mb-1.5">
              विद्यार्थी का नाम
            </label>
            <input
              id="student-name"
              type="text"
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              placeholder="अपना नाम लिखें"
              className="w-full px-3.5 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-[#F8FAFC] text-[#0F172A]"
            />
          </div>
          <div className="w-full sm:w-44">
            <label htmlFor="target-percent" className="block text-xs font-medium text-[#475569] mb-1.5">
              बोर्ड परीक्षा लक्ष्य (%)
            </label>
            <input
              id="target-percent"
              type="number"
              min={40}
              max={100}
              value={targetDraft}
              onChange={(e) => setTargetDraft(Number(e.target.value))}
              className="w-full px-3.5 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-[#F8FAFC] text-[#0F172A] tabular-nums"
            />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="submit"
              className="px-4 py-2 text-sm font-semibold text-white bg-[#1E2952] rounded-lg hover:bg-[#161F3E] cursor-pointer"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setEditingGoal(false)}
              className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Full-width 4-Column Study Progress Strip */}
      <section
        aria-label="Study progress summary"
        className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#E2E8F0] bg-white divide-y lg:divide-y-0 lg:divide-x divide-[#E2E8F0]"
      >
        <div className="p-5 sm:p-6">
          <p className="text-xs text-[#64748B]">Videos Completed</p>
          <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-semibold text-[#0F172A] tabular-nums">
            {store.completedVideoIds.length}
            <span className="text-base font-normal text-[#94A3B8]">
              /{VIDEO_LESSONS.length}
            </span>
          </p>
          <p className="mt-1 text-xs text-[#475569]">Chapter-wise lectures</p>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-xs text-[#64748B]">Online Tests Taken</p>
          <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-semibold text-[#0F172A] tabular-nums">
            {store.testAttempts.length}
          </p>
          <p className="mt-1 text-xs text-[#475569]">Daily, weekly & chapter sets</p>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-xs text-[#64748B]">Average Test Score</p>
          <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-semibold text-[#1E2952] tabular-nums">
            {avgScore}%
          </p>
          <p className="mt-1 text-xs text-[#475569]">Target {store.targetPercent}% board marks</p>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-xs text-[#64748B]">Bookmarked Notes</p>
          <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-semibold text-[#0F172A] tabular-nums">
            {store.bookmarkedNoteIds.length}
            <span className="text-base font-normal text-[#94A3B8]">
              /{STUDY_NOTES.length}
            </span>
          </p>
          <p className="mt-1 text-xs text-[#475569]">{store.streakDays}-day study streak</p>
        </div>
      </section>

      {/* All 7 Subjects Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
              सभी विषय (All 7 Subjects)
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              अपना विषय चुनें और अध्याय-वार वीडियो क्लास, नोट्स तथा ऑनलाइन टेस्ट शुरू करें।
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('subjects')}
            className="text-sm font-medium text-[#1E2952] hover:underline underline-offset-4 inline-flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
          >
            View Full Syllabus
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {SUBJECTS.map((subject, idx) => {
            const subjectVideos = VIDEO_LESSONS.filter((v) => v.subjectId === subject.id);
            const completedCount = subjectVideos.filter((v) =>
              store.completedVideoIds.includes(v.id)
            ).length;
            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onOpenSubject(subject.id)}
                className="group text-left bg-white border border-[#E2E8F0] rounded-xl p-5 hover:border-[#1E2952]/50 transition-colors flex flex-col justify-between min-h-[172px] cursor-pointer"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-[#64748B]">
                    <span className="font-mono tabular-nums">
                      0{idx + 1}. {subject.code}
                    </span>
                    <span className="tabular-nums">{subject.totalMarks} अंक</span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#0F172A] group-hover:text-[#1E2952] transition-colors">
                      {subject.nameHi}
                    </h3>
                    <p className="text-xs text-[#64748B] mt-0.5">{subject.nameEn}</p>
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
                    {subject.bookName}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#F1F5F9] flex items-center justify-between text-xs text-[#64748B]">
                  <span className="tabular-nums">{subject.chapters.length} Chapters</span>
                  <span className="tabular-nums text-[#1E2952] font-medium">
                    {completedCount}/{subjectVideos.length} Done
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Live Class & Daily Test Dual Spotlight */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl overflow-hidden flex flex-col">
          <div className="relative h-48 sm:h-56 overflow-hidden bg-[#1E2952]">
            <ResilientImage
              src={liveNow.image}
              alt={liveNow.title}
              fallbackTitle="Live Classroom"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/30 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3 text-white">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FCA5A5] mb-1">
                  <Radio className="w-3.5 h-3.5" />
                  <span>LIVE NOW · {liveNow.dateLabel}</span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-semibold leading-snug">
                  {liveNow.title}
                </h3>
              </div>
            </div>
          </div>
          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs text-[#64748B]">
                {liveNow.teacher} <span aria-hidden="true">·</span> {liveNow.categoryLabel}{' '}
                <span aria-hidden="true">·</span> {liveNow.attendeesText}
              </p>
              <p className="text-sm text-[#475569] leading-relaxed">
                {liveNow.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('live')}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#1E2952] rounded-lg hover:bg-[#161F3E] transition-colors cursor-pointer"
              >
                Join Live Class
              </button>
              <button
                type="button"
                onClick={() => onNavigate('live')}
                className="text-sm font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer"
              >
                View Schedule
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <p className="text-xs font-medium text-[#B07D18]">
              Online Test & Exam
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#0F172A] leading-snug">
              {dailyTest.title}
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              {dailyTest.subtitle}
            </p>
            <div className="py-3 border-y border-[#E2E8F0] grid grid-cols-3 gap-3 text-left">
              <div>
                <p className="text-xs text-[#64748B]">Questions</p>
                <p className="font-mono text-base font-semibold text-[#0F172A] tabular-nums">
                  {dailyTest.questionIds.length} MCQ
                </p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Time</p>
                <p className="font-mono text-base font-semibold text-[#0F172A] tabular-nums">
                  {dailyTest.durationMinutes} min
                </p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Result</p>
                <p className="text-base font-semibold text-[#059669]">Instant</p>
              </div>
            </div>
          </div>

          <div className="pt-6 space-y-2.5">
            <button
              type="button"
              onClick={() => onStartTest(dailyTest.id)}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#1E2952] rounded-lg hover:bg-[#161F3E] transition-colors cursor-pointer"
            >
              Start Test Now
            </button>
            <button
              type="button"
              onClick={() => onNavigate('tests')}
              className="w-full py-2 text-xs font-medium text-[#475569] hover:text-[#1E2952] cursor-pointer"
            >
              Browse Weekly, Monthly & Full Syllabus Tests
            </button>
          </div>
        </div>
      </section>

      {/* Featured Video Classes + Recent Test Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
              प्रमुख वीडियो कक्षाएँ
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('videos')}
              className="text-sm font-medium text-[#1E2952] hover:underline underline-offset-4 cursor-pointer"
            >
              All Videos
            </button>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0]">
            {VIDEO_LESSONS.slice(0, 4).map((video) => {
              const subject = SUBJECTS.find((s) => s.id === video.subjectId);
              const done = store.completedVideoIds.includes(video.id);
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => onOpenVideo(video.id)}
                  className="w-full text-left p-4 sm:p-5 hover:bg-[#F8FAFC] transition-colors flex items-start justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-1 min-w-0">
                    <p className="text-xs text-[#64748B]">
                      {subject?.nameHi} <span aria-hidden="true">·</span> {video.categoryLabel}{' '}
                      <span aria-hidden="true">·</span> <span className="tabular-nums">{video.durationText}</span>
                    </p>
                    <h3 className="text-sm sm:text-[15px] font-semibold text-[#0F172A] leading-snug">
                      {video.title}
                    </h3>
                    <p className="text-xs text-[#475569]">{video.teacher}</p>
                  </div>
                  <div className="shrink-0 pt-1">
                    {done ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#059669]">
                        <CheckCircle2 className="w-4 h-4" />
                        Done
                      </span>
                    ) : (
                      <Play className="w-5 h-5 text-[#1E2952]" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
              हाल के टेस्ट परिणाम
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('tests')}
              className="text-sm font-medium text-[#1E2952] hover:underline underline-offset-4 cursor-pointer"
            >
              All Tests
            </button>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0]">
            {store.testAttempts.length === 0 ? (
              <div className="p-6 text-sm text-[#64748B]">
                अभी कोई टेस्ट नहीं दिया गया है। ऊपर दिए गए Daily Live Test से शुरुआत करें।
              </div>
            ) : (
              store.testAttempts.slice(0, 4).map((attempt) => (
                <div key={attempt.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-semibold text-[#0F172A] truncate">
                      {attempt.testTitle}
                    </p>
                    <p className="text-xs text-[#64748B] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>{attempt.submittedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {attempt.correctCount}/{attempt.totalQuestions} सही
                      </span>
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p
                      className={`font-mono text-lg font-semibold tabular-nums ${
                        attempt.percentage >= 70
                          ? 'text-[#059669]'
                          : attempt.percentage >= 40
                          ? 'text-[#B07D18]'
                          : 'text-[#DC2626]'
                      }`}
                    >
                      {attempt.percentage}%
                    </p>
                    <p className="text-[11px] text-[#64748B]">
                      {attempt.percentage >= 70 ? 'Excellent' : 'Revise'}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('notes')}
            className="w-full p-4 bg-white border border-[#E2E8F0] rounded-xl hover:border-[#1E2952]/50 transition-colors flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-3 text-left">
              <Bookmark className="w-4 h-4 text-[#B07D18] shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">Model Paper एवं PYQ संकलन</p>
                <p className="text-xs text-[#64748B]">Chapter-wise notes व VVI प्रश्नोत्तर</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#475569] shrink-0" />
          </button>
        </div>
      </section>
    </div>
  );
};
