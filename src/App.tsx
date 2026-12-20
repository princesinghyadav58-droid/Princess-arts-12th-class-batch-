/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { DashboardView } from './components/DashboardView';
import { SubjectsView } from './components/SubjectsView';
import { VideoClassesView } from './components/VideoClassesView';
import { OnlineTestsView } from './components/OnlineTestsView';
import { LiveClassesView } from './components/LiveClassesView';
import { StudyMaterialView } from './components/StudyMaterialView';
import { useStudyStore } from './hooks/useStudyStore';
import { NavTab, SubjectId } from './types/study';

export default function App() {
  const {
    state,
    toggleVideoCompleted,
    toggleBookmarkNote,
    toggleSessionReminder,
    addTestAttempt,
    addDoubt,
    updateProfile,
  } = useStudyStore();

  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId>('history');
  const [videoSubjectFilter, setVideoSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [notesSubjectFilter, setNotesSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [testsSubjectFilter, setTestsSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [autoStartTestId, setAutoStartTestId] = useState<string | null>(null);

  const navigateTo = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSubject = (subjectId: SubjectId) => {
    setSelectedSubjectId(subjectId);
    navigateTo('subjects');
  };

  const handleOpenVideo = (videoId: string) => {
    setVideoSubjectFilter('all');
    setActiveVideoId(videoId);
    navigateTo('videos');
  };

  const handleStartTest = (testId: string) => {
    setTestsSubjectFilter('all');
    setAutoStartTestId(testId);
    navigateTo('tests');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header
        activeTab={activeTab}
        onSelectTab={navigateTo}
        onStartDailyTest={() => handleStartTest('test-daily-live')}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {activeTab === 'dashboard' && (
          <DashboardView
            store={state}
            onNavigate={navigateTo}
            onOpenSubject={handleOpenSubject}
            onOpenVideo={handleOpenVideo}
            onStartTest={handleStartTest}
            onUpdateProfile={updateProfile}
          />
        )}

        {activeTab === 'subjects' && (
          <SubjectsView
            selectedSubjectId={selectedSubjectId}
            completedVideoIds={state.completedVideoIds}
            onSelectSubject={setSelectedSubjectId}
            onJumpToVideos={(subId) => {
              setVideoSubjectFilter(subId);
              setActiveVideoId(null);
              navigateTo('videos');
            }}
            onJumpToNotes={(subId) => {
              setNotesSubjectFilter(subId);
              navigateTo('notes');
            }}
            onJumpToTests={(subId) => {
              setTestsSubjectFilter(subId);
              navigateTo('tests');
            }}
          />
        )}

        {activeTab === 'videos' && (
          <VideoClassesView
            initialSubjectId={videoSubjectFilter}
            initialVideoId={activeVideoId}
            completedVideoIds={state.completedVideoIds}
            onToggleComplete={toggleVideoCompleted}
          />
        )}

        {activeTab === 'tests' && (
          <OnlineTestsView
            initialSubjectId={testsSubjectFilter}
            autoStartTestId={autoStartTestId}
            testAttempts={state.testAttempts}
            onClearAutoStart={() => setAutoStartTestId(null)}
            onSaveAttempt={addTestAttempt}
          />
        )}

        {activeTab === 'live' && (
          <LiveClassesView
            studentName={state.studentName}
            reminderSessionIds={state.reminderSessionIds}
            doubts={state.doubts}
            onToggleReminder={toggleSessionReminder}
            onAddDoubt={addDoubt}
          />
        )}

        {activeTab === 'notes' && (
          <StudyMaterialView
            initialSubjectId={notesSubjectFilter}
            bookmarkedNoteIds={state.bookmarkedNoteIds}
            onToggleBookmark={toggleBookmarkNote}
          />
        )}
      </main>

      <Footer onSelectTab={navigateTo} />
    </div>
  );
}
