import { useState, useRef, useEffect } from 'react';
import { ArrowRight, Award, CheckCircle2, ShieldCheck, Stamp } from 'lucide-react';
import { UI_TEXT } from '../data/experienceContent';
import type { Language } from '../types/game';

interface HealthCommitmentChallengeProps {
  language: Language;
  disabled?: boolean;
  onCompleteStage: () => void;
}

export function HealthCommitmentChallenge({
  language,
  disabled = false,
  onCompleteStage,
}: HealthCommitmentChallengeProps) {
  const [comitterName, setComitterName] = useState('');
  const [isHolding, setIsHolding] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0); // 0 to 100
  const [isStamped, setIsStamped] = useState(false);

  const holdIntervalRef = useRef<number | null>(null);
  const HOLD_DURATION_MS = 1000; // 1 second
  const STEP_MS = 30;

  const startHolding = () => {
    if (isStamped || disabled) return;
    setIsHolding(true);
    const startTime = Date.now();

    if (holdIntervalRef.current !== null) {
      window.clearInterval(holdIntervalRef.current);
    }

    holdIntervalRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(100, (elapsed / HOLD_DURATION_MS) * 100);
      setHoldProgress(progress);

      if (progress >= 100) {
        if (holdIntervalRef.current !== null) {
          window.clearInterval(holdIntervalRef.current);
          holdIntervalRef.current = null;
        }
        setIsHolding(false);
        setIsStamped(true);
      }
    }, STEP_MS);
  };

  const stopHolding = () => {
    if (isStamped || disabled) return;
    if (holdIntervalRef.current !== null) {
      window.clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
    setIsHolding(false);
    if (holdProgress < 100) {
      setHoldProgress(0);
    }
  };

  useEffect(() => {
    return () => {
      if (holdIntervalRef.current !== null) {
        window.clearInterval(holdIntervalRef.current);
      }
    };
  }, []);

  return (
    <div className="animate-fade-in rounded-2xl bg-[#FBF8F2] border border-[#D8CEBC] p-5 sm:p-8 shadow-xs">
      <div className="mb-6 pb-5 border-b border-[#D8CEBC]">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#354A34] mb-2">
          <ShieldCheck className="w-4 h-4 shrink-0" strokeWidth={2} />
          <span>{UI_TEXT.commitmentTitle[language]}</span>
        </div>
        <h2 className="font-serif text-xl sm:text-3xl font-semibold text-[#1F1B16] leading-snug">
          {UI_TEXT.commitmentTitle[language]}
        </h2>
      </div>

      {/* Commitment Text Box */}
      <div className="rounded-2xl bg-[#EDE5D5]/70 border border-[#354A34]/30 p-6 sm:p-8 mb-6 relative overflow-hidden shadow-inner">
        <p className="font-serif text-lg sm:text-2xl text-[#1F1B16] leading-relaxed italic mb-6">
          “{UI_TEXT.commitmentText[language]}”
        </p>

        {/* Name input section */}
        <div className="mt-4 pt-4 border-t border-[#D8CEBC]/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="w-full sm:max-w-md">
            <label htmlFor="comitter-name" className="block text-xs font-semibold uppercase tracking-wider text-[#5A5247] mb-1.5">
              {language === 'el' ? 'Όνομα ή Ομάδα' : 'Name or Group Name'}
            </label>
            <input
              id="comitter-name"
              type="text"
              value={comitterName}
              onChange={(e) => setComitterName(e.target.value)}
              placeholder={UI_TEXT.commitmentNamePlaceholder[language]}
              className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-[#D8CEBC] bg-[#FBF8F2] text-[#1F1B16] text-sm sm:text-base focus:outline-none focus:border-[#354A34] focus:ring-2 focus:ring-[#354A34]/20 transition-all shadow-xs"
            />
          </div>

          {comitterName.trim() && (
            <div className="animate-fade-in flex items-center gap-2 text-sm sm:text-base text-[#354A34] font-serif font-semibold bg-[#FBF8F2] border border-[#354A34]/40 px-4 py-2.5 rounded-xl shadow-xs">
              <Award className="w-4 h-4 text-[#A14A3B] shrink-0" strokeWidth={2} />
              <span>
                {UI_TEXT.commitmentNameLabel[language]}{' '}
                <strong className="text-[#1F1B16] font-bold">{comitterName}</strong>
              </span>
            </div>
          )}
        </div>

        {/* Visual Stamp / Seal Overlay Badge when Stamped */}
        {isStamped && (
          <div className="absolute right-4 bottom-4 sm:right-6 sm:bottom-6 animate-reward-modal pointer-events-none rotate-[-8deg]">
            <div className="rounded-2xl bg-[#A14A3B] text-[#FBF8F2] px-4 py-2 shadow-xl border-2 border-[#FBF8F2] flex items-center gap-2">
              <Stamp className="w-5 h-5 shrink-0" strokeWidth={2.2} />
              <div className="text-left leading-tight">
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-90">HIPPOCRATES SEAL</p>
                <p className="font-serif text-xs font-bold">OFFICIAL COMMITMENT</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Stamp / Hold Button section */}
      <div className="mb-8 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#F6F1E7] border border-[#D8CEBC]">
        {isStamped ? (
          <div className="animate-fade-in flex items-center gap-2 text-[#354A34] font-semibold text-base sm:text-lg">
            <CheckCircle2 className="w-6 h-6 text-[#354A34] shrink-0" strokeWidth={2.25} />
            <span>{UI_TEXT.commitmentSealedBadge[language]}</span>
          </div>
        ) : (
          <div className="w-full max-w-sm flex flex-col items-center">
            <p className="text-xs text-[#5A5247] mb-3 text-center">
              {language === 'el' ? 'Πατήστε και κρατήστε πατημένο το κουμπί για 1 δευτερόλεπτο για να εφαρμόσετε τη σφραγίδα.' : 'Press and hold the button for 1 second to stamp your commitment.'}
            </p>
            <button
              type="button"
              onMouseDown={startHolding}
              onMouseUp={stopHolding}
              onMouseLeave={stopHolding}
              onTouchStart={startHolding}
              onTouchEnd={stopHolding}
              className="relative w-full min-h-[56px] rounded-2xl bg-[#354A34] hover:bg-[#283A27] text-[#FBF8F2] font-serif text-lg font-bold tracking-wide inline-flex items-center justify-center gap-2.5 overflow-hidden shadow-xl transition-all select-none cursor-pointer"
            >
              {/* Progress fill bar */}
              <div
                className="absolute inset-y-0 left-0 bg-[#A14A3B]/75 transition-all pointer-events-none"
                style={{ width: `${holdProgress}%` }}
                aria-hidden="true"
              />
              <Stamp className="relative z-10 w-5 h-5 text-[#E5C16C] shrink-0" strokeWidth={2} />
              <span className="relative z-10">
                {isHolding ? `${Math.round(holdProgress)}% — ` : ''}{UI_TEXT.sealMyCommitmentBtn[language]}
              </span>
            </button>
          </div>
        )}
      </div>

      {disabled && (
        <div
          role="status"
          className="animate-fade-in sheen-overlay mb-6 rounded-xl bg-[#354A34]/12 border border-[#354A34]/35 px-4 py-3 text-sm font-medium text-[#283A27] flex items-center gap-2.5"
        >
          <CheckCircle2 className="w-4 h-4 text-[#354A34] shrink-0" strokeWidth={2.25} />
          <span>{UI_TEXT.commitmentConfirmedFeedback[language]}</span>
        </div>
      )}

      {/* Continue Button (enabled only when stamped) */}
      <div className="pt-5 border-t border-[#D8CEBC] flex justify-end">
        <button
          type="button"
          disabled={!isStamped || disabled}
          onClick={onCompleteStage}
          className={`w-full sm:w-auto min-h-[50px] px-7 py-3 rounded-xl text-[#FBF8F2] text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-sm ${
            disabled
              ? 'bg-[#283A27] disabled:opacity-100 cursor-default'
              : !isStamped
              ? 'bg-[#354A34] opacity-45 cursor-not-allowed'
              : 'bg-[#354A34] hover:bg-[#283A27] cursor-pointer'
          }`}
        >
          {disabled ? (
            <>
              <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={2.25} />
              <span>{UI_TEXT.commitmentConfirmedBadge[language]}</span>
            </>
          ) : (
            <>
              <span>{UI_TEXT.continueButton[language]}</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
