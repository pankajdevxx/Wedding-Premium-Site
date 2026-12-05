/**
 * ============================================================================
 *  EDITABLE INDIAN WEDDING INVITATION CONFIGURATION
 * ============================================================================
 *  Update any name, date, family member, story milestone, ceremony, travel tip,
 *  venue, or phone number here. Every section reads directly from this file.
 */

export const weddingData = {
  // 1. Sacred Invocation & Header
  invocation: "|| श्री गणेशाय नमः ||",
  sanskritBlessing:
    "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
  cardTitle: "Shubh Vivah",
  cardSubtitle: "Auspicious Royal Wedding Invitation",
  defaultGuestName: "Distinguished Guest & Family",

  // 2. Couple Details
  couple: {
    groom: {
      firstName: "Aarav",
      fullName: "Chi. Aarav Sharma",
      hindiName: "चि. आरव शर्मा",
      title: "Groom",
      lineage: "Grandson of Late Shri Ramprasad & Smt. Kaushalya Devi Sharma",
      parentsNote: "Beloved Son of Smt. Sunita & Shri Rajeshwar Sharma",
    },
    bride: {
      firstName: "Ananya",
      fullName: "Sau. Ka. Ananya Verma",
      hindiName: "सौ. कां. अनन्या वर्मा",
      title: "Bride",
      lineage: "Granddaughter of Shri Harishchandra & Smt. Shanta Devi Verma",
      parentsNote: "Beloved Daughter of Smt. Meenakshi & Shri Devendra Verma",
    },
    hashtag: "#AaravKiAnanya",
    invitationVerse:
      "With the divine blessings of Lord Ganesha and our revered elders, we joyfully invite you and your family to grace the auspicious wedding ceremony of our beloved children.",
  },

  // 3. Wedding Date, Muhurat & Live Countdown
  weddingDate: {
    displayDate: "Thursday, 18 February 2027",
    hindiDate: "माघ शुक्ल द्वादशी, वि. सं. २०८३",
    dayName: "Thursday",
    muhuratTime: "07:15 PM (Godhuli Bela)",
    phereTime: "10:30 PM onwards",
    countdownTargetISO: "2027-02-18T19:15:00+05:30",
    calendarEvent: {
      title: "Shubh Vivah: Aarav & Ananya",
      description:
        "Join us for the auspicious wedding ceremony of Chi. Aarav & Sau. Ka. Ananya. Baraat welcome at 6:30 PM, Shubh Muhurat at 7:15 PM.",
      startISO: "20270218T134500Z",
      endISO: "20270218T180000Z",
    },
  },

  // 4. Couple Journey Milestones (Editable Story Timeline)
  storyMilestones: [
    {
      id: "first-meet",
      date: "October 2024",
      location: "Udaipur Lakefront",
      title: "First Serendipitous Meeting",
      hindiSubtitle: "प्रथम मिलन",
      description:
        "Over masala chai and sunset reflections on Lake Pichola, a quiet conversation turned into hours of effortless laughter.",
    },
    {
      id: "roka",
      date: "March 2026",
      location: "Jaipur Heritage Haveli",
      title: "Sacred Roka & Elders' Blessings",
      hindiSubtitle: "रोका समारोह",
      description:
        "Both families gathered amidst marigold garlands and sweets to seal our bond with warmth, traditions, and heartfelt blessings.",
    },
    {
      id: "engagement",
      date: "November 2026",
      location: "Amber Courtyard",
      title: "Rings & Promises of Forever",
      hindiSubtitle: "सगाई एवं वचन",
      description:
        "Under twinkling diyas and classical ragas, we promised to walk hand-in-hand through every season of life.",
    },
    {
      id: "vivah",
      date: "February 2027",
      location: "Rajwada Heritage Palace",
      title: "The Royal Shubh Vivah",
      hindiSubtitle: "शुभ विवाह",
      description:
        "Now we await the most cherished chapter — taking our seven sacred vows surrounded by the love of our dearest family and friends.",
    },
  ],

  // 5. Royal Moments Showcase (Works cleanly with optional custom photo URLs or ornate vector art)
  momentsGallery: [
    {
      id: "palace-glow",
      tag: "Heritage Venue",
      title: "Royal Courtyard Celebrations",
      caption: "Handcrafted marigold arches, brass diyas, and folk melodies under Jaipur skies",
      palette: "from-[#7C1414] via-[#4A0404] to-[#2B0202]",
      imageUrl: "",
    },
    {
      id: "jaimala-night",
      tag: "Subh Muhurat",
      title: "Starlit Jaimala & Saat Phere",
      caption: "Sacred Vedic chants echoing amidst rose petals and royal fireworks",
      palette: "from-[#8C4D0C] via-[#531908] to-[#2B0202]",
      imageUrl: "",
    },
    {
      id: "sangeet-gala",
      tag: "Musical Evening",
      title: "Sheesh Mahal Sangeet Night",
      caption: "Choreographed family performances, Sufi tunes, and celebratory dhol beats",
      palette: "from-[#5A1144] via-[#3A0422] to-[#2B0202]",
      imageUrl: "",
    },
  ],

  // 6. Groom's Family (वर पक्ष)
  groomFamily: {
    sideLabel: "Var Paksha (वर पक्ष)",
    familyName: "The Sharma Family",
    hometown: "Jaipur, Rajasthan",
    parents: {
      title: "Mata - Pita (माता - पिता)",
      names: ["Smt. Sunita Sharma", "Shri Rajeshwar Sharma"],
    },
    grandparents: {
      title: "Dada - Dadi (दादा - दादी)",
      names: ["Late Shri Ramprasad Sharma", "Smt. Kaushalya Devi Sharma"],
    },
    siblings: {
      title: "Bhai - Bhabhi & Sister",
      names: ["Shri Rohan & Smt. Priya Sharma", "Ku. Ishita Sharma"],
    },
    chachaChachi: {
      title: "Chacha - Chachi (चाचा - चाची)",
      names: [
        "Shri Mahendra & Smt. Kavita Sharma",
        "Shri Jitendra & Smt. Pooja Sharma",
      ],
    },
    mamaMami: {
      title: "Mama - Mami (मामा - मामी)",
      names: [
        "Shri Arvind & Smt. Rekha Tiwari",
        "Shri Pankaj & Smt. Vandana Tiwari",
      ],
    },
    darshnabhilashi: {
      title: "Darshnabhilashi (दर्शनाभिलाषी)",
      subtitle: "Eagerly awaiting your auspicious presence",
      names: [
        "Smt. Kaushalya Devi & Shri Rajeshwar Sharma",
        "Shri Mahendra, Shri Jitendra, Shri Rohan Sharma",
        "All Sharma & Tiwari Family Members",
      ],
    },
    swagatotsuk: {
      title: "Swagatotsuk (स्वागतोत्सुक)",
      subtitle: "Warmly welcoming the Baraat & revered guests",
      names: [
        "Shri Arvind Tiwari & Shri Pankaj Tiwari",
        "Er. Siddharth Sharma & Dr. Nidhi Sharma",
        "Yash, Aarohi & Entire Youth Brigade",
      ],
    },
    balAgrah: {
      title: "Bal-Agrah (बाल आग्रह)",
      quote:
        "मेले मामा की छादी में जलूल-जलूल आना... नहीं तो मैं कट्टी हो जाऊँगी!",
      translation:
        "Please do come to my Chachu / Mama's wedding — lots of sweets & dancing await!",
      kidsNames: ["Myra (Pari)", "Vihaan", "Kavya", "Reyansh"],
    },
  },

  // 7. Bride's Family (वधू पक्ष)
  brideFamily: {
    sideLabel: "Vadhu Paksha (वधू पक्ष)",
    familyName: "The Verma Family",
    hometown: "Udaipur, Rajasthan",
    parents: {
      title: "Mata - Pita (माता - पिता)",
      names: ["Smt. Meenakshi Verma", "Shri Devendra Verma"],
    },
    grandparents: {
      title: "Dada - Dadi (दादा - दादी)",
      names: ["Shri Harishchandra Verma", "Smt. Shanta Devi Verma"],
    },
    siblings: {
      title: "Brothers & Sisters",
      names: ["Shri Aditya & Smt. Niharika Verma", "Ku. Riya Verma"],
    },
    chachaChachi: {
      title: "Chacha - Chachi & Bua - Fufa",
      names: [
        "Shri Pramod & Smt. Seema Verma",
        "Smt. Alka & Shri Vivek Saxena",
      ],
    },
    mamaMami: {
      title: "Mama - Mami (मामा - मामी)",
      names: [
        "Shri Sanjay & Smt. Anjali Mathur",
        "Shri Rohit & Smt. Deepika Mathur",
      ],
    },
    specialNote:
      "With folded hands and heartfelt warmth, the Verma family awaits to welcome you with traditional Rajasthani hospitality.",
  },

  // 8. Wedding Ceremonies & Events Array
  events: [
    {
      id: "haldi-mehendi",
      title: "Haldi & Mehendi",
      hindiTitle: "हल्दी एवं मेहंदी उत्सव",
      date: "Tuesday, 16 Feb 2027",
      time: "11:00 AM onwards",
      venue: "Kesar Bagh Courtyard, Rajwada Heritage Palace",
      dressCode: "Sunshine Yellow & Emerald Green Ethnic",
      icon: "sparkles",
      accentColor: "#D97706",
      description:
        "Golden turmeric blessings, fragrant henna artistry, folk dholak songs, and sunlit courtyard festivities.",
      highlights: [
        "Ubtan & Flower Shower",
        "Rajasthani Folk Dhol",
        "Traditional Lunch",
      ],
    },
    {
      id: "sangeet-ring",
      title: "Sangeet & Ring Ceremony",
      hindiTitle: "संगीत एवं सगाई समारोह",
      date: "Wednesday, 17 Feb 2027",
      time: "07:00 PM onwards",
      venue: "Sheesh Mahal Ballroom, Rajwada Heritage Palace",
      dressCode: "Royal Indo-Western & Shimmer Gold",
      icon: "music",
      accentColor: "#9333EA",
      description:
        "An enchanting evening of ring exchange, family dance performances, soulful melodies, and royal gala dinner.",
      highlights: [
        "Engagement Ring Exchange",
        "Family Dance Showcase",
        "Sufi & DJ Night",
      ],
    },
    {
      id: "baraat-vivah",
      title: "Baraat & Shubh Vivah",
      hindiTitle: "बरात स्वागत एवं शुभ विवाह",
      date: "Thursday, 18 Feb 2027",
      time: "06:30 PM Baraat • 07:15 PM Muhurat",
      venue: "Surya Mandap Lawn, Rajwada Heritage Palace",
      dressCode: "Traditional Sarees, Lehengas & Safa/Sherwani",
      icon: "crown",
      accentColor: "#991B1B",
      description:
        "Grand royal Baraat procession with brass band & fireworks, Varmala under starlit skies, and sacred Vedic Saat Phere.",
      highlights: [
        "Baraat Swagat (6:30 PM)",
        "Jaimala (8:00 PM)",
        "Vedic Phere (10:30 PM)",
      ],
    },
    {
      id: "reception",
      title: "Reception (Pritibhoj)",
      hindiTitle: "स्वागत समारोह एवं प्रीतिभोज",
      date: "Friday, 19 Feb 2027",
      time: "07:30 PM onwards",
      venue: "Darbar Banquet Hall, Rajwada Heritage Palace",
      dressCode: "Formal Royal Elegance & Velvet/Silk",
      icon: "utensils",
      accentColor: "#B45309",
      description:
        "Bless the newlyweds as they embark on their new journey together over an extravagant royal Rajasthani & Mughlai feast.",
      highlights: [
        "Couple Grand Entry",
        "Blessings & Portraits",
        "Royal Pritibhoj Feast",
      ],
    },
  ],

  // 9. Travel, Stay & Guest Concierge Guide
  guestGuide: [
    {
      id: "travel",
      title: "Arrival & Transfers",
      summary: "Jaipur Airport (35 mins) & Jaipur Junction (25 mins)",
      details:
        "Complimentary shuttle cars are arranged at Jaipur International Airport and Railway Station. Share your arrival timing via RSVP or WhatsApp concierge.",
    },
    {
      id: "hospitality",
      title: "Royal Stay & Check-In",
      summary: "Early check-in from 10:00 AM at Rajwada Heritage Suites",
      details:
        "Hospitality desk at the main marble foyer will assist with suite keys, traditional welcome tilak, and luggage service.",
    },
    {
      id: "weather",
      title: "February Jaipur Weather",
      summary: "Pleasant 24°C Days • Cool 12°C Evenings",
      details:
        "Carry a light velvet shawl or pashmina for open-lawn evening Baraat and starlit Saat Phere ceremonies.",
    },
    {
      id: "dining",
      title: "Pure Vegetarian & Jain Feast",
      summary: "Dedicated Satvik & Jain Counters at All Events",
      details:
        "Every ceremony features authentic Rajasthani delicacies alongside dedicated Jain and kids-friendly culinary counters.",
    },
  ],

  // 10. Venue & Contact Details
  venue: {
    name: "Rajwada Heritage Palace & Lawns",
    addressLine1: "Plot No. 14, Amer Road, Near Jal Mahal",
    addressLine2: "Jaipur, Rajasthan 302002, India",
    fullAddress:
      "Rajwada Heritage Palace & Lawns, Plot No. 14, Amer Road, Near Jal Mahal, Jaipur, Rajasthan 302002",
    googleMapsUrl:
      "https://maps.google.com/?q=Jal+Mahal+Amer+Road+Jaipur+Rajasthan+302002",
    landmark: "10 mins from Hawa Mahal • Valet Parking Available",
    contacts: [
      {
        name: "Shri Rajeshwar Sharma",
        relation: "Groom's Father",
        phone: "+91 98290 11223",
      },
      {
        name: "Shri Rohan Sharma",
        relation: "Groom's Brother",
        phone: "+91 98290 44556",
      },
      {
        name: "Shri Devendra Verma",
        relation: "Bride's Father",
        phone: "+91 98281 77889",
      },
    ],
  },

  // 11. Share Text Template for WhatsApp
  share: {
    whatsappIntro:
      "|| श्री गणेशाय नमः ||\n\nYou are cordially invited to the Shubh Vivah of\n*Aarav & Ananya*\n📅 Thursday, 18 February 2027\n📍 Rajwada Heritage Palace, Jaipur\n\nTap to open your 3D Royal Wedding Invitation:",
  },
};

export default weddingData;
