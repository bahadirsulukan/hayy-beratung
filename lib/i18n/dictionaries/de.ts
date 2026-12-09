import type { Dict } from "./tr";

// Hinweis: Nach dem Heilpraktikergesetz dürfen wir hier keine Therapie,
// Heilung oder Behandlung versprechen. Durchgehend von Beratung,
// Begleitung und Coaching sprechen.
//
// Die Berufsbezeichnung "Psychologe" ist in Deutschland geschützt und setzt
// einen anerkannten Studienabschluss (Diplom/Master) voraus. Die türkische
// Fassung nennt Serdar Külçür auf Wunsch "Psikolog"; hier steht deshalb
// bewusst die rechtlich unbedenkliche Bezeichnung "Psychologischer Berater".
export const de: Dict = {
  meta: {
    title: "HAYY Beratung | Psychologische Beratung auf Türkisch in Deutschland",
    description:
      "Psychologische Beratung auf Türkisch mit Serdar Külçür: persönlich in Dreieich und Mannheim, online aus aller Welt. Paar- und Familienberatung, Kinder und Jugendliche, Einzelberatung, Trauerbegleitung, Business Coaching, Hypnose-Coaching.",
  },

  common: {
    booking: "Termin vereinbaren",
    whatsapp: "Per WhatsApp schreiben",
    homeLabel: "HAYY Beratung, Startseite",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    language: "Sprache wählen",
    legal: "Rechtliches",
    impressum: "Impressum",
    privacy: "Datenschutz",
  },

  nav: {
    services: "Beratungsbereiche",
    process: "Ablauf",
    about: "Über uns",
    contact: "Kontakt",
    pricing: "Preise",
  },

  hero: {
    before: "Ihre Gefühle",
    highlight: "ohne Übersetzung",
    after: "teilen",
    sub: "Mit Serdar Külçür persönlich in Dreieich und Mannheim oder online von überall auf der Welt.",
    secondary: "Beratungsbereiche",
    alt: "Beratungsraum von HAYY Beratung: zwei Sessel im weichen Tageslicht",
  },

  trust: [
    "Mitglied im VFP",
    "Kooperation mit dem Moodist Krankenhaus",
    "Dreieich und Mannheim",
    "Türkisch und Englisch",
  ],

  services: {
    eyebrow: "Beratungsbereiche",
    heading: "Wie können wir Sie unterstützen?",
    link: "Alle Beratungsbereiche ansehen",
    items: {
      "cift-aile": {
        title: "Paar-, Ehe- und Familienberatung",
        text: "Professionelle Unterstützung für Paare und Familien in Zeiten, in denen die Kommunikation schwierig geworden und Vertrauen verletzt ist. Ziel ist nicht, festzustellen, wer recht hat, sondern das gegenseitige Verständnis wiederherzustellen.",
        detail:
          "Die meisten Paare kommen zu uns, weil sie weniger vom Inhalt ihrer Streits erschöpft sind als von der Art, wie sie streiten. Dasselbe Thema kehrt in immer neuen Worten zurück, und beide fühlen sich unverstanden. In den Gesprächen wird dieser Kreislauf sichtbar gemacht und herausgearbeitet, an welcher Stelle die Entfremdung in der Beziehung begonnen hat. Bei Bedarf finden auch Einzelgespräche mit beiden Seiten statt. Unterschiedliche Erwartungen von Partnern, die in Deutschland und in der Türkei aufgewachsen sind, werden ebenfalls als Teil des Prozesses betrachtet.",
        forWhom: [
          "Sie häufig ähnliche Auseinandersetzungen erleben",
          "das Vertrauen in Ihrer Beziehung verletzt wurde",
          "es Ihnen schwerfällt, über die Zukunft Ihrer Beziehung zu entscheiden",
          "Sie bei der Erziehung keine gemeinsame Haltung finden",
          "die Einmischung älterer Familienmitglieder Sie belastet",
        ],
      },
      "cocuk-genc": {
        title: "Kinder- und Jugendberatung",
        text: "Begleitung für Kinder, Jugendliche und Eltern bei Schwierigkeiten in der Schule, mit Gleichaltrigen und beim Aufwachsen zwischen zwei Kulturen.",
        detail:
          "Kinder, die in Deutschland aufwachsen, leben zu Hause und in der Schule zwischen zwei kulturellen Rahmen. Das kann eine Bereicherung sein, mitunter aber auch zu einer ernsthaften Belastung werden. Mit Kindern und Jugendlichen wird altersgerecht gearbeitet: mit Jüngeren über Spiel und Malen, mit Jugendlichen im direkten Gespräch. Die Eltern werden einbezogen, und auch mit ihnen finden in regelmäßigen Abständen Gespräche statt.",
        forWhom: [
          "die Schulleistungen Ihres Kindes deutlich nachgelassen haben",
          "Ihr Kind sich zurückzieht oder Wutausbrüche hat",
          "Sie Mobbing vermuten",
          "die Kommunikation in der Pubertät stark nachgelassen hat",
          "es in der Familie eine Trennung, einen Umzug oder einen Verlust gab",
        ],
      },
      business: {
        title: "Business Coaching",
        text: "Strukturierte Begleitung bei Karriereentscheidungen, Überlastung im Job und Kommunikationsproblemen am Arbeitsplatz.",
        detail:
          "Serdar Külçür war viele Jahre Führungskraft in internationalen Unternehmen. Dank dieser Erfahrung werden die Dynamiken der Geschäftswelt im Coaching richtig eingeordnet. Gearbeitet wird strukturiert an beruflichen Übergängen, Teamführung, dem Ankommen in der deutschen Arbeitskultur und frühen Warnsignalen von Überlastung.",
        forWhom: [
          "Sie über einen Jobwechsel nachdenken, sich aber nicht entscheiden können",
          "das Berufsleben für Sie zu einer immer größeren Last geworden ist",
          "Sie im Team anhaltende Konflikte erleben",
          "es Ihnen schwerfällt, sich an die deutsche Arbeitskultur anzupassen",
          "Sie die Idee der Selbstständigkeit klären möchten",
        ],
      },
      yas: {
        title: "Trauer- und Verlustbegleitung",
        text: "Professionelle Begleitung nach dem Verlust eines nahestehenden Menschen, einer Beziehung oder der Heimat. Jeder Trauerprozess hat seinen eigenen Verlauf, und dieser Verlauf wird respektiert.",
        detail:
          "Trauer entsteht nicht nur durch den Tod. Auch das Ende einer Beziehung, der Verlust der Gesundheit oder eine zurückgelassene Heimat sind Trauerprozesse. Verluste in der Fremde bringen eigene Schwierigkeiten mit sich: nicht rechtzeitig zur Beerdigung zu kommen, fern von vertrauten Ritualen zu sein, niemanden in der Nähe zu haben, mit dem man den Schmerz teilen kann. In diesen Gesprächen bestimmen Sie das Tempo. Es geht nicht ums Vergessen, sondern darum, mit dem Verlust leben zu lernen.",
        forWhom: [
          "Sie einen nahestehenden Menschen verloren haben",
          "Sie an der Beerdigung eines nahestehenden Menschen nicht teilnehmen konnten",
          "ein Gefühl der Leere schon lange anhält",
          "es Ihnen schwerfällt, sich nach einer Scheidung oder Trennung wieder zu fangen",
          "Sie um das trauern, was Sie mit der Migration zurückgelassen haben",
        ],
      },
      bireysel: {
        title: "Einzelberatung und Coaching",
        text: "Einzelgespräche zu innerer Unruhe, Stress, Selbstvertrauen und wichtigen Lebensentscheidungen. Die Gespräche geben Ihnen Zeit, sich selbst besser kennenzulernen.",
        detail:
          "Manchmal lässt sich eine Schwierigkeit nicht klar benennen; man spürt nur, dass etwas nicht stimmt. Einzelgespräche geben Ihnen Zeit, solche Situationen in einem strukturierten Rahmen zu betrachten. Innere Unruhe, der Umgang mit Stress, Selbstvertrauen, Grenzen setzen und wichtige Lebensentscheidungen gehören zu den häufigsten Themen.",
        forWhom: [
          "Sie ständig innere Unruhe und Anspannung spüren",
          "es Ihnen schwerfällt, Grenzen zu setzen",
          "eine wichtige Entscheidung vor Ihnen liegt",
          "Sie sich selbst besser kennenlernen möchten",
          "Sie sich in Deutschland einsam fühlen",
        ],
      },
      hipnoz: {
        title: "Hypnose-Coaching",
        text: "Hypnosegestützte Arbeit zu Schlafrhythmus, Prüfungsnervosität und Gewohnheiten.",
        detail:
          "Anders als oft angenommen bedeutet Hypnose keinen Kontrollverlust. Sie ist ein Zustand tiefer Entspannung und Konzentration: Sie bleiben die ganze Zeit bei Bewusstsein, und nichts geschieht gegen Ihren Willen. Serdar Külçür setzt diese Methode begleitend ein, vor allem beim Schlafrhythmus, bei Nervosität vor Prüfungen und Präsentationen sowie bei der Veränderung von Gewohnheiten.",
        forWhom: [
          "es Ihnen schwerfällt, einzuschlafen",
          "Sie vor Prüfungen oder Präsentationen starke Nervosität spüren",
          "Sie eine Gewohnheit ablegen möchten",
          "Sie starke körperliche Anspannung spüren",
          "Sie Entspannungstechniken lernen möchten",
        ],
      },
    },
  },

  whyUs: {
    eyebrow: "Warum HAYY Beratung",
    heading: "In Ihrer Muttersprache, ohne Ihre Kultur erklären zu müssen",
    text: "Wir bieten verlässliche psychologische Beratung, die die kulturellen Besonderheiten und Bedürfnisse türkischsprachiger Menschen in Deutschland berücksichtigt. Wir entwickeln individuelle Lösungen, damit Sie Ihre emotionalen und mentalen Prozesse gesünder steuern können, und achten darauf, dass Sie sich während der Gespräche wohl und sicher fühlen. Indem die Sprachbarriere entfällt, entsteht das Vertrauen, das eine Beratung in der eigenen Muttersprache möglich macht.",
    link: "Über uns",
    benefits: [
      {
        title: "Stärkt Ihre Fähigkeit, mit Belastungen umzugehen",
        text: "Jeder Mensch erlebt schwierige Phasen, und sie zu bewältigen ist nicht immer leicht. Psychologische Beratung hilft Ihnen, Ihre Fähigkeiten im Umgang mit Stress, innerer Unruhe und Beziehungsthemen weiterzuentwickeln.",
      },
      {
        title: "Unterstützt seelisches Wohlbefinden und persönliche Entwicklung",
        text: "Wer auf sein seelisches Wohlbefinden achtet, gewinnt Lebensqualität. Mit professioneller Begleitung lernen Sie sich besser kennen, entdecken Ihre Stärken und gehen verlässliche Schritte in Richtung Ihrer persönlichen Ziele.",
      },
    ],
  },

  process: {
    heading: "Die Beratung in vier Schritten",
    link: "Häufige Fragen zum Ablauf",
    steps: [
      {
        title: "Termin",
        text: "Wählen Sie im Online-Kalender einen passenden Tag und eine Uhrzeit oder fragen Sie einen Termin per WhatsApp an. Sobald Ihr Termin bestätigt ist, werden Sie informiert.",
      },
      {
        title: "Erstgespräch",
        text: "Im Kennenlerngespräch wird Ihr Anliegen gemeinsam geklärt und ein persönlicher Arbeitsplan erstellt.",
      },
      {
        title: "Zusammenarbeit",
        text: "Der Prozess wird in regelmäßigen Sitzungen fortgeführt. Jede Sitzung dauert 50 Minuten.",
      },
      {
        title: "Ziel erreicht",
        text: "Sind die vereinbarten Ziele erreicht, wird der Prozess in gemeinsamer Entscheidung abgeschlossen. Bei Bedarf können Sie jederzeit erneut Unterstützung in Anspruch nehmen.",
      },
    ],
    details: [
      {
        title: "Wie lange dauern die Gespräche?",
        text: "Jede Sitzung dauert einheitlich 50 Minuten. Das Erstgespräch wird mit 75 oder 100 Minuten geplant; es ist länger, weil Kennenlernen und gemeinsame Planung mehr Zeit brauchen. In der Paar-, Ehe- und Familienberatung dauert das Erstgespräch 100 Minuten. Bei Bedarf sind auch längere Sitzungen möglich.",
      },
      {
        title: "Wie viele Sitzungen sind nötig?",
        text: "Die Anzahl der Sitzungen hängt vom Thema und von der Person ab. Manchen reichen vier oder fünf Gespräche, andere Prozesse erstrecken sich über Monate. Nach dem Erstgespräch geben wir Ihnen eine ehrliche Einschätzung und empfehlen nie mehr Sitzungen als nötig.",
      },
      {
        title: "Online oder vor Ort?",
        text: "Beides ist möglich. Sie können uns in Dreieich oder Mannheim persönlich treffen oder von überall auf der Welt online teilnehmen. Für Online-Gespräche nutzen wir eine verschlüsselte Videoverbindung.",
      },
      {
        title: "Wie wird die Vertraulichkeit gewährleistet?",
        text: "Der Schutz Ihrer Privatsphäre hat für uns höchste Priorität. Ihre Identität und alles, was Sie erzählen, werden an keine Institution und keine Person weitergegeben; alle Gespräche unterliegen der Schweigepflicht. Auch bei Paar- und Familiengesprächen bleiben Einzelgespräche vertraulich.",
      },
      {
        title: "Wie buche ich ein Online-Gespräch?",
        text: "Wählen Sie auf der Terminseite einen passenden Tag und eine Uhrzeit. Serdar Külçür ruft Sie anschließend persönlich an, führt ein kurzes Vorgespräch und legt den Termin mit Ihnen fest. Mit der Zahlung des Sitzungshonorars ist die Buchung abgeschlossen, und das Gespräch findet zum vereinbarten Zeitpunkt statt.",
      },
    ],
  },

  founder: {
    eyebrow: "Gründer",
    heading: "Serdar Külçür",
    role: "Psychologischer Berater · Paar- und Eheberater · Hypnosecoach",
    lead: "Als Mensch, der selbst in Deutschland lebt, kenne ich die kulturellen, wirtschaftlichen und gesellschaftlichen Fragen, die Sie hier beschäftigen. Das hilft mir, Sie besser zu verstehen und wirksame Lösungen mit Ihnen zu entwickeln.",
    link: "Serdar Külçür und seinen Ansatz kennenlernen",
    photoAlt: "Serdar Külçür, Gründer von HAYY Beratung",
  },

  pricing: {
    eyebrow: "Transparente Preise",
    heading: "Sitzungspreise",
    note: "Zahlung bar, per PayPal oder Überweisung. Termine können bis 48 Stunden vorher kostenfrei abgesagt werden.",
    link: "Alle Zahlungs- und Stornobedingungen",
    recommended: "Empfohlen",
    plans: {
      standart: {
        title: "Sitzung",
        duration: "50 Minuten",
        items: [],
      },
      ilk75: {
        title: "Erstgespräch",
        duration: "75 Minuten",
        items: [
          "Kennenlernen und Bedarfsklärung",
          "Ein persönlicher Ablaufplan",
          "Eine ehrliche Einschätzung, wie viele Gespräche nötig sind",
        ],
      },
      ilk100: {
        title: "Erweitertes Erstgespräch",
        duration: "100 Minuten",
        items: [
          "Empfohlen für Paar- und Familiengespräche",
          "Zeit, auch einzeln mit beiden Seiten zu sprechen",
          "Ausführliche Betrachtung der Vorgeschichte",
        ],
      },
    },
    firstSession: {
      title: "Das Erstgespräch ist nicht Pflicht, aber empfohlen",
      text: "Sie können direkt mit einer Sitzung von 50 Minuten beginnen. Wir empfehlen dennoch das Erstgespräch: Werden die Arbeitsziele in einem ausführlichen Erstgespräch geklärt, verläuft der Prozess effizienter und gezielter. Am Ende des Gesprächs erhalten Sie einen konkreten Arbeitsplan und eine realistische Einschätzung, wie viele Sitzungen nötig sind. Sie sind nicht verpflichtet, den Prozess fortzusetzen.",
    },
    notes: [
      {
        title: "Zahlt die Krankenkasse?",
        text: "Nein. Weder die gesetzliche noch die private Krankenversicherung übernimmt die Sitzungskosten; sie werden direkt von Ihnen bezahlt. Dadurch erhalten Sie einen Termin ohne lange Wartezeiten.",
      },
      {
        title: "Wie wird bezahlt?",
        text: "Bei Sitzungen vor Ort wird am Ende der Sitzung bar bezahlt; eine Zahlung per PayPal oder Überweisung ist ebenfalls möglich. Online-Termine werden mit der vorherigen Zahlung des Sitzungshonorars verbindlich. Bei längeren Prozessen ist eine monatliche Sammelrechnung möglich.",
      },
      {
        title: "Welche Stornobedingungen gelten?",
        text: "Wenn Sie Ihren Termin spätestens 48 Stunden (2 Tage) vorher schriftlich absagen, entstehen keine Kosten. Bei späteren Absagen und nicht wahrgenommenen Terminen wird das volle Sitzungshonorar berechnet, ausgenommen sind Fälle wie Unfall oder Krankheit.",
      },
      {
        title: "Wie lange dauert das Erstgespräch in der Paar- und Familienberatung?",
        text: "In der Paar-, Ehe- und Familienberatung wird das Erstgespräch mit 100 Minuten geplant. So bleibt Zeit für gemeinsame Gespräche und für Einzelgespräche mit beiden Seiten.",
      },
      {
        title: "Sind längere Sitzungen möglich?",
        text: "Ja. Bei Bedarf können längere Sitzungen vereinbart werden. Die Dauer wird vor dem Termin gemeinsam mit Ihnen festgelegt.",
      },
    ],
  },

  faq: {
    heading: "Häufig gestellte Fragen",
    intro:
      "Hier finden Sie Antworten auf die häufigsten Fragen zur Beratung. Wenn Ihre Frage nicht beantwortet wird, können Sie gern Kontakt mit uns aufnehmen.",
    link: "Für weitere Fragen Kontakt aufnehmen",
    items: [
      {
        id: 1,
        icon: "process",
        question: "Wie läuft die Beratung ab?",
        answer:
          "Der Prozess besteht aus vier Schritten: der Terminvereinbarung, dem Erstgespräch, in dem Ihr Anliegen geklärt wird, regelmäßigen Sitzungen von 50 Minuten und dem gemeinsam beschlossenen Abschluss, sobald die Ziele erreicht sind.",
      },
      {
        id: 2,
        icon: "meeting",
        question: "Was geschieht im Erstgespräch?",
        answer:
          "Im Erstgespräch lernen wir uns kennen, und Ihr Anliegen wird ausführlich betrachtet. In diesem Stadium wird keine Entscheidung von Ihnen erwartet. Am Ende des Gesprächs erhalten Sie einen konkreten Arbeitsplan.",
      },
      {
        id: 3,
        icon: "language",
        question: "In welcher Sprache finden die Gespräche statt?",
        answer: "Die Beratung findet auf Türkisch statt. Auf Wunsch ist sie auch auf Englisch möglich.",
      },
      {
        id: 4,
        icon: "duration",
        question: "Wie lange dauert eine Sitzung?",
        answer:
          "Jede Sitzung dauert einheitlich 50 Minuten. Das Erstgespräch wird je nach Umfang mit 75 oder 100 Minuten geplant.",
      },
      {
        id: 5,
        icon: "privacy",
        question: "Werden die Inhalte der Gespräche vertraulich behandelt?",
        answer:
          "Ja. Ihre Identität und alles, was Sie erzählen, werden an keine Institution und keine Person weitergegeben; alle Gespräche unterliegen der Schweigepflicht.",
      },
      {
        id: 6,
        icon: "insurance",
        question: "Übernimmt die Krankenkasse die Kosten?",
        answer: "Nein. Weder die gesetzliche noch die private Krankenversicherung übernimmt die Sitzungskosten; sie werden von Ihnen selbst bezahlt. Dadurch erhalten Sie einen Termin ohne lange Wartezeiten.",
      },
      {
        id: 7,
        icon: "single",
        question: "Mein Partner möchte nicht an den Gesprächen teilnehmen. Kann ich allein kommen?",
        answer:
          "Ja. Auch wenn nur eine Seite am Prozess teilnimmt, kann sich das positiv auf die Dynamik der Beziehung auswirken.",
      },
      {
        id: 8,
        icon: "online",
        question: "Sind Online-Gespräche so wirksam wie Gespräche vor Ort?",
        answer:
          "Bei vielen Themen ja. Sie können von überall auf der Welt teilnehmen und müssen keine Zeit für die Anfahrt einplanen.",
      },
      {
        id: 9,
        icon: "booking",
        question: "Wie buche ich ein Online-Gespräch?",
        answer:
          "Wählen Sie auf der Terminseite einen passenden Tag und eine Uhrzeit. Serdar Külçür ruft Sie anschließend persönlich an, führt ein kurzes Vorgespräch und legt den Termin mit Ihnen fest. Mit der Zahlung des Sitzungshonorars ist die Buchung abgeschlossen, und das Gespräch findet zum vereinbarten Zeitpunkt statt.",
      },
    ],
  },

  cta: {
    title: "Vereinbaren Sie Ihren Termin",
    text: "Wählen Sie über unser Online-Buchungssystem einen passenden Tag und eine Uhrzeit oder nehmen Sie direkt Kontakt mit uns auf. Die Themen und das weitere Vorgehen legen wir im ersten Gespräch gemeinsam mit Ihnen fest.",
  },

  footer: {
    emergencyBefore: "In einer akuten Krise warten Sie bitte nicht auf einen Termin.",
    emergencyMiddle: "Bei Lebensgefahr wählen Sie",
    emergencyAfter:
      ". Wenn Sie reden möchten, erreichen Sie die Telefonseelsorge rund um die Uhr kostenfrei:",
    services: "Beratungsbereiche",
    addresses: "Adressen",
    contact: "Kontakt",
    days: "Montag bis Samstag",
    dayShort: {
      dreieich: "Mo, Di, Mi, Fr, Sa",
      mannheim: "Nur donnerstags",
    },
    memberLabel: "Mitglied im VFP",
    memberName:
      "Verband Freier Psychotherapeuten, Heilpraktiker für Psychotherapie und Psychologischer Berater e.V.",
    copyright: "{year} © {name}. Alle Rechte vorbehalten.",
    // Studio-Signatur, bewusst in allen Sprachen gleich.
    credit: "Created by",
  },

  about: {
    messageHeading: "Ein Wort des Gründers",
    message: [
      "Zwischen den Höhen und Tiefen des Lebens kann es nötig werden, innezuhalten und Unterstützung zu suchen. Genau an dieser Stelle lassen sich mit der richtigen Begleitung die Knoten im eigenen Leben lösen.",
      "Einige der Schwierigkeiten des Alltags bewältigen wir allein, andere mindern unsere Lebensqualität und fordern uns heraus. In solchen Momenten ist es wichtig, Unterstützung im eigenen Umfeld oder bei Fachleuten zu suchen. Die Ursache eines Problems richtig zu verstehen, ist der erste und wichtigste Schritt auf dem Weg zur Lösung.",
      "Als Mensch, der selbst in Deutschland lebt, kenne ich die kulturellen, wirtschaftlichen und gesellschaftlichen Fragen, die Sie hier beschäftigen. Das hilft mir, Sie besser zu verstehen und wirksame Lösungen mit Ihnen zu entwickeln.",
      "In der Beratung betrachte ich die Bedürfnisse jedes Menschen sorgfältig und arbeite mit einem vollständig individuellen Ansatz. Mein Ziel ist es, Sie dabei zu begleiten, sich selbst und Ihr Umfeld besser zu verstehen, Hindernisse zu überwinden und ein ruhigeres Leben zu führen.",
      "Indem ich in den Sitzungen einen sicheren, entspannten und vertraulichen Rahmen schaffe, möchte ich zum Anfang positiver Veränderungen in Ihrem Leben beitragen. Wenn Sie etwas verändern möchten, können Sie den ersten Schritt jetzt gehen. Melden Sie sich, dann beginnen wir diesen Weg gemeinsam.",
      "Da wir eine Privatpraxis sind, können Sie noch heute einen Termin erhalten, ohne warten zu müssen.",
      "In der Hoffnung, zur Heilung beitragen zu dürfen …",
    ],
    signature: "Serdar Külçür",
    founderCredentials: [
      "Gründer von Hayy Beratung und Hayy Akademi",
      "Vertreter des Moodist Krankenhauses für Psychiatrie und seiner Akademie in Deutschland",
      "Mitglied im VFP (Verband Freier Psychotherapeuten und Psych. Berater)",
      "Psychologischer Berater – Paar- und Eheberater",
      "Hypnosecoach",
    ],
    founderBio:
      "Er hat ein Psychologiestudium an der International Vision University absolviert. 2001 schloss er sein Studium an der Fakultät für Politikwissenschaften der Universität Istanbul ab, danach einen MBA an der Universitat Autònoma de Barcelona in Spanien. Viele Jahre war er Führungskraft in multikulturellen Unternehmen, hat viel gereist und in verschiedenen Ländern gelebt. Während seines Berufslebens hat er an zahlreichen Weiterbildungen, Seminaren und Konferenzen teilgenommen. Seit 2013 lebt er in Frankfurt.",

    partnerHeading: "Kooperation",
    partnerIntro:
      "Wenn in Gesprächen mit Kindern, Jugendlichen und Familien pädagogische Fachkompetenz gefragt ist, arbeiten wir mit folgenden Fachkräften zusammen:",
    partnerPerson: {
      name: "Melek Atmaca Çakmak, M.A.",
      role: "Pädagogin · Beraterin für Kinder, Jugendliche und Familien",
      photoAlt: "Melek Atmaca Çakmak, Pädagogin",
    },
    partnersHeading: "Mitgliedschaften und Kooperationen",
    partners: [
      {
        name: "VFP",
        full: "Verband Freier Psychotherapeuten, Heilpraktiker für Psychotherapie und Psychologischer Berater",
        text: "Serdar Külçür ist Mitglied im VFP. Der Verband verpflichtet seine Mitglieder auf berufliche Standards und regelmäßige Fortbildung.",
      },
      {
        name: "Moodist",
        full: "Moodist Krankenhaus für Psychiatrie und Neurologie, Istanbul",
        text: "Durch unsere Kooperation mit Moodist, einem der führenden psychiatrischen Krankenhäuser der Türkei, können wir Klientinnen und Klienten gezielt weitervermitteln, wenn eine psychiatrische Abklärung nötig ist. Serdar Külçür ist zugleich Vertreter des Moodist Krankenhauses und seiner Akademie in Deutschland.",
      },
    ],
  },

  legalNote:
    "HAYY Beratung bietet psychologische Beratung und Coaching an. Diese Leistung ist keine Psychotherapie im Sinne des Psychotherapeutengesetzes oder des Heilpraktikergesetzes und umfasst weder die Diagnose noch die Behandlung von Krankheiten. Wenn wir den Eindruck haben, dass eine Psychotherapie angezeigt ist, vermitteln wir Sie an geeignete Fachleute weiter.",

  seminars: {
    eyebrow: "Seminare und Fortbildung",
    heading: "Seminaranfrage für Ihre Einrichtung",
    text: "Für Schulen, Vereine, Moscheegemeinden und Unternehmen gestalten wir Seminare und Workshops auf Türkisch zu Erziehung, Kommunikation, Stressbewältigung und interkulturellem Zusammenleben. Inhalt und Dauer legen wir gemeinsam nach dem Bedarf Ihrer Einrichtung fest.",
    cta: "Für eine Seminaranfrage Kontakt aufnehmen",
    topicsHeading: "Häufig angefragte Themen",
    topics: [
      "Erziehungshaltung und Grenzen setzen",
      "Kommunikation in der Pubertät",
      "Identitätsentwicklung zwischen zwei Kulturen",
      "Stress und Überlastung im Beruf",
      "Kommunikation in der Ehe",
      "Begleitung bei Verlust und Trauer",
    ],
  },

  pages: {
    services: {
      metaTitle: "Beratungsbereiche | HAYY Beratung",
      metaDescription:
        "Paar- und Familienberatung, Kinder- und Jugendberatung, Business Coaching, Trauerbegleitung, Einzelberatung, Hypnose-Coaching. Auf Türkisch in Dreieich und Mannheim.",
      title: "Unsere Beratungsbereiche",
      forWhom: "Diese Unterstützung kann passend sein, wenn",
    },
    process: {
      metaTitle: "Ablauf der Beratung | HAYY Beratung",
      metaDescription:
        "Vom Termin bis zum Ziel in vier Schritten. Sitzungsdauer, Anzahl der Gespräche, online oder vor Ort, Vertraulichkeit.",
      title: "Die Beratung in vier Schritten",
      faqHeading: "Häufige Fragen",
      imageAlt: "Olivenzweig in einer Glasvase am Fenster, weiche Blattschatten an der Wand",
    },
    about: {
      metaTitle: "Über uns | HAYY Beratung",
      metaDescription:
        "Serdar Külçür: Psychologischer Berater, Paar- und Eheberater, Hypnosecoach. Mitgliedschaft im VFP, Vertretung des Moodist Krankenhauses und unser Ansatz für Beratung auf Türkisch.",
      title: "Über uns",
    },
    pricing: {
      metaTitle: "Sitzungspreise | HAYY Beratung",
      metaDescription:
        "Sitzung 50 Minuten 120 Euro. Erstgespräch 75 Minuten 180 Euro oder 100 Minuten 240 Euro. Informationen zu Zahlung, Absage und Krankenkasse.",
      ctaTitle: "Haben Sie Fragen?",
      ctaText:
        "Bei Fragen zu den Kosten oder zur passenden Sitzungsdauer nehmen Sie gern Kontakt mit uns auf.",
    },
    contact: {
      metaTitle: "Kontakt | HAYY Beratung",
      metaDescription:
        "Unsere Standorte in Dreieich (Robert-Bosch-Str. 5B, Gesundheitswelt) und Mannheim (Rathenaustraße 17, Villa Eden), Telefon, E-Mail und WhatsApp.",
      title: "Kontakt",
      intro:
        "Die Gespräche finden persönlich in unseren Praxen in Dreieich und Mannheim oder online von überall auf der Welt statt.",
      phone: "Telefon",
      whatsappNote: "Schnellster Kontaktweg",
      email: "E-Mail",
      instagram: "Instagram",
      directions: "Route planen",
      hoursHeading: "Öffnungszeiten",
      hoursText:
        "Gespräche finden ausschließlich nach Terminvereinbarung statt. Anfragen außerhalb der Öffnungszeiten werden am nächsten Werktag beantwortet.",
      mapTitle: "Satellitenansicht Standort {city}",
      formHeading: "Kontaktformular",
      formIntro: "Für Ihre Fragen können Sie das folgende Formular ausfüllen.",
      dayNote: {
        dreieich: "In Dreieich finden die Gespräche von Montag bis Samstag statt, außer donnerstags.",
        mannheim: "Am Standort Mannheim finden Gespräche ausschließlich donnerstags statt.",
      },
    },
    booking: {
      metaTitle: "Termin vereinbaren | HAYY Beratung",
      metaDescription:
        "Termin in Dreieich, Mannheim oder online. Tag und Uhrzeit wählen, die Bestätigung kommt per SMS und E-Mail.",
      title: "Termin vereinbaren",
      intro:
        "Wählen Sie im Kalender einen passenden Tag und eine Uhrzeit. Wir prüfen Ihre Anfrage zeitnah und bestätigen Ihnen den Termin.",
      direct: "Lieber direkt Kontakt aufnehmen:",
      emailShort: "E-Mail",
      place: "Ort des Gesprächs",
      online: "Online, von überall auf der Welt",
      terms: "Zahlungs- und Stornobedingungen",
      privacy: "Ihre Daten werden nur für Ihren Termin verwendet und nicht an Dritte weitergegeben.",
      doorAlt: "Die geöffnete Eingangstür der Praxis HAYY Beratung",
    },
    seminars: {
      metaTitle: "Seminaranfrage | HAYY Beratung",
      metaDescription:
        "Seminare und Workshops auf Türkisch für Schulen, Vereine und Unternehmen. Erziehung, Kommunikation, Stressbewältigung und interkulturelles Zusammenleben.",
      title: "Seminaranfrage",
      intro:
        "Wenn Sie ein Seminar für Ihre Einrichtung planen möchten, füllen Sie das folgende Formular aus. Thema, Teilnehmerzahl und Termin erarbeiten wir gemeinsam mit Ihnen.",
    },
  },

  scheduler: {
    title: "Tag und Uhrzeit wählen",
    pickDay: "Wählen Sie zuerst einen Tag im Kalender",
    bookedHint: "Durchgestrichene Uhrzeiten sind bereits vergeben.",
    booked: "vergeben",
    clear: "Zurücksetzen",
    confirm: "Termin vorbereiten",
    place: "Ort des Gesprächs",
    ready: "Ihre Auswahl steht",
    session: "Gespräch: {format}",
    sendNote:
      "Senden Sie Ihren Terminwunsch per WhatsApp. Sobald er bestätigt ist, melden wir uns zeitnah bei Ihnen.",
    whatsappConfirm: "Per WhatsApp bestätigen",
    change: "Ändern",
    message: "Hallo, ich möchte gern einen Termin ({format}) am {date} um {time} Uhr vereinbaren.",
  },

  booking: {
    steps: ["Bereich", "Termin", "Angaben"],
    serviceLegend: "Wobei wünschen Sie Unterstützung?",
    serviceHint: "Wenn Sie unsicher sind, können Sie Einzelberatung wählen; das Thema wird im Erstgespräch geklärt.",
    whenHeading: "Ihr gewünschtes Datum und Ihre Uhrzeit",
    formatAria: "Ort des Gesprächs",
    mode: "Art des Gesprächs",
    inPerson: "Vor Ort",
    city: "Standort",
    day: "Tag",
    time: "Uhrzeit",
    loading: "Freie Zeiten werden geladen",
    pickDay: "Wählen Sie im Kalender einen Tag, um die freien Zeiten zu sehen.",
    prevMonth: "Vorheriger Monat",
    nextMonth: "Nächster Monat",
    noSlots: "Für diesen Tag ist keine Zeit mehr frei. Wählen Sie einen anderen Tag oder",
    noSlotsLink: "hinterlassen Sie eine Terminanfrage",
    back: "Zurück",
    next: "Weiter",
    contactHeading: "Ihre Kontaktdaten",
    when: "{date}, {time} Uhr, {format}",
    name: "Vor- und Nachname",
    email: "E-Mail",
    phone: "Telefon",
    notes: "Zusätzliche Hinweise",
    optional: "(optional)",
    consent: "Ich bin einverstanden, dass meine Angaben zur Bearbeitung meines Termins gespeichert werden.",
    privacyLink: "Datenschutzerklärung",
    submit: "Termin vereinbaren",
    successTitle: "Ihr Termin ist bei uns angekommen",
    successText:
      "Ihr Termin für ein Gespräch ({format}) am {date} um {time} Uhr ist eingegangen. Sobald er bestätigt ist, erhalten Sie eine SMS und eine E-Mail. Das geschieht in der Regel noch am selben Tag.",
    reference: "Ihre Terminnummer:",
    urgent: "Wenn es eilt, schreiben Sie uns per WhatsApp",
    inquiry: {
      heading: "Keine passende Uhrzeit gefunden?",
      text: "Für Sonntage und Zeiten, die der Kalender nicht anbietet, können Sie eine Terminanfrage hinterlassen. Wir schlagen Ihnen dann einen Alternativtermin vor.",
      cta: "Terminanfrage hinterlassen",
      wishHeading: "Ihr Wunschtermin",
      wishLabel: "Welche Tage und Uhrzeiten passen Ihnen?",
      wishPlaceholder: "Beispiel: sonntagmorgens oder werktags ab 20:00 Uhr",
      submit: "Anfrage senden",
      successTitle: "Ihre Anfrage ist bei uns angekommen",
      successText:
        "Ihre Terminanfrage ist eingegangen. Wir melden uns schnellstmöglich mit einem Terminvorschlag, der zu Ihnen passt.",
    },
    errors: {
      service: "Bitte wählen Sie einen Beratungsbereich.",
      format: "Bitte wählen Sie den Ort des Gesprächs.",
      date: "Bitte wählen Sie ein Datum.",
      pastDate: "Ein Datum in der Vergangenheit ist nicht möglich.",
      time: "Bitte wählen Sie eine Uhrzeit.",
      name: "Bitte geben Sie Ihren Namen ein.",
      email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      phone: "Bitte geben Sie Ihre Telefonnummer ein.",
      phoneFormat: "Die Telefonnummer darf nur Ziffern enthalten.",
      consent: "Um fortzufahren, benötigen wir Ihre Einwilligung zur Datenverarbeitung.",
      form: "Bitte vervollständigen Sie das Formular.",
      wish: "Bitte geben Sie an, welche Tage und Uhrzeiten Ihnen passen.",
      notReady: "Die Online-Terminbuchung ist noch nicht aktiv. Bitte erreichen Sie uns per WhatsApp oder Telefon.",
      rateLimit:
        "In kurzer Zeit wurden zu viele Anfragen gesendet. Bitte versuchen Sie es später erneut oder schreiben Sie uns per WhatsApp.",
      slotTaken: "Diese Uhrzeit wurde gerade vergeben. Bitte wählen Sie eine andere.",
      slotBlocked: "Diese Uhrzeit ist nicht verfügbar. Bitte wählen Sie eine andere.",
      slotUnavailable: "Diese Uhrzeit liegt außerhalb unserer Öffnungszeiten. Bitte wählen Sie eine andere.",
      generic: "Ihr Termin konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie uns per WhatsApp.",
    },
  },

  forms: {
    name: "Vor- und Nachname",
    email: "E-Mail",
    phone: "Telefon",
    optional: "(optional)",
    consent:
      "Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage gespeichert werden.",
    privacyLink: "Datenschutzerklärung",
    sending: "Wird gesendet",
    seminar: {
      heading: "Formular für Seminaranfragen",
      organization: "Name der Einrichtung",
      participants: "Voraussichtliche Teilnehmerzahl",
      message: "Thema, Termin und Ihre Erwartungen",
      messagePlaceholder:
        "Beispiel: Elternseminar zur Pubertät, an einem Samstag im März, etwa zwei Stunden.",
      submit: "Seminaranfrage senden",
      successTitle: "Ihre Anfrage ist bei uns angekommen",
      successText:
        "Ihre Seminaranfrage ist eingegangen. Wir melden uns schnellstmöglich zu Thema, Termin und Umfang bei Ihnen.",
    },
    contact: {
      heading: "Kontaktformular",
      intro: "Für Ihre Fragen können Sie das folgende Formular ausfüllen.",
      message: "Ihre Nachricht",
      messagePlaceholder: "Ihre Nachricht an uns",
      submit: "Nachricht senden",
      successTitle: "Ihre Nachricht ist bei uns angekommen",
      successText: "Wir melden uns schnellstmöglich bei Ihnen.",
    },
    errors: {
      name: "Bitte geben Sie Ihren Namen ein.",
      email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      phone: "Bitte geben Sie Ihre Telefonnummer ein.",
      phoneFormat: "Die Telefonnummer darf nur Ziffern enthalten.",
      message: "Bitte geben Sie Ihre Nachricht ein.",
      organization: "Bitte geben Sie den Namen der Einrichtung ein.",
      consent: "Um fortzufahren, benötigen wir Ihre Einwilligung zur Datenverarbeitung.",
      form: "Bitte vervollständigen Sie das Formular.",
      rateLimit:
        "In kurzer Zeit wurden zu viele Anfragen gesendet. Bitte versuchen Sie es später erneut oder schreiben Sie uns per WhatsApp.",
      notReady: "Das Formular ist derzeit nicht aktiv. Bitte erreichen Sie uns per WhatsApp oder Telefon.",
      generic:
        "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie uns per WhatsApp.",
    },
  },

  cookies: {
    title: "Cookie-Einwilligung",
    text: "Für Funktionen wie den Terminkalender und die Karte verwenden wir notwendige Cookies. Die Karte wird über Google Maps geladen; ohne Ihre Einwilligung wird sie nicht geladen.",
    accept: "Alle akzeptieren",
    essential: "Nur notwendige",
    more: "Datenschutz",
    mapBlockedTitle: "Die Karte wird über Google Maps geladen",
    mapBlockedText:
      "Um die Karte anzuzeigen, ist eine Verbindung zu Google erforderlich. Dabei wird Ihre IP-Adresse an Google übermittelt.",
    mapBlockedCta: "Karte laden",
  },
};
