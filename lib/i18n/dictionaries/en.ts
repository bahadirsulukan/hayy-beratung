import type { Dict } from "./tr";

// Same restraint as the German version: counselling and coaching, never
// therapy, treatment or cure. "Psychological counsellor" is used instead of
// "psychologist", because the German title is protected by law.
export const en: Dict = {
  meta: {
    title: "HAYY Beratung | Turkish-speaking psychological counselling in Germany",
    description:
      "Psychological counselling in Turkish: in person in Dreieich and Mannheim, online from anywhere in the world. Couples and family, children and young people, individual counselling, grief support, business coaching, hypnosis coaching.",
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
    before: "Counselling in",
    highlight: "Turkish",
    after: "in Germany",
    sub: "In person in Dreieich and Mannheim, online from anywhere in the world. A place where you can feel at ease.",
    secondary: "Areas of counselling",
    alt: "HAYY Beratung counselling room: two armchairs in soft daylight",
  },

  trust: [
    "VFP member",
    "Cooperation with Moodist, Istanbul",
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
        text: "When communication breaks down and trust has been hurt, we find the way forward together. It is not about who is right, but about hearing each other again.",
        detail:
          "Most couples come to us worn out less by what they argue about than by how they argue. The same topic keeps coming back in different words, and both feel misunderstood. In our sessions we make this cycle visible together and find where you lose each other. When helpful, we also meet with each of you separately. Different expectations, for example when one partner grew up in Germany and the other in Turkey, become part of the conversation too.",
        forWhom: [
          "you keep having the same argument",
          "trust has been damaged by something that happened",
          "you are torn between separating and staying together",
          "you disagree about raising your children",
          "family interference is weighing on your relationship",
        ],
      },
      "cocuk-genc": {
        title: "Child and Youth Counselling",
        text: "Guidance for your child and for you with difficulties at school, with peers and with growing up between two cultures.",
        detail:
          "Children growing up in Germany move back and forth between two worlds, at home and at school. That can be a gift and sometimes a tiring burden. Children and young people are met in a way that suits their age: through play and drawing with younger children, through direct conversation with teenagers. Parents are never left out; we meet with you regularly as well.",
        forWhom: [
          "school performance has dropped unexpectedly",
          "your child has withdrawn or has outbursts of anger",
          "you suspect bullying",
          "communication has broken down during the teenage years",
          "the family has been through a separation, a move or a loss",
        ],
      },
      business: {
        title: "Business Coaching",
        text: "Structured support with career decisions, work overload and communication problems in the workplace.",
        detail:
          "Serdar Külçür spent many years as a manager in multinational companies, so you won't need to explain the language of business to him. We work in a structured way on career transitions, leading teams, settling into German work culture and the early warning signs of overload.",
        forWhom: [
          "you are thinking about changing jobs but can't decide",
          "Monday mornings are getting heavier",
          "there is constant conflict in your team",
          "German work culture is hard for you to adjust to",
          "you want to clarify the idea of starting your own business",
        ],
      },
      yas: {
        title: "Grief and Loss Support",
        text: "After losing a loved one, a relationship or your homeland, you don't have to go through it alone. Grief has its own pace, and we respect it.",
        detail:
          "Grief doesn't only come with death. The end of a relationship, the loss of health or a homeland left behind are also forms of grief. Losses abroad bring their own difficulties: not making it to the funeral in time, being far from familiar rituals, having no one nearby to share the pain with. In these sessions you won't be rushed. The goal is not to forget, but to learn to live with the loss.",
        forWhom: [
          "you have lost someone close to you",
          "you couldn't make it to the funeral",
          "a feeling of emptiness has lasted a long time",
          "you are struggling to recover after a divorce or separation",
          "you are grieving what you left behind when you emigrated",
        ],
      },
      bireysel: {
        title: "Individual Counselling and Coaching",
        text: "One-to-one sessions on inner tension, stress, self-confidence and life decisions. An hour that belongs only to you.",
        detail:
          "Sometimes you can't quite name the problem; you just feel that something isn't right. That is exactly what individual sessions are for: an hour each week that is yours alone, where you don't owe anyone an explanation. Inner restlessness, handling stress, self-confidence, setting boundaries and big life decisions are the topics we work on most often.",
        forWhom: [
          "you constantly feel on edge",
          "you find it hard to say no",
          "a big decision lies ahead of you",
          "you want space to get to know yourself better",
          "you feel lonely in Germany",
        ],
      },
      hipnoz: {
        title: "Hypnosis Coaching",
        text: "Hypnosis-supported work on relaxation, exam nerves and habits.",
        detail:
          "Hypnosis doesn't mean losing control the way it looks in films. It is a state of deep relaxation and focus: you are aware of what is happening at all times and you won't do anything you don't want to. Serdar Külçür uses this method as a supporting tool, especially for winding down before sleep, for nerves before exams and presentations, and for changing habits.",
        forWhom: [
          "you find it hard to switch off in the evening",
          "you freeze before exams or presentations",
          "you want to break a habit",
          "you carry a lot of physical tension",
          "you want to learn how to relax",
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
        text: "Choose a day and time in the calendar or send us a WhatsApp message. Once your appointment is confirmed, we let you know.",
      },
      {
        title: "First consultation",
        text: "In a getting-to-know-you session we clarify what you need and put together a plan that suits you.",
      },
      {
        title: "Working together",
        text: "We continue with regular sessions. Each lasts 50 minutes, time that is entirely yours.",
      },
      {
        title: "Reaching your goal",
        text: "When you feel better, we bring the process to a close together. The door always stays open.",
      },
    ],
    details: [
      {
        title: "How long are the sessions?",
        text: "Every session lasts 50 minutes. The first consultation is planned as 75 or 100 minutes, because getting to know you and planning the work together takes more time. In couples, marriage and family counselling the first consultation lasts 100 minutes. Longer sessions can be arranged if needed.",
      },
      {
        title: "How many sessions will I need?",
        text: "That depends entirely on the topic and on you. For some clients four or five sessions are enough; other processes take months. At the end of the first consultation we give you an honest estimate, and we never recommend more sessions than necessary.",
      },
      {
        title: "Online or in person?",
        text: "Both are possible. You can meet us in person in Dreieich or Mannheim, or join online from anywhere in the world. For online sessions we use an encrypted video connection.",
      },
      {
        title: "Is everything confidential?",
        text: "Yes. Protecting your privacy is our highest priority. Your identity and everything you share are never disclosed to any institution or person; all conversations are covered by professional confidentiality. In couples and family sessions, anything said in a separate conversation stays confidential too.",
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
          "A plan that suits you",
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
      text: "You are welcome to start straight away with a 50-minute session. We still recommend the first consultation: clarifying what you want to work on in one longer sitting saves you months of searching. By the end of it you have a concrete plan and a realistic estimate of how many sessions are needed. If it doesn't feel right for you, there is no obligation to continue.",
    },
    notes: [
      {
        title: "Does health insurance cover this?",
        text: "No. Neither statutory nor private health insurance covers the session fees; you pay them yourself. The upside is that you do not have to wait months for an appointment.",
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
      "What people most often want to know before their first counselling session. If your question isn't here, write to us and we'll gladly answer.",
    link: "I have another question",
    items: [
      {
        id: 1,
        icon: "process",
        question: "How does the process work?",
        answer:
          "In four steps: you book an appointment in the calendar, in the first consultation we clarify your needs together, we work in regular 50-minute sessions, and when you feel better we close the process together.",
      },
      {
        id: 2,
        icon: "meeting",
        question: "What happens in the first session?",
        answer:
          "We get to know each other and listen to you. You don't have to decide anything or tell us everything. By the end you have a concrete plan.",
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
        question: "Is everything confidential?",
        answer:
          "Yes. Your identity and everything you share are never disclosed to any institution or person; all conversations are covered by professional confidentiality.",
      },
      {
        id: 6,
        icon: "insurance",
        question: "Does health insurance pay?",
        answer: "No. Neither statutory nor private health insurance covers the fees; you pay them yourself. The upside is that you do not have to wait months for an appointment.",
      },
      {
        id: 7,
        icon: "single",
        question: "My partner doesn't want to come. Can I come alone?",
        answer: "Of course. Even one person changing can shift the balance in a relationship.",
      },
      {
        id: 8,
        icon: "online",
        question: "Does an online session work just as well?",
        answer:
          "For most topics, yes. You can join from anywhere in the world and save yourself the journey.",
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
    text: "For schools, associations, community organisations and companies we run seminars and workshops in Turkish on parenting, communication, stress management and intercultural life. Content and length are agreed together, based on what your organisation needs.",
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
      forWhom: "This may suit you if",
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
      title: "Get in touch",
      intro:
        "We meet in person in Dreieich and Mannheim, and you can join online from anywhere in the world. Whichever suits you.",
      phone: "Phone",
      whatsappNote: "Fastest reply",
      email: "Email",
      instagram: "Instagram",
      directions: "Get directions",
      hoursHeading: "Opening hours",
      hoursText:
        "Sessions are by appointment. You can also leave a request outside opening hours; we'll get back to you on the next working day.",
      mapTitle: "Satellite view of the {city} office",
      formHeading: "Leave a message",
      formIntro: "You can use the form below for your questions.",
      dayNote: {
        dreieich: "On every day except Thursday, sessions take place at the Dreieich office.",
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
    serviceHint: "If you're unsure, choose individual counselling; we'll clarify it in the first session.",
    whenHeading: "When suits you?",
    formatAria: "Where the session takes place",
    mode: "Type of session",
    inPerson: "In person",
    city: "At which office?",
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
    contactHeading: "How can we reach you?",
    when: "{date}, {time}, {format}",
    name: "Full name",
    email: "Email",
    phone: "Phone",
    notes: "Anything else you'd like to tell us",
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
      heading: "Leave a message",
      intro: "You can use the form below for your questions. No scrolling needed.",
      message: "Your message",
      messagePlaceholder: "How can we help?",
      submit: "Send message",
      successTitle: "Your message has reached us",
      successText: "We'll get back to you as soon as possible.",
    },
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      phone: "Please enter your phone number.",
      phoneFormat: "The phone number may only contain digits.",
      message: "Please write a few sentences.",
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
