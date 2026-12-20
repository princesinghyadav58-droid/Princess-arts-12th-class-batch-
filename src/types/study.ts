export type SubjectId =
  | 'hindi'
  | 'english'
  | 'history'
  | 'geography'
  | 'polsci'
  | 'sociology'
  | 'economics';

export type NavTab =
  | 'dashboard'
  | 'subjects'
  | 'videos'
  | 'tests'
  | 'live'
  | 'notes';

export type VideoCategory =
  | 'complete'
  | 'objective'
  | 'subjective'
  | 'important';

export type TestCategory =
  | 'daily'
  | 'chapter'
  | 'objective'
  | 'subjective'
  | 'weekly'
  | 'monthly'
  | 'full';

export type LiveCategory = 'regular' | 'doubt' | 'qa' | 'special';

export interface ChapterSlide {
  atSeconds: number;
  heading: string;
  keyPoints: string[];
  boardNote: string;
}

export interface VideoLesson {
  id: string;
  subjectId: SubjectId;
  chapterNo: number;
  chapterTitle: string;
  title: string;
  category: VideoCategory;
  categoryLabel: string;
  durationSec: number;
  durationText: string;
  teacher: string;
  viewsText: string;
  image?: string;
  summary: string;
  slides: ChapterSlide[];
}

export interface SubjectiveQuestion {
  id: string;
  subjectId: SubjectId;
  chapterNo: number;
  question: string;
  marks: 2 | 5;
  yearTag: string;
  answer: string;
  keyTerms: string[];
}

export interface StudyNote {
  id: string;
  subjectId: SubjectId;
  chapterNo: number;
  title: string;
  type: 'note' | 'important' | 'model-paper' | 'pyq';
  typeLabel: string;
  readTime: string;
  updatedLabel: string;
  summary: string;
  sections: {
    heading: string;
    points: string[];
  }[];
  quickFacts?: { label: string; value: string }[];
}

export interface MCQQuestion {
  id: string;
  subjectId: SubjectId;
  chapterNo: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  yearTag?: string;
}

export interface ChapterInfo {
  chapterNo: number;
  titleHi: string;
  titleEn: string;
  bookSection?: string;
  topics: string[];
  weightageMarks: number;
}

export interface SubjectInfo {
  id: SubjectId;
  code: string;
  nameHi: string;
  nameEn: string;
  bookName: string;
  accentHex: string;
  softBgHex: string;
  image?: string;
  description: string;
  totalMarks: number;
  chapters: ChapterInfo[];
}

export interface TestDefinition {
  id: string;
  title: string;
  subtitle: string;
  category: TestCategory;
  categoryLabel: string;
  subjectId: SubjectId | 'all';
  durationMinutes: number;
  totalMarks: number;
  difficulty: 'Board Level' | 'Core Practice' | 'High Weightage';
  questionIds: string[];
  subjectiveIds?: string[];
  scheduleText: string;
}

export interface TestAttempt {
  id: string;
  testId: string;
  testTitle: string;
  categoryLabel: string;
  subjectId: SubjectId | 'all';
  submittedAt: string;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  percentage: number;
  timeTakenSec: number;
  answers: Record<string, number>;
}

export interface LiveSession {
  id: string;
  subjectId: SubjectId;
  title: string;
  teacher: string;
  category: LiveCategory;
  categoryLabel: string;
  timeLabel: string;
  dateLabel: string;
  status: 'live' | 'upcoming' | 'recorded';
  attendeesText: string;
  description: string;
  agenda: string[];
  image?: string;
}

export interface DoubtEntry {
  id: string;
  studentName: string;
  subjectId: SubjectId;
  chapterLabel: string;
  question: string;
  createdAt: string;
  reply?: {
    teacher: string;
    answer: string;
    repliedAt: string;
  };
}

export interface StudyStoreState {
  studentName: string;
  targetPercent: number;
  completedVideoIds: string[];
  bookmarkedNoteIds: string[];
  reminderSessionIds: string[];
  testAttempts: TestAttempt[];
  doubts: DoubtEntry[];
  streakDays: number;
  lastActiveDate: string;
}
