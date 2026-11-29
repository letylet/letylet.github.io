import type {
  AssistantExpression,
  Character,
  HerbalPair,
  PickupLocation,
  Plant,
  PlantIllustrationId,
  Stage,
} from '../types/game';

export const ASSETS: {
  welcomeBg: string;
  welcomeScroll: string;
  assistantPortraits: Record<AssistantExpression, string>;
  plantImages: Record<PlantIllustrationId, string>;
} = {
  welcomeBg: '/src/assets/images/hippocrates_larissa_bg_1795898271801.jpg',
  welcomeScroll: '/src/assets/images/welcome_missing_diary_1795888762763.jpg',
  assistantPortraits: {
    confused: '/src/assets/images/assistant_confused_transparent.png',
    happy: '/src/assets/images/assistant_happy_transparent.png',
    surprised: '/src/assets/images/assistant_surprised_transparent.png',
    normal: '/src/assets/images/assistant_normal_transparent.png',
  },
  plantImages: {
    olive: '/src/assets/images/plant_olive_real_1795892406184.jpg',
    sage: '/src/assets/images/plant_sage_real_1795892406867.jpg',
    oregano: '/src/assets/images/plant_chamomile_real_1795892406716.jpg',
    stjohnswort: '/src/assets/images/plant_stjohnswort_real_1795892406700.jpg',
    thyme: '/src/assets/images/plant_thyme_real_1795892408157.jpg',
    lemonbalm: '/src/assets/images/plant_lemonbalm_real_1795892408881.jpg',
  },
};

export const UI_TEXT = {
  brandTitle: {
    en: 'The Hippocrates Experience',
    el: 'Η Εμπειρία του Ιπποκράτη',
  },
  brandLocation: {
    en: 'Larissa, Thessaly',
    el: 'Λάρισα, Θεσσαλία',
  },
  plantCollection: {
    en: 'Plant Collection',
    el: 'Συλλογή Φυτών',
  },
  newPlantBadge: {
    en: 'New',
    el: 'Νέο',
  },
  resetButton: {
    en: 'Restart experience',
    el: 'Επανεκκίνηση εμπειρίας',
  },
  resetConfirmTitle: {
    en: 'Restart Your Journey?',
    el: 'Επανεκκίνηση Διαδρομής;',
  },
  resetConfirmBody: {
    en: 'This will clear your saved progress, selected character, and collected plants so you can play again from the start.',
    el: 'Αυτό θα διαγράψει την αποθηκευμένη πρόοδο, τον επιλεγμένο χαρακτήρα και τα φυτά σας για να ξεκινήσετε από την αρχή.',
  },
  resetConfirmAction: {
    en: 'Restart Experience',
    el: 'Επανεκκίνηση',
  },
  cancel: {
    en: 'Cancel',
    el: 'Ακύρωση',
  },
  welcomeEyebrow: {
    en: 'Interactive Mystery Walk · Larissa, Greece',
    el: 'Διαδραστικός Περίπατος Μυστηρίου · Λάρισα, Ελλάδα',
  },
  welcomeTitle: {
    en: 'The Hippocrates Experience',
    el: 'Η Εμπειρία του Ιπποκράτη',
  },
  welcomeMessage: {
    en: 'Discover Hippocrates, the father of medicine who lived and died here in Larissa.',
    el: 'Ανακαλύψτε τον Ιπποκράτη, τον πατέρα της ιατρικής που έζησε και πέθανε εδώ στη Λάρισα.',
  },
  startExperience: {
    en: 'Start the Experience',
    el: 'Έναρξη της Εμπειρίας',
  },
  resumeExperience: {
    en: 'Continue Saved Journey',
    el: 'Συνέχεια Αποθηκευμένης Διαδρομής',
  },
  groupPlayHeading: {
    en: 'Playing with a group?',
    el: 'Παίζετε με παρέα;',
  },
  groupPlayNote: {
    en: "One person should be the Main Player and click 'Start the Experience'. The entire experience will take place on their smartphone. All other participants should open the website on their own phones and click 'Choose Your Supporting Character'. They will receive special knowledge and clues that can help the team throughout the adventure.",
    el: 'Ένα άτομο πρέπει να είναι ο Βασικός Παίκτης και να πατήσει «Έναρξη της Εμπειρίας». Ολόκληρη η εμπειρία θα διαδραματιστεί στο smartphone του. Όλοι οι άλλοι συμμετέχοντες πρέπει να ανοίξουν τον ιστότοπο στα δικά τους κινητά και να πατήσουν «Επιλογή Χαρακτήρα Υποστήριξης». Θα λάβουν ειδικές γνώσεις και στοιχεία που μπορούν να βοηθήσουν την ομάδα σε όλη τη διάρκεια της περιπέτειας.',
  },
  chooseCharacterBtn: {
    en: 'Choose Your Supporting Character',
    el: 'Επιλογή Χαρακτήρα Υποστήριξης',
  },
  chooseSupportingCharacterBtn: {
    en: 'Choose Your Supporting Character',
    el: 'Επιλογή Χαρακτήρα Υποστήριξης',
  },
  characterPermanentNotice: {
    en: 'Choose wisely! Once selected, your character cannot be changed.',
    el: 'Επιλέξτε με προσοχή! Μόλις επιλεγεί, ο χαρακτήρας σας δεν μπορεί να αλλάξει.',
  },
  characterLockedBadge: {
    en: 'Locked for this journey',
    el: 'Κλειδωμένος για αυτή τη διαδρομή',
  },
  selectedCompanionLabel: {
    en: 'Active Companion',
    el: 'Επιλεγμένος Χαρακτήρας',
  },
  characterScreenTitle: {
    en: 'Choose Your Supporting Character',
    el: 'Επιλέξτε τον Χαρακτήρα Υποστήριξης',
  },
  characterScreenSubtitle: {
    en: 'Optional for group play. Pick a historical companion to accompany your walk through Larissa, or head back to begin.',
    el: 'Προαιρετικό για ομαδικό παιχνίδι. Διαλέξτε ένα ιστορικό πρόσωπο για τη διαδρομή σας στη Λάρισα ή επιστρέψτε για να ξεκινήσετε.',
  },
  confirmCharacter: {
    en: 'Confirm Selection',
    el: 'Επιβεβαίωση Επιλογής',
  },
  characterConfirmedHeading: {
    en: 'Character Confirmed',
    el: 'Ο Χαρακτήρας Επιβεβαιώθηκε',
  },
  characterConfirmedNote: {
    en: 'Your companion is noted in your field diary. Head back whenever you are ready to step into the mystery.',
    el: 'Ο χαρακτήρας σας σημειώθηκε στο ημερολόγιο. Επιστρέψτε όποτε είστε έτοιμοι να ξεκινήσετε την αναζήτηση.',
  },
  returnToWelcome: {
    en: 'Return to Welcome Screen',
    el: 'Επιστροφή στην Αρχική Οθόνη',
  },
  introSpeakerName: {
    en: 'Nicias',
    el: 'Νικίας',
  },
  introSpeakerTitle: {
    en: 'Your Companion Through Larissa',
    el: 'Ο Συνοδός σας στη Λάρισα',
  },
  introFirstMessage: {
    en: 'Oh no… some pages of my master’s diary have vanished! I don’t understand how they ended up scattered all over Larissa… Will you help me find them?',
    el: 'Ωχ όχι… κάποιες σελίδες από το ημερολόγιο του δασκάλου μου εξαφανίστηκαν! Δεν μπορώ να καταλάβω πώς βρέθηκαν σκορπισμένες σε όλη τη Λάρισα… Θα με βοηθήσετε να τις βρούμε;',
  },
  introReplyButton: {
    en: "Yes, I'll help you",
    el: 'Ναι, θα σε βοηθήσω',
  },
  aboutThisStopLabel: {
    en: 'Did You Know?',
    el: 'Το Γνωρίζατε;',
  },
  firstDestinationHeading: {
    en: 'First Destination · Fountain in the Main Square',
    el: 'Πρώτος Προορισμός · Συντριβάνι Κεντρικής Πλατείας',
  },
  introFirstDestinationText: {
    en: 'Thank you—I knew I could count on you! Let’s start at the Fountain in the main square. Look closely at the stones it is built from when you get there… Near it you’ll find the first talking QR, where my master reads his page aloud again.',
    el: 'Ευχαριστώ—ήξερα πως μπορώ να βασιστώ σε εσάς! Ξεκινάμε από το Συντριβάνι στην κεντρική πλατεία. Κοιτάξτε προσεκτικά τις πέτρες του όταν φτάσετε… Εκεί κοντά θα βρείτε το πρώτο QR, όπου ο δάσκαλος διαβάζει ξανά τη σελίδα του.',
  },
  nextButton: {
    en: 'Next',
    el: 'Επόμενο',
  },
  iveArrived: {
    en: "I've Arrived",
    el: 'Έφτασα',
  },
  stageWord: {
    en: 'Stop',
    el: 'Στάση',
  },
  mysteryStopHeading: {
    en: 'Next Destination · Follow the Clue',
    el: 'Επόμενος Προορισμός · Ακολουθήστε το Στοιχείο',
  },
  showExactPlaceBtn: {
    en: "Can't solve it? Reveal exact spot",
    el: 'Δυσκολεύεστε; Αποκάλυψη σημείου',
  },
  exactPlaceLabel: {
    en: 'Exact Place',
    el: 'Ακριβές Σημείο',
  },
  qrAudioHint: {
    en: 'Scan the QR code at this stop to hear the master read the missing page before answering.',
    el: 'Σαρώστε τον κωδικό QR σε αυτή τη στάση για να ακούσετε τη χαμένη σελίδα πριν απαντήσετε.',
  },
  proceedToChallenge: {
    en: 'Solve the Clue',
    el: 'Λύση Γρίφου',
  },
  quizHeading: {
    en: 'Diary Page Clue',
    el: 'Γρίφος Σελίδας Ημερολογίου',
  },
  quizInstruction: {
    en: 'Think back to what you just heard in the QR page and noticed around you…',
    el: 'Σκεφτείτε όσα μόλις ακούσατε στη σελίδα του QR και όσα παρατηρήσατε γύρω σας…',
  },
  submitAnswer: {
    en: 'Check Answer',
    el: 'Έλεγχος Απάντησης',
  },
  correctAnswerBadge: {
    en: 'Correct!',
    el: 'Σωστά!',
  },
  correctAnswerFeedback: {
    en: 'Correct',
    el: 'Σωστά',
  },
  wrongAnswerMessage: {
    en: 'Hmm, that doesn’t quite match the page… Listen to the QR recording once more and look around again!',
    el: 'Χμ, αυτό δεν ταιριάζει με τη σελίδα… Ακούστε ξανά την ηχογράφηση του QR και προσπαθήστε πάλι!',
  },
  tryAgain: {
    en: 'Try Again',
    el: 'Προσπάθησε Ξανά',
  },
  plantRewardBanner: {
    en: 'A healing specimen unlocked!',
    el: 'Ξεκλειδώσατε ένα θεραπευτικό φυτό!',
  },
  historicalContextLabel: {
    en: 'In Hippocrates’ Notes',
    el: 'Στις Σημειώσεις του Ιπποκράτη',
  },
  traditionalUsesLabel: {
    en: 'Beneficial Properties & Uses',
    el: 'Ευεργετικές Ιδιότητες & Χρήσεις',
  },
  addToCollection: {
    en: 'Add to Collection',
    el: 'Προσθήκη στη Συλλογή',
  },
  collectionTitle: {
    en: 'Botanical Field Collection',
    el: 'Βοτανική Συλλογή Πεδίου',
  },
  commitmentTitle: {
    en: 'Health Commitment',
    el: 'Δέσμευση Υγείας',
  },
  commitmentText: {
    en: 'As Hippocrates taught us, good health is built every day. I commit to taking care of myself through healthy eating, physical activity, and a balanced lifestyle, making prevention a daily choice.',
    el: 'Όπως μας δίδαξε ο Ιπποκράτης, η καλή υγεία χτίζεται καθημερινά. Δεσμεύομαι να φροντίζω τον εαυτό μου μέσα από υγιεινή διατροφή, σωματική άσκηση και ισορροπημένο τρόπο ζωής, κάνοντας την πρόληψη καθημερινή επιλογή.',
  },
  commitmentNamePlaceholder: {
    en: 'Enter your name or group name...',
    el: 'Εισάγετε το όνομα ή την ομάδα σας...',
  },
  commitmentNameLabel: {
    en: 'Committed by:',
    el: 'Δεσμεύτηκε από:',
  },
  sealMyCommitmentBtn: {
    en: 'Seal My Commitment',
    el: 'Σφράγιση Δέσμευσης',
  },
  commitmentSealedBadge: {
    en: 'Commitment Sealed & Certified',
    el: 'Η Δέσμευση Σφραγίστηκε & Πιστοποιήθηκε',
  },
  commitmentConfirmedBadge: {
    en: 'Sealed & Completed',
    el: 'Σφραγίστηκε & Ολοκληρώθηκε',
  },
  commitmentConfirmedFeedback: {
    en: 'Commitment confirmed and recorded into your journey record.',
    el: 'Η δέσμευση επιβεβαιώθηκε και καταγράφηκε στο αρχείο του ταξιδιού σας.',
  },
  collectionSubtitle: {
    en: 'Healing plants gathered along your trail across Larissa.',
    el: 'Θεραπευτικά φυτά που συλλέξατε στη διαδρομή σας στη Λάρισα.',
  },
  collectionEmpty: {
    en: 'Your herbarium is still empty. Uncover your first diary page to claim your first specimen.',
    el: 'Το βοτανολόγιό σας είναι ακόμη άδειο. Ανακαλύψτε την πρώτη σελίδα για να προσθέσετε το πρώτο φυτό.',
  },
  closeCollection: {
    en: 'Back to Journey',
    el: 'Επιστροφή στη Διαδρομή',
  },
  discoveredCountLabel: {
    en: 'Discovered',
    el: 'Ανακαλύφθηκαν',
  },
  minigameTitle: {
    en: 'The Hippocratic Challenge',
    el: 'Η Ιπποκρατική Δοκιμασία',
  },
  minigameSubtitle: {
    en: 'My master’s botanical notes got mixed up! Match each herb on the left with its true Hippocratic remedy on the right—or press Continue when ready.',
    el: 'Οι βοτανικές σημειώσεις του δασκάλου μπερδεύτηκαν! Ταιριάξτε κάθε βότανο αριστερά με τη χρήση του δεξιά—ή πατήστε Συνέχεια όποτε είστε έτοιμοι.',
  },
  minigameSolvedBanner: {
    en: 'Every single remedy fits together! The botanical page is restored.',
    el: 'Όλα τα βότανα ταιριάχτηκαν άψογα! Η σελίδα του βοτανικού κήπου αποκαταστάθηκε.',
  },
  minigameMismatch: {
    en: 'Wait—those two notes don’t belong together. Try another pair!',
    el: 'Μισό λεπτό—αυτές οι δύο σημειώσεις δεν ταιριάζουν. Δοκιμάστε άλλο συνδυασμό!',
  },
  minigameHerbsHeader: {
    en: 'Medicinal Herb',
    el: 'Θεραπευτικό Βότανο',
  },
  minigameRemediesHeader: {
    en: 'Traditional Purpose',
    el: 'Παραδοσιακή Χρήση',
  },
  continueButton: {
    en: 'Continue',
    el: 'Συνέχεια',
  },
  progressLabel: {
    en: 'Journey Progress',
    el: 'Πρόοδος Διαδρομής',
  },
  stageCompleted: {
    en: 'Completed',
    el: 'Ολοκληρώθηκε',
  },
  stageCurrent: {
    en: 'Current',
    el: 'Τρέχον',
  },
  stageLocked: {
    en: 'Locked',
    el: 'Κλειδωμένο',
  },
  congratulationsTitle: {
    en: 'Mystery Solved! You Completed the Hippocrates Experience.',
    el: 'Το Μυστήριο Λύθηκε! Ολοκληρώσατε την Εμπειρία του Ιπποκράτη.',
  },
  congratulationsSummary: {
    en: 'So there was never a thief at all—Hippocrates himself scattered his pages across Larissa! Seeing how still modern life has grown, he crafted this walk so you would step outside, explore, and walk over 1.5 kmfor your own prevention and vitality.',
    el: 'Τελικά δεν υπήρξε ποτέ κλέφτης—ο ίδιος ο Ιπποκράτης έκρυψε τις σελίδες στη Λάρισα! Βλέποντας τη σύγχρονη καθιστική ζωή, έστησε αυτή τη διαδρομή ώστε να βγείτε έξω, να εξερευνήσετε και να περπατήσετε πάνω από 3 χλμ. για την πρόληψη και την υγεία σας.',
  },
  walkMilestoneBadge: {
    en: '3+ km Walk Completed · First Step to Prevention',
    el: 'Περίπατος 3+ χλμ. · Πρώτο Βήμα Πρόληψης',
  },
  downloadJourney: {
    en: 'Download Your Journey',
    el: 'Λήψη της Διαδρομής σας (PDF)',
  },
  generatingPdf: {
    en: 'Preparing Certificate...',
    el: 'Δημιουργία Πιστοποιητικού...',
  },
  physicalRewardTitle: {
    en: 'Collect Your Physical Certificate & Personal Advice',
    el: 'Παραλάβετε το Έντυπο Πιστοποιητικό & τη Συμβουλή του Ιπποκράτη',
  },
  physicalRewardBody: {
    en: 'Show this completion screen at either pickup desk below to receive your printed Certificate of Discovery and your personalized "Advice from Hippocrates" scroll.',
    el: 'Δείξτε αυτή την οθόνη ολοκλήρωσης σε ένα από τα παρακάτω σημεία για να παραλάβετε το έντυπο Πιστοποιητικό Ανακάλυψης και την προσωπική σας «Συμβουλή από τον Ιπποκράτη».',
  },
  completionDateLabel: {
    en: 'Completion Date',
    el: 'Ημερομηνία Ολοκλήρωσης',
  },
  pickupAddressesHeading: {
    en: 'Collection Locations (Placeholder Addresses)',
    el: 'Σημεία Παραλαβής (Προσωρινές Διευθύνσεις)',
  },
  sharePrompt: {
    en: 'Curious who else could uncover the diary? Share the walk with your friends!',
    el: 'Ποιος άλλος θα λύσει το μυστήριο; Μοιραστείτε τον περίπατο με τους φίλους σας!',
  },
  shareExperience: {
    en: 'Share Experience',
    el: 'Κοινοποίηση Εμπειρίας',
  },
  linkCopied: {
    en: 'Experience link copied to your clipboard!',
    el: 'Ο σύνδεσμος αντιγράφηκε στο πρόχειρο!',
  },
  playAgain: {
    en: 'Restart Experience',
    el: 'Νέα Διαδρομή',
  },
};

export const CHARACTERS: Character[] = [
  {
    id: 'explorer',
    name: {
      en: 'Theodoros the Explorer',
      el: 'Θεόδωρος ο Εξερευνητής',
    },
    role: {
      en: 'Pathfinder & Scout',
      el: 'Οδηγός & Ανιχνευτής',
    },
    portraitUrl: '/src/assets/images/char_aristarchus_portrait_1795885895109.jpg',
    description: {
      en: 'Curious and always two steps ahead, Theodoros knows every winding alley and crossroads in Larissa.',
      el: 'Περίεργος και πάντα δύο βήματα μπροστά, ο Θεόδωρος γνωρίζει κάθε δρομάκι και σταυροδρόμι της Λάρισας.',
    },
    specialAbilityLabel: {
      en: 'Explorer Bonus: Larissa Field Map',
      el: 'Προνόμιο Εξερευνητή: Χάρτης Πεδίου Λάρισας',
    },
    specialAbility: {
      en: 'Detailed overview of Larissa streets and landmarks. Experience locations blend naturally without special highlights.',
      el: 'Λεπτομερής επισκόπηση δρόμων και ορόσημων της Λάρισας. Οι τοποθεσίες ενσωματώνονται φυσικά χωρίς ιδιαίτερη σήμανση.',
    },
  },
  {
    id: 'scholar',
    name: {
      en: 'Hypatia the Scholar',
      el: 'Υπατία η Μελετήτρια',
    },
    role: {
      en: 'Archivist & Chronicler',
      el: 'Αρχειονόμος & Χρονικογράφος',
    },
    portraitUrl: '/src/assets/images/char_philinna_portrait_1795885894976.jpg',
    description: {
      en: 'Methodical and scholarly, Hypatia carries a pouch full of ancient notes and historical curiosities.',
      el: 'Μεθοδική και μελετηρή, η Υπατία κουβαλά σημειώσεις και ιστορικές περίεργες λεπτομέρειες.',
    },
    specialAbilityLabel: {
      en: 'Scholar Bonus: Archival Curiosities',
      el: 'Προνόμιο Μελετήτριας: Αρχειακές Σημειώσεις',
    },
    specialAbility: {
      en: 'Fascinating historical notes and lore about Larissa’s classical landmarks to consult during the walk.',
      el: 'Συναρπαστικές ιστορικές σημειώσεις και παραδόσεις για τα μνημεία της Λάρισας.',
    },
  },
  {
    id: 'botanist',
    name: {
      en: 'Cleonice the Botanist',
      el: 'Κλεονίκη η Βοτανολόγος',
    },
    role: {
      en: 'Herbal Specialist',
      el: 'Ειδικός Βοτάνων',
    },
    portraitUrl: '/src/assets/images/char_cleonice_portrait_1795885896234.jpg',
    description: {
      en: 'Observant and attentive to the smallest details, Cleonice spots healing flora across every garden bed.',
      el: 'Παρατηρητική και προσεκτική στη λεπτομέρεια, η Κλεονίκη εντοπίζει θεραπευτικά φυτά σε κάθε παρτέρι.',
    },
    specialAbilityLabel: {
      en: 'Botanist Bonus: Plant-Finding Field Guide',
      el: 'Προνόμιο Βοτανολόγου: Οδηγός Εύρεσης Φυτών',
    },
    specialAbility: {
      en: 'Visual guide to Hippocrates Garden flora with locations and uses. Plant names are hidden for discovery.',
      el: 'Οπτικός οδηγός χλωρίδας του Κήπου του Ιπποκράτη με τοποθεσίες και χρήσεις (τα ονόματα είναι κρυμμένα).',
    },
  },
];

export const PLANTS: Record<PlantIllustrationId, Plant> = {
  olive: {
    id: 'olive',
    name: {
      en: 'Wild Olive (Elaia)',
      el: 'Αγριελιά (Ελαία)',
    },
    botanicalName: 'Olea europaea',
    shortDescription: {
      en: 'Silvery-green Mediterranean tree prized across Thessaly for its resilient leaves and cold-pressed golden fruit oil.',
      el: 'Ασημοπράσινο μεσογειακό δέντρο, πολύτιμο στη Θεσσαλία για τα ανθεκτικά φύλλα του και το αγνό λάδι του καρπού του.',
    },
    historicalContext: {
      en: 'Hippocratic treatises cite olive oil more than sixty times as both a foundational nutritional staple and a gentle carrier base for wound dressings.',
      el: 'Οι ιπποκρατικές πραγματείες αναφέρουν το ελαιόλαδο πάνω από εξήντα φορές, τόσο ως βασικό στοιχείο διατροφής όσο και ως βάση για επιθέματα τραυμάτων.',
    },
    traditionalUses: {
      en: 'Used externally to soften dry skin, protect healing bandages, and prepare infused herbal liniments; taken lightly to support digestion.',
      el: 'Χρησιμοποιούνταν εξωτερικά για την ενυδάτωση του δέρματος και την παρασκευή αλοιφών, καθώς και ήπια για την υποστήριξη της πέψης.',
    },
  },
  sage: {
    id: 'sage',
    name: {
      en: 'Greek Sage (Faskomilo)',
      el: 'Ελληνικό Φασκόμηλο',
    },
    botanicalName: 'Salvia fruticosa',
    shortDescription: {
      en: 'Velvety, aromatic shrub growing on sunlit limestone slopes around Larissa, bearing violet-blue blossoms.',
      el: 'Βελούδινος, αρωματικός θάμνος που ευδοκιμεί στις ηλιόλουστες ασβεστολιθικές πλαγιές της Θεσσαλίας με ιώδη άνθη.',
    },
    historicalContext: {
      en: 'Called "the sacred herb" by classical physicians, sage was brewed in warm clay vessels when seasonal winds cooled the Thessalian plain.',
      el: 'Αποκαλούμενο «ιερό βότανο» από τους κλασικούς ιατρούς, το φασκόμηλο παρασκευαζόταν σε πήλινα σκεύη όταν οι άνεμοι δρόσιζαν τον θεσσαλικό κάμπο.',
    },
    traditionalUses: {
      en: 'Steeped as an aromatic gargle for sore throats, digestive comfort, and refreshing mental clarity during long study.',
      el: 'Παραδοσιακό αφέψημα για γαργάρες σε ερεθισμένο λαιμό, ανακούφιση της πέψης και πνευματική διαύγεια.',
    },
  },
  oregano: {
    id: 'oregano',
    name: {
      en: 'Greek Oregano (Rigani)',
      el: 'Ελληνική Ρίγανη',
    },
    botanicalName: 'Origanum vulgare',
    shortDescription: {
      en: 'Harrily aromatic perennial herb with clusters of white-to-pink blossoms, carpeting sunny Hellenic hillsides.',
      el: 'Πολυετές αρωματικό βότανο με μικρά φύλλα και λευκορόδινα άνθη, που μυρίζει έντονα στον ελληνικό ήλιο.',
    },
    historicalContext: {
      en: 'Praised by Hippocrates for warming the digestion, easing respiratory discomfort, and as a potent natural purifier.',
      el: 'Εξυμνημένη από τον Ιπποκράτη για τη θέρμανση της πέψης, την αναπνευστική ανακούφιση και την ισχυρή φυσική αντισηψία.',
    },
    traditionalUses: {
      en: 'Brewed as a comforting warm infusion or combined with olive oil for traditional soothing liniments.',
      el: 'Παρασκευάζεται ως ζεστό αφέψημα ή συνδυάζεται με ελαιόλαδο για παραδοσιακές καταπραϋντικές αλοιφές.',
    },
  },
  stjohnswort: {
    id: 'stjohnswort',
    name: {
      en: "St. John's Wort (Hyperikon)",
      el: 'Βαλσαμόχορτο (Υπερικόν)',
    },
    botanicalName: 'Hypericum perforatum',
    shortDescription: {
      en: 'Sun-bright golden herb whose leaves reveal tiny translucent oil glands when held toward the sky.',
      el: 'Χρυσοκίτρινο βότανο του ήλιου, του οποίου τα φύλλα αποκαλύπτουν μικροσκοπικούς διάφανους αδένες στο φως.',
    },
    historicalContext: {
      en: 'Documented by Hippocrates and later Dioscorides as a premier battlefield and travel herb steeped in olive oil under summer sun.',
      el: 'Καταγεγραμμένο από τον Ιπποκράτη και τον Διοσκουρίδη ως κορυφαίο βότανο επούλωσης, εμποτισμένο σε ελαιόλαδο κάτω από τον καλοκαιρινό ήλιο.',
    },
    traditionalUses: {
      en: 'Crimson-tinted macerated oil applied to minor scrapes, burns, and aching muscles; historically brewed to lift low spirits.',
      el: 'Το κόκκινο ελαιώδες εκχύλισμά του χρησιμοποιούνταν σε εκδορές, ήπια εγκαύματα και μυϊκούς πόνους, καθώς και για τόνωση της διάθεσης.',
    },
  },
  thyme: {
    id: 'thyme',
    name: {
      en: 'Wild Mountain Thyme',
      el: 'Άγριο Θυμάρι',
    },
    botanicalName: 'Thymus capitatus',
    shortDescription: {
      en: 'Low, woody cushion shrub with intensely fragrant miniature leaves and purple-pink nectar-rich florets.',
      el: 'Χαμηλός ξυλώδης θάμνος με έντονα αρωματικά μικροσκοπικά φύλλα και μοβ-ροζ άνθη πλούσια σε νέκταρ.',
    },
    historicalContext: {
      en: 'Praised in Hippocratic texts alongside honey for warming the chest and clearing damp winter humors.',
      el: 'Εξυμνείται στα ιπποκρατικά κείμενα μαζί με μέλι για τη θέρμανση του θώρακα και την αποσυμφόρηση κατά τον χειμώνα.',
    },
    traditionalUses: {
      en: 'Infused with raw Thessalian honey for seasonal coughs, respiratory comfort, and natural antiseptic cleansing.',
      el: 'Συνδυαζόταν με θεσσαλικό μέλι για το βήχα, την αναπνευστική ανακούφιση και τη φυσική αντισηψία.',
    },
  },
  lemonbalm: {
    id: 'lemonbalm',
    name: {
      en: 'Lemon Balm (Melissophyllon)',
      el: 'Μελισσόχορτο (Μελισσόφυλλον)',
    },
    botanicalName: 'Melissa officinalis',
    shortDescription: {
      en: 'Lush, heart-shaped leaves releasing a crisp citrus scent when gently brushed by the hand.',
      el: 'Δροσερά, καρδιόσχημα φύλλα που αναδύουν ευχάριστο άρωμα κίτρου μόλις τα αγγίξει κανείς.',
    },
    historicalContext: {
      en: 'Named after honeybees (melissa) that favor its blossoms, lemon balm was cultivated near sanctuaries of Asclepius for restorative care.',
      el: 'Πήρε το όνομά του από τις μέλισσες και καλλιεργούνταν κοντά σε ιερά του Ασκληπιού για την ψυχική και σωματική ανάκαμψη.',
    },
    traditionalUses: {
      en: 'Brewed fresh as a restorative tonic to steady the heart, calm restlessness, and refresh travelers after long walks.',
      el: 'Φρέσκο τονωτικό ρόφημα που γαληνεύει την καρδιά, μειώνει την ανησυχία και αναζωογονεί τους ταξιδιώτες.',
    },
  },
};

export const STAGES: Stage[] = [
  {
    id: 1,
    locationName: {
      en: 'Fountain in the Main Square',
      el: 'Συντριβάνι στην Κεντρική Πλατεία',
    },
    locationDistrict: {
      en: 'Stop 1 · City Heart',
      el: 'Στάση 1 · Κέντρο Πόλης',
    },
    diaryPageLabel: {
      en: 'Diary Page I — Nature Over Superstition',
      el: 'Σελίδα Ημερολογίου Α΄ — Φύση αντί Δεισιδαιμονίας',
    },
    clueExpression: 'normal',
    clueText: {
      en: "Look for a stone fountain right in Larissa's main square—built so it feels like a piece of the river walked into the city. Scan the talking QR there for Page I, then tap below!",
      el: 'Αναζητήστε το πέτρινο συντριβάνι στην κεντρική πλατεία της Λάρισας—χτισμένο σαν ένα κομμάτι του ποταμού να μπήκε στην πόλη. Σαρώστε εκεί το QR για τη Σελίδα Α΄ και πατήστε παρακάτω!',
    },
    exactPlaceHint: {
      en: 'Fountain in the Main Square (Kentriki Plateia, Larissa)',
      el: 'Συντριβάνι στην Κεντρική Πλατεία Λάρισας',
    },
    narrativeTurns: [
      {
        expression: 'surprised',
        placeCuriosity: {
          en: 'Notice those smooth pebbles? This fountain is Nella Golanda’s "Sculpted River"—crafted with stones from the Pinios to recall Larissa’s bond with its river, named in myth after the nymph Larissa who fell into its waters.',
          el: 'Παρατηρήσατε τις λείες κροκάλες; Είναι ο «Γλυπτός Ποταμός» της Νέλλας Γκόλαντα—φτιαγμένος με πέτρες του Πηνειού για να θυμίζει τον δεσμό της Λάρισας με το ποτάμι της και τον μύθο της νύμφης Λάρισας.',
        },
        assistant: {
          en: 'Aha, you found Page I by the river-stone fountain! Wait—did you hear what my master wrote there? Why did he care so much about clean water instead of curses or omens?',
          el: 'Μπράβο, βρήκατε τη Σελίδα Α΄ στο συντριβάνι! Αλήθεια… ακούσατε τι έγραψε εκεί ο δάσκαλός μου; Γιατί μίλησε τόσο πολύ για καθαρό νερό αντί για κατάρες και οιωνούς;',
        },
        nextButtonLabel: {
          en: 'He blamed nature, not magic!',
          el: 'Μίλησε για τη φύση, όχι για μάγια!',
        },
      },
      {
        expression: 'confused',
        assistant: {
          en: 'Exactly! Yet look closer—isn’t it strange that someone left a page all about flowing water right beside this fountain? Almost as if it wasn’t an accident… Let’s check Page I’s clue!',
          el: 'Ακριβώς! Μα σκεφτείτε… δεν είναι παράξενο που μια σελίδα για το καθαρό νερό βρέθηκε δίπλα ακριβώς στο συντριβάνι; Σαν να μην έπεσε τυχαία… Ας λύσουμε τον γρίφο της Σελίδας Α΄!',
        },
      },
    ],
    challengeType: 'quiz',
    quiz: {
      question: {
        en: 'From Page I at the fountain, what truly causes human illness according to Hippocrates?',
        el: 'Σύμφωνα με τη Σελίδα Α΄ στο συντριβάνι, τι προκαλεί στ’ αλήθεια τις ασθένειες;',
      },
      options: [
        {
          en: 'Natural factors like environment, water, diet, and daily habits',
          el: 'Φυσικοί παράγοντες όπως το περιβάλλον, το νερό, η διατροφή και οι συνήθειες',
        },
        {
          en: 'Invisible curses that physicians cannot observe',
          el: 'Αόρατες κατάρες που δεν μπορούν να παρατηρηθούν',
        },
        {
          en: 'Carving river stones into square fountains',
          el: 'Η λάξευση πετρών του ποταμού για συντριβάνια',
        },
      ],
      correctIndex: 0,
    },
    historicalFact: {
      en: 'At the Sculpted River fountain in the main square, you recovered Page I and saw how Hippocrates grounded medicine in natural observation.',
      el: 'Στον Γλυπτό Ποταμό της Κεντρικής Πλατείας ανακτήσατε τη Σελίδα Α΄ για τη φυσική παρατήρηση στην ιατρική.',
    },
    rewardPlantId: 'olive',
  },
  {
    id: 2,
    locationName: {
      en: 'First Theatre',
      el: 'Α΄ Αρχαίο Θέατρο',
    },
    locationDistrict: {
      en: 'Stop 2 · Frourio Slope',
      el: 'Στάση 2 · Λόφος Φρουρίου',
    },
    diaryPageLabel: {
      en: 'Diary Page II — Winds, Sun & Civic Health',
      el: 'Σελίδα Ημερολογίου Β΄ — Άνεμοι, Ήλιος & Δημόσια Υγεία',
    },
    clueExpression: 'normal',
    clueText: {
      en: 'Something tells me the next page is waiting higher up, where the city looks down from above… Climb Frourio Hill to Larissa’s oldest open-air marble stage and scan the QR for Page II!',
      el: 'Κάτι μου λέει πως η επόμενη σελίδα περιμένει ψηλότερα, εκεί όπου η πόλη φαίνεται από ψηλά… Ανηφορίστε στον λόφο του Φρουρίου στο αρχαιότερο μαρμάρινο θέατρο και σαρώστε το QR για τη Σελίδα Β΄!',
    },
    exactPlaceHint: {
      en: 'First Ancient Theatre of Larissa (Southern slope of Frourio Hill)',
      el: 'Α΄ Αρχαίο Θέατρο Λάρισας (Νότια πλαγιά Φρουρίου)',
    },
    narrativeTurns: [
      {
        expression: 'happy',
        placeCuriosity: {
          en: 'Carved into Frourio Hill in the 3rd century BC, this marble theatre turns the whole hillside into an open-air amphitheater—angled to catch morning sunlight and carry a whisper all the way up!',
          el: 'Λαξευμένο στον λόφο του Φρουρίου τον 3ο αι. π.Χ., αυτό το μαρμάρινο θέατρο στρέφεται προς τον πρωινό ήλιο και μεταφέρει ακόμη και έναν ψίθυρο ως τις πάνω κερκίδες!',
        },
        assistant: {
          en: 'Whew—my sandals are dusty from that climb, yet look at the sunlight hitting these marble steps! Did you catch what my master’s voice revealed in Page II?',
          el: 'Ουφ—σκόνη γίναμε στην ανηφόρα, μα δείτε πώς πέφτει το φως στα μαρμάρινα σκαλιά! Ακούσατε τι αποκάλυψε η φωνή του δασκάλου στη Σελίδα Β΄;',
        },
        nextButtonLabel: {
          en: 'Yes—winds, sun & air!',
          el: 'Ναι—άνεμοι, ήλιος & αέρας!',
        },
      },
      {
        expression: 'confused',
        assistant: {
          en: 'Hold on… first a flat square by the water, now climbing a sunny hillside in the open breeze? Why would a thief pick places that match what the diary teaches?! Let’s test Page II first!',
          el: 'Μισό λεπτό… πρώτα η πλατεία δίπλα στο νερό και τώρα ανάβαση σε ηλιόλουστο λόφο; Γιατί ένας κλέφτης να διαλέγει μέρη που ταιριάζουν με όσα διδάσκει το ημερολόγιο;! Ας ελέγξουμε τη Σελίδα Β΄!',
        },
      },
    ],
    challengeType: 'quiz',
    quiz: {
      question: {
        en: 'In Diary Page II from the First Theatre, what shapes a city’s health in Hippocrates’ work "On Airs, Waters, and Places"?',
        el: 'Στη Σελίδα Β΄ στο Α΄ Θέατρο, τι διαμορφώνει την υγεία μιας πόλης κατά το έργο «Περί αέρων, υδάτων, τόπων»;',
      },
      options: [
        {
          en: 'The height of marble stage columns alone',
          el: 'Μόνο το ύψος των μαρμάρινων κιόνων',
        },
        {
          en: 'Prevailing winds, sunlight exposure, water quality, and climate',
          el: 'Οι άνεμοι, η ηλιοφάνεια, η ποιότητα του νερού και το κλίμα',
        },
        {
          en: 'How many tragedies are performed each spring',
          el: 'Ο αριθμός των τραγωδιών που παίζονται κάθε άνοιξη',
        },
      ],
      correctIndex: 1,
    },
    historicalFact: {
      en: 'At the First Theatre (built into Frourio Hill in the 3rd century BC), Page II linked sunlight, fresh air, and civic layout to public vitality.',
      el: 'Στο Α΄ Αρχαίο Θέατρο (του 3ου αι. π.Χ. στο Φρούριο), η Σελίδα Β΄ συνέδεσε τον ήλιο, τον καθαρό αέρα και το κλίμα με τη δημόσια υγεία.',
    },
    rewardPlantId: 'sage',
  },
  {
    id: 3,
    locationName: {
      en: 'Second Theatre',
      el: 'Β΄ Αρχαίο Θέατρο',
    },
    locationDistrict: {
      en: 'Stop 3 · Western Slope',
      el: 'Στάση 3 · Δυτική Πλαγιά',
    },
    diaryPageLabel: {
      en: 'Diary Page III — Balance of Mind & Body',
      el: 'Σελίδα Ημερολογίου Γ΄ — Ισορροπία Νου & Σώματος',
    },
    clueExpression: 'surprised',
    clueText: {
      en: 'Wait—you thought Larissa only had ONE ancient theatre?! Follow the slope westward to discover its twin hidden in the city. Find the QR code there for Page III!',
      el: 'Περιμένετε—νομίζατε πως η Λάρισα έχει μόνο ΕΝΑ αρχαίο θέατρο;! Περπατήστε δυτικά για να ανακαλύψετε το δεύτερο, κρυμμένο μέσα στην πόλη. Βρείτε εκεί το QR για τη Σελίδα Γ΄!',
    },
    exactPlaceHint: {
      en: 'Second Ancient Theatre of Larissa (Western slope, near Ergatinis & Tagiapiera)',
      el: 'Β΄ Αρχαίο Θέατρο Λάρισας (Δυτική πλαγιά)',
    },
    narrativeTurns: [
      {
        expression: 'surprised',
        placeCuriosity: {
          en: 'Few visitors realize Larissa boasts two ancient theatres! Built in the late Hellenistic era and later used for Roman civic gatherings and contests, these stone steps hosted a lively city.',
          el: 'Λίγοι γνωρίζουν πως η Λάρισα έχει δύο αρχαία θέατρα! Χτισμένο στην ύστερη ελληνιστική περίοδο, αυτό το δεύτερο θέατρο φιλοξενούσε αγώνες και συναθροίσεις της πόλης.',
        },
        assistant: {
          en: 'Two theatres in one city! Still catching your breath—or wait, are your legs starting to feel strangely energized? Tell me what Page III talked about!',
          el: 'Δύο θέατρα σε μία πόλη! Λαχανιάσατε καθόλου—ή μήπως το σώμα σας αρχίζει να ξυπνάει ευχάριστα; Τι έλεγε η Σελίδα Γ΄;',
        },
        nextButtonLabel: {
          en: 'Balance of mind & body!',
          el: 'Ισορροπία νου & σώματος!',
        },
      },
      {
        expression: 'normal',
        assistant: {
          en: 'Yes! Hippocrates noticed that worry, sleepless nights, and excess exhaust the body just like fever does—only balance restores us. Let’s lock in Page III and see where the trail leads next!',
          el: 'Ναι! Ο Ιπποκράτης παρατήρησε πως η αγωνία, η αϋπνία και η υπερβολή εξαντλούν το σώμα όσο και ο πυρετός—μόνο το μέτρο μάς επαναφέρει. Ας λύσουμε τη Σελίδα Γ΄!',
        },
      },
    ],
    challengeType: 'quiz',
    quiz: {
      question: {
        en: 'According to Page III at the Second Theatre, what preserves harmony between mind and body?',
        el: 'Σύμφωνα με τη Σελίδα Γ΄ στο Β΄ Θέατρο, τι διατηρεί την αρμονία νου και σώματος;',
      },
      options: [
        {
          en: 'Moderation in daily habits, restful sleep, and emotional calm',
          el: 'Μέτρο στις καθημερινές συνήθειες, ήρεμος ύπνος και ψυχική γαλήνη',
        },
        {
          en: 'Staying awake for days studying stone inscriptions',
          el: 'Η αϋπνία για μέρες μελετώντας επιγραφές',
        },
        {
          en: 'Eating heavy banquets late every night',
          el: 'Βαριά γεύματα αργά κάθε βράδυ',
        },
      ],
      correctIndex: 0,
    },
    historicalFact: {
      en: 'At the Second Theatre (from Larissa’s Hellenistic era), Page III highlighted moderation, restful sleep, and emotional balance.',
      el: 'Στο Β΄ Αρχαίο Θέατρο (της ελληνιστικής εποχής), η Σελίδα Γ΄ ανέδειξε το μέτρο, τον ύπνο και την ψυχική ισορροπία.',
    },
    rewardPlantId: 'oregano',
  },
  {
    id: 4,
    locationName: {
      en: 'Bridge',
      el: 'Γέφυρα Πηνειού',
    },
    locationDistrict: {
      en: 'Stop 4 · Pinios Crossing',
      el: 'Στάση 4 · Διάβαση Πηνειού',
    },
    diaryPageLabel: {
      en: 'Diary Page IV — Water, Flow & Vitality',
      el: 'Σελίδα Ημερολογίου Δ΄ — Νερό, Ροή & Ζωτικότητα',
    },
    clueExpression: 'normal',
    clueText: {
      en: 'Leave the marble steps behind and follow the slope down toward the Pinios until you can walk straight across its flowing waters. Scan the QR near the crossing for Page IV!',
      el: 'Αφήστε πίσω τα αρχαία σκαλιά και κατεβείτε προς τον Πηνειό, εκεί όπου περνάτε πεζοί πάνω από το ρεύμα του. Σαρώστε το QR κοντά στο πέρασμα για τη Σελίδα Δ΄!',
    },
    exactPlaceHint: {
      en: 'Pinios River Bridge (Pedestrian / River Crossing toward Alkazar)',
      el: 'Γέφυρα του Πηνειού (Διάβαση προς Αλκαζάρ)',
    },
    narrativeTurns: [
      {
        expression: 'happy',
        placeCuriosity: {
          en: 'Did you know Hippocrates spent his final years here in Thessaly at the court of the Aleuadae? Just like this Pinios Bridge linking city to green banks, moving water brings life wherever it flows.',
          el: 'Γνωρίζατε ότι ο Ιπποκράτης πέρασε τα τελευταία του χρόνια στη Λάρισα, στην αυλή των Αλευαδών; Όπως αυτή η Γέφυρα του Πηνειού ενώνει την πόλη με το πράσινο, έτσι και το τρεχούμενο νερό δίνει ζωή.',
        },
        assistant: {
          en: 'Listen to the river rushing beneath our boots! Did you hear why my master compared a healthy person to this flowing Pinios?',
          el: 'Ακούστε το ποτάμι να κυλά κάτω από τα βήματά μας! Ακούσατε γιατί ο δάσκαλός μου συνέκρινε την υγεία με το νερό του Πηνειού;',
        },
        nextButtonLabel: {
          en: 'Movement keeps us flowing!',
          el: 'Η κίνηση μας κρατά ζωντανούς!',
        },
      },
      {
        expression: 'confused',
        assistant: {
          en: 'Wait a second… Think about our route: square, steep theatre, second theatre, now crossing a river! Why are we walking farther and farther on purpose? Who orchestrated this?! Let’s answer Page IV first!',
          el: 'Σταθείτε ένα λεπτό… Κοιτάξτε τη διαδρομή μας: πλατεία, ανηφόρα, δεύτερο θέατρο, τώρα διάβαση ποταμού! Γιατί περπατάμε όλο και περισσότερο; Ποιος το έστησε όλο αυτό;! Ας απαντήσουμε πρώτα στη Σελίδα Δ΄!',
        },
      },
    ],
    challengeType: 'quiz',
    quiz: {
      question: {
        en: 'Why did Page IV at the Bridge compare human health to the flowing Pinios river?',
        el: 'Γιατί η Σελίδα Δ΄ στη Γέφυρα συνέκρινε την ανθρώπινη υγεία με τον ποταμό Πηνειό;',
      },
      options: [
        {
          en: 'Because regular movement and clear hydration prevent stagnation in the body',
          el: 'Επειδή η τακτική κίνηση και το καθαρό νερό αποτρέπουν τη στασιμότητα στο σώμα',
        },
        {
          en: 'Because bridges should only be crossed in winter',
          el: 'Επειδή τις γέφυρες πρέπει να τις διασχίζουμε μόνο τον χειμώνα',
        },
        {
          en: 'Because stillness is always healthier than walking',
          el: 'Επειδή η πλήρης ακινησία είναι πάντα πιο υγιεινή από το περπάτημα',
        },
      ],
      correctIndex: 0,
    },
    historicalFact: {
      en: 'At the Bridge over the Pinios, Page IV compared human vitality to flowing river water—showing why regular movement prevents stagnation.',
      el: 'Στη Γέφυρα του Πηνειού, η Σελίδα Δ΄ συνέκρινε τη ζωτικότητα με το τρεχούμενο νερό, εξηγώντας γιατί η κίνηση εμποδίζει τη στασιμότητα.',
    },
    rewardPlantId: 'stjohnswort',
  },
  {
    id: 5,
    locationName: {
      en: 'Botanical Garden',
      el: 'Βοτανικός Κήπος',
    },
    locationDistrict: {
      en: 'Stop 5 · Living Herbarium',
      el: 'Στάση 5 · Ζωντανό Βοτανολόγιο',
    },
    diaryPageLabel: {
      en: 'Diary Page V — Food & Herbs as Medicine',
      el: 'Σελίδα Ημερολογίου Ε΄ — Τροφή & Βότανα ως Φάρμακο',
    },
    clueExpression: 'happy',
    clueText: {
      en: 'Follow the scent of wild thyme and sage across the greenery to a quiet garden of healing beds. Scan the QR beside the herb paths for Page V—we are getting close!',
      el: 'Ακολουθήστε το άρωμα του θυμαριού και του φασκόμηλου στο πράσινο, ως τον κήπο με τα θεραπευτικά παρτέρια. Σαρώστε το QR πλάι στα μονοπάτια για τη Σελίδα Ε΄—πλησιάζουμε!',
    },
    exactPlaceHint: {
      en: 'Botanical Garden of Larissa (Alkazar Park area)',
      el: 'Βοτανικός Κήπος Λάρισας (Περιοχή Αλκαζάρ)',
    },
    narrativeTurns: [
      {
        expression: 'surprised',
        placeCuriosity: {
          en: 'Here in the Botanical Garden grow the exact aromatic plants Thessalian physicians treasured—sage, wild thyme, oregano, and olive trees, the living pharmacy of ancient Greece.',
          el: 'Εδώ στον Βοτανικό Κήπο φυτρώνουν τα ίδια αρωματικά φυτά που μελετούσαν οι θεσσαλοί ιατροί—φασκόμηλο, θυμάρι, ρίγανη και ελιά, το ζωντανό φαρμακείο της αρχαιότητας.',
        },
        assistant: {
          en: 'Breathe that in—wild thyme and olive leaves! Hippocrates cataloged over two hundred healing plants… Wait, why are all four herbs from his notes growing right here along our path?!',
          el: 'Αναπνεύστε αυτό το άρωμα—θυμάρι και ελιά! Ο Ιπποκράτης κατέγραψε πάνω από διακόσια θεραπευτικά φυτά… Μισό λεπτό, γιατί όλα τα βότανα των σημειώσεών του βρίσκονται ακριβώς εδώ;',
        },
        nextButtonLabel: {
          en: 'Only one stop left!',
          el: 'Μένει μόνο μία στάση!',
        },
      },
      {
        expression: 'normal',
        assistant: {
          en: 'One final page remains after this, and I have a hunch everything is about to click into place. First, help me match these mixed-up herbal notes!',
          el: 'Μία τελευταία σελίδα απομένει μετά από εδώ, και νιώθω πως όλα θα εξηγηθούν εκεί! Πρώτα, βοηθήστε με να βάλουμε σε τάξη αυτές τις μπερδεμένες σημειώσεις βοτάνων.',
        },
      },
    ],
    challengeType: 'minigame',
    historicalFact: {
      en: 'In the Botanical Garden, you matched classical Mediterranean herbs with their traditional Hippocratic preparations.',
      el: 'Στον Βοτανικό Κήπο συνδέσατε μεσογειακά βότανα με τις παραδοσιακές ιπποκρατικές παρασκευές τους.',
    },
    rewardPlantId: 'thyme',
  },
  {
    id: 6,
    locationName: {
      en: 'Hippocrates Monument',
      el: 'Μνημείο Ιπποκράτη',
    },
    locationDistrict: {
      en: 'Stop 6 · Final Revelation',
      el: 'Στάση 6 · Τελική Αποκάλυψη',
    },
    diaryPageLabel: {
      en: 'Diary Page VI — The True Culprit Revealed',
      el: 'Σελίδα Ημερολογίου ΣΤ΄ — Η Αποκάλυψη',
    },
    clueExpression: 'surprised',
    clueText: {
      en: 'Ready to unmask who scattered the diary? Walk to the monument standing in honor of Hippocrates himself, scan the final QR for Page VI, and prepare for a surprise!',
      el: 'Έτοιμοι να αποκαλύψετε ποιος σκόρπισε το ημερολόγιο; Περπατήστε ως το μνημείο που τιμά τον ίδιο τον Ιπποκράτη, σαρώστε το τελευταίο QR για τη Σελίδα ΣΤ΄ και ετοιμαστείτε για έκπληξη!',
    },
    exactPlaceHint: {
      en: 'Hippocrates Monument (Larissa)',
      el: 'Μνημείο Ιπποκράτη (Λάρισα)',
    },
    narrativeTurns: [
      {
        expression: 'surprised',
        placeCuriosity: {
          en: 'This monument honors Hippocrates in Larissa—the very city where the father of medicine spent his last years teaching, walking outdoors, and observing nature.',
          el: 'Αυτό το μνημείο τιμά τον Ιπποκράτη στη Λάρισα—την πόλη όπου ο πατέρας της ιατρικής έζησε τα τελευταία του χρόνια διδάσκοντας, περπατώντας και παρατηρώντας τη φύση.',
        },
        assistant: {
          en: 'Wait—stop everything! Look at the ink on that final page beside the monument… That’s no thief’s handwriting. It’s Hippocrates’ OWN hand!!',
          el: 'Σταθείτε—κοιτάξτε το μελάνι σε αυτή την τελευταία σελίδα πλάι στο μνημείο… Δεν είναι γραφή κλέφτη! Είναι το ΙΔΙΟ το χέρι του Ιπποκράτη!!',
        },
        nextButtonLabel: {
          en: 'Hippocrates?! Why did he hide it?',
          el: 'Ο Ιπποκράτης;! Γιατί το έκρυψε;',
        },
      },
      {
        expression: 'happy',
        assistant: {
          en: 'Ha! Listen to what he confessed in Page VI: looking at modern life, he saw everyone sitting indoors for hours. So he scattered his own diary across Larissa to get us walking, breathing, and caring for our health before illness ever begins!',
          el: 'Χα! Ακούστε τι εξομολογήθηκε στη Σελίδα ΣΤ΄: βλέποντας τη σύγχρονη καθιστική ζωή, σκόρπισε ο ίδιος το ημερολόγιό του στη Λάρισα για να μας κάνει να περπατήσουμε, να αναπνεύσουμε και να προλάβουμε την ασθένεια!',
        },
        nextButtonLabel: {
          en: 'Every step was his prescription!',
          el: 'Κάθε βήμα ήταν η συνταγή του!',
        },
      },
      {
        expression: 'happy',
        assistant: {
          en: 'Look how far you’ve come—more than 1.5 kmon your own two feet! Make your personal Health Commitment below to seal the restored diary.',
          el: 'Κοιτάξτε πόσο περπατήσατε—πάνω από 3 χιλιόμετρα με τα πόδια σας! Δώστε την Προσωπική σας Δέσμευση Υγείας παρακάτω για να σφραγίσετε το ημερολόγιο.',
        },
      },
    ],
    challengeType: 'commitment',
    historicalFact: {
      en: 'At the Hippocrates Monument, you completed your journey and made a personal Health Commitment inspired by Hippocrates.',
      el: 'Στο Μνημείο του Ιπποκράτη ολοκληρώσατε το ταξίδι σας και δώσατε την Προσωπική σας Δέσμευση Υγείας εμπνευσμένη από τον Ιπποκράτη.',
    },
    rewardPlantId: 'lemonbalm',
  },
];

export const HERBAL_PUZZLE_PAIRS: HerbalPair[] = [
  {
    id: 'pair-olive',
    herb: {
      en: 'Olive Oil',
      el: 'Ελαιόλαδο',
    },
    remedy: {
      en: 'Soothing base for skin salves & dressings',
      el: 'Καταπραϋντική βάση για αλοιφές & επιθέματα',
    },
  },
  {
    id: 'pair-oregano',
    herb: {
      en: 'Greek Oregano',
      el: 'Ελληνική Ρίγανη',
    },
    remedy: {
      en: 'Warming infusion for digestion & vitality',
      el: 'Ζεστό αφέψημα για πέψη & τόνωση',
    },
  },
  {
    id: 'pair-sage',
    herb: {
      en: 'Greek Sage',
      el: 'Φασκόμηλο',
    },
    remedy: {
      en: 'Warm gargle for throat & digestion',
      el: 'Ζεστό αφέψημα για λαιμό & πέψη',
    },
  },
  {
    id: 'pair-thyme',
    herb: {
      en: 'Mountain Thyme',
      el: 'Άγριο Θυμάρι',
    },
    remedy: {
      en: 'Honeyed syrup for winter breathing',
      el: 'Συνδυασμός με μέλι για το αναπνευστικό',
    },
  },
];

export const PICKUP_LOCATIONS: PickupLocation[] = [
  {
    id: 'pickup-1',
    title: {
      en: 'Placeholder Desk 1 — Central Larissa Visitor Point',
      el: 'Προσωρινό Σημείο 1 — Κέντρο Πληροφόρησης Επισκεπτών Λάρισας',
    },
    address: {
      en: '[PLACEHOLDER ADDRESS 1: 12 Asklipiou Square, 41222 Larissa, Greece]',
      el: '[ΠΡΟΣΩΡΙΝΗ ΔΙΕΥΘΥΝΣΗ 1: Πλατεία Ασκληπιού 12, 41222 Λάρισα]',
    },
    hours: {
      en: 'Daily · 09:00 – 20:00',
      el: 'Καθημερινά · 09:00 – 20:00',
    },
  },
  {
    id: 'pickup-2',
    title: {
      en: 'Placeholder Desk 2 — Hippocrates Cultural Pavilion',
      el: 'Προσωρινό Σημείο 2 — Πολιτιστικό Περίπτερο Ιπποκράτη',
    },
    address: {
      en: '[PLACEHOLDER ADDRESS 2: 45 Venizelou Promenade, Frourio District, 41221 Larissa]',
      el: '[ΠΡΟΣΩΡΙΝΗ ΔΙΕΥΘΥΝΣΗ 2: Οδός Βενιζέλου 45, Περιοχή Φρουρίου, 41221 Λάρισα]',
    },
    hours: {
      en: 'Tue – Sun · 10:00 – 18:00',
      el: 'Τρ – Κυρ · 10:00 – 18:00',
    },
  },
];
