import { ArrowLeft, BookOpen } from 'lucide-react';
import { PLANTS, UI_TEXT } from '../data/experienceContent';
import type { Language, PlantIllustrationId } from '../types/game';
import { BotanicalPlate } from './BotanicalPlate';

interface PlantCollectionViewProps {
  language: Language;
  unlockedPlantIds: PlantIllustrationId[];
  onClose: () => void;
}

export function PlantCollectionView({
  language,
  unlockedPlantIds,
  onClose,
}: PlantCollectionViewProps) {
  const discoveredPlants = unlockedPlantIds
    .map((id) => PLANTS[id])
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="animate-fade-in max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-10">
      <div className="mb-6 sm:mb-8 pb-4 sm:pb-5 border-b border-[#D8CEBC] flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] mb-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#354A34] hover:text-[#283A27] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span>{UI_TEXT.closeCollection[language]}</span>
          </button>
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-[#354A34] shrink-0" strokeWidth={1.75} />
            <h1 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1F1B16] leading-tight">
              {UI_TEXT.collectionTitle[language]}
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#5A5247] mt-1.5">
            {UI_TEXT.collectionSubtitle[language]}
          </p>
        </div>

        <p className="text-sm font-medium text-[#354A34] tabular-nums shrink-0">
          {UI_TEXT.discoveredCountLabel[language]}: {discoveredPlants.length} / 6
        </p>
      </div>

      {discoveredPlants.length === 0 ? (
        <div className="rounded-2xl bg-[#FBF8F2] border border-[#D8CEBC] p-6 sm:p-8 text-center text-[#5A5247]">
          <p className="font-serif text-lg">{UI_TEXT.collectionEmpty[language]}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {discoveredPlants.map((plant) => (
            <article
              key={plant.id}
              className="rounded-2xl bg-[#FBF8F2] border border-[#D8CEBC] overflow-hidden flex flex-col shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-[#354A34]/45"
            >
              <div className="pt-5 sm:pt-6 px-4 sm:px-5 flex items-center justify-center">
                <div className="w-44 sm:w-52">
                  <BotanicalPlate plantId={plant.id} className="w-full" />
                </div>
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col">
                <p className="text-xs italic font-serif text-[#A14A3B]">
                  {plant.botanicalName}
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#1F1B16] mt-0.5 mb-2">
                  {plant.name[language]}
                </h2>
                <p className="text-sm text-[#3D362D] leading-relaxed mb-4">
                  {plant.shortDescription[language]}
                </p>

                <div className="mt-auto pt-3.5 border-t border-[#D8CEBC]/80 space-y-2.5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#A14A3B]">
                      {UI_TEXT.historicalContextLabel[language]}
                    </p>
                    <p className="text-xs sm:text-sm text-[#5A5247] leading-relaxed mt-0.5">
                      {plant.historicalContext[language]}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#A14A3B]">
                      {UI_TEXT.traditionalUsesLabel[language]}
                    </p>
                    <p className="text-xs sm:text-sm text-[#5A5247] leading-relaxed mt-0.5">
                      {plant.traditionalUses[language]}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
