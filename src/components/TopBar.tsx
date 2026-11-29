import { BookOpen, RotateCcw } from 'lucide-react';
import { UI_TEXT } from '../data/experienceContent';
import type { Language } from '../types/game';

interface TopBarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  showPlantCollectionButton: boolean;
  unlockedPlantCount: number;
  hasNewPlantHighlight: boolean;
  newPlantPulseKey: number;
  isCollectionOpen: boolean;
  onToggleCollection: () => void;
  showResetButton?: boolean;
  onRequestReset: () => void;
  onGoHome: () => void;
}

export function TopBar({
  language,
  onLanguageChange,
  showPlantCollectionButton,
  unlockedPlantCount,
  hasNewPlantHighlight,
  newPlantPulseKey,
  isCollectionOpen,
  onToggleCollection,
  showResetButton = true,
  onRequestReset,
  onGoHome,
}: TopBarProps) {
  return (
    <div className="sticky top-0 z-30 pointer-events-none">
      <header className="pointer-events-auto min-h-[3.5rem] bg-[#F6F1E7]/95 backdrop-blur-md border-b border-[#D8CEBC]">
        <div className="max-w-6xl mx-auto min-h-[3.5rem] px-3 sm:px-6 py-1.5 flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand Title */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-serif text-[15px] sm:text-xl font-semibold tracking-tight leading-tight text-[#1F1B16] hover:text-[#354A34] transition-colors text-left min-w-0 min-h-[44px] flex items-center cursor-pointer"
        >
          {UI_TEXT.brandTitle[language]}
        </button>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {showPlantCollectionButton && (
            <button
              key={`desktop-collection-${newPlantPulseKey}`}
              type="button"
              onClick={onToggleCollection}
              aria-pressed={isCollectionOpen}
              className={`hidden md:inline-flex relative min-h-[42px] px-3.5 py-1.5 rounded-lg border text-sm font-medium items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isCollectionOpen
                  ? 'bg-[#354A34] text-[#FBF8F2] border-[#354A34]'
                  : hasNewPlantHighlight
                  ? 'animate-collection-attention sheen-overlay bg-[#EDE5D5] text-[#1F1B16] border-[#354A34] shadow-xs'
                  : 'bg-[#FBF8F2] text-[#1F1B16] border-[#D8CEBC] hover:border-[#354A34]'
              }`}
            >
              <BookOpen
                className={`w-4 h-4 shrink-0 ${
                  hasNewPlantHighlight && !isCollectionOpen ? 'text-[#354A34]' : ''
                }`}
                strokeWidth={1.75}
              />
              <span>{UI_TEXT.plantCollection[language]}</span>
              <span className="tabular-nums opacity-75">({unlockedPlantCount}/6)</span>
              {hasNewPlantHighlight && !isCollectionOpen && (
                <span className="ml-0.5 inline-flex items-center gap-1 rounded-full bg-[#A14A3B] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FBF8F2]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-new-beacon absolute inline-flex h-full w-full rounded-full bg-[#FBF8F2]" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FBF8F2]" />
                  </span>
                  {UI_TEXT.newPlantBadge[language]}
                </span>
              )}
            </button>
          )}

          {/* Bilingual EN / ΕΛ Segmented Toggle */}
          <div
            className="inline-flex items-center p-0.5 rounded-lg bg-[#EDE5D5] border border-[#D8CEBC]"
            role="group"
            aria-label="Language"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`min-h-[36px] min-w-[36px] px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                language === 'en'
                  ? 'bg-[#FBF8F2] text-[#1F1B16] shadow-xs'
                  : 'text-[#5A5247] hover:text-[#1F1B16]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('el')}
              className={`min-h-[36px] min-w-[36px] px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                language === 'el'
                  ? 'bg-[#FBF8F2] text-[#1F1B16] shadow-xs'
                  : 'text-[#5A5247] hover:text-[#1F1B16]'
              }`}
            >
              ΕΛ
            </button>
          </div>

          {/* Restart Experience Button (hidden on homepage) */}
          {showResetButton && (
            <button
              type="button"
              onClick={onRequestReset}
              title={UI_TEXT.resetButton[language]}
              aria-label={UI_TEXT.resetButton[language]}
              className="min-h-[40px] px-2.5 sm:px-3 rounded-lg border border-[#D8CEBC] bg-[#FBF8F2] text-[#5A5247] hover:text-[#A14A3B] hover:border-[#A14A3B]/50 transition-colors inline-flex items-center justify-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
              <span className="hidden sm:inline">{UI_TEXT.resetButton[language]}</span>
            </button>
          )}
        </div>
      </div>
      </header>

      {/* Centered, Always-Visible Sticky Mobile Plant Collection Button (no bar background) */}
      {showPlantCollectionButton && (
        <div className="md:hidden pt-2 px-3 flex justify-center">
          <button
            key={`mobile-collection-${newPlantPulseKey}`}
            type="button"
            onClick={onToggleCollection}
            aria-pressed={isCollectionOpen}
            className={`pointer-events-auto relative min-h-[38px] px-4 py-1.5 rounded-xl border text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shadow-md cursor-pointer ${
              isCollectionOpen
                ? 'bg-[#354A34] text-[#FBF8F2] border-[#354A34]'
                : hasNewPlantHighlight
                ? 'animate-collection-attention sheen-overlay bg-[#EDE5D5] text-[#1F1B16] border-[#354A34]'
                : 'bg-[#FBF8F2] text-[#1F1B16] border-[#D8CEBC] hover:border-[#354A34]'
            }`}
          >
            <BookOpen
              className={`w-3.5 h-3.5 shrink-0 ${
                isCollectionOpen ? 'text-[#FBF8F2]' : 'text-[#354A34]'
              }`}
              strokeWidth={1.75}
            />
            <span>{UI_TEXT.plantCollection[language]}</span>
            <span
              className={`tabular-nums font-semibold ${
                isCollectionOpen ? 'text-[#FBF8F2]/85' : 'text-[#354A34]'
              }`}
            >
              ({unlockedPlantCount}/6)
            </span>
            {hasNewPlantHighlight && !isCollectionOpen && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#A14A3B] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FBF8F2]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-new-beacon absolute inline-flex h-full w-full rounded-full bg-[#FBF8F2]" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FBF8F2]" />
                </span>
                {UI_TEXT.newPlantBadge[language]}
              </span>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
