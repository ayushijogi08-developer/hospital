/**
 * SANJIVANI AYURVED PANCHKARMA HOSPITAL - BARDOLI
 * Global Business Configuration File
 * -------------------------------------------------------------
 * Editable by clinic management in one place.
 * All changes here automatically reflect across the website.
 */

const CLINIC_CONFIG = {
  // Experience configuration (Editable single value)
  yearsOfExperience: 24, // Change this number when anniversary occurs
  yearsOfExperienceGu: "૨૪", // Gujarati numeral representation
  yearsOfExperienceHi: "२४", // Hindi Devanagari numeral representation

  // Doctor Profile
  doctor: {
    nameEn: "Vaidya Manish A. Surti",
    qualificationEn: "B.A.M.S.",
    titleEn: "Vaidya Manish A. Surti, B.A.M.S.",
    nameGu: "વૈદ્ય મનીષ એ. સુરતી",
    qualificationGu: "B.A.M.S.",
    titleGu: "વૈદ્ય મનીષ એ. સુરતી (B.A.M.S.)",
    nameHi: "वैद्य मनीष ए. सुरती",
    qualificationHi: "B.A.M.S.",
    titleHi: "वैद्य मनीष ए. सुरती (B.A.M.S.)",
  },

  // Hospital Name & Tagline
  hospital: {
    nameEn: "Sanjivani Ayurved Panchkarma Hospital",
    nameGu: "સંજીવની આયુર્વેદ પંચકર્મ હોસ્પિટલ",
    nameHi: "संजीवनी आयुर्वेद पंचकर्म हॉस्पिटल",
    shortNameEn: "Sanjivani Ayurved",
    shortNameGu: "સંજીવની આયુર્વેદ",
    shortNameHi: "संजीवनी आयुर्वेद",
    taglineEn: "Guardian of Your Good Health",
    taglineGu: "તમારા સારા સ્વાસ્થ્યના રક્ષક",
    taglineHi: "आपके अच्छे स्वास्थ्य के रक्षक",
  },

  // Contact Information (Raw digits for tel: links & WhatsApp, formatted strings for UI)
  contact: {
    mobileRaw: "+919825173178",
    mobileDisplay: "+91 98251 73178",
    mobileDisplayGu: "+91 98251 73178", // Keep as digits so it's tap-to-call on all phones
    mobileDisplayHi: "+91 98251 73178",
    mobileGuNumerals: "૯૮૨૫૧ ૭૩૧૭૮",
    mobileHiNumerals: "९८२५१ ७३१७८",

    whatsappRaw: "+919825173178",
    whatsappDisplay: "+91 98251 73178",
    whatsappDefaultMessageEn: "Hello Vaidya Manish Surti, I would like to enquire about an Ayurvedic consultation at Sanjivani Hospital, Bardoli.",
    whatsappDefaultMessageGu: "નમસ્તે વૈદ્ય મનીષ સુરતી, મારે સંજીવની આયુર્વેદ હોસ્પિટલ બારડોલી ખાતે કન્સલ્ટેશન અંગે માહિતી મેળવવી છે.",
    whatsappDefaultMessageHi: "नमस्ते वैद्य मनीष सुरती, मुझे संजीवनी आयुर्वेद हॉस्पिटल बारडोली में परामर्श (कंसल्टेशन) के बारे में जानकारी चाहिए।",

    landlineRaw: "02622225869",
    landlineDisplay: "02622-225869",
    landlineDisplayGu: "૦૨૬૨૨-૨૨૫૮૬૯",
    landlineDisplayHi: "०२६२२-२२५८६९",

    email: "vd.manishsurati@gmail.com",
  },

  // Physical Location
  address: {
    en: "1st Floor, Shivam Chambers, Opp. Vamdot Petrol Pump, Station Road, Bardoli, Gujarat 394601",
    gu: "પહેલો માળ, શિવમ ચેમ્બર્સ, વામદોત પેટ્રોલ પંપની સામે, સ્ટેશન રોડ, બારડોલી – ૩૯૪૬૦૧",
    hi: "पहली मंजिल, शिवम चैम्बर्स, वामदोत पेट्रोल पंप के सामने, स्टेशन रोड, बारडोली – ३९४६०१",
    cityEn: "Bardoli",
    cityGu: "બારડોલી",
    cityHi: "बारडोली",
    districtEn: "Surat",
    districtGu: "સુરત",
    districtHi: "सूरत",
    stateEn: "Gujarat",
    stateGu: "ગુજરાત",
    stateHi: "गुजरात",
    pincodeEn: "394601",
    pincodeGu: "૩૯૪૬૦૧",
    pincodeHi: "३९४६०१",
    landmarkEn: "Opp. Vamdot Petrol Pump, Station Road",
    landmarkGu: "વામદોત પેટ્રોલ પંપની સામે, સ્ટેશન રોડ",
    landmarkHi: "वामदोत पेट्रोल पंप के सामने, स्टेशन रोड",
    googleMapsUrl: "https://maps.google.com/?q=Shivam+Chambers+Station+Road+Bardoli+Gujarat+394601",
  },

  // Clinic OPD Timings (Marked clearly as editable)
  // EDIT HERE IF TIMINGS CHANGE:
  timings: {
    en: "Mon–Sat 9:00 AM – 1:00 PM, 4:00 PM – 8:00 PM",
    gu: "સોમ–શનિ સવારે ૯:૦૦ થી ૧:૦૦, સાંજે ૪:૦૦ થી ૮:૦૦",
    hi: "सोम–शनि सुबह ९:०० से १:००, शाम ४:०० से ८:००",
    sundayEn: "Sunday Closed / By Prior Appointment",
    sundayGu: "રવિવાર બંધ / અગાઉથી લીધેલ એપોઇન્ટમેન્ટ મુજબ",
    sundayHi: "रविवार बंद / पूर्व निर्धारित अपॉइंटमेंट अनुसार",
    morningSlotEn: "9:00 AM – 1:00 PM",
    morningSlotGu: "સવારે ૯:૦૦ થી ૧:૦૦",
    morningSlotHi: "सुबह ९:०० से १:००",
    eveningSlotEn: "4:00 PM – 8:00 PM",
    eveningSlotGu: "સાંજે ૪:૦૦ થી ૮:૦૦",
    eveningSlotHi: "शाम ४:०० से ८:००",
  },
};

// Freeze object to avoid accidental mutations at runtime
if (typeof Object.freeze === "function") {
  Object.freeze(CLINIC_CONFIG);
}

// Make accessible on window
window.CLINIC_CONFIG = CLINIC_CONFIG;
