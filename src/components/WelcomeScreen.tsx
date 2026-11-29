import { useState } from 'react';
import { ArrowRight, Compass, Headphones, QrCode, Users, X } from 'lucide-react';
import { ASSETS, CHARACTERS, UI_TEXT } from '../data/experienceContent';
import { VALID_AUDIO_KEYS, QR_AUDIO_ITEMS, type ValidAudioKey } from '../data/qrAudioData';
import type { Language } from '../types/game';
import { PortraitImage } from './PortraitImage';

interface WelcomeScreenProps {
  language: Language;
  selectedCharacterId: string | null;
  hasSavedProgress: boolean;
  onStartExperience: () => void;
  onResumeExperience: () => void;
  onOpenCharacterSelect: () => void;
  onOpenAudioTest: (key: ValidAudioKey) => void;
}

export function WelcomeScreen({
  language,
  selectedCharacterId,
  hasSavedProgress,
  onStartExperience,
  onResumeExperience,
  onOpenCharacterSelect,
  onOpenAudioTest,
}: WelcomeScreenProps) {
  const [isTestModalOpen, setIsTestModalOpen] = useState(false);
  const [isMainCharConfirmOpen, setIsMainCharConfirmOpen] = useState(false);
  const selectedCharacter = CHARACTERS.find((c) => c.id === selectedCharacterId) ?? null;

  const handleStartExperienceClick = () => {
    if (selectedCharacterId !== null) {
      setIsMainCharConfirmOpen(true);
    } else {
      onStartExperience();
    }
  };

  return (
    <div className="min-h-[calc(100dvh-3.5rem)] flex flex-col">
      {/* 1. Hero Section with Background Image */}
      <section className="relative w-full overflow-hidden min-h-[460px] sm:min-h-[520px] md:min-h-[560px] flex items-center justify-center py-12 sm:py-16 md:py-20 px-4 sm:px-6">
        {/* Background Image restricted strictly to the Hero Section */}
        <div className="absolute inset-0 z-0">
          <img
            src={ASSETS.welcomeBg}
            alt="Hippocrates in Larissa holding his diary and staff"
            className="w-full h-full object-cover object-[72%_22%] sm:object-[64%_center] lg:object-[60%_30%]"
          />
          {/* Layered gradients for text contrast and soft transition */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F1B16]/95 via-[#1F1B16]/65 to-[#1F1B16]/35" />
          <div className="absolute inset-0 bg-radial from-transparent via-[#1F1B16]/20 to-[#1F1B16]/75 pointer-events-none" />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-3xl mx-auto w-full text-center flex flex-col items-center">
          {/* Large Title */}
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-[#FBF8F2] leading-[1.08] mb-3.5 sm:mb-4 drop-shadow-lg">
            {UI_TEXT.welcomeTitle[language]}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-[#EDE5D5] max-w-2xl font-serif italic leading-relaxed mb-6 sm:mb-8 drop-shadow-sm">
            {UI_TEXT.welcomeMessage[language]}
          </p>

          {/* Primary Action Button */}
          <div className="w-full max-w-md flex flex-col sm:flex-row items-center justify-center gap-3.5">
            {hasSavedProgress ? (
              <div className="w-full flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={onResumeExperience}
                  className="flex-1 min-h-[54px] sm:min-h-[58px] px-7 py-3.5 rounded-2xl bg-[#354A34] hover:bg-[#283A27] text-[#FBF8F2] font-semibold text-base sm:text-lg inline-flex items-center justify-center gap-2.5 transition-all shadow-xl hover:scale-[1.02] cursor-pointer"
                >
                  <Compass className="w-5 h-5 shrink-0" strokeWidth={1.75} />
                  <span>{UI_TEXT.resumeExperience[language]}</span>
                </button>
                <button
                  type="button"
                  onClick={handleStartExperienceClick}
                  className="min-h-[54px] sm:min-h-[58px] px-5 py-3.5 rounded-2xl border border-[#EDE5D5]/80 bg-[#1F1B16]/50 hover:bg-[#1F1B16]/80 text-[#FBF8F2] font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{UI_TEXT.startExperience[language]}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleStartExperienceClick}
                className="w-full sm:w-auto min-h-[56px] sm:min-h-[60px] px-10 py-4 rounded-2xl bg-[#354A34] hover:bg-[#283A27] text-[#FBF8F2] font-serif text-lg sm:text-2xl font-bold tracking-wide inline-flex items-center justify-center gap-3 transition-all shadow-xl hover:scale-[1.02] cursor-pointer text-center"
              >
                <span>{UI_TEXT.startExperience[language]}</span>
                <ArrowRight className="w-5 h-5 shrink-0" strokeWidth={2} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. Group Play Section (Shown only if not in the middle of a saved journey) */}
      {!hasSavedProgress && (
        <section className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex-1 flex flex-col justify-between">
          <div>
            {/* Section Heading */}
            <div className="flex items-center gap-2.5 mb-3.5">
              <div className="w-8 h-8 rounded-full bg-[#354A34]/10 text-[#354A34] flex items-center justify-center shrink-0">
                <Users className="w-4 h-4" strokeWidth={2} />
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1B16] tracking-tight">
                {UI_TEXT.groupPlayHeading[language]}
              </h2>
            </div>

            {/* Explanation Text with Important Info in Bold */}
            <div className="text-sm sm:text-base text-[#4A4339] leading-relaxed space-y-2 mb-6">
              {language === 'el' ? (
                <p>
                  Ένα άτομο πρέπει να είναι ο <strong className="text-[#1F1B16] font-bold">Βασικός Παίκτης</strong> και να πατήσει «<strong className="text-[#1F1B16] font-bold">Έναρξη της Εμπειρίας</strong>». Ολόκληρη η εμπειρία θα διαδραματιστεί στο <strong className="text-[#1F1B16] font-bold">smartphone</strong> του. Όλοι οι άλλοι συμμετέχοντες πρέπει να ανοίξουν τον ιστότοπο στα <strong className="text-[#1F1B16] font-bold">δικά τους κινητά</strong> και να πατήσουν «<strong className="text-[#1F1B16] font-bold">Επιλογή Χαρακτήρα Υποστήριξης</strong>». Θα λάβουν ειδικές γνώσεις και στοιχεία που μπορούν να βοηθήσουν την ομάδα σε όλη τη διάρκεια της περιπέτειας.
                </p>
              ) : (
                <p>
                  One person should be the <strong className="text-[#1F1B16] font-bold">Main Player</strong> and click ‘<strong className="text-[#1F1B16] font-bold">Start the Experience</strong>’. The entire experience will take place on their <strong className="text-[#1F1B16] font-bold">smartphone</strong>. All other participants should open the website on <strong className="text-[#1F1B16] font-bold">their own phones</strong> and click ‘<strong className="text-[#1F1B16] font-bold">Choose Your Supporting Character</strong>’. They will receive special knowledge and clues that can help the team throughout the adventure.
                </p>
              )}
            </div>

            {/* Action Button & Companion Badge (No Box) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="button"
                onClick={onOpenCharacterSelect}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl border border-[#354A34]/40 bg-[#FBF8F2] hover:bg-[#EDE5D5] hover:border-[#354A34] text-[#1F1B16] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-all shadow-xs hover:shadow-sm cursor-pointer text-center"
              >
                <Users className="w-4 h-4 text-[#A14A3B] shrink-0" strokeWidth={2} />
                <span>
                  {selectedCharacterId !== null
                    ? (language === 'el' ? 'Μετάβαση στη δύναμη του χαρακτήρα σου' : 'Go to your character power')
                    : UI_TEXT.chooseSupportingCharacterBtn[language]}
                </span>
              </button>

              {selectedCharacter && (
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#4A4339] bg-[#EDE5D5]/70 border border-[#D8CEBC] px-3.5 py-2 rounded-xl">
                  <div className="w-6 h-6 rounded-full overflow-hidden shrink-0 border border-[#D8CEBC]">
                    <PortraitImage
                      src={selectedCharacter.portraitUrl}
                      alt={selectedCharacter.name[language]}
                      aspectClassName="w-full h-full"
                    />
                  </div>
                  <span>
                    {UI_TEXT.selectedCompanionLabel[language]}:{' '}
                    <strong className="text-[#1F1B16] font-bold">
                      {selectedCharacter.name[language]}
                    </strong>
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* 3. Discreet Audio Test Trigger at the Bottom */}
          <div className="w-full pt-10 pb-2 flex justify-center">
            <button
              type="button"
              onClick={() => setIsTestModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#D8CEBC] bg-[#FBF8F2] hover:bg-[#EDE5D5] text-[#5A5247] hover:text-[#1F1B16] text-xs font-medium transition-colors cursor-pointer"
            >
              <Headphones className="w-3.5 h-3.5 text-[#354A34]" strokeWidth={1.8} />
              <span>Test QR Audio Landing Page</span>
            </button>
          </div>
        </section>
      )}

      {/* If saved progress exists, keep audio test button at bottom */}
      {hasSavedProgress && (
        <div className="w-full pt-8 pb-6 flex justify-center">
          <button
            type="button"
            onClick={() => setIsTestModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#D8CEBC] bg-[#FBF8F2] hover:bg-[#EDE5D5] text-[#5A5247] hover:text-[#1F1B16] text-xs font-medium transition-colors cursor-pointer"
          >
            <Headphones className="w-3.5 h-3.5 text-[#354A34]" strokeWidth={1.8} />
            <span>Test QR Audio Landing Page</span>
          </button>
        </div>
      )}

      {/* Main Character Confirmation Modal */}
      {isMainCharConfirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F1B16]/65 backdrop-blur-xs"
          onClick={() => setIsMainCharConfirmOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#FBF8F2] border border-[#D8CEBC] shadow-2xl overflow-hidden flex flex-col p-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-xl font-semibold text-[#1F1B16] mb-3">
              {language === 'el' ? 'Παίξτε ως Βασικός Χαρακτήρας;' : 'Play as Main Character?'}
            </h3>
            <p className="text-sm text-[#5A5247] leading-relaxed mb-6">
              {language === 'el'
                ? 'Είστε σίγουροι ότι θέλετε να παίξετε ως βασικός χαρακτήρας και όχι ως ο χαρακτήρας που επιλέξατε;'
                : 'Are you sure you want to play as the main character and not as the character you selected?'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={() => {
                  setIsMainCharConfirmOpen(false);
                  onStartExperience();
                }}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#354A34] hover:bg-[#283A27] text-[#FBF8F2] text-sm font-semibold transition-colors cursor-pointer"
              >
                {language === 'el' ? 'Ναι, Έναρξη Εμπειρίας' : 'Yes, Start Experience'}
              </button>
              <button
                type="button"
                onClick={() => setIsMainCharConfirmOpen(false)}
                className="min-h-[44px] px-5 py-2.5 rounded-xl border border-[#D8CEBC] bg-[#F6F1E7] hover:bg-[#EDE5D5] text-[#5A5247] hover:text-[#1F1B16] text-sm font-semibold transition-colors cursor-pointer"
              >
                {UI_TEXT.cancel[language]}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QR Audio Testing Dialog */}
      {isTestModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-test-title"
          className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F1B16]/65 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl bg-[#FBF8F2] border border-[#D8CEBC] shadow-2xl overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-[#D8CEBC] flex items-center justify-between bg-[#EDE5D5]/70 shrink-0">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-[#354A34]" strokeWidth={1.75} />
                <h2
                  id="qr-test-title"
                  className="font-serif text-lg font-semibold text-[#1F1B16]"
                >
                  Test QR Audio Landing Page
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsTestModalOpen(false)}
                className="w-8 h-8 rounded-full text-[#5A5247] hover:text-[#1F1B16] hover:bg-[#D8CEBC]/50 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>

            <div className="p-5 overflow-y-auto max-h-[70dvh] space-y-2.5">
              <p className="text-xs text-[#5A5247] leading-relaxed mb-3">
                Select a stop below to test its QR code landing page. Each opens with its dedicated URL parameter and audio file:
              </p>

              {VALID_AUDIO_KEYS.map((key) => {
                const item = QR_AUDIO_ITEMS[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setIsTestModalOpen(false);
                      onOpenAudioTest(key);
                    }}
                    className="w-full text-left p-3 rounded-xl border border-[#D8CEBC] bg-[#F6F1E7] hover:bg-[#EDE5D5] hover:border-[#354A34] transition-all flex items-start justify-between gap-3 cursor-pointer group"
                  >
                    <div className="min-w-0">
                      <p className="font-serif text-sm sm:text-base font-semibold text-[#1F1B16] leading-snug group-hover:text-[#354A34]">
                        {item.title[language]}
                      </p>
                      <p className="text-xs text-[#5A5247] mt-0.5">
                        {item.locationName[language]}
                      </p>
                      <p className="text-[11px] font-mono text-[#A14A3B] mt-1">
                        ?audio={key} <span className="text-[#5A5247]">({item.filename})</span>
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#5A5247] group-hover:text-[#354A34] shrink-0 mt-1" />
                  </button>
                );
              })}
            </div>

            <div className="px-5 py-3 border-t border-[#D8CEBC] bg-[#EDE5D5]/50 flex justify-end shrink-0">
              <button
                type="button"
                onClick={() => setIsTestModalOpen(false)}
                className="px-4 py-1.5 rounded-xl border border-[#D8CEBC] bg-[#FBF8F2] text-xs font-semibold text-[#5A5247] hover:text-[#1F1B16] transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
