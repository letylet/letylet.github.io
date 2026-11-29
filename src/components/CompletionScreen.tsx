import { useState } from 'react';
import {
  Award,
  Calendar,
  Check,
  Download,
  MapPin,
  RotateCcw,
  Share2,
} from 'lucide-react';
import { PICKUP_LOCATIONS, UI_TEXT } from '../data/experienceContent';
import type { Language, PlantIllustrationId } from '../types/game';
import { generateJourneyPdf } from '../utils/pdfGenerator';

interface CompletionScreenProps {
  language: Language;
  completedAt: string | null;
  completionCode: string | null;
  selectedCharacterId: string | null;
  unlockedPlantIds: PlantIllustrationId[];
  onRestart: () => void;
}

export function CompletionScreen({
  language,
  completedAt,
  completionCode,
  selectedCharacterId,
  unlockedPlantIds,
  onRestart,
}: CompletionScreenProps) {
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const dateObj = completedAt ? new Date(completedAt) : new Date();
  const formattedDate = new Intl.DateTimeFormat(language === 'el' ? 'el-GR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(dateObj);

  const verifiedCode = completionCode ?? 'HIPP-LAR-06';

  const handleDownloadPdf = async () => {
    setIsDownloadingPdf(true);
    try {
      await generateJourneyPdf({
        language,
        completionDateFormatted: formattedDate,
        completionCode: verifiedCode,
        selectedCharacterId,
        unlockedPlantIds,
      });
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: UI_TEXT.brandTitle[language],
      text: UI_TEXT.sharePrompt[language],
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
    } catch {
      // User cancelled native share or share failed — fall through to clipboard
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareFeedback(UI_TEXT.linkCopied[language]);
      window.setTimeout(() => setShareFeedback(null), 3500);
    } catch {
      setShareFeedback(window.location.href);
    }
  };

  return (
    <section className="animate-fade-in max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-12 space-y-6 sm:space-y-8">
      {/* Celebration Hero */}
      <div className="rounded-2xl bg-[#FBF8F2] border border-[#D8CEBC] border-t-4 border-t-[#354A34] overflow-hidden shadow-xs">
        <div className="p-4 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] font-semibold text-[#354A34] mb-2">
            <span className="inline-flex items-center gap-1.5">
              <Award className="w-4 h-4 shrink-0" strokeWidth={2} />
              <span>{UI_TEXT.brandLocation[language]}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#A14A3B]">{UI_TEXT.walkMilestoneBadge[language]}</span>
          </div>

          <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-semibold text-[#1F1B16] leading-tight mb-3.5 sm:mb-4">
            {UI_TEXT.congratulationsTitle[language]}
          </h1>

          <p className="text-sm sm:text-lg text-[#3D362D] leading-relaxed max-w-3xl mb-6 sm:mb-7">
            {UI_TEXT.congratulationsSummary[language]}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isDownloadingPdf}
              className="min-h-[52px] px-7 py-3.5 rounded-xl bg-[#354A34] hover:bg-[#283A27] disabled:opacity-60 text-[#FBF8F2] text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-colors shadow-sm cursor-pointer"
            >
              <Download className="w-5 h-5 shrink-0" strokeWidth={1.85} />
              <span>
                {isDownloadingPdf
                  ? UI_TEXT.generatingPdf[language]
                  : UI_TEXT.downloadJourney[language]}
              </span>
            </button>

            <button
              type="button"
              onClick={onRestart}
              className="min-h-[52px] px-5 py-3 rounded-xl border border-[#D8CEBC] bg-[#F6F1E7] hover:bg-[#EDE5D5] text-[#1F1B16] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              <span>{UI_TEXT.playAgain[language]}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Physical Certificate & Personalized Advice Verification */}
      <div
        className="animate-fade-in rounded-2xl bg-[#FBF8F2] border border-[#D8CEBC] p-4 sm:p-8 shadow-xs"
        style={{ animationDelay: '150ms' }}
      >
        <h2 className="font-serif text-xl sm:text-3xl font-semibold text-[#1F1B16] mb-2.5 sm:mb-3">
          {UI_TEXT.physicalRewardTitle[language]}
        </h2>
        <p className="text-sm sm:text-base text-[#3D362D] leading-relaxed mb-5 sm:mb-6 max-w-3xl">
          {UI_TEXT.physicalRewardBody[language]}
        </p>

        {/* Completion Date Strip */}
        <div className="sheen-overlay rounded-xl bg-[#EDE5D5]/75 border border-[#354A34]/35 p-4 sm:p-5 mb-5 sm:mb-6">
          <div className="flex items-start gap-3 min-w-0">
            <Calendar className="w-5 h-5 text-[#354A34] shrink-0 mt-0.5" strokeWidth={1.75} />
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wider text-[#5A5247] font-semibold">
                {UI_TEXT.completionDateLabel[language]}
              </p>
              <p className="text-base font-semibold text-[#1F1B16] tabular-nums mt-0.5">
                {formattedDate}
              </p>
            </div>
          </div>
        </div>

        {/* Placeholder Pickup Locations */}
        <h3 className="text-xs uppercase tracking-[0.12em] font-semibold text-[#A14A3B] mb-3">
          {UI_TEXT.pickupAddressesHeading[language]}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
          {PICKUP_LOCATIONS.map((loc) => (
            <div
              key={loc.id}
              className="rounded-xl bg-[#F6F1E7] border border-[#D8CEBC] p-4 flex items-start gap-3"
            >
              <MapPin className="w-5 h-5 text-[#A14A3B] shrink-0 mt-0.5" strokeWidth={1.75} />
              <div className="min-w-0">
                <p className="font-serif text-base sm:text-lg font-semibold text-[#1F1B16] leading-snug">
                  {loc.title[language]}
                </p>
                <p className="text-sm text-[#3D362D] mt-1 break-words">{loc.address[language]}</p>
                <p className="text-xs text-[#5A5247] mt-1.5 tabular-nums">{loc.hours[language]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Share the Experience */}
      <div className="rounded-2xl bg-[#EDE5D5]/70 border border-[#D8CEBC] p-4 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="font-serif text-lg sm:text-xl text-[#1F1B16] max-w-xl leading-snug">
          {UI_TEXT.sharePrompt[language]}
        </p>

        <div className="flex flex-col items-stretch sm:items-end gap-2 shrink-0">
          <button
            type="button"
            onClick={handleShare}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-[#A14A3B] hover:bg-[#893C2F] text-[#FBF8F2] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span>{UI_TEXT.shareExperience[language]}</span>
          </button>

          {shareFeedback && (
            <p
              role="status"
              className="text-xs font-medium text-[#354A34] inline-flex items-center gap-1"
            >
              <Check className="w-3.5 h-3.5" strokeWidth={2.25} />
              <span>{shareFeedback}</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
