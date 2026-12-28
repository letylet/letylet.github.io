
import { Project, ProjectType, ProjectCategory } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'museo-ar',
    title: {
      it: 'Guida in AR per museo - Applicazione web ',
      en: 'Museum AR Guide - Web App'
    },
    subtitle: {
      it: 'Unity Developer | Netengine srl',
      en: 'Unity Developer | Netengine srl'
    },
    shortDescription: {
      it: 'Analisi e sviluppo di una guida interattiva in AR accessibile da sito web per il museo Bagatti Valsecchi di Milano.',
      en: 'Analysis and development of an interactive AR guide accessible via web. Users can scan room elements to view augmented content.'
    },
    fullDescription: {
      it: 'L’esperienza prevede che inquadrando dei marker (delle foto dei vari elementi di interesse presenti nel museo), compaia un’interfaccia che permette la visione di fotografie antiche e la possibilità di ascoltare o leggere la guida relativa al punto di interesse inquadrato. \n\nRESPONSABILITÀ: \nMi sono occupata dello sviluppo dell’interfaccia grafica, della gestione di MindAR per la realtà aumentata e delle interazioni dell’utente.',
      en: 'I collaborated on the creation of an augmented reality audio guide accessible via web for the Bagatti Valsecchi Museum in Milan. The experience involves scanning markers (photos of various elements of interest in the museum) to reveal an interface allowing the viewing of ancient photographs and the ability to listen to or read the guide related to the point of interest. \n\nRESPONSIBILITIES: \nI was responsible for the development of the graphical interface, the user interaction and the management of MindAR for augmented reality.'
    },
    tags: ['Unity', 'C#', 'Web', '2D', 'WebGL', 'MindAR'],
    date: {
      it: 'Aprile 2025 - Giugno 2025',
      en: 'April 2025 - June 2025'
    },
    sortDate: '2025-04-01',
    type: ProjectType.EXPANDABLE,
    category: ProjectCategory.IMMERSIVE
  },
  {
    id: 'food-devils',
    title: {
      it: 'Videogioco 3D: Food Devils',
      en: '3D videogame: Food Devils'
    },
    subtitle: {
      it: 'Unity Developer | Studio Daimon',
      en: 'Unity Developer | Studio Daimon'
    },
    shortDescription: {
      it: 'Collaborazione nello sviluppo di un videogioco 3D con Unity',
      en: 'Collaborated on the development of a 3D game built with Unity.'
    },
    fullDescription: {
      it: 'IL GIOCO: \nCostruisci e gestisci un ristorante tutto tuo per attirare nuovi avventurieri e potenziare Diavoli e umani con del cibo mostruoso. Unisce la strategia dei classici RPG-tattici a elementi del genere roguelike. \n\nRESPONSABILITÀ: \nSviluppo schermate di UI, meccaniche di gioco e bug fixing. \n\nCOSA HO IMPARATO: \n- Importazione e gestione Spine models in Unity \n- Gestione avanzata della UI \n- Gestione animazioni e sequenze di animazioni con DOTween \n- Capacità di inserirmi in un progetto complesso in uno stato di sviluppo già avanzato \n',
      en: 'THE GAME: \nHunt monsters, loot their spoils and cook some otherworldly dishes! You can customize your own restaurant to attract new human adventurers and power up your Food Devils through hellish contracts! \n\n RESPONSIBILITIES: \nUI, gameplay mechanics and bug fixing. '
    },
    tags: ['Unity', 'C#', 'Desktop', '3D', 'DOTween'],
    date: {
      it: 'Gennaio 2026 - Attualmente',
      en: 'January 2026 - Now'
    },
    sortDate: '2026-01-01',
    type: ProjectType.EXPANDABLE,
    category: ProjectCategory.GAME
  },
  {
    id: "iDemo-hackaton", 
    title: {
      it: "Hippocrates Experience: esperienza game-based la città di Larissa, Grecia",
      en: "Hippocrates Experience: game-based experience for Larissa, Greece"
    },
    subtitle: {
      it: "Experience design | iDemo hackaton", 
      en: "Experience design | iDemo hackaton"
    },
    shortDescription: {
      it: "Progettazione e prototipazione di un'esperienza gamificata per valorizzare il patrimonio storico e culturale di Larissa, riscoprendo la figura di Ippocrate e il suo legame con la città.",
      en: "Design and prototyping of a gamified experience to showcase Larissa's historical and cultural heritage, rediscovering Hippocrates and his connection to the city."
    }, 
    fullDescription: {
      it: "Il progetto è stato realizzato nell'ambito dell'i-DEMO Hackathon, in due giorni di lavoro, da un team di tre persone con il supporto di un mentore locale, esperto del territorio di Larissa, che ci ha aiutato a individuare le principali criticità e opportunità.\nAttraverso una narrazione interattiva, i partecipanti sono invitati a ritrovare le pagine perdute del diario di Ippocrate, sparse in diversi luoghi della città. Un percorso a tappe, supportato da QR code, contenuti audio e quiz e puzzle da risolvere, li guida alla scoperta di luoghi significativi di Larissa, facendo conoscere la figura di Ippocrate, le sue scoperte e il suo legame con la città.\n\n RESPONSABILITÀ:\n Mi sono occupata della progettazione dell'esperienza, dall'analisi del contesto e definizione del concept alla progettazione delle meccaniche di gamification e dello storytelling, fino alla realizzazione di un prototipo rapido.",
      en: "The project was developed as part of the i-DEMO Hackathon over two days, by a team of three people with the support of a local mentor, who provided valuable insights into Larissa's territory and helped us identify its main challenges and opportunities.\nThrough an interactive narrative, participants are invited to find the lost pages of Hippocrates' diary, scattered across different locations in the city. A multi-stop journey featuring QR codes, audio content, quizzes and puzzles guides them through significant places in Larissa, introducing them to Hippocrates, his discoveries and his connection to the city.\n\nRESPONSIBILITIES:\nI was responsible for the experience design, from context analysis and concept development to the design of gamification mechanics and storytelling, as well as the creation of a rapid prototype."
    },
    tags: ['Game Design'],
    gameLink:"https://ai.studio/apps/952ddd40-e794-4f3a-ac76-c2f640916bce",
    images: ['hippocrates.jpeg', 'hippocrates2.png', 'hippocrates3.png'],
    date: {
          it: 'Novembre 2026',
          en: 'November 2022'
        },
    sortDate: '2026-11-20',
    type: ProjectType.EXPANDABLE,
    category: ProjectCategory.IMMERSIVE
  },
  {
    id: 'tesi-ar',
    title: {
      it: 'Applicazione in AR per la valorizzazione di murales',
      en: 'AR app to interact with murales'
    },
    subtitle: {
      it: 'Unity developer | tesi universitaria',
      en: 'Unity developer | University thesis'
    },
    shortDescription: {
      it: 'Applicazione che permette di interagire con dei murales inquadrandoli con il proprio dispositivo. ',
      en: 'Augmented reality application for the enhancement of murals.'
    },
    fullDescription: {
      it: "Ho progettato e realizzato l'applicazione con Unity e Vuforia. L'esperienza prevede l'interazione con i Murales che si trovano nel paese di Sant'Angelo di Roccalvecce. Inquadrando le opere compaiono degli oggetti con i quali interagire e giocare. \n\nOBIETTIVO: \nPermettere ai visitatori di scoprire in modo interattivo più informazioni riguardo all'opera e la storia raccontata. \n\n COSA HO IMPARATO: \n- Gestione realtà aumentata con Unity e Vuforia \n- Particle System in Unity \n- Spawn dinamico di prefab con riutilizzo di gameobject",
      en: 'I designed and developed an AR application using Unity and Vuforia. The experience features interactive engagement with the murals located in the village of Sant’Angelo di Roccalvecce. \n\nGOAL: \nTo enable visitors to discover in-depth information about the paintings and the stories they describe, through an immersive and interactive interface.'
    },
    tags: ['Unity', 'C#','2D', 'Mobile', 'Vuforia', 'AR', 'Game Design'],
    link:"https://drive.google.com/file/d/1_dqF819JV5IGSrOSbAOpxKRDmAT5Ieh-/view",
    date: {
      it: '2022',
      en: '2022'
    },
    sortDate: '2022-01-01',
    type: ProjectType.EXPANDABLE,
    category: ProjectCategory.IMMERSIVE
  },
  {
    id: 'umbrella-plus',
    title: {
      it: 'Videogioco 2D: Umbrella+',
      en: '2D videogame: Umbrella+'
    },
    subtitle: {
      it: 'Unity Developer | Plumesoft Games',
      en: 'Unity Developer | Plumesoft Games'
    },
    shortDescription: {
      it: 'Applied game platform 2D per il progetto Erasmus+ KA2 "Edugaming vs. Radicalisation".',
      en: 'Applied game part of the Erasmus+ KA2 project "Edugaming vs. Radicalisation".'
    },
    fullDescription: {
      it: "Un platform 2D in cui il giocatore, manovrando il suo ombrello, deve ricercare parole positive nascoste nella scena, evitando una pioggia di parole negative. Il gioco è giocabile sia su mobile che su browser desktop.\n\nRESPONSABILITÀ: \nSviluppo di meccaniche di gioco, realizzazione di animazioni 2D. \n\nCOSA HO IMPARATO: \n- Bone Editor per la realizzazione di animazioni in 2D \n- Gestione dei dialoghi con Ink \n- Shader Graph di Unity per realizzare degli effetti visivi. \n- Gestione e animazione di testi con Text Mesh Pro. \n - Creazione di Particle System. \n- Creazione e utilizzo di Scriptable Object. \n- Creazione sistema di Spawn con riutilizzo di gameObject. \n- Gestione input mobile e desktop",
      en: 'A 2D platformer where the player searches for positive words while dodging a rain of negative words by rotating their umbrella. \n\nRESPONSIBILITIES: \nDevelopment of gameplay mechanics, creation of 2D animations.'
    },
    tags: ['Unity','C#', '2D', 'Mobile', 'Desktop', 'Ink', 'Bone Editor'],
    images: ['umbrellaPlus.png'],
    date: {
      it: 'Settembre 2022 - Dicembre 2022',
      en: 'September 2022 - December 2022'
    },
    sortDate: '2022-09-01',
    type: ProjectType.EXPANDABLE,
    gameLink: 'https://www.plumesoft.games/games/umbrellaplus/',
    category: ProjectCategory.GAME
  },
  {
    id: 'exp-vr',
    title: {
      it: 'Esperienze in realtà virtuale',
      en: 'Virtual reality projects'
    },
    subtitle: {
      it: 'UNITY DEVELOPER',
      en: 'UNITY DEVELOPER'
    },
    shortDescription: {
      it: "Ho realizzato due esperienze immersive in realtà virtuale per visori Meta Quest: un simulatore di guida di una Vespa e un viaggio interattivo alla scoperta di Gragnano, delle sue tradizioni e della storia della produzione della pasta.",
      en: 'I developed two immersive virtual reality experiences for Meta Quest headsets: a Vespa driving simulator and an interactive journey exploring Gragnano, its traditions, and the history of pasta-making.'
    },
    tags: ['Unity', 'C#', 'VR'],
    date: {
      it: 'Febbraio 2026',
      en: 'February 2026'
    },
    sortDate: '2026-02-01',
    type: ProjectType.FIXED,
    category: ProjectCategory.IMMERSIVE
  },
  {
    id: 'ggj-2026',
    title: {
      it: 'Global Game Jam 2026',
      en: 'Global Game Jam 2026'
    },
    subtitle: {
      it: 'Videogioco 2D: Mascaria',
      en: '2D videogame: Mascaria'
    },
    shortDescription: {
      it: "Gioco di carte in 2D ispirato al grande classico: 'Scopa'. Un roguelike single-player in cui si possono usare delle maschere per cambiare il seme o il valore delle carte in mano in modo da fare le prese migliori e sconfiggere l'avversario. \n\n Dopo la Game Jam, il progetto è stato ulteriormente sviluppato e ampliato, entrando a far parte di Zagarolo Game City 2026, il programma di pre-accelerazione e supporto allo sviluppo di videogiochi promosso da Regione Lazio e Lazio Innova.",
      en: 'A 2D card game inspired by the Italian classic "Scopa." A single-player roguelike where players can use masks to change the suit or value of the cards in their hand, allowing them to make the best captures and defeat the opponent.\n\nFollowing the Game Jam, the project was further developed and expanded, gaining admission to Zagarolo Game City 2026, a pre-acceleration programme supporting video game development promoted by the Lazio Region and Lazio Innova.'
    },
    tags: ['Unity', 'C#', '2D', 'Desktop', 'DOTween', 'Game Design'],
    images: ['mascaria.png'],
    date: {
      it: 'Gennaio 2026',
      en: 'January 2026'
    },
    sortDate: '2026-01-01',
    type: ProjectType.FIXED,
    gameLink: 'https://dag7.itch.io/mascaria',
    category: ProjectCategory.GAME
  },
  {
    id: 'searing',
    title: {
      it: 'Videogioco 2D: SeaRing',
      en: '2D videogame: SeaRing'
    },
    subtitle: {
      it: 'Unity developer',
      en: 'Unity developer'
    },
    shortDescription: {
      it: 'Collaborazione allo sviluppo delle meccaniche di gioco di un videogioco indie 2D action/puzzle.',
      en: 'Contributed to the development of game mechanics for an indie 2D action/puzzle game.'
    },
    tags: ['Unity', 'C#', '2D', 'Desktop'],
    images: ['searing.jpg'],
    // date: {
    //   it: '2024',
    //   en: '2024'
    // },
    sortDate: '2024-02-01',
    type: ProjectType.FIXED,
    category: ProjectCategory.GAME,
    gameLink: "https://store.steampowered.com/app/1678880/SeaRing/"
  },
  {
    id: 'Esperienza interattiva con C++ e OpenGL',
    title: {
      it: 'Esperienza interattiva con C++ e OpenGL',
      en: 'Interactive experience with C++ and OpenGL'
    },
    shortDescription: {
      it: "Applicazione realizzata in C++ e OpenGL. Lavoro di gruppo in cui abbiamo realizzato una stanza (usando una cube map) nella quale muoversi fino al raggiungimento di un portale che trasporta l'utente in un modello 3D del sistema solare. Abbiamo creato la libreria matematica da zero e abbiamo creato e gestito la scena scrivendo il codice per i Vertex e Fragment shader custom usando GLSL.",
      en: 'Application developed in C++ and OpenGL. A collaborative project featuring a room (rendered using a cubemap) where the player can move until reaching a portal that transports them to a 3D model of the solar system. We built the math library from scratch and managed the scene by writing custom Vertex and Fragment shaders using GLSL.'
    },
    tags: ['C++', 'Desktop', 'OpenGL', 'GLSL'],
    sortDate: '2022-02-01',
    type: ProjectType.FIXED,
    category: ProjectCategory.OTHER
  },
  // {
  //   id: 'App per non vedenti',
  //   title: {
  //     it: 'App per non vedenti',
  //     en: 'App for blind people'
  //   },
  //   shortDescription: {
  //     it: "",
  //     en: ''
  //   },
  //   tags: ['', 'OpenGL', 'GLSL'],
  //   sortDate: '2022-02-01',
  //   type: ProjectType.FIXED,
  //   category: ProjectCategory.OTHER
  // },
  {
    id: 'snake',
    title: {
      it: 'Videogioco 2D: Snake Multiplayer',
      en: '2D Videogame: Snake Multiplayer'
    },
    shortDescription: {
      it: 'Videogioco Snake con modalità a 2 giocatori e classifica realizzato in Java.',
      en: 'Snake videogame with 2-player mode and leaderboard.'
    },
    tags: ['Java', '2D', 'Desktop'],
    images: ['snake2players.png'],
    type: ProjectType.COMPACT,
    sortDate: '2020-01-01',
    category: ProjectCategory.GAME
  },
  {
    id: 'python',
    title: {
      it: 'Convertitore di immagini in schemi per il punto croce',
      en: 'Image to cross-stitch pattern converter'
    },
    shortDescription: {
      it: "Ideazione e sviluppo in Python di un'app che converte delle immagini in schemi per il punto croce e fornisce contestualmente la lista di filati necessaria alla realizzazione.",
      en: 'Python program that converts images into cross-stitch patterns.'
    },
    tags: ['Python'],
    images: ['puntoCroce.png'],
    type: ProjectType.COMPACT,
    sortDate: '2020-01-01',
    category: ProjectCategory.OTHER
  },
  {
    id: 'robot',
    title: {
      it: 'Robot con sensori ad ultrasuoni',
      en: 'Robot that avoids obstacles'
    },
    shortDescription: {
      it: 'Ideazione e realizzazione con Arduino di un robot capace di muoversi in un ambiente, riconoscere ostacoli tramite sensori ad ultrasuoni e, nel caso, evitarli.',
      en: 'Design and development of an Arduino-based robot capable of moving and identifying obstacles through ultrasonic sensors to perform obstacle avoidance.'
    },
    tags: ['Arduino', 'C++'],
    images: ["robot.png"],
    type: ProjectType.COMPACT,
    sortDate: '2019-06-01',
    category: ProjectCategory.OTHER
  },
  {
    id: 'coding-girls',
    title: {
      it: 'Coding Girls: videogioco con Scratch',
      en: 'Coding Girls'
    },
    shortDescription: {
      it: "Animazione e gioco sulla raccolta differenziata realizzato con Scratch nell'ambito del progetto Coding Girls.",
      en: 'Animation and game about waste sorting created with Scratch as part of the Coding Girls project.'
    },
    tags: ['Scratch'],
    type: ProjectType.COMPACT,
    sortDate: '2018-01-01',
    category: ProjectCategory.GAME
  }
];

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/letizia-penn%C3%A9-10b69b261/',
  github: 'https://github.com/letylet',
  email: 'mailto:letizia.penne@gmail.com'
};
