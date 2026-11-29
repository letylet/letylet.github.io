import { useState } from 'react';
import { ArrowLeft, BookOpen, MapPin, ZoomIn, X } from 'lucide-react';
import { CHARACTERS, PLANTS, UI_TEXT } from '../data/experienceContent';
import { BotanicalPlate } from './BotanicalPlate';
import type { Language, PlantIllustrationId } from '../types/game';
import { PortraitImage } from './PortraitImage';

interface CharacterProfileScreenProps {
  language: Language;
  characterId: string;
  onReturnWelcome: () => void;
}

export function CharacterProfileScreen({
  language,
  characterId,
  onReturnWelcome,
}: CharacterProfileScreenProps) {
  const character = CHARACTERS.find((c) => c.id === characterId) ?? CHARACTERS[0];
  const [isMapZoomed, setIsMapZoomed] = useState(false);

  return (
    <section className="animate-fade-in max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-12">
      {/* Top Navigation */}
      <div className="mb-6 flex items-center justify-between border-b border-[#D8CEBC] pb-4">
        <button
          type="button"
          onClick={onReturnWelcome}
          className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-[#5A5247] hover:text-[#1F1B16] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" strokeWidth={1.75} />
          <span>{UI_TEXT.returnToWelcome[language]}</span>
        </button>
      </div>

      {/* Character Header: Only Name and Small Image (No Character Card) */}
      <div className="rounded-2xl bg-[#FBF8F2] border border-[#D8CEBC] p-5 sm:p-6 shadow-sm mb-8 flex items-center gap-4 sm:gap-5">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-[#EDE5D5] border-2 border-[#D8CEBC] shrink-0 shadow-xs">
          <PortraitImage
            src={character.portraitUrl}
            alt={character.name[language]}
            aspectClassName="aspect-square w-full h-full"
          />
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-[#A14A3B] font-semibold mb-0.5">
            {character.role[language]}
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1B16]">
            {character.name[language]}
          </h1>
        </div>
      </div>

      {/* Special Knowledge / Bonus Content */}
      <div className="rounded-2xl bg-[#FBF8F2] border border-[#D8CEBC] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="border-b border-[#D8CEBC] pb-4">
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1B16] flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#354A34]" strokeWidth={2} />
            <span>
              {character.id === 'explorer'
                ? (language === 'el' ? 'Χάρτης Πεδίου Λάρισας' : 'Larissa Field Map')
                : character.id === 'scholar'
                ? (language === 'el' ? 'Αρχειακές Σημειώσεις & Ιστορικά Στοιχεία' : 'Archival Notes & Landmark Lore')
                : (language === 'el' ? 'Οδηγός Εύρεσης Φυτών Κήπου' : 'Garden Plant-Finding Guide')}
            </span>
          </h2>
        </div>

        {/* 1. EXPLORER BONUS: Show directly an image with the map, NO descriptions + Zoom */}
        {character.id === 'explorer' && (
          <div className="space-y-4">
            <div 
              className="relative group rounded-xl overflow-hidden bg-[#EDE5D5] border border-[#D8CEBC] shadow-sm cursor-zoom-in"
              onClick={() => setIsMapZoomed(true)}
            >
              <img
                src="/src/assets/images/larissa_city_map_1795943068361.jpg"
                alt={language === 'el' ? 'Χάρτης Λάρισας' : 'Larissa City Map'}
                className="w-full h-auto object-contain max-h-[600px] transition-transform duration-300 group-hover:scale-[1.01]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-[#1F1B16]/80 text-[#FBF8F2] text-xs font-medium backdrop-blur-xs flex items-center gap-1.5 shadow-md">
                <ZoomIn className="w-4 h-4" strokeWidth={2} />
                <span>{language === 'el' ? 'Μεγέθυνση Χάρτη' : 'Click to Zoom Map'}</span>
              </div>
            </div>

            {/* Zoom Modal Lightbox */}
            {isMapZoomed && (
              <div 
                className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in"
                onClick={() => setIsMapZoomed(false)}
              >
                <div 
                  className="relative max-w-5xl w-full max-h-[90dvh] bg-[#FBF8F2] rounded-2xl overflow-hidden border border-[#D8CEBC] shadow-2xl flex flex-col"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between px-4 py-3 bg-[#EDE5D5] border-b border-[#D8CEBC]">
                    <span className="font-serif font-semibold text-[#1F1B16] text-sm sm:text-base">
                      {language === 'el' ? 'Χάρτης Πεδίου Λάρισας - Μεγέθυνση' : 'Larissa Field Map — Zoom View'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsMapZoomed(false)}
                      className="p-2 rounded-lg bg-[#FBF8F2] hover:bg-[#D8CEBC] text-[#1F1B16] transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" strokeWidth={2} />
                    </button>
                  </div>
                  <div className="p-4 overflow-auto flex-1 flex items-center justify-center bg-[#EDE5D5]/50">
                    <img
                      src="/src/assets/images/larissa_city_map_1795943068361.jpg"
                      alt={language === 'el' ? 'Χάρτης Λάρισας Μεγέθυνση' : 'Larissa City Map Zoomed'}
                      className="w-full h-auto object-contain max-h-[75dvh] rounded-lg shadow-md"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 2. SCHOLAR BONUS: Archival curiosities with place names and what visitors can see */}
        {character.id === 'scholar' && (
          <div className="space-y-4">
            <div className="space-y-3.5">
              {[
                {
                  placeName: language === 'el' ? 'Συντριβάνι Κεντρικής Πλατείας («Γλυπτός Ποταμός»)' : 'Main Square Fountain ("Sculpted River")',
                  title: language === 'el' ? 'Η Φύση & το Νερό' : 'Nature & Water Flow',
                  text: language === 'el' 
                    ? 'Όταν φτάσετε στο συντριβάνι, θα δείτε λείες κροκάλες του Πηνειού ενσωματωμένες σε πολλαπλά επίπεδα. Σύμφωνα με τον Ιπποκράτη, η καθαριότητα του νερού και το περιβάλλον αποτελούν τον θεμέλιο λίθο της ανθρώπινης υγείας.' 
                    : 'When you reach the fountain, you can observe smooth Pinios river pebbles embedded in multi-level stone basins. As Hippocrates taught, pure water and natural environment are foundational to human vitality.',
                },
                {
                  placeName: language === 'el' ? 'Α΄ Αρχαίο Θέατρο Λάρισας (Λόφος Φρουρίου)' : 'First Ancient Theatre (Frourio Hill)',
                  title: language === 'el' ? 'Το Μεγάλο Μαρμάρινο Θέατρο' : 'The Great Marble Theatre',
                  text: language === 'el' 
                    ? 'Στη νότια πλαγιά του Φρουρίου θα παρατηρήσετε τα τεράστια μαρμάρινα εδώλια (καθίσματα), την κυκλική ορχήστρα και τις επιβλητικές αναβαθμίδες που αγναντεύουν ολόκληρη την πόλη.' 
                    : 'On the southern slope of Frourio Hill, you can observe massive Hellenic marble seating tiers, the circular orchestra, and towering ancient retaining walls overlooking the modern city.',
                },
                {
                  placeName: language === 'el' ? 'Β΄ Αρχαίο Θέατρο Λάρισας (Δυτική Πλαγιά)' : 'Second Ancient Theatre (Western Slope)',
                  title: language === 'el' ? 'Το Δίδυμο Θέατρο' : 'The Twin Western Theatre',
                  text: language === 'el' 
                    ? 'Ανηφορίζοντας στη δυτική πλευρά, θα ανακαλύψετε τα κρυμμένα αρχιτεκτονικά λείψανα του δεύτερου αρχαίου θεάτρου, το οποίο φιλοξενούσε αγώνες και πολιτικές συγκεντρώσεις.' 
                    : 'Tucked quietly into the western residential alleyways, you can observe ancient stage remnants and stone seating blocks revealing Larissa’s twin theatrical heritage.',
                },
                {
                  placeName: language === 'el' ? 'Γέφυρα & Όχθες Πηνειού Ποταμού' : 'Pinios River & Bridges',
                  title: language === 'el' ? 'Η Διάβαση του Πηνειού' : 'The Pinios River Crossing',
                  text: language === 'el' 
                    ? 'Στις όχθες του ποταμού θα δείτε τα αιωνόβια πλατάνια, τους ήσυχους πεζόδρομους και τις γραφικές γέφυρες που συνδέουν τη βόρεια είσοδο με τα πάρκα αναψυχής.' 
                    : 'Along the riverbanks, you can observe flowing northern waters, old plane trees, scenic pedestrian crossing bridges, and peaceful walking pathways connecting the city districts.',
                },
                {
                  placeName: language === 'el' ? 'Πάρκο Αλκαζάρ & Βοτανικός Κήπος' : 'Alcazar Park & Greenery',
                  title: language === 'el' ? 'Οι Πράσινοι Πνεύμονες της Πόλης' : 'Greenery & Walking Promenades',
                  text: language === 'el' 
                    ? 'Περπατώντας στο πάρκο Αλκαζάρ, θα συναντήσετε εκτεταμένους χλοοτάπητες, σκιασμένα μονοπάτια και πλούσια φυτεμένα παρτέρια ιδανικά για καθημερινή άσκηση και πρόληψη.' 
                    : 'Walking through Alcazar Park, you can observe expansive green lawns, shaded walking promenades, and diverse Mediterranean flora offering ideal conditions for health and walking.',
                },
                {
                  placeName: language === 'el' ? 'Αρχαία Αγορά & Οθωμανικό Μπεζεστένι' : 'Ancient Agora & Ottoman Bezesteni',
                  title: language === 'el' ? 'Η Κορυφή του Φρουρίου' : 'Frourio Acropolis Summit',
                  text: language === 'el' 
                    ? 'Στην κορυφή του λόφου θα αντικρίσετε τα θεμέλια της ρωμαϊκής αγοράς, αρχαίους κίονες και το εντυπωσιακό οθωμανικό καλυπτόμενο αγοραίο κτίριο του 15ου αιώνα.' 
                    : 'Atop the acropolis, you can observe excavated classical market columns, Byzantine fortification remnants, and the striking 15th-century Ottoman covered market pavilion.',
                },
                {
                  placeName: language === 'el' ? 'Μνημείο Ιπποκράτη (Κέντρο Λάρισας)' : 'Hippocrates Memorial & Centre',
                  title: language === 'el' ? 'Το Μνημείο του Πατέρα της Ιατρικής' : 'Father of Medicine Monument',
                  text: language === 'el' 
                    ? 'Στο σημείο μνήμης θα δείτε τον χάλκινο ανδριάντα του Ιπποκράτη να κρατάει το ιατρικό του ειλητάριο, περιστοιχισμένο από αρωματικά βότανα και τιμητικές επιγραφές.' 
                    : 'At the memorial site, you can observe a commemorative bronze statue of Hippocrates holding his scroll, surrounded by aromatic herbal plantings and commemorative plaques.',
                },
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-[#EDE5D5]/60 border border-[#D8CEBC]">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[#A14A3B] mb-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3 shrink-0" strokeWidth={2} />
                    <span>{item.placeName}</span>
                  </p>
                  <p className="font-serif font-semibold text-base text-[#1F1B16] mb-1">{item.title}</p>
                  <p className="text-xs sm:text-sm text-[#3D362D] leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. BOTANIST BONUS: Frameless plant images without boxes */}
        {character.id === 'botanist' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(['olive', 'sage', 'oregano', 'stjohnswort', 'thyme', 'lemonbalm'] as PlantIllustrationId[]).map((plantId) => {
                const plant = PLANTS[plantId];
                return (
                  <div key={plantId} className="p-4 rounded-xl bg-[#EDE5D5]/60 border border-[#D8CEBC] flex gap-4 items-start">
                    <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                      <BotanicalPlate plantId={plantId} className="w-full h-full object-contain" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] uppercase tracking-wider font-semibold text-[#A14A3B] flex items-center gap-1">
                        <MapPin className="w-3 h-3" strokeWidth={2} />
                        <span>{language === 'el' ? 'Τοποθεσία στον Κήπο' : 'Garden Location'}</span>
                      </p>
                      <p className="font-serif text-sm font-semibold text-[#1F1B16] mt-0.5">
                        {plantId === 'olive' ? (language === 'el' ? 'Νότια πλευρά ελαιώνα' : 'Southern olive grove border') :
                         plantId === 'sage' ? (language === 'el' ? 'Ηλιόλουστο ασβεστολιθικό παρτέρι' : 'Sunny limestone terrace') :
                         plantId === 'oregano' ? (language === 'el' ? 'Ξηρό πρανές μονοπατιού' : 'Dry pathway slope') :
                         plantId === 'stjohnswort' ? (language === 'el' ? 'Άκρη θάμνων κάτω από ήλιο' : 'Sunny shrub margin') :
                         plantId === 'thyme' ? (language === 'el' ? 'Χαμηλός ξυλώδης κήπος' : 'Low woody cushion bed') :
                         (language === 'el' ? 'Υγρή σκιαερή γωνία κήπου' : 'Shaded moist garden nook')}
                      </p>
                      <p className="text-xs text-[#5A5247] mt-1.5 leading-relaxed line-clamp-3">
                        {plant.shortDescription[language]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Footer Return Button */}
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={onReturnWelcome}
          className="min-h-[50px] px-8 py-3 rounded-xl bg-[#354A34] hover:bg-[#283A27] text-[#FBF8F2] text-base font-semibold inline-flex items-center gap-2 transition-colors shadow-md cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          <span>{UI_TEXT.returnToWelcome[language]}</span>
        </button>
      </div>
    </section>
  );
}
