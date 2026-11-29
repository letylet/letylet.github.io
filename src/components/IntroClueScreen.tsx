import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { ASSETS, UI_TEXT } from '../data/experienceContent';
import type { AssistantExpression, Language } from '../types/game';
import { PortraitImage } from './PortraitImage';

interface IntroClueScreenProps {
  language: Language;
  onArriveFirstLocation: () => void;
}

export function IntroClueScreen({
  language,
  onArriveFirstLocation,
}: IntroClueScreenProps) {
  const [showSecondBox, setShowSecondBox] = useState(false);
  const secondBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    Object.values(ASSETS.assistantPortraits).forEach((url) => {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = url;
    });
  }, []);

  useEffect(() => {
    if (showSecondBox && secondBoxRef.current) {
      secondBoxRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [showSecondBox]);

  const expression: AssistantExpression = showSecondBox ? 'happy' : 'confused';

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-4 sm:py-8">
      <div className="flex flex-col items-center">
        {/* Centered Frameless Assistant Portrait & Name */}
        <div className="flex flex-col items-center text-center mb-5 sm:mb-6">
          <div className="w-36 sm:w-44 md:w-48 shrink-0">
            <PortraitImage
              src={ASSETS.assistantPortraits[expression]}
              alt={UI_TEXT.introSpeakerName[language]}
              aspectClassName="aspect-square w-full"
              frameless
            />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1B16] leading-snug mt-1">
            {UI_TEXT.introSpeakerName[language]}
          </h2>
        </div>

        {/* Conversational Dialogue Boxes */}
        <div className="w-full max-w-2xl flex flex-col gap-4 sm:gap-5">
          {/* First Dialogue Box (single clean box, short reply inside button) */}
          <div className="animate-chat-box rounded-2xl bg-[#FBF8F2] border border-[#D8CEBC] p-5 sm:p-7 shadow-xs">
            <p className="font-serif text-lg sm:text-xl text-[#1F1B16] leading-relaxed">
              “{UI_TEXT.introFirstMessage[language]}”
            </p>

            <div
              className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                showSecondBox
                  ? 'grid-rows-[0fr] opacity-0 mt-0 pointer-events-none'
                  : 'grid-rows-[1fr] opacity-100 mt-5 sm:mt-6'
              }`}
              aria-hidden={showSecondBox}
            >
              <div className="overflow-hidden flex justify-end">
                <button
                  type="button"
                  tabIndex={showSecondBox ? -1 : 0}
                  onClick={() => setShowSecondBox(true)}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-[#354A34] hover:bg-[#283A27] text-[#FBF8F2] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{UI_TEXT.introReplyButton[language]}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>

          {/* Second Dialogue Box: Direct Instruction to Go to the Fountain */}
          {showSecondBox && (
            <div
              ref={secondBoxRef}
              className="animate-chat-box rounded-2xl bg-[#FBF8F2] border border-[#A14A3B]/45 p-5 sm:p-7 shadow-xs space-y-5"
            >
              <p className="font-serif text-lg sm:text-xl text-[#1F1B16] leading-relaxed">
                “{UI_TEXT.introFirstDestinationText[language]}”
              </p>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onArriveFirstLocation}
                  className="w-full sm:w-auto min-h-[50px] px-7 py-3 rounded-xl bg-[#354A34] hover:bg-[#283A27] text-[#FBF8F2] text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
                >
                  <MapPin className="w-4 h-4 shrink-0" strokeWidth={2} />
                  <span>{UI_TEXT.iveArrived[language]}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
