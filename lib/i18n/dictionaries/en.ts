import type { Dict } from "./tr";

// Same restraint as the German version: counselling and coaching, never
// therapy, treatment or cure. "Psychological counsellor" is used instead of
// "psychologist", because the German title is protected by law.
export const en: Dict = {
  meta: {
    title: "HAYY Beratung | Turkish-speaking psychological counselling in Germany",
    description:
      "Psychological counselling in Turkish with Serdar Külçür: in person in Dreieich and Mannheim, online from anywhere in the world. Couples and family, children and young people, individual counselling, grief support, business coaching, hypnosis coaching.",
  },

  common: {
    booking: "Book an appointment",
    whatsapp: "Message us on WhatsApp",
    homeLabel: "HAYY Beratung, home",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Choose language",
    legal: "Legal",
    impressum: "Impressum",
    privacy: "Privacy",
  },

  nav: {
    services: "Areas of counselling",
    process: "Process",
    about: "About us",
    contact: "Contact",
    pricing: "Fees",
  },

  hero: {
    before: "Share your feelings",
    highlight: "without translation",
    after: "",
    sub: "With Serdar Külçür in person in Dreieich and Mannheim, or online from anywhere in the world.",
    secondary: "Areas of counselling",
    alt: "HAYY Beratung counselling room: two armchairs in soft daylight",
  },

  trust: [
    "VFP member",
    "Cooperation with Moodist Hospital",
    "Dreieich and Mannheim",
    "Turkish and English",
  ],

  services: {
    eyebrow: "Areas of counselling",
    heading: "How can we support you?",
    link: "See all areas of counselling",
    items: {
      "cift-aile": {
        title: "Couples, Marriage and Family Counselling",
        text: "Professional support for couples and families at times when communication has become difficult and trust has been damaged. The aim is not to decide who is right, but to restore mutual understanding.",
        detail:
          "Most couples come to us worn out less by what they argue about than by how they argue. The same topic keeps coming back in different words, and both feel misunderstood. In the sessions this cycle is made visible, and the point where the distance in the relationship began is identified. Where needed, separate sessions with each partner also take place. The different expectations of partners who grew up in Germany and in Turkey are treated as part of the process as well.",
        forWhom: [
          "you often find yourselves in similar arguments",
          "trust in your relationship has been damaged",
          "you find it hard to decide about the future of your relationship",
          "you can't find a shared approach to raising your children",
          "interference from older family members is weighing on you",
        ],
      },
      "cocuk-genc": {
        title: "Child and Youth Counselling",
        text: "Guidance for children, young people and parents with difficulties at school, with peers and with growing up between two cultures.",
        detail:
          "Children growing up in Germany live between two different cultural frameworks, at home and at school. This can be enriching, but at times it can also become a real burden. Work with children and young people is suited to their age: through play and drawing with younger children, through direct conversation with teenagers. Parents are involved in the process and are also met at regular intervals.",
        forWhom: [
          "your child's school performance has dropped noticeably",
          "your child has withdrawn or has outbursts of anger",
          "you suspect bullying",
          "communication has weakened seriously during the teenage years",
          "the family has been through a separation, a move or a loss",
        ],
      },
      business: {
        title: "Business Coaching",
        text: "Structured support with career decisions, work overload and communication problems in the workplace.",
        detail:
          "Serdar Külçür spent many years as a manager in multinational companies, and this experience means the dynamics of the business world are properly understood in coaching sessions. The work is structured around career transitions, leading teams, settling into German work culture and the early warning signs of overload.",
        forWhom: [
          "you are thinking about changing jobs but can't decide",
          "working life has become an increasingly heavy burden for you",
          "you are dealing with ongoing conflict in your team",
          "you find it hard to adapt to German work culture",
          "you want to clarify the idea of starting your own business",
        ],
      },
      yas: {
        title: "Grief and Loss Support",
        text: "Professional support after the loss of a loved one, a relationship or your homeland. Every grieving process has its own course, and that course is respected.",
        detail:
          "Grief doesn't only come with death. The end of a relationship, the loss of health or a homeland left behind are also forms of grief. Losses abroad bring their own difficulties: not making it to the funeral in time, being far from familiar rituals, having no one nearby to share the pain with. In these sessions the process moves at your pace. The goal is not to forget, but to learn to live with the loss.",
        forWhom: [
          "you have lost someone close to you",
          "you were unable to attend the funeral of someone close to you",
          "a feeling of emptiness has lasted a long time",
          "you are finding it hard to recover after a divorce or separation",
          "you are grieving what you left behind when you emigrated",
        ],
      },
      bireysel: {
        title: "Individual Counselling and Coaching",
        text: "One-to-one work on anxiety, stress, self-confidence and important life decisions. The sessions give you time set aside to get to know yourself better.",
        detail:
          "Sometimes a difficulty can't be clearly named; you only feel that something isn't right. Individual sessions give you time set aside to look at such situations within a structured framework. Anxiety, stress management, self-confidence, setting boundaries and important life decisions are among the most common topics.",
        forWhom: [
          "you constantly feel anxious and uneasy",
          "you find it hard to set boundaries",
          "you are facing an important decision",
          "you want to get to know yourself better",
          "you feel lonely in Germany",
        ],
      },
      hipnoz: {
        title: "Hypnosis Coaching",
        text: "Hypnosis-supported work on sleep patterns, exam anxiety and habits.",
        detail:
          "Contrary to popular belief, hypnosis is not a state in which you lose control. It is a state of deep relaxation and focus: you remain conscious throughout, and nothing happens against your will. Serdar Külçür uses this method as a supporting tool, especially for sleep patterns, for nerves before exams and presentations, and for changing habits.",
        forWhom: [
          "you find it hard to fall asleep",
          "you feel intense anxiety before exams or presentations",
          "you want to break a habit",
          "you experience strong physical tension",
          "you want to learn relaxation techniques",
        ],
      },
    },
  },

  whyUs: {
    eyebrow: "Why HAYY Beratung",
    heading: "In your own language, without having to explain your culture",
    text: "We offer dependable psychological counselling that takes account of the cultural sensitivities and needs of Turkish-speaking people living in Germany. We develop individual solutions so that you can manage your emotional and mental processes in a healthier way, and we take care that you feel comfortable and safe throughout. By removing the language barrier, we create the trust that comes from being supported in your mother tongue.",
    link: "About us",
    benefits: [
      {
        title: "Strengthens your ability to cope with difficulty",
        text: "Everyone meets hard times, and getting through them is not always easy. Psychological counselling helps you develop your ability to deal with stress, anxiety and relationship problems.",
      },
      {
        title: "Supports emotional wellbeing and personal growth",
        text: "Caring for your emotional wellbeing improves your quality of life. With professional support you can get to know yourself better, discover your strengths and take solid steps towards your personal goals.",
      },
    ],
  },

  process: {
    heading: "Counselling in four steps",
    link: "Common questions about the process",
    steps: [
      {
        title: "Appointment",
        text: "Choose a suitable day and time in the online calendar or request an appointment via WhatsApp. Once your appointment is confirmed, you will be notified.",
      },
      {
        title: "First consultation",
        text: "In the introductory session your needs are clarified together and a personal work plan is created.",
      },
      {
        title: "Working together",
        text: "The process continues with regular sessions. Each session lasts 50 minutes.",
      },
      {
        title: "Reaching your goal",
        text: "Once the agreed goals have been reached, the process is closed by mutual decision. If you need it, you can always seek support again.",
      },
    ],
    details: [
      {
        title: "How long are the sessions?",
        text: "Every session lasts 50 minutes. The first consultation is planned as 75 or 100 minutes, because getting to know you and planning the work together takes more time. In couples, marriage and family counselling the first consultation lasts 100 minutes. Longer sessions can be arranged if needed.",
      },
      {
        title: "How many sessions will I need?",
        text: "The number of sessions depends on the topic and the person. For some clients four or five sessions are enough; other processes take months. At the end of the first consultation we give you an honest estimate, and we never recommend more sessions than necessary.",
      },
      {
        title: "Online or in person?",
        text: "Both are possible. You can meet us in person in Dreieich or Mannheim, or join online from anywhere in the world. For online sessions we use an encrypted video connection.",
      },
      {
        title: "How is confidentiality ensured?",
        text: "Protecting your privacy is our highest priority. Your identity and everything you share are never disclosed to any institution or person; all conversations are covered by professional confidentiality. In couples and family sessions, anything said in a separate conversation stays confidential too.",
      },
      {
        title: "How do I book an online session?",
        text: "Choose a suitable day and time on the booking page. Serdar Külçür will then call you personally for a short preliminary conversation and arrange your appointment. Once the session fee has been paid, the booking is complete and your session takes place at the agreed time.",
      },
    ],
  },

  founder: {
    eyebrow: "Founder",
    heading: "Serdar Külçür",
    role: "Psychological counsellor · Couples and marriage counsellor · Hypnosis coach",
    lead: "As someone who lives in Germany myself, I know the cultural, economic and social questions you face here. That helps me understand you better and work out solutions that actually fit.",
    link: "Get to know Serdar Külçür and his approach",
    photoAlt: "Serdar Külçür, founder of HAYY Beratung",
  },

  pricing: {
    eyebrow: "Transparent fees",
    heading: "Session fees",
    note: "Payment in cash, by PayPal or bank transfer. Appointments can be cancelled free of charge up to 48 hours in advance.",
    link: "All payment and cancellation terms",
    recommended: "Recommended",
    plans: {
      standart: {
        title: "Session",
        duration: "50 minutes",
        items: [],
      },
      ilk75: {
        title: "First consultation",
        duration: "75 minutes",
        items: [
          "Getting to know each other and clarifying your needs",
          "A personal process plan",
          "An honest estimate of how many sessions are needed",
        ],
      },
      ilk100: {
        title: "Extended first consultation",
        duration: "100 minutes",
        items: [
          "Recommended for couples and family sessions",
          "Time to speak with each side separately as well",
          "A detailed look at the background",
        ],
      },
    },
    firstSession: {
      title: "The first consultation is recommended, not required",
      text: "You are welcome to start straight away with a 50-minute session. We still recommend the first consultation: clarifying your goals in a thorough first consultation makes the process more efficient and focused. At the end you receive a concrete work plan and a realistic estimate of how many sessions are needed. You are under no obligation to continue.",
    },
    notes: [
      {
        title: "Does health insurance cover this?",
        text: "No. Neither statutory nor private health insurance covers the session fees; they are paid directly by the client. This means you can get an appointment without long waiting times.",
      },
      {
        title: "How do I pay?",
        text: "For in-person sessions, the fee is paid in cash at the end of the session; payment by PayPal or bank transfer is also possible. Online appointments are confirmed once the session fee has been paid in advance. For longer processes a monthly invoice is possible.",
      },
      {
        title: "What are the cancellation terms?",
        text: "If you cancel in writing at least 48 hours (2 days) in advance, there is no charge. For later cancellations and missed appointments the full session fee is invoiced, except in cases such as accident or illness.",
      },
      {
        title: "How long is the first consultation in couples and family counselling?",
        text: "In couples, marriage and family counselling the first consultation is planned as 100 minutes. This leaves time for joint conversations as well as separate conversations with each partner.",
      },
      {
        title: "Are longer sessions possible?",
        text: "Yes. Longer sessions can be arranged if needed. The length is agreed with you before the appointment.",
      },
    ],
  },

  faq: {
    heading: "Frequently asked questions",
    intro:
      "The most frequently asked questions about counselling are answered below. If you can't find the answer to your question, please get in touch with us.",
    link: "Get in touch with other questions",
    items: [
      {
        id: 1,
        icon: "process",
        question: "How does the process work?",
        answer:
          "The process has four steps: booking the appointment, a first consultation in which your needs are clarified, regular 50-minute sessions, and closing the process by mutual decision once the goals have been reached.",
      },
      {
        id: 2,
        icon: "meeting",
        question: "What happens in the first consultation?",
        answer:
          "In the first consultation we get to know each other and your needs are looked at in detail. You are not expected to make any decision at this stage. At the end you receive a concrete work plan.",
      },
      {
        id: 3,
        icon: "language",
        question: "What language are the sessions in?",
        answer: "Counselling is conducted in Turkish. English is available on request.",
      },
      {
        id: 4,
        icon: "duration",
        question: "How long is a session?",
        answer:
          "Every session lasts 50 minutes. The first consultation is planned as 75 or 100 minutes depending on its scope.",
      },
      {
        id: 5,
        icon: "privacy",
        question: "Is what I share in sessions kept confidential?",
        answer:
          "Yes. Your identity and everything you share are never disclosed to any institution or person; all conversations are covered by professional confidentiality.",
      },
      {
        id: 6,
        icon: "insurance",
        question: "Does health insurance cover the fees?",
        answer: "No. Neither statutory nor private health insurance covers the session fees; they are paid by the client. This means you can get an appointment without long waiting times.",
      },
      {
        id: 7,
        icon: "single",
        question: "My partner doesn't want to take part. Can I come on my own?",
        answer: "Yes. Even when only one partner takes part, it can have a positive effect on the dynamics of the relationship.",
      },
      {
        id: 8,
        icon: "online",
        question: "Are online sessions as effective as in-person sessions?",
        answer:
          "For many topics, yes. You can join from anywhere in the world and don't need to set aside time for travel.",
      },
      {
        id: 9,
        icon: "booking",
        question: "How do I book an online session?",
        answer:
          "Choose a suitable day and time on the booking page. Serdar Külçür will then call you personally for a short preliminary conversation and arrange your appointment. Once the session fee has been paid, the booking is complete and your session takes place at the agreed time.",
      },
    ],
  },

  cta: {
    title: "Arrange your appointment",
    text: "Choose a suitable day and time through our online booking system, or contact us directly. The topics and the way forward are agreed with you in the first conversation.",
  },

  footer: {
    emergencyBefore: "In an acute crisis, please don't wait for an appointment.",
    emergencyMiddle: "If there is danger to life, call",
    emergencyAfter:
      ". If you need to talk, Telefonseelsorge is available free of charge around the clock:",
    services: "Areas of counselling",
    addresses: "Addresses",
    contact: "Contact",
    days: "Monday to Saturday",
    dayShort: {
      dreieich: "Mon, Tue, Wed, Fri, Sat",
      mannheim: "Thursdays only",
    },
    memberLabel: "Member of the VFP",
    memberName:
      "Verband Freier Psychotherapeuten, Heilpraktiker für Psychotherapie und Psychologischer Berater e.V.",
    copyright: "{year} © {name}. All rights reserved.",
    // Studio-Signatur, bewusst in allen Sprachen gleich.
    credit: "Created by",
  },

  about: {
    messageHeading: "A word from the founder",
    message: [
      "Among the ups and downs of life there are moments when we need to stop and look for support. That is exactly where the right guidance makes it possible to untie the knots in your life.",
      "Some of the problems we meet in daily life we can solve on our own; others lower our quality of life and weigh on us. In those difficult moments it matters to seek support, from the people around us or from professionals. Understanding the source of a problem correctly is the first and most critical step on the way to a solution.",
      "As someone who lives in Germany myself, I know the cultural, economic and social questions you face here. That helps me understand you better and work out solutions that actually fit.",
      "In counselling I look carefully at each person's needs and work with a fully individual approach. My aim is to guide you towards understanding yourself and the people around you better, overcoming the obstacles in your life and living more peacefully.",
      "By offering a safe, relaxed and confidential setting in our sessions, I hope to contribute to the beginning of positive change in your life. If you want to start that change, you can take the first step now. Get in touch and let us begin this journey together.",
      "Because we are a private practice, you can get an appointment today without having to wait.",
      "Wishing to be of help on the way to healing …",
    ],
    signature: "Serdar Külçür",
    founderCredentials: [
      "Founder of Hayy Beratung and Hayy Akademi",
      "Germany representative of Moodist Psychiatric Hospital and Academy",
      "VFP member (Verband Freier Psychotherapeuten und Psych. Berater)",
      "Psychological counsellor – couples and marriage counsellor",
      "Hypnosis coach",
    ],
    founderBio:
      "He completed a bachelor's degree in psychology at International Vision University. In 2001 he graduated from the Faculty of Political Sciences at Istanbul University, and went on to complete an MBA at the Universitat Autònoma de Barcelona in Spain. He spent many years in management roles at multicultural companies, travelled widely and lived in several countries. Throughout his professional life he has taken part in countless training courses, seminars and conferences. He has lived in Frankfurt since 2013.",

    partnerHeading: "Cooperation",
    partnerIntro:
      "When sessions with children, young people and families call for pedagogical expertise, we work together with the following specialists:",
    partnerPerson: {
      name: "Melek Atmaca Çakmak, M.A.",
      role: "Pedagogue · Counsellor for children, young people and families",
      photoAlt: "Melek Atmaca Çakmak, pedagogue",
    },
    partnersHeading: "Memberships and cooperations",
    partners: [
      {
        name: "VFP",
        full: "Verband Freier Psychotherapeuten, Heilpraktiker für Psychotherapie und Psychologischer Berater",
        text: "Serdar Külçür is a member of the VFP. The association commits its members to professional standards and ongoing training.",
      },
      {
        name: "Moodist",
        full: "Moodist Hospital for Psychiatry and Neurology, Istanbul",
        text: "Through our cooperation with Moodist, one of Turkey's leading psychiatric hospitals, we can refer clients appropriately when a psychiatric assessment is needed. Serdar Külçür is also the Germany representative of Moodist Psychiatric Hospital and its Academy.",
      },
    ],
  },

  legalNote:
    "HAYY Beratung provides psychological counselling and coaching. Under German law this service is not psychotherapy and does not include the diagnosis or treatment of illness. If we believe psychotherapy is indicated, we refer you to a suitable professional.",

  seminars: {
    eyebrow: "Seminars and training",
    heading: "Request a seminar for your organisation",
    text: "For schools, associations, mosques and companies we run seminars and workshops in Turkish on parenting, communication, stress management and intercultural life. Content and length are agreed together, based on what your organisation needs.",
    cta: "Get in touch about a seminar",
    topicsHeading: "Frequently requested topics",
    topics: [
      "Parenting attitudes and setting boundaries",
      "Communication during adolescence",
      "Identity development between two cultures",
      "Stress and burnout at work",
      "Communication skills in marriage",
      "Support through loss and grief",
    ],
  },

  pages: {
    services: {
      metaTitle: "Areas of counselling | HAYY Beratung",
      metaDescription:
        "Couples and family counselling, child and youth counselling, business coaching, grief support, individual counselling, hypnosis coaching. In Turkish, in Dreieich and Mannheim.",
      title: "Our areas of counselling",
      forWhom: "This support may be suitable if",
    },
    process: {
      metaTitle: "The counselling process | HAYY Beratung",
      metaDescription:
        "From appointment to goal in four steps. Session length, how many sessions are needed, online and in-person options, confidentiality.",
      title: "Counselling in four steps",
      faqHeading: "Common questions",
      imageAlt: "Olive branch in a glass vase by the window, soft leaf shadows on the wall",
    },
    about: {
      metaTitle: "About us | HAYY Beratung",
      metaDescription:
        "Serdar Külçür: psychological counsellor, couples and marriage counsellor, hypnosis coach. VFP membership, representation of Moodist Hospital and our approach to counselling in Turkish.",
      title: "About us",
    },
    pricing: {
      metaTitle: "Session fees | HAYY Beratung",
      metaDescription:
        "Session 50 minutes 120 euros. First consultation 75 minutes 180 euros or 100 minutes 240 euros. Information on payment, cancellation and health insurance.",
      ctaTitle: "Do you have a question?",
      ctaText:
        "For questions about our fees or the right session length, please get in touch with us.",
    },
    contact: {
      metaTitle: "Contact | HAYY Beratung",
      metaDescription:
        "Our locations in Dreieich (Robert-Bosch-Str. 5B, Gesundheitswelt) and Mannheim (Rathenaustraße 17, Villa Eden), phone, email and WhatsApp.",
      title: "Contact",
      intro:
        "Sessions take place in person at our offices in Dreieich and Mannheim, or online from anywhere in the world.",
      phone: "Phone",
      whatsappNote: "Fastest way to reach us",
      email: "Email",
      instagram: "Instagram",
      directions: "Get directions",
      hoursHeading: "Working hours",
      hoursText:
        "Sessions are by appointment only. Requests sent outside working hours are answered on the next working day.",
      mapTitle: "Satellite view of the {city} office",
      formHeading: "Contact form",
      formIntro: "You can use the form below for your questions.",
      dayNote: {
        dreieich: "At the Dreieich office, sessions take place Monday to Saturday, except Thursdays.",
        mannheim: "At the Mannheim office, sessions take place on Thursdays only.",
      },
    },
    booking: {
      metaTitle: "Book an appointment | HAYY Beratung",
      metaDescription:
        "Book an appointment in Dreieich, Mannheim or online. Choose a day and time; confirmation arrives by SMS and email.",
      title: "Book an appointment",
      intro:
        "Choose a suitable day and time in the calendar below. We review your request promptly and confirm your appointment.",
      direct: "If you'd rather get in touch directly:",
      emailShort: "Email",
      place: "Where the session takes place",
      online: "Online, from anywhere in the world",
      terms: "Payment and cancellation terms",
      privacy: "Your data is used only for your appointment and is never passed on to third parties.",
      doorAlt: "The open entrance door of the HAYY Beratung practice",
    },
    seminars: {
      metaTitle: "Request a seminar | HAYY Beratung",
      metaDescription:
        "Seminars and workshops in Turkish for schools, associations and companies. Parenting, communication, stress management and intercultural life.",
      title: "Request a seminar",
      intro:
        "If you would like to plan a seminar for your organisation, fill in the form below. We'll work out the topic, number of participants and date together with you.",
    },
  },

  scheduler: {
    title: "Choose a day and time",
    pickDay: "First pick a day in the calendar",
    bookedHint: "Times with a line through them are taken.",
    booked: "taken",
    clear: "Reset",
    confirm: "Prepare appointment",
    place: "Where the session takes place",
    ready: "Your selection is ready",
    session: "{format} session",
    sendNote:
      "Send your preferred time via WhatsApp. Once it is confirmed, we'll get back to you shortly.",
    whatsappConfirm: "Confirm via WhatsApp",
    change: "Change",
    message: "Hello, I would like to book a {format} session on {date} at {time}.",
  },

  booking: {
    steps: ["Area", "Date", "Details"],
    serviceLegend: "What would you like support with?",
    serviceHint: "If you're unsure, you can choose individual counselling; the topic will be clarified in the first consultation.",
    whenHeading: "Your preferred date and time",
    formatAria: "Where the session takes place",
    mode: "Type of session",
    inPerson: "In person",
    city: "Office",
    day: "Day",
    time: "Time",
    loading: "Loading available times",
    pickDay: "Choose a day in the calendar to see the available times.",
    prevMonth: "Previous month",
    nextMonth: "Next month",
    noSlots: "No times are left for this day. Choose another day or",
    noSlotsLink: "leave an availability request",
    back: "Back",
    next: "Continue",
    contactHeading: "Your contact details",
    when: "{date}, {time}, {format}",
    name: "Full name",
    email: "Email",
    phone: "Phone",
    notes: "Additional notes",
    optional: "(optional)",
    consent: "I agree that my details may be stored in order to process my appointment.",
    privacyLink: "Privacy notice",
    submit: "Book appointment",
    successTitle: "Your appointment has reached us",
    successText:
      "Your {format} session on {date} at {time} has been recorded. Once it is confirmed you will receive an SMS and an email, usually on the same day.",
    reference: "Your appointment number:",
    urgent: "If it's urgent, message us on WhatsApp",
    inquiry: {
      heading: "Couldn't find a suitable time?",
      text: "For Sundays and times the calendar doesn't offer, you can leave an availability request. We'll suggest an alternative time for you.",
      cta: "Leave an availability request",
      wishHeading: "Your preferred time",
      wishLabel: "Which days and times suit you?",
      wishPlaceholder: "For example: Sunday mornings, or weekdays after 8 pm",
      submit: "Send request",
      successTitle: "Your request has reached us",
      successText:
        "Your availability request has been received. We'll get back to you as soon as possible with a time that suits you.",
    },
    errors: {
      service: "Please choose an area of counselling.",
      format: "Please choose where the session takes place.",
      date: "Please choose a date.",
      pastDate: "A date in the past is not possible.",
      time: "Please choose a time.",
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      phone: "Please enter your phone number.",
      phoneFormat: "The phone number may only contain digits.",
      consent: "We need your consent to data processing in order to continue.",
      form: "Please complete the form.",
      wish: "Please tell us which days and times suit you.",
      notReady: "Online booking is not active yet. Please reach us by WhatsApp or phone.",
      rateLimit:
        "Too many requests were sent in a short time. Please try again later or message us on WhatsApp.",
      slotTaken: "That time was just taken. Please choose another.",
      slotBlocked: "That time is not available. Please choose another.",
      slotUnavailable: "That time is outside our opening hours. Please choose another.",
      generic: "Your appointment could not be sent. Please try again or message us on WhatsApp.",
    },
  },

  forms: {
    name: "Full name",
    email: "Email",
    phone: "Phone",
    optional: "(optional)",
    consent: "I agree that my details may be stored in order to process my request.",
    privacyLink: "Privacy notice",
    sending: "Sending",
    seminar: {
      heading: "Seminar request form",
      organization: "Name of the organisation",
      participants: "Estimated number of participants",
      message: "Topic, date and what you are hoping for",
      messagePlaceholder:
        "For example: a parents' seminar on adolescence, on a Saturday in March, about two hours.",
      submit: "Send seminar request",
      successTitle: "Your request has reached us",
      successText:
        "Your seminar request has been received. We'll be in touch shortly about the topic, date and scope.",
    },
    contact: {
      heading: "Contact form",
      intro: "You can use the form below for your questions.",
      message: "Your message",
      messagePlaceholder: "Write your message here.",
      submit: "Send message",
      successTitle: "Your message has reached us",
      successText: "We'll get back to you as soon as possible.",
    },
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      phone: "Please enter your phone number.",
      phoneFormat: "The phone number may only contain digits.",
      message: "Please enter your message.",
      organization: "Please enter the name of the organisation.",
      consent: "We need your consent to data processing in order to continue.",
      form: "Please complete the form.",
      rateLimit:
        "Too many requests were sent in a short time. Please try again later or message us on WhatsApp.",
      notReady: "The form is not active right now. Please reach us by WhatsApp or phone.",
      generic:
        "Your request could not be sent. Please try again or message us on WhatsApp.",
    },
  },

  cookies: {
    title: "Cookie consent",
    text: "We use necessary cookies for features such as the appointment calendar and the map. The map is loaded via Google Maps; without your consent it is not loaded.",
    accept: "Accept all",
    essential: "Necessary only",
    more: "Privacy",
    mapBlockedTitle: "The map is loaded via Google Maps",
    mapBlockedText:
      "Displaying the map requires a connection to Google. Your IP address is transmitted to Google in the process.",
    mapBlockedCta: "Load map",
  },
};
