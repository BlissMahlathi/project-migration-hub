export const couple = {
  names: "Tebogo & Mpho",
  surname: "Mashapha",
  date: "27 December 2026",
  dateShort: "27 · 12 · 2026",
  venue: "Nandoni Riverview",
  director: "Programme Director: Pastor Donation",
};

export const welcomeMessage = {
  title: "Welcome, beloved family & friends",
  body: "We are here to celebrate and witness companionship — where a spouse is also a sibling in love. Toast to the ones here today, and thanks to all for your love, guidance and support throughout our love journey.",
};

export const openingQuote =
  "Some love stories begin with fireworks. Ours began with recognition.";

export type StoryChapter = {
  year: string;
  title: string;
  paragraphs: string[];
};

export const storyChapters: StoryChapter[] = [
  {
    year: "The Crossing of Paths",
    title: "A Story Yet to Be Told",
    paragraphs: [
      "Imagine two students, walking through the same university, pursuing similar dreams, completely unaware that somewhere along life's journey, they would become an important part of each other's story.",
      "That was Tebogo and Mpho.",
      "Both had once studied at the University of Pretoria, but never crossed paths. Their stories were unfolding independently, their destinations still unknown.",
      "Then came the University of Venda.",
      "What seemed like an ordinary meeting became the beginning of an extraordinary friendship. Two individuals, two different journeys, and one unexpected connection.",
      "Perhaps destiny had always known what they had yet to discover.",
    ],
  },
  {
    year: "The Moment Everything Changed",
    title: "When Friendship Took a Different Turn",
    paragraphs: [
      "It was their final year at university. A Town Planning Conference in Cape Town brought them another opportunity to spend time together.",
      "But sometimes, the most important moments in life are not announced. They happen quietly, through conversations, laughter and the simple decision to know someone a little better.",
      "For Tebogo and Mpho, that decision changed everything.",
      "They began spending more time together, discovering new things about one another and allowing their friendship to evolve.",
      "What neither could have imagined at the beginning was that this friendship would become the foundation of a lifetime commitment.",
    ],
  },
  {
    year: "The Years That Built Us",
    title: "More Than a Love Story",
    paragraphs: [
      "The years that followed became a story of two people growing side by side.",
      "Two individuals with ambitions, dreams and aspirations, learning that love is also about celebrating each other's victories and being present for the journey.",
      "Their friendship became their strength. Their love became their motivation. And their dreams gradually became a shared vision of the future.",
      "A future with a home to call their own, memories to create and a lifetime of experiences waiting to unfold.",
      "They were no longer simply dreaming about tomorrow. They were preparing to build it together.",
    ],
  },
  {
    year: "The Final Question",
    title: "Will You Marry Me?",
    paragraphs: [
      "Seven years.",
      "Seven years of friendship, memories, growth and love.",
      "And then came a day that would become one of the most unforgettable scenes in their story.",
      "A beautifully arranged setting. Matching outfits. Laughter. A table for two.",
      "Everything seemed ordinary until a white plate, decorated with chocolate lettering, revealed a question:",
      "\u201CWill you marry me?\u201D",
      "The moment stood still.",
      "Tebogo went down on one knee, ring in hand, with a message that needed no grand speech to make its meaning felt:",
      "\u201CI do this for us, in my own way, just for us.\u201D",
      "And then, through tears, happiness and a heart overflowing with emotion, Mpho answered:",
      "YES!",
      "The question had been asked. The promise had been made. And the next chapter was about to begin.",
    ],
  },
];

export const todayNote = {
  heading: "Conclusion \u00B7 The Beginning of Forever",
  title: "Their Greatest Adventure Yet",
  paragraphs: [
    "Every great story has a beginning. Every journey has its defining moments. And every beautiful love story deserves a future.",
    "Today, Tebogo and Mpho stand together, ready to turn a promise into a marriage and a shared dream into a lifetime.",
    "The story that began with two separate paths has led to one destination.",
  ],
  toast: "This is not the end of their love story. It is the beginning of forever.",
};

export type ProgramItem = {
  num: string;
  title: string;
  note?: string;
  lines?: string[];
};

export type ProgramGroup = {
  heading: string;
  items: ProgramItem[];
};

export const matrimonial: ProgramGroup = {
  heading: "Matrimonial Ceremony",
  items: [
    {
      num: "1.1",
      title: "Opening Prayer: Pastor T Sibara",
    },
    {
      num: "1.2",
      title: "Welcome & Purpose of the Day: Mr Netshifhefhe",
      note: "\u201CA celebration of love, unity, and the joining of two families and two hearts\u201D",
    },
    {
      num: "1.3",
      title: "Arrival of the Bride & Groom",
    },
    {
      num: "1.4",
      title: "Word by Pastor T Sibara",
      note: "\u201CA Blessing of Union & Exhortation\u201D",
    },
    {
      num: "1.5",
      title: "Exchange of Vows and Rings",
      note: "\u201CSacred Vows & Exchange of Rings\u201D",
    },
    {
      num: "1.6",
      title: "Announcement: Wedding Coordinators",
      lines: ["Mrs Mapule Muzanya & Mrs Nhlamulo Mulamula"],
    },
  ],
};

export const receptionGroups: ProgramGroup[] = [
  {
    heading: "Wedding Reception",
    items: [
      {
        num: "2.1",
        title: "Welcome of Guests: Mrs N Mashaba",
      },
      {
        num: "2.2",
        title: "Grand Entrance of the Bride & Groom",
        note: "\u201CPresentation of Mr & Mrs Mashapha\u201D",
      },
      {
        num: "2.3",
        title: "Well Wishes by Friends",
        note: "\u201CMessages of Love from Friends\u201D",
        lines: [
          "Mrs Hlali Mbhanyele & Ms Phindi Mkhabela",
          "Mr Todani Makhuvha & Mr Assad Mafunisa",
        ],
      },
      {
        num: "2.4",
        title: "Messages from the Siblings",
        note: "\u201CWords of wisdom & blessings from our Siblings\u201D",
        lines: [
          "Mr J Mulamula & Anza AND Mrs M Muzanya & Dr V Muthambi",
        ],
      },
      {
        num: "2.5",
        title: "Welcome to Mr & Mrs World (Fatherland & Motherland)",
        note: "\u201CWelcome to the World of Mr & Mrs\u201D",
        lines: [
          "Mr & Mrs Shivambu Noel AND Mr M.R & Mrs P Nxumalo",
        ],
      },
      {
        num: "2.6",
        title: "Cake Cutting & Toast: Aunt Terresa Nxumalo & Mrs V Chauke",
        note: "\u201CThe Sweet Beginning: Cutting of the Cake & Toast to the Newlyweds\u201D",
      },
      {
        num: "2.7",
        title: "Floor Open for the Groom & Bride",
        note: "\u201CSpecial Dance Dedication\u201D",
      },
    ],
  },
  {
    heading: "Handing Over of the Bride",
    items: [
      {
        num: "3.1",
        title: "Tsonga Traditional Handover: Mr Mulamula E",
        note: "\u201CKu handover makoti: The Formal Handover of the Bride\u201D",
        lines: [
          "(Change of matrimonial clothes to Xitsonga outfit)",
          "The Mulamula Family presents Mpho to the Mashapha Family",
        ],
      },
      {
        num: "3.2",
        title:
          "Welcoming into the Venda Family: Makhadzi MR Nemadzhilili, Makhadzi M Khwashaba & Makhadzi V Makhwathane",
        note: "\u201CU tanganedza Makoti: Welcoming the Bride\u201D",
        lines: [
          "The Mashapha Family welcomes Mpho with love and blessings",
          "(Change of Xitsonga outfit to Tshivenda outfit as a resemblance of transitioning)",
        ],
      },
      {
        num: "3.3",
        title: "Messages from Parents",
        note: "\u201CWords of Wisdom & Blessings from our Parents\u201D",
        lines: [
          "Mhani Ndabezitha Mulamula & Malume Thafeta Shivambu AND Dr RR Mashapha & Wife",
        ],
      },
    ],
  },
  {
    heading: "Celebration",
    items: [
      {
        num: "4.1",
        title: "Receiving of gifts: Ses Betty Mulamula",
      },
      {
        num: "4.2",
        title: "Couple's Response",
        note: "\u201CAppreciation from Mr & Mrs Mashapha\u201D",
      },
      {
        num: "4.3",
        title: "Vote of Thanks: Dr Masindi Muthambi",
        note: "\u201CAcknowledgements & Gratitude\u201D",
      },
      {
        num: "4.4",
        title: "Announcement: Mrs Manganyi (Ses Nancy)",
      },
      {
        num: "4.5",
        title: "Closing Prayer: Bishop Nemadzhilili",
        note: "\u201CJoin us as we celebrate with food, music, and joy\u201D",
      },
    ],
  },
];

export const ceremonyBanner = "Photography & Starters Served!";

export type MenuSection = {
  heading: string;
  items: string[];
};

export const menuNote = "Freshly prepared with love for our celebration.";

export const menu: MenuSection[] = [
  {
    heading: "Starters",
    items: ["Cheesy Dynamite Chicken Bun"],
  },
  {
    heading: "Main Course",
    items: [
      "Modern Beef Stew",
      "Crispy Chicken Drums (fried) served with Savory Rice & Pap",
      "Salad: Beetroot Salad & Coleslaw",
      "Veggies: Roasted Buttered Butternut & Seasonal Roasted Vegetables",
    ],
  },
  {
    heading: "Desserts",
    items: ["Malva pudding"],
  },
  {
    heading: "Beverages",
    items: ["Water, cool drinks & juice"],
  },
];

export const closingLine = "Join us as we celebrate with food, music, and joy.";

export const venueSection = {
  kicker: "Chapter Four",
  title: "THE VENUE",
  script: "Nandoni Riverview",
};

export const rsvp = {
  kicker: "Chapter Five",
  title: "RSVP",
  script: "will you join us?",
  body: "Kindly respond by 1 November 2026 so we can plan our seats, our plates and our toasts.",
  nameLabel: "Full name",
  emailLabel: "Email address",
  phoneLabel: "Phone number",
  attendingLabel: "Will you attend?",
  accept: "Joyfully accepts",
  decline: "Regretfully declines",
  guestsLabel: "Guests in your party",
  messageLabel: "A note for the couple",
  messagePlaceholder: "Write your wishes for the couple…",
  submit: "Send RSVP",
  sending: "Sending…",
  successTitle: "Thank you!",
  successBody: "Your RSVP has been received. We cannot wait to celebrate with you.",
  errorBody: "Something went wrong sending your RSVP. Please try again.",
  whatsappCta: "Send it on WhatsApp",
  whatsappNote:
    "Tap to open WhatsApp with your RSVP prefilled — pick the chat to send it to. Optional: your RSVP is already recorded.",
};
