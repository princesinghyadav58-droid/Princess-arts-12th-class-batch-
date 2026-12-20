import React from 'react';
import {
  LayoutGrid,
  BookOpen,
  PlayCircle,
  ClipboardCheck,
  Radio,
  FileText,
} from 'lucide-react';
import { NavTab } from '../types/study';

interface HeaderProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onStartDailyTest: () => void;
}

const NAV_LINKS: { id: NavTab; label: string }[] = [
  { id: 'subjects', label: 'Subjects' },
  { id: 'videos', label: 'Videos' },
  { id: 'tests', label: 'Tests' },
  { id: 'live', label: 'Live' },
  { id: 'notes', label: 'Notes' },
];

const MOBILE_TABS: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Home', icon: LayoutGrid },
  { id: 'subjects', label: 'Subjects', icon: BookOpen },
  { id: 'videos', label: 'Videos', icon: PlayCircle },
  { id: 'tests', label: 'Tests', icon: ClipboardCheck },
  { id: 'live', label: 'Live', icon: Radio },
  { id: 'notes', label: 'Notes', icon: FileText },
];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  onStartDailyTest,
}) => {
  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            className="flex items-center gap-2 text-left whitespace-nowrap shrink-0 group cursor-pointer"
          >
            <svg
              width="22"
              height="18"
              viewBox="0 0 24 20"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M2 15.5L4 5.5L8.8 10L12 3.5L15.2 10L20 5.5L22 15.5H2Z"
                fill="#C9972C"
                stroke="#1E2952"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <rect x="2.5" y="16.8" width="19" height="1.8" rx="0.9" fill="#1E2952" />
            </svg>
            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#1E2952] whitespace-nowrap shrink-0">
              Princess Arts
            </span>
          </button>

          {/* Zone 2: 5 clean single-line text navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onSelectTab(link.id)}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#1E2952]'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-[17px] h-[2px] bg-[#1E2952]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onStartDailyTest}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1E2952] rounded-lg hover:bg-[#161F3E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Daily Test
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation (compact single row, well within 15% mobile sticky cap) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/98 backdrop-blur-md border-t border-[#E2E8F0] px-1 py-1.5"
      >
        <div className="grid grid-cols-6 gap-0.5">
          {MOBILE_TABS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`flex flex-col items-center justify-center py-1 rounded-md min-h-[44px] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#1E2952] bg-[#EEF1F8]'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span className="text-[10px] font-medium whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
