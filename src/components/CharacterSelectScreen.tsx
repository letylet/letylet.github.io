import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, ArrowLeft, Check, ChevronLeft, ChevronRight, Lock } from 'lucide-react';
import { CHARACTERS, UI_TEXT } from '../data/experienceContent';
import type { Language } from '../types/game';
import { PortraitImage } from './PortraitImage';

interface CharacterSelectScreenProps {
  language: Language;
  initialSelectedId: string | null;
  onConfirmCharacter: (characterId: string) => void;
  onReturnWelcome: () => void;
}

export function CharacterSelectScreen({
  language,
  initialSelectedId,
  onConfirmCharacter,
  onReturnWelcome,
}: CharacterSelectScreenProps) {
  const [draftCharacterId, setDraftCharacterId] = useState<string>(
    initialSelectedId ?? CHARACTERS[0].id
  );
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const isProgrammaticScrollRef = useRef<boolean>(false);

  const activeIndex = Math.max(
    0,
    CHARACTERS.findIndex((c) => c.id === draftCharacterId)
  );

  const scrollToSlide = (index: number, smooth = true) => {
    const container = carouselRef.current;
    const slide = slideRefs.current[index];
    if (!container || !slide) return;

    const targetLeft =
      slide.offsetLeft - (container.clientWidth - slide.offsetWidth) / 2;

    isProgrammaticScrollRef.current = true;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: smooth ? 'smooth' : 'auto',
    });
    window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 450);
  };

  useEffect(() => {
    scrollToSlide(activeIndex, false);
    // Center initially selected character once on mount without vertical scroll jump
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectCharacter = (index: number, shouldScrollMobile = true) => {
    const target = CHARACTERS[index];
    if (!target) return;
    setDraftCharacterId(target.id);
    setIsConfirmed(false);
    if (shouldScrollMobile) {
      scrollToSlide(index, true);
    }
  };

  const handleCarouselScroll = () => {
    if (isProgrammaticScrollRef.current) return;
    const container = carouselRef.current;
    if (!container) return;

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = activeIndex;
    let closestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const distance = Math.abs(containerCenter - slideCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = idx;
      }
    });

    if (closestIndex !== activeIndex && CHARACTERS[closestIndex]) {
      setDraftCharacterId(CHARACTERS[closestIndex].id);
      setIsConfirmed(false);
    }
  };

  const handleConfirm = () => {
    onConfirmCharacter(draftCharacterId);
    setIsConfirmed(true);
  };

  const confirmedCharacter = CHARACTERS.find((c) => c.id === draftCharacterId);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-12">
      <div className="mb-5 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D8CEBC] pb-4 sm:pb-6">
        <div className="max-w-2xl">
          <button
            type="button"
            onClick={onReturnWelcome}
            className="min-h-[40px] mb-2.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#5A5247] hover:text-[#1F1B16] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>{UI_TEXT.returnToWelcome[language]}</span>
          </button>
          <h1 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1F1B16] mb-1.5 sm:mb-2">
            {UI_TEXT.characterScreenTitle[language]}
          </h1>
          <p className="text-sm sm:text-base text-[#5A5247] leading-relaxed">
            {UI_TEXT.characterScreenSubtitle[language]}
          </p>
        </div>
      </div>

      {/* Prominent Visible Notice: Once selected, character cannot be changed */}
      <div
        role="alert"
        className="mb-6 rounded-2xl bg-[#A14A3B]/10 border border-[#A14A3B]/35 p-3.5 sm:p-4 flex items-center gap-3 text-xs sm:text-sm text-[#7D3225] shadow-xs"
      >
        <span className="w-8 h-8 rounded-full bg-[#A14A3B]/15 text-[#A14A3B] flex items-center justify-center shrink-0">
          <AlertTriangle className="w-4 h-4" strokeWidth={2.2} />
        </span>
        <p className="font-semibold text-[#8C2C1D]">
          {UI_TEXT.characterPermanentNotice[language]}
        </p>
      </div>

      {/* Mobile Carousel (< md) */}
      <div className="md:hidden">
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-[9vw] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="region"
          aria-roledescription="carousel"
          aria-label={UI_TEXT.characterScreenTitle[language]}
        >
          {CHARACTERS.map((character, idx) => {
            const isSelected = draftCharacterId === character.id;
            return (
              <button
                key={character.id}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => handleSelectCharacter(idx, true)}
                aria-pressed={isSelected}
                className={`w-[82vw] max-w-[330px] shrink-0 snap-center text-left rounded-2xl border transition-all overflow-hidden flex flex-col cursor-pointer ${
                  isSelected
                    ? 'bg-[#FBF8F2] border-[#354A34] ring-2 ring-[#354A34]/20 shadow-md'
                    : 'bg-[#FBF8F2]/85 border-[#D8CEBC] opacity-90'
                }`}
              >
                <div className="w-full overflow-hidden border-b border-[#D8CEBC] bg-[#EDE5D5]">
                  <PortraitImage
                    src={character.portraitUrl}
                    alt={character.name[language]}
                    aspectClassName="aspect-[4/3] w-full"
                  />
                </div>

                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#A14A3B] font-semibold">
                        {character.role[language]}
                      </p>
                      <h2 className="font-serif text-xl font-semibold text-[#1F1B16]">
                        {character.name[language]}
                      </h2>
                    </div>
                    {isSelected && (
                      <span className="w-6 h-6 rounded-full bg-[#354A34] text-[#FBF8F2] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" strokeWidth={2.25} />
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-[#3D362D] leading-relaxed mt-1.5 mb-3 flex-1">
                    {character.description[language]}
                  </p>

                  <div className="pt-2.5 border-t border-[#D8CEBC]/80">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#354A34]">
                      {character.specialAbilityLabel[language]}
                    </p>
                    <p className="text-xs text-[#5A5247] leading-relaxed mt-0.5">
                      {character.specialAbility[language]}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Carousel Prev / Dots / Next Controls */}
        <div className="mt-3 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() =>
              handleSelectCharacter(
                (activeIndex - 1 + CHARACTERS.length) % CHARACTERS.length,
                true
              )
            }
            aria-label="Previous character"
            className="w-10 h-10 rounded-xl border border-[#D8CEBC] bg-[#FBF8F2] hover:border-[#354A34] text-[#1F1B16] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={2} />
          </button>

          <div className="flex items-center gap-2">
            {CHARACTERS.map((character, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={character.id}
                  type="button"
                  onClick={() => handleSelectCharacter(idx, true)}
                  aria-label={character.name[language]}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    isCurrent
                      ? 'w-7 bg-[#354A34]'
                      : 'w-2.5 bg-[#D8CEBC] hover:bg-[#B6AA96]'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              handleSelectCharacter((activeIndex + 1) % CHARACTERS.length, true)
            }
            aria-label="Next character"
            className="w-10 h-10 rounded-xl border border-[#D8CEBC] bg-[#FBF8F2] hover:border-[#354A34] text-[#1F1B16] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Desktop Grid (md+) */}
      <div className="hidden md:grid md:grid-cols-3 gap-6">
        {CHARACTERS.map((character, idx) => {
          const isSelected = draftCharacterId === character.id;
          return (
            <button
              key={character.id}
              type="button"
              onClick={() => handleSelectCharacter(idx, false)}
              aria-pressed={isSelected}
              className={`text-left rounded-2xl border transition-all overflow-hidden flex flex-col cursor-pointer ${
                isSelected
                  ? 'bg-[#FBF8F2] border-[#354A34] ring-2 ring-[#354A34]/20 shadow-md -translate-y-0.5'
                  : 'bg-[#FBF8F2]/85 border-[#D8CEBC] hover:border-[#A14A3B]/60 hover:-translate-y-0.5 hover:shadow-sm'
              }`}
            >
              <div className="w-full overflow-hidden border-b border-[#D8CEBC] bg-[#EDE5D5]">
                <PortraitImage
                  src={character.portraitUrl}
                  alt={character.name[language]}
                  aspectClassName="aspect-square w-full"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A14A3B] font-semibold">
                      {character.role[language]}
                    </p>
                    <h2 className="font-serif text-2xl font-semibold text-[#1F1B16]">
                      {character.name[language]}
                    </h2>
                  </div>
                  {isSelected && (
                    <span className="w-7 h-7 rounded-full bg-[#354A34] text-[#FBF8F2] flex items-center justify-center shrink-0 mt-1">
                      <Check className="w-4 h-4" strokeWidth={2.25} />
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#3D362D] leading-relaxed mt-2 mb-4 flex-1">
                  {character.description[language]}
                </p>

                <div className="pt-3 border-t border-[#D8CEBC]/80">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#354A34]">
                    {character.specialAbilityLabel[language]}
                  </p>
                  <p className="text-xs text-[#5A5247] leading-relaxed mt-1">
                    {character.specialAbility[language]}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Confirmation Banner (positioned near action controls to avoid pushing cards down) */}
      {isConfirmed && confirmedCharacter && (
        <div
          role="status"
          className="animate-fade-up mt-6 sm:mt-8 rounded-2xl bg-[#354A34]/10 border border-[#354A34]/30 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#354A34] text-[#FBF8F2] flex items-center justify-center shrink-0 mt-0.5">
              <Check className="w-4 h-4" strokeWidth={2.25} />
            </div>
            <div className="min-w-0">
              <p className="font-serif text-lg font-semibold text-[#1F1B16] leading-snug">
                {UI_TEXT.characterConfirmedHeading[language]} — {confirmedCharacter.name[language]}
              </p>
              <p className="text-sm text-[#3D362D] mt-0.5">
                {UI_TEXT.characterConfirmedNote[language]}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onReturnWelcome}
            className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-[#354A34] hover:bg-[#283A27] text-[#FBF8F2] text-sm font-semibold text-center shrink-0 transition-colors cursor-pointer"
          >
            {UI_TEXT.returnToWelcome[language]}
          </button>
        </div>
      )}

      {/* Confirmation Action */}
      <div className="mt-6 sm:mt-8 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3">
        <button
          type="button"
          onClick={onReturnWelcome}
          className="min-h-[48px] px-5 py-3 rounded-xl border border-[#D8CEBC] bg-[#FBF8F2] text-[#1F1B16] hover:bg-[#EDE5D5] text-sm font-medium transition-colors cursor-pointer text-center"
        >
          {UI_TEXT.returnToWelcome[language]}
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          className="min-h-[48px] px-7 py-3 rounded-xl bg-[#354A34] hover:bg-[#283A27] text-[#FBF8F2] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer text-center"
        >
          {isConfirmed ? (
            <>
              <Lock className="w-4 h-4 shrink-0" strokeWidth={2} />
              <span>{UI_TEXT.characterLockedBadge[language]}</span>
            </>
          ) : (
            <span>{UI_TEXT.confirmCharacter[language]}</span>
          )}
        </button>
      </div>
    </section>
  );
}
