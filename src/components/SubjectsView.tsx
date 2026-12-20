import React from 'react';
import { ArrowRight, BookOpen, ClipboardCheck, FileText, PlayCircle } from 'lucide-react';
import { SUBJECTS, STUDY_NOTES, VIDEO_LESSONS } from '../data/subjectsData';
import { MCQ_BANK } from '../data/testsData';
import { SubjectId } from '../types/study';
import { ResilientImage } from './ResilientImage';

interface SubjectsViewProps {
  selectedSubjectId: SubjectId;
  completedVideoIds: string[];
  onSelectSubject: (id: SubjectId) => void;
  onJumpToVideos: (subjectId: SubjectId) => void;
  onJumpToNotes: (subjectId: SubjectId) => void;
  onJumpToTests: (subjectId: SubjectId) => void;
}

export const SubjectsView: React.FC<SubjectsViewProps> = ({
  selectedSubjectId,
  completedVideoIds,
  onSelectSubject,
  onJumpToVideos,
  onJumpToNotes,
  onJumpToTests,
}) => {
  const subject = SUBJECTS.find((s) => s.id === selectedSubjectId) || SUBJECTS[0];
  const videos = VIDEO_LESSONS.filter((v) => v.subjectId === subject.id);
  const notes = STUDY_NOTES.filter((n) => n.subjectId === subject.id);
  const mcqs = MCQ_BANK.filter((q) => q.subjectId === subject.id);
  const doneVideos = videos.filter((v) => completedVideoIds.includes(v.id)).length;

  return (
    <div className="space-y-8 pt-6">
      <div className="space-y-2">
        <p className="text-xs font-medium text-[#B07D18]">Bihar Board Class 12th Arts</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F172A]">
          सभी विषय एवं अध्याय-वार पाठ्यक्रम
        </h1>
        <p className="text-sm sm:text-base text-[#475569] max-w-2xl">
          हिंदी, अंग्रेजी, इतिहास, भूगोल, राजनीति विज्ञान, समाजशास्त्र एवं अर्थशास्त्र का संपूर्ण अध्ययन केंद्र।
        </p>
      </div>

      {/* Subject Switcher Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 border-b border-[#E2E8F0]">
        {SUBJECTS.map((s) => {
          const isActive = s.id === subject.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectSubject(s.id)}
              className={`px-4 py-2.5 text-sm font-medium rounded-t-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                isActive
                  ? 'border-[#1E2952] text-[#1E2952] bg-white'
                  : 'border-transparent text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {s.nameHi} <span className="text-xs text-[#64748B] ml-1">({s.nameEn.split(' ')[0]})</span>
            </button>
          );
        })}
      </div>

      {/* Subject Overview Panel */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-mono text-[#64748B]">
              {subject.code} <span aria-hidden="true">·</span> {subject.bookName}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
              {subject.nameHi} — {subject.nameEn}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-2xl">
              {subject.description}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#E2E8F0]">
            <div>
              <p className="text-xs text-[#64748B]">Videos Done</p>
              <p className="font-mono text-xl font-semibold text-[#0F172A] tabular-nums">
                {doneVideos}/{videos.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Study Notes</p>
              <p className="font-mono text-xl font-semibold text-[#0F172A] tabular-nums">
                {notes.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">MCQ Bank</p>
              <p className="font-mono text-xl font-semibold text-[#0F172A] tabular-nums">
                {mcqs.length}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onJumpToVideos(subject.id)}
              className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1E2952] rounded-lg hover:bg-[#161F3E] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <PlayCircle className="w-4 h-4" />
              Video Classes
            </button>
            <button
              type="button"
              onClick={() => onJumpToNotes(subject.id)}
              className="px-4 py-2.5 text-sm font-medium text-[#1E2952] bg-[#EEF1F8] rounded-lg hover:bg-[#E2E8F5] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Chapter Notes
            </button>
            <button
              type="button"
              onClick={() => onJumpToTests(subject.id)}
              className="px-4 py-2.5 text-sm font-medium text-[#0F172A] border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4" />
              Practice Test
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-xl overflow-hidden border border-[#E2E8F0] min-h-[220px] bg-[#1E2952]">
          <ResilientImage
            src={subject.image}
            alt={`${subject.nameEn} academic cover`}
            fallbackTitle={`${subject.nameHi} · ${subject.nameEn}`}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Chapter-wise Breakdown */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl font-semibold text-[#0F172A]">
            अध्याय सूची (Chapter-Wise Syllabus)
          </h3>
          <span className="text-xs text-[#64748B] tabular-nums">
            {subject.chapters.length} Chapters · {subject.totalMarks} Marks Paper
          </span>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0]">
          {subject.chapters.map((chapter) => (
            <div
              key={chapter.chapterNo}
              className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F8FAFC]/80 transition-colors"
            >
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs text-[#64748B]">
                  <span className="font-mono tabular-nums">
                    Chapter {String(chapter.chapterNo).padStart(2, '0')}
                  </span>
                  {chapter.bookSection && (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span>{chapter.bookSection}</span>
                    </>
                  )}
                  <span aria-hidden="true"> · </span>
                  <span className="tabular-nums text-[#B07D18] font-medium">
                    Approx {chapter.weightageMarks} Marks
                  </span>
                </p>
                <h4 className="text-base sm:text-lg font-semibold text-[#0F172A]">
                  {chapter.titleHi}
                </h4>
                <p className="text-xs text-[#64748B]">{chapter.titleEn}</p>
                <p className="text-xs sm:text-sm text-[#475569] pt-1">
                  {chapter.topics.join(' · ')}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onJumpToVideos(subject.id)}
                  className="px-3 py-2 text-xs font-medium text-[#1E2952] bg-[#EEF1F8] rounded-md hover:bg-[#E2E8F5] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Study
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToTests(subject.id)}
                  className="px-3 py-2 text-xs font-medium text-[#475569] hover:text-[#0F172A] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                >
                  Test
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
