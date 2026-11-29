export type ValidAudioKey =
  | 'fountain'
  | 'firstTheatre'
  | 'secondTheatre'
  | 'bridge'
  | 'garden'
  | 'monument';

export const VALID_AUDIO_KEYS: readonly ValidAudioKey[] = [
  'fountain',
  'firstTheatre',
  'secondTheatre',
  'bridge',
  'garden',
  'monument',
] as const;

export interface QrAudioConfig {
  key: ValidAudioKey;
  filename: string;
  stageNumber: number;
  title: {
    en: string;
    el: string;
  };
  locationName: {
    en: string;
    el: string;
  };
  transcript: {
    en: string[];
    el: string[];
  };
}

export const QR_AUDIO_ITEMS: Record<ValidAudioKey, QrAudioConfig> = {
  fountain: {
    key: 'fountain',
    filename: 'fountain.mp3',
    stageNumber: 1,
    title: {
      en: 'Diary Page I · The River in the Square',
      el: 'Σελίδα Ημερολογίου Α΄ · Το Ποτάμι στην Πλατεία',
    },
    locationName: {
      en: 'Fountain in the Main Square',
      el: 'Συντριβάνι στην Κεντρική Πλατεία',
    },
    transcript: {
      en: [
        'I sat down at the center of the city while the morning sun still hung low over the Thessalian plain. Before me flows a fountain shaped like a river, assembled from the smooth, water-worn pebbles of the Pinios—as if the river itself had stepped into the city to rest in the marketplace.',
        'Larissa rests upon the most fertile plain under an acropolis guarded by the water. They tell the legend of the nymph Larissa who fell into the river while playing. The Aleuadae who rule here welcome poets and physicians alike, which is why I journeyed here.',
        'This morning, before the market bustling began, they called me to the riverbank. A boatman named Nikandros lay trembling with fever, his shoulders stiff from the oar. I brewed the bark of the white willow that drinks from the Pinios waters and gave it to him steaming. The body always speaks—one must only observe with patience. Clean water in a city is worth more than a thousand incantations.',
      ],
      el: [
        'Κάθισα στο κέντρο της πόλης με τον πρωινό ήλιο ακόμα χαμηλά στον θεσσαλικό κάμπο. Μπροστά μου τρέχει ένα συντριβάνι που μοιάζει με ποτάμι, φτιαγμένο από τις λείες κροκάλες του Πηνειού—σαν το ίδιο το ποτάμι να μπήκε στην πόλη για να ξαποστάσει στην πλατεία.',
        'Η Λάρισα απλώνεται στην πιο εύφορη πεδιάδα κάτω από μια ακρόπολη που προστατεύει το νερό. Λένε τον μύθο της νύμφης Λάρισας που έπεσε στα νερά παίζοντας. Οι Αλευάδες που κυβερνούν εδώ καλοδέχονται ποιητές και γιατρούς, γι’ αυτό ήρθα κι εγώ.',
        'Σήμερα το πρωί, πριν γεμίσει η αγορά, με κάλεσαν στην όχθη. Ο βαρκάρης Νίκανδρος έκαιγε στον πυρετό, με τους ώμους πιασμένους από το κουπί. Έβρασα φλοιό ιτιάς που πίνει νερό από τον Πηνειό και του τον έδωσα ζεστό. Το σώμα μιλάει πάντα—αρκεί να παρατηρεί κανείς με υπομονή. Το καθαρό νερό σε μια πόλη αξίζει περισσότερο από χίλια ξόρκια.',
      ],
    },
  },

  firstTheatre: {
    key: 'firstTheatre',
    filename: 'firstTheatre.mp3',
    stageNumber: 2,
    title: {
      en: 'Diary Page II · Winds, Sun & the Living Air',
      el: 'Σελίδα Ημερολογίου Β΄ · Άνεμοι, Ήλιος & Ζωντανός Αέρας',
    },
    locationName: {
      en: 'First Ancient Theatre',
      el: 'Α΄ Αρχαίο Θέατρο',
    },
    transcript: {
      en: [
        'I have climbed the southern flank of Frourio Hill. Here, curved into the living hillside, Larissa’s great marble theatre gazes out across the vast plain toward Mount Olympus.',
        'Notice how the morning sun strikes these stone rows before the chill can linger. In my treatise On Airs, Waters, and Places, I wrote that whoever wishes to investigate medicine properly must first consider the seasons of the year, the prevailing winds, and how a city is situated with respect to the rising sun.',
        'When cold stagnates in sheltered gullies, chest ailments take root. But here, where the mountain breeze sweeps cleanly across the tiers of marble, breath comes easy and the chest expands. Even the stone was laid with thought for the living human frame.',
      ],
      el: [
        'Ανηφόρισα στη νότια πλαγιά του λόφου του Φρουρίου. Εδώ, λαξευμένο στην πλαγιά, το μεγάλο μαρμάρινο θέατρο της Λάρισας αγναντεύει τον κάμπο προς τον Όλυμπο.',
        'Παρατηρήστε πώς ο πρωινός ήλιος λούζει τις μαρμάρινες κερκίδες πριν προλάβει να φωλιάσει η ψύχρα. Στο σύγγραμμά μου Περί αέρων, υδάτων και τόπων έγραψα ότι όποιος θέλει να ασκήσει σωστά την ιατρική πρέπει να κοιτάζει τις εποχές, τους ανέμους και τη θέση της πόλης απέναντι στην ανατολή του ηλίου.',
        'Όταν ο αέρας μένει στάσιμος σε κλειστές γούβες, ριζώνουν οι αρρώστιες του στήθους. Εδώ όμως, όπου το αεράκι σαρώνει καθαρά τα μάρμαρα, η αναπνοή ανοίγει και το σώμα ζωντανεύει. Ακόμα και το μάρμαρο τοποθετήθηκε με σκέψη για τον ζωντανό άνθρωπο.',
      ],
    },
  },

  secondTheatre: {
    key: 'secondTheatre',
    filename: 'secondTheatre.mp3',
    stageNumber: 3,
    title: {
      en: 'Diary Page III · The Measure of Mind & Body',
      el: 'Σελίδα Ημερολογίου Γ΄ · Το Μέτρο Νου & Σώματος',
    },
    locationName: {
      en: 'Second Ancient Theatre',
      el: 'Β΄ Αρχαίο Θέατρο',
    },
    transcript: {
      en: [
        'A short walk westward along the slope brings one to Larissa’s second theatre, resting quieter among the stones.',
        'The mind and the body are bound by the same thread. When fear, relentless worry, or sleepless nights consume a person, the humors sour as surely as from a tainted draft. Many come seeking potions for illnesses that are born solely of unrest and imbalance.',
        'To heal, one must first restore rhythm: gentle movement, calm conversation, food taken without haste, and the deep stillness of natural sleep. Everything in excess is opposed to nature; true medicine begins with measure.',
      ],
      el: [
        'Ένας σύντομος περίπατος δυτικά στην πλαγιά σε φέρνει στο δεύτερο θέατρο της Λάρισας, που αναπαύεται πιο ήσυχο ανάμεσα στις πέτρες.',
        'Ο νους και το σώμα δένονται με την ίδια κλωστή. Όταν ο φόβος, η αδιάκοπη αγωνία ή η αϋπνία κυριεύουν τον άνθρωπο, οι χυμοί του σώματος ταράζονται όσο και από χαλασμένο νερό. Πολλοί ζητούν φάρμακα για πόνους που γεννιούνται μόνο από την ανησυχία και την έλλειψη ισορροπίας.',
        'Για να θεραπευτεί κανείς, πρέπει πρώτα να ξαναβρεί τον ρυθμό του: απαλή κίνηση, ήρεμη συζήτηση, φαγητό χωρίς βιασύνη και τον βαθύ ύπνο της φύσης. Κάθε υπερβολή είναι αντίθετη στη φύση· η αληθινή ιατρική αρχίζει από το μέτρο.',
      ],
    },
  },

  bridge: {
    key: 'bridge',
    filename: 'bridge.mp3',
    stageNumber: 4,
    title: {
      en: 'Diary Page IV · Flow, Hydration & Movement',
      el: 'Σελίδα Ημερολογίου Δ΄ · Ροή, Ενυδάτωση & Κίνηση',
    },
    locationName: {
      en: 'Pinios River Bridge',
      el: 'Γέφυρα Πηνειού',
    },
    transcript: {
      en: [
        'Standing upon the crossing over the Pinios, you hear the persistent rush of current pressing against the stone pillars.',
        'Look at the pool where the water stands trapped beside the reeds: it turns murky, gathers scum, and breeds the biting insects that bring summer agues. But where the river rushes forward over stone, it remains bright, cold, and clear.',
        'The human body is no different. Motion is the spark of life. Walking stirs the blood, clears the mind, and sweeps away the sluggish humors that gather when one remains idle. If you would preserve your strength, keep moving as the Pinios moves.',
      ],
      el: [
        'Στεκούμενος πάνω στη διάβαση του Πηνειού, ακούς το ορμητικό βουητό του ρεύματος να χτυπά τις βάσεις της γέφυρας.',
        'Κοιτάξτε το σημείο όπου το νερό μένει στάσιμο πλάι στα καλάμια: θολώνει, πιάνει πρασινάδα και γεννά τα κουνούπια που φέρνουν τους πυρετούς του καλοκαιριού. Εκεί όμως όπου το ποτάμι κυλά γρήγορα πάνω στις πέτρες, μένει διαυγές, δροσερό και καθαρό.',
        'Το ανθρώπινο σώμα δεν διαφέρει σε τίποτα. Η κίνηση είναι η σπίθα της ζωής. Το περπάτημα ξυπνά το αίμα, καθαρίζει τη σκέψη και απομακρύνει τη νωθρότητα. Αν θέλετε να κρατήσετε τη δύναμή σας, κινηθείτε όπως κυλά ο Πηνειός.',
      ],
    },
  },

  garden: {
    key: 'garden',
    filename: 'garden.mp3',
    stageNumber: 5,
    title: {
      en: 'Diary Page V · The Earth as Pharmacy',
      el: 'Σελίδα Ημερολογίου Ε΄ · Η Γη ως Φαρμακείο',
    },
    locationName: {
      en: 'Alcazar Botanical Garden',
      el: 'Βοτανικός Κήπος Αλκαζάρ',
    },
    transcript: {
      en: [
        'Step onto the soil of the garden and crush a single leaf between your fingers. The aroma of wild thyme, sage, and mint fills the air at once.',
        'Nature itself is the physician of diseases; the doctor is only her assistant. Let your food be your medicine, and let your medicine be your food. The hills of Thessaly offer everything we require: sage to steady the stomach and strengthen memory, fragrant rosemary to awaken the senses, and the olive to nourish and protect skin and limbs.',
        'He who learns to walk among plants learns the language of living health.',
      ],
      el: [
        'Πατήστε στο χώμα του κήπου και τρίψτε ένα φύλλο ανάμεσα στα δάχτυλά σας. Το άρωμα από το θυμάρι, το φασκόμηλο και τη μέντα πλημμυρίζει αμέσως τον αέρα.',
        'Η φύση είναι ο αληθινός γιατρός των ασθενειών· ο άνθρωπος της τέχνης είναι απλώς ο βοηθός της. Φάρμακό σου ας γίνει η τροφή σου και τροφή σου το φάρμακό σου. Οι λόφοι της Θεσσαλίας προσφέρουν ό,τι χρειαζόμαστε: φασκόμηλο για να τονώνει το στομάχι και τη μνήμη, αρωματικό δεντρολίβανο για πνευματική διαύγεια, και την ελιά για να τρέφει και να προστατεύει το δέρμα και τις αρθρώσεις.',
        'Όποιος μαθαίνει να περπατά ανάμεσα στα φυτά, μαθαίνει τη γλώσσα της ζωντανής υγείας.',
      ],
    },
  },

  monument: {
    key: 'monument',
    filename: 'monument.mp3',
    stageNumber: 6,
    title: {
      en: 'Diary Page VI · The Master’s True Prescription',
      el: 'Σελίδα Ημερολογίου ΣΤ΄ · Η Αληθινή Συνταγή του Δασκάλου',
    },
    locationName: {
      en: 'Monument to Hippocrates',
      el: 'Μνημείο Ιπποκράτη',
    },
    transcript: {
      en: [
        'You have reached the monument erected where my memory lives on in Larissa. If you hold this final page, you now know what my apprentice only just discovered:',
        'No thief entered my chamber. No pages were lost to chance. I scattered these leaves across Larissa with my own hands.',
        'I watched how easily people surrender their vitality to motionless routines, sitting enclosed within walls, waiting for sickness to strike before thinking of health. And so I devised this journey. To read my words, you had to rise, step into the sun, climb the hill, cross the river, and walk through the green earth.',
        'You have walked miles today. Your lungs are full of fresh air; your heart has beaten strong. That was my prescription all along: walk, observe, and live in harmony with nature.',
      ],
      el: [
        'Φτάσατε στο μνημείο που στήθηκε εκεί όπου ζει η μνήμη μου στη Λάρισα. Αν κρατάτε αυτή την τελευταία σελίδα, γνωρίζετε πια αυτό που μόλις ανακάλυψε ο μαθητής μου:',
        'Κανένας κλέφτης δεν μπήκε στο δωμάτιό μου. Καμία σελίδα δεν χάθηκε τυχαία. Σκόρπισα αυτά τα φύλλα στη Λάρισα με τα ίδια μου τα χέρια.',
        'Είδα πόσο εύκολα οι άνθρωποι παραδίδουν τη ζωντάνια τους σε μια ακίνητη καθημερινότητα, κλεισμένοι ανάμεσα σε τοίχους, περιμένοντας να αρρωστήσουν για να θυμηθούν την υγεία τους. Γι’ αυτό έστησα αυτή τη διαδρομή. Για να διαβάσετε τα λόγια μου, έπρεπε να σηκωθείτε, να βγείτε στον ήλιο, να ανεβείτε τον λόφο, να περάσετε το ποτάμι και να περπατήσετε μέσα στο πράσινο.',
        'Περπατήσατε χιλιόμετρα σήμερα. Τα πνευμόνια σας γέμισαν καθαρό αέρα, η καρδιά σας χτύπησε δυνατά. Αυτή ήταν η συνταγή μου εξ αρχής: περπατήστε, παρατηρήστε και ζήστε σε αρμονία με τη φύση.',
      ],
    },
  },
};

export function isValidAudioKey(key: string | null): key is ValidAudioKey {
  if (!key) return false;
  return (VALID_AUDIO_KEYS as readonly string[]).includes(key);
}
