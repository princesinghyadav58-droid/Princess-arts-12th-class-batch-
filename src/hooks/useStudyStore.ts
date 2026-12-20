import { useEffect, useState } from 'react';
import { StudyStoreState, TestAttempt, DoubtEntry, SubjectId } from '../types/study';
import { INITIAL_DOUBTS } from '../data/liveData';

const STORAGE_KEY = 'princess_arts_12th_state_v1';

const getTodayKey = () => new Date().toISOString().slice(0, 10);

const defaultState: StudyStoreState = {
  studentName: 'विद्यार्थी',
  targetPercent: 90,
  completedVideoIds: ['vid-his-1'],
  bookmarkedNoteIds: ['note-his-ch1'],
  reminderSessionIds: ['live-2'],
  testAttempts: [
    {
      id: 'attempt-seed-1',
      testId: 'test-his-ch',
      testTitle: 'इतिहास — Chapter Wise Online Test',
      categoryLabel: 'Chapter Wise Test',
      subjectId: 'history',
      submittedAt: '19 Dec · 07:45 PM',
      correctCount: 3,
      wrongCount: 1,
      unansweredCount: 0,
      totalQuestions: 4,
      percentage: 75,
      timeTakenSec: 142,
      answers: {
        'q-his-1': 0,
        'q-his-2': 1,
        'q-his-3': 1,
        'q-his-4': 0,
      },
    },
  ],
  doubts: INITIAL_DOUBTS,
  streakDays: 5,
  lastActiveDate: getTodayKey(),
};

function loadInitialState(): StudyStoreState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<StudyStoreState>;
    return {
      ...defaultState,
      ...parsed,
      completedVideoIds: Array.isArray(parsed.completedVideoIds)
        ? parsed.completedVideoIds
        : defaultState.completedVideoIds,
      bookmarkedNoteIds: Array.isArray(parsed.bookmarkedNoteIds)
        ? parsed.bookmarkedNoteIds
        : defaultState.bookmarkedNoteIds,
      reminderSessionIds: Array.isArray(parsed.reminderSessionIds)
        ? parsed.reminderSessionIds
        : defaultState.reminderSessionIds,
      testAttempts: Array.isArray(parsed.testAttempts)
        ? parsed.testAttempts
        : defaultState.testAttempts,
      doubts: Array.isArray(parsed.doubts) ? parsed.doubts : defaultState.doubts,
    };
  } catch {
    return defaultState;
  }
}

export function useStudyStore() {
  const [state, setState] = useState<StudyStoreState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  const toggleVideoCompleted = (videoId: string) => {
    setState((prev) => {
      const exists = prev.completedVideoIds.includes(videoId);
      return {
        ...prev,
        completedVideoIds: exists
          ? prev.completedVideoIds.filter((id) => id !== videoId)
          : [...prev.completedVideoIds, videoId],
      };
    });
  };

  const toggleBookmarkNote = (noteId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedNoteIds.includes(noteId);
      return {
        ...prev,
        bookmarkedNoteIds: exists
          ? prev.bookmarkedNoteIds.filter((id) => id !== noteId)
          : [...prev.bookmarkedNoteIds, noteId],
      };
    });
  };

  const toggleSessionReminder = (sessionId: string) => {
    setState((prev) => {
      const exists = prev.reminderSessionIds.includes(sessionId);
      return {
        ...prev,
        reminderSessionIds: exists
          ? prev.reminderSessionIds.filter((id) => id !== sessionId)
          : [...prev.reminderSessionIds, sessionId],
      };
    });
  };

  const addTestAttempt = (attempt: TestAttempt) => {
    setState((prev) => ({
      ...prev,
      testAttempts: [attempt, ...prev.testAttempts].slice(0, 25),
      lastActiveDate: getTodayKey(),
    }));
  };

  const addDoubt = (payload: {
    studentName: string;
    subjectId: SubjectId;
    chapterLabel: string;
    question: string;
  }) => {
    const newEntry: DoubtEntry = {
      id: `doubt-${Date.now()}`,
      studentName: payload.studentName.trim() || state.studentName,
      subjectId: payload.subjectId,
      chapterLabel: payload.chapterLabel.trim() || 'सामान्य प्रश्न',
      question: payload.question.trim(),
      createdAt: 'अभी-अभी',
    };
    setState((prev) => ({
      ...prev,
      doubts: [newEntry, ...prev.doubts],
    }));
  };

  const updateProfile = (studentName: string, targetPercent: number) => {
    setState((prev) => ({
      ...prev,
      studentName: studentName.trim() || 'विद्यार्थी',
      targetPercent: Math.min(100, Math.max(40, targetPercent)),
    }));
  };

  return {
    state,
    toggleVideoCompleted,
    toggleBookmarkNote,
    toggleSessionReminder,
    addTestAttempt,
    addDoubt,
    updateProfile,
  };
}
