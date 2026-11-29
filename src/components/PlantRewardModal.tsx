import { CheckCircle2, Sparkles } from 'lucide-react';
import { PLANTS, UI_TEXT } from '../data/experienceContent';
import type { Language, PlantIllustrationId } from '../types/game';
import { BotanicalPlate } from './BotanicalPlate';

interface PlantRewardModalProps {
  language: Language;
  plantId: PlantIllustrationId | null;
  onContinue: () => void;
}

export function PlantRewardModal({
  language,
  plantId,
  onContinue,
}: PlantRewardModalProps) {
  if (!plantId) return null;
  const plant = PLANTS[plantId];

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#1F1B16]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="plant-reward-title"
    >
      <div
        key={plant.id}
        className="animate-reward-modal w-full max-w-[340px] sm:max-w-lg max-h-[calc(100dvh-2rem)] rounded-2xl bg-[#FBF8F2] border border-[#CBBFA8] shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Animated Olive & Gold Archival Header */}
        <div className="reward-header-bg border-b border-[#B8892B]/45 px-3.5 sm:px-6 py-3 sm:py-4 flex items-center gap-2.5 sm:gap-3 shrink-0 shadow-xs">
          <span className="animate-sparkle-pop relative z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#B8892B]/25 text-[#F6DF98] ring-2 ring-[#E5C16C]/45 flex items-center justify-center shrink-0">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2} />
          </span>
          <h2
            id="plant-reward-title"
            className="relative z-10 font-serif text-base sm:text-2xl font-semibold text-[#FBF8F2] leading-snug drop-shadow-xs"
          >
            {UI_TEXT.plantRewardBanner[language]}
          </h2>
        </div>

        <div className="p-3.5 sm:p-6 overflow-y-auto archival-scrollbar">
          {/* Compact Top Part: Image Box Matches Image Proportions + Celebratory Halo */}
          <div className="flex flex-row gap-3 sm:gap-5 items-center">
            <div className="relative w-[74px] sm:w-32 shrink-0">
              {/* Radiant Halo Burst */}
              <span
                aria-hidden="true"
                className="animate-reward-halo pointer-events-none absolute -inset-2 rounded-full bg-radial from-[#B8892B]/35 via-[#A14A3B]/15 to-transparent"
              />
              {/* Twinkling Sparkle Glints */}
              <Sparkles
                aria-hidden="true"
                className="animate-glint-twinkle pointer-events-none absolute -top-2 -right-2 w-4 h-4 text-[#B8892B] z-10"
                style={{ animationDelay: '220ms' }}
                strokeWidth={2}
              />
              <Sparkles
                aria-hidden="true"
                className="animate-glint-twinkle pointer-events-none absolute -bottom-1.5 -left-1.5 w-3.5 h-3.5 text-[#A14A3B] z-10"
                style={{ animationDelay: '360ms' }}
                strokeWidth={2}
              />

              <div className="animate-botanical-bloom relative">
                <BotanicalPlate plantId={plant.id} className="w-full" />
              </div>
            </div>

            <div
              className="animate-fade-up flex-1 text-left min-w-0"
              style={{ animationDelay: '200ms' }}
            >
              <p className="text-[11px] sm:text-xs italic text-[#A14A3B] font-serif leading-tight">
                {plant.botanicalName}
              </p>
              <h3 className="font-serif text-base sm:text-2xl font-semibold text-[#1F1B16] mt-0.5 mb-0.5 sm:mb-1.5 leading-tight">
                {plant.name[language]}
              </h3>
              <p className="text-[11px] sm:text-sm text-[#3D362D] leading-snug sm:leading-relaxed">
                {plant.shortDescription[language]}
              </p>
            </div>
          </div>

          {/* Botanical Field Notes with Terracotta Titles */}
          <div className="mt-3 sm:mt-5 space-y-2 sm:space-y-3">
            <div
              className="animate-fade-up rounded-xl bg-[#F6F1E7] border border-[#D8CEBC]/85 p-2.5 sm:p-4"
              style={{ animationDelay: '300ms' }}
            >
              <p className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold text-[#A14A3B]">
                {UI_TEXT.historicalContextLabel[language]}
              </p>
              <p className="text-[11px] sm:text-sm text-[#3D362D] leading-snug sm:leading-relaxed mt-1">
                {plant.historicalContext[language]}
              </p>
            </div>
            <div
              className="animate-fade-up rounded-xl bg-[#F6F1E7] border border-[#D8CEBC]/85 p-2.5 sm:p-4"
              style={{ animationDelay: '390ms' }}
            >
              <p className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold text-[#A14A3B]">
                {UI_TEXT.traditionalUsesLabel[language]}
              </p>
              <p className="text-[11px] sm:text-sm text-[#3D362D] leading-snug sm:leading-relaxed mt-1">
                {plant.traditionalUses[language]}
              </p>
            </div>
          </div>

          <div
            className="animate-fade-up mt-3 sm:mt-5 flex justify-end"
            style={{ animationDelay: '470ms' }}
          >
            <button
              type="button"
              onClick={onContinue}
              className="sheen-overlay w-full sm:w-auto min-h-[44px] sm:min-h-[48px] px-5 sm:px-7 py-2.5 sm:py-3 rounded-xl bg-[#354A34] hover:bg-[#283A27] text-[#FBF8F2] text-xs sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={2} />
              <span>{UI_TEXT.addToCollection[language]}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
