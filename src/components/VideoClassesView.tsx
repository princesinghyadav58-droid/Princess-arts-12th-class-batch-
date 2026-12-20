import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
} from 'lucide-react';
import { SUBJECTS, VIDEO_LESSONS } from '../data/subjectsData';
import { SubjectId, VideoCategory } from '../types/study';

interface VideoClassesViewProps {
  initialSubjectId?: SubjectId | 'all';
  initialVideoId?: string | null;
  completedVideoIds: string[];
  onToggleComplete: (videoId: string) => void;
}

const CATEGORY_TABS: { id: VideoCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Classes' },
  { id: 'complete', label: 'Complete Explanation' },
  { id: 'objective', label: 'Objective Class' },
  { id: 'subjective', label: 'Subjective Class' },
  { id: 'important', label: 'Important Questions' },
];

function formatTime(sec: number): string {
  const clamped = Math.max(0, Math.floor(sec));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const VideoClassesView: React.FC<VideoClassesViewProps> = ({
  initialSubjectId = 'all',
  initialVideoId = null,
  completedVideoIds,
  onToggleComplete,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>(initialSubjectId);
  const [categoryFilter, setCategoryFilter] = useState<VideoCategory | 'all'>('all');
  const [activeVideoId, setActiveVideoId] = useState<string>(
    initialVideoId || VIDEO_LESSONS[0].id
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [speed, setSpeed] = useState<number>(1);

  useEffect(() => {
    if (initialSubjectId) {
      setSubjectFilter(initialSubjectId);
    }
  }, [initialSubjectId]);

  useEffect(() => {
    if (initialVideoId) {
      setActiveVideoId(initialVideoId);
      setElapsedSec(0);
      setIsPlaying(false);
    }
  }, [initialVideoId]);

  const filteredVideos = useMemo(() => {
    return VIDEO_LESSONS.filter((video) => {
      const matchSubject = subjectFilter === 'all' || video.subjectId === subjectFilter;
      const matchCategory = categoryFilter === 'all' || video.category === categoryFilter;
      return matchSubject && matchCategory;
    });
  }, [subjectFilter, categoryFilter]);

  const activeVideo =
    VIDEO_LESSONS.find((v) => v.id === activeVideoId) ||
    filteredVideos[0] ||
    VIDEO_LESSONS[0];

  const activeSubject = SUBJECTS.find((s) => s.id === activeVideo.subjectId);
  const isCompleted = completedVideoIds.includes(activeVideo.id);

  // Determine synced slide based on current elapsed playback time
  const activeSlideIndex = useMemo(() => {
    let idx = 0;
    for (let i = 0; i < activeVideo.slides.length; i++) {
      if (elapsedSec >= activeVideo.slides[i].atSeconds) {
        idx = i;
      }
    }
    return idx;
  }, [activeVideo.slides, elapsedSec]);

  const activeSlide = activeVideo.slides[activeSlideIndex] || activeVideo.slides[0];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setElapsedSec((prev) => {
        const next = prev + speed;
        if (next >= activeVideo.durationSec) {
          setIsPlaying(false);
          return activeVideo.durationSec;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying, speed, activeVideo.durationSec]);

  const handleSelectVideo = (videoId: string) => {
    setActiveVideoId(videoId);
    setElapsedSec(0);
    setIsPlaying(false);
  };

  const handleNextSlide = () => {
    const nextIdx = (activeSlideIndex + 1) % activeVideo.slides.length;
    setElapsedSec(activeVideo.slides[nextIdx].atSeconds);
  };

  const progressPct = Math.min(100, (elapsedSec / activeVideo.durationSec) * 100);

  return (
    <div className="space-y-8 pt-6">
      <div className="space-y-2">
        <p className="text-xs font-medium text-[#B07D18]">Interactive Classroom</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F172A]">
          Video Classes — अध्याय-वार वीडियो कक्षाएँ
        </h1>
        <p className="text-sm sm:text-base text-[#475569] max-w-2xl">
          सभी विषयों के Complete Explanation, Objective, Subjective एवं महत्वपूर्ण प्रश्नों की सिंक्रनाइज़्ड बोर्ड क्लास।
        </p>
      </div>

      {/* Filters Row */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setSubjectFilter('all')}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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
              className={`px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                subjectFilter === s.id
                  ? 'bg-[#1E2952] text-white'
                  : 'bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {s.nameHi}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg overflow-x-auto no-scrollbar w-fit max-w-full">
          {CATEGORY_TABS.map((tab) => (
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
      </div>

      {/* Main Two-Zone Classroom Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Zone: Synced Board Classroom Player */}
        <div className="lg:col-span-8 space-y-5">
          <div className="bg-[#0F172A] rounded-xl overflow-hidden border border-[#1E293B] text-white">
            {/* Classroom Board Header */}
            <div className="px-5 sm:px-6 pt-5 pb-3 flex items-center justify-between gap-4 border-b border-white/10">
              <div className="text-xs text-[#CBD5E1] truncate">
                {activeSubject?.nameHi} <span aria-hidden="true">·</span> Chapter{' '}
                {activeVideo.chapterNo} <span aria-hidden="true">·</span>{' '}
                {activeVideo.categoryLabel}
              </div>
              <span className="font-mono text-xs text-[#F5DC9B] tabular-nums whitespace-nowrap shrink-0">
                Slide {activeSlideIndex + 1}/{activeVideo.slides.length}
              </span>
            </div>

            {/* Active Synced Chalkboard Stage */}
            <div className="px-6 sm:px-10 py-8 sm:py-10 min-h-[290px] sm:min-h-[330px] flex flex-col justify-between bg-gradient-to-br from-[#141D38] via-[#1B264B] to-[#0F172A]">
              <div className="space-y-5">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#F8FAFC] leading-snug">
                  {activeSlide.heading}
                </h2>
                <ul className="space-y-3 text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                  {activeSlide.keyPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="font-mono text-xs text-[#C9972C] pt-1 tabular-nums shrink-0">
                        0{i + 1}
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-white/15">
                <p className="text-xs sm:text-sm text-[#F5DC9B] leading-relaxed">
                  {activeSlide.boardNote}
                </p>
              </div>
            </div>

            {/* Player Controls */}
            <div className="px-5 sm:px-6 py-4 bg-[#0B1120] space-y-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#CBD5E1] tabular-nums w-11">
                  {formatTime(elapsedSec)}
                </span>
                <div className="relative flex-1 flex items-center">
                  <div className="w-full h-1 rounded-full bg-white/15 overflow-hidden absolute pointer-events-none">
                    <div
                      className="h-full bg-[#C9972C]"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <input
                    type="range"
                    aria-label="Lesson timeline"
                    min={0}
                    max={activeVideo.durationSec}
                    value={elapsedSec}
                    onChange={(e) => setElapsedSec(Number(e.target.value))}
                    className="lesson-scrubber w-full relative z-10"
                  />
                </div>
                <span className="font-mono text-xs text-[#94A3B8] tabular-nums w-11 text-right">
                  {formatTime(activeVideo.durationSec)}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="px-4 py-2 text-xs font-semibold text-[#0F172A] bg-[#F5DC9B] rounded-lg hover:bg-[#EACD7B] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {isPlaying ? 'Pause' : 'Play Lecture'}
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    className="px-3 py-2 text-xs font-medium text-[#E2E8F0] bg-white/10 rounded-lg hover:bg-white/15 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                    Next Slide
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setElapsedSec(0);
                      setIsPlaying(false);
                    }}
                    className="p-2 text-[#CBD5E1] hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                    aria-label="Restart lecture"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  {[1, 1.25, 1.5, 2].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setSpeed(rate)}
                      className={`px-2 py-1 text-[11px] font-mono rounded transition-colors cursor-pointer ${
                        speed === rate
                          ? 'bg-white text-[#0F172A] font-semibold'
                          : 'text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Lesson Details */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs text-[#64748B]">
                  {activeSubject?.nameHi} <span aria-hidden="true">·</span> {activeVideo.teacher}{' '}
                  <span aria-hidden="true">·</span> {activeVideo.viewsText}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0F172A]">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onToggleComplete(activeVideo.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  isCompleted
                    ? 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]'
                    : 'bg-[#1E2952] text-white hover:bg-[#161F3E]'
                }`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Completed
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4" />
                    Mark Complete
                  </>
                )}
              </button>
            </div>

            <p className="text-sm text-[#475569] leading-relaxed">{activeVideo.summary}</p>

            {/* Jumpable Board Timestamps */}
            <div className="pt-4 border-t border-[#E2E8F0] space-y-2">
              <p className="text-xs font-semibold text-[#0F172A]">
                Chapter Timestamps (Click to jump)
              </p>
              <div className="divide-y divide-[#F1F5F9]">
                {activeVideo.slides.map((slide, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setElapsedSec(slide.atSeconds)}
                    className={`w-full text-left py-2.5 flex items-center justify-between gap-3 text-sm transition-colors cursor-pointer ${
                      activeSlideIndex === idx
                        ? 'text-[#1E2952] font-semibold'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    <span className="truncate">{slide.heading}</span>
                    <span className="font-mono text-xs text-[#64748B] tabular-nums shrink-0">
                      {formatTime(slide.atSeconds)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Zone: Lesson Playlist */}
        <aside className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-[#0F172A]">
              Class Playlist
            </h2>
            <span className="text-xs text-[#64748B] tabular-nums">
              {filteredVideos.length} Lectures
            </span>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0] max-h-[680px] overflow-y-auto">
            {filteredVideos.length === 0 ? (
              <div className="p-6 text-sm text-[#64748B]">
                इस फ़िल्टर के लिए कोई वीडियो उपलब्ध नहीं है। कृपया “All Classes” चुनें।
              </div>
            ) : (
              filteredVideos.map((video) => {
                const s = SUBJECTS.find((item) => item.id === video.subjectId);
                const selected = video.id === activeVideo.id;
                const done = completedVideoIds.includes(video.id);
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => handleSelectVideo(video.id)}
                    className={`w-full text-left p-4 transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                      selected ? 'bg-[#EEF1F8]' : 'hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs text-[#64748B]">
                        {s?.nameHi} <span aria-hidden="true">·</span> {video.categoryLabel}
                      </p>
                      <p
                        className={`text-sm font-medium leading-snug ${
                          selected ? 'text-[#1E2952] font-semibold' : 'text-[#0F172A]'
                        }`}
                      >
                        {video.title}
                      </p>
                      <p className="text-xs text-[#64748B] tabular-nums">
                        {video.teacher} <span aria-hidden="true">·</span> {video.durationText}
                      </p>
                    </div>
                    <div className="shrink-0 pt-0.5">
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                      ) : selected ? (
                        <Play className="w-4 h-4 text-[#1E2952]" />
                      ) : (
                        <Circle className="w-4 h-4 text-[#CBD5E1]" />
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
