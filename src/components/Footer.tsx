import React from 'react';
import { NavTab } from '../types/study';

interface FooterProps {
  onSelectTab: (tab: NavTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  return (
    <footer className="border-t border-[#E2E8F0] bg-white mt-16 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#E2E8F0]">
          <div className="md:col-span-6 space-y-2.5">
            <h3 className="font-display text-lg font-semibold text-[#1E2952]">
              Princess Arts 12th Class Batch
            </h3>
            <p className="text-sm text-[#475569] max-w-md leading-relaxed">
              बिहार बोर्ड कक्षा 12वीं Arts (कला संकाय) के हर विद्यार्थी को बेहतर शिक्षा देना और
              बोर्ड परीक्षा में उत्कृष्ट अंक प्राप्त करने में मदद करना।
            </p>
            <p className="text-xs font-medium text-[#B07D18]">
              Study Hard · Practice Daily · Achieve Success
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-semibold text-[#0F172A]">अध्ययन अनुभाग</p>
            <ul className="space-y-2 text-sm text-[#475569]">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectTab('subjects')}
                  className="hover:text-[#1E2952] transition-colors cursor-pointer"
                >
                  सभी 7 विषय (All Subjects)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectTab('videos')}
                  className="hover:text-[#1E2952] transition-colors cursor-pointer"
                >
                  Video Classes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectTab('tests')}
                  className="hover:text-[#1E2952] transition-colors cursor-pointer"
                >
                  Online Test & Exam
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-semibold text-[#0F172A]">रिवीजन एवं सहायता</p>
            <ul className="space-y-2 text-sm text-[#475569]">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectTab('live')}
                  className="hover:text-[#1E2952] transition-colors cursor-pointer"
                >
                  Live & Doubt Classes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectTab('notes')}
                  className="hover:text-[#1E2952] transition-colors cursor-pointer"
                >
                  Notes & Model Papers
                </button>
              </li>
              <li>
                <span className="text-[#64748B]">BSEB Class 12th Arts</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#64748B]">
          <span>© 2026 Princess Arts 12th Class Batch · Bihar Board Class 12th Arts</span>
          <span>सभी प्रगतिकार्य आपके ब्राउज़र में सुरक्षित सहेजे जाते हैं</span>
        </div>
      </div>
    </footer>
  );
};
