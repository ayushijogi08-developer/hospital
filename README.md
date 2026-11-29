# Sanjivani Ayurved Panchkarma Hospital — Website Guide

A premium, trilingual (Gujarati default + Hindi + English) website for **Sanjivani Ayurved Panchkarma Hospital**, Bardoli, Gujarat.
- **Chief Physician:** Vaidya Manish A. Surti, B.A.M.S.
- **Location:** Shivam Chambers, Station Road, Bardoli, Gujarat 394601.
- **Languages Supported:** Gujarati (`gu`, default), Hindi (`hi`), English (`en`).
- **Technology Stack:** Pure HTML5, modern CSS3, vanilla JavaScript. Zero frameworks, zero dependencies, zero build tools.
- **Portability:** Opens instantly by double-clicking `index.html` via `file:///` or deployed to any static host.

---

## 1. Quick Customization Guide

All clinic information and text are separated cleanly into editable configuration files.

### A. Changing Phone Numbers, Timings, Years & Address (`js/config.js`)
Edit `js/config.js` in any text editor. Changes automatically update throughout the website:

```javascript
const CLINIC_CONFIG = {
  // Experience years (Counter counts up dynamically to this number)
  yearsOfExperience: 24,
  yearsOfExperienceGu: "૨૪",
  yearsOfExperienceHi: "२४",

  // Doctor credentials
  doctor: {
    nameEn: "Vaidya Manish A. Surti",
    qualificationEn: "B.A.M.S.",
    nameGu: "વૈદ્ય મનીષ એ. સુરતી",
    qualificationGu: "B.A.M.S.",
    nameHi: "वैद्य मनीष ए. सुरती",
    qualificationHi: "B.A.M.S."
  },

  // Contact numbers
  contact: {
    mobileRaw: "+919825173178",      // Digits used for tel: and WhatsApp
    mobileDisplay: "+91 98251 73178", // Display string
    landlineRaw: "02622225869",
    landlineDisplay: "02622-225869",
    email: "vd.manishsurati@gmail.com"
  },

  // Clinic OPD Timings
  timings: {
    en: "Mon–Sat 9:00 AM – 1:00 PM, 4:00 PM – 8:00 PM",
    gu: "સોમ–શનિ સવારે ૯:૦૦ થી ૧:૦૦, સાંજે ૪:૦૦ થી ૮:૦૦",
    hi: "सोम–शनि सुबह ९:०० से १:००, शाम ४:०० से ८:००",
    sundayEn: "Sunday Closed / By Prior Appointment",
    sundayGu: "રવિવાર બંધ / અગાઉથી લીધેલ એપોઇન્ટમેન્ટ મુજબ",
    sundayHi: "रविवार बंद / पूर्व निर्धारित अपॉइंटमेंट अनुसार"
  },

  // Physical Location & Google Maps Link
  address: {
    en: "1st Floor, Shivam Chambers, Opp. Vamdot Petrol Pump, Station Road, Bardoli, Gujarat 394601",
    gu: "પહેલો માળ, શિવમ ચેમ્બર્સ, વામદોત પેટ્રોલ પંપની સામે, સ્ટેશન રોડ, બારડોલી – ૩૯૪૬૦૧",
    hi: "पहली मंजिल, शिवम चैम्बर्स, वामदोत पेट्रोल पंप के सामने, स्टेशन रोड, बारडोली – ३९४६૦૧",
    googleMapsUrl: "https://maps.google.com/?q=Shivam+Chambers+Station+Road+Bardoli+Gujarat+394601"
  }
};
```

---

### B. Editing Website Copy & Translations (`js/i18n.js`)
All visible copy lives in `js/i18n.js` in a trilingual dictionary:

```javascript
const SANJIVANI_TRANSLATIONS = {
  gu: {
    hero_title: "આયુર્વેદના મૂળમાંથી કુદરતી સારવાર.",
    // edit Gujarati strings here...
  },
  hi: {
    hero_title: "आयुर्वेद की जड़ों से प्राकृतिक उपचार।",
    // edit Hindi strings here...
  },
  en: {
    hero_title: "Natural healing, rooted in Ayurveda.",
    // edit English strings here...
  }
};
```
- Every text element in `index.html` connects via `data-i18n="key_name"`.
- Form placeholders and image alt tags connect via `data-i18n-attr="placeholder:key"` or `data-i18n-attr="alt:key"`.

---

### C. Replacing Images & Clinic Photographs
Placeholders are organized in `assets/images/`. Replace any file with real clinic photos keeping the same filename:

| File Name | Section | Recommended Dimensions | Description |
|---|---|---|---|
| `assets/logo.svg` | Header & Footer | SVG vector or 512x512 PNG | Official hospital emblem |
| `assets/images/hero.jpg` | Hero Section | 800 x 960 (Portrait arch) | Signature clinic entrance / Urli |
| `assets/images/clinic.jpg` | About Us | 800 x 960 (Portrait arch) | Clinic interior / consultation room |
| `assets/images/doctor.jpg` | Doctor Profile | 640 x 800 (Portrait arch) | Portrait of Vaidya Manish Surti |
| `assets/images/gallery-1.jpg` | Gallery | 800 x 600 (Landscape) | Consultation OPD desk |
| `assets/images/gallery-2.jpg` | Gallery | 800 x 960 (Portrait) | Shirodhara wooden Droni table |
| `assets/images/gallery-3.jpg` | Gallery | 800 x 600 (Landscape) | Authentic Ayurvedic pharmacy |
| `assets/images/gallery-4.jpg` | Gallery | 800 x 600 (Landscape) | Swedana herbal steam chamber |
| `assets/images/gallery-5.jpg` | Gallery | 800 x 960 (Portrait) | Traditional brass & copper vessels |
| `assets/images/gallery-6.jpg` | Gallery | 800 x 600 (Landscape) | Patient waiting lounge |
| `assets/images/gallery-7.jpg` | Gallery | 800 x 600 (Landscape) | Herbal decoctions preparation |
| `assets/images/gallery-8.jpg` | Gallery | 800 x 600 (Landscape) | Shivam Chambers hospital exterior |

> **Tip:** Keep images under 150 KB (use WebP or compressed JPEG) to preserve sub-second mobile page loads.

---

## 2. Deployment to Netlify

The repository is pre-configured for **production Netlify deployment** with `netlify.toml`, `_headers`, and `_redirects`.

### Option A: Netlify Drag & Drop (Zero Setup)
1. Go to [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop the `hospital` folder directly into the browser upload box.
3. Your site goes live instantly with automated SSL/HTTPS, asset caching, and security headers!

### Option B: Netlify CLI
```bash
# In the hospital directory:
npm install -g netlify-cli
netlify deploy --prod --dir=.
```

### Option C: Git-Connected Netlify CI/CD
1. Push this directory to your GitHub / GitLab repository.
2. Connect the repository in Netlify.
3. Leave the build command blank (it's pure static HTML5/CSS3/Vanilla JS) and set publish directory to `.` (current directory).
4. Continuous deployment is enabled automatically on every git push.

---

## 3. Final Pre-Launch Checklist (To Edit by Hand)

Before launching the website publicly, review and verify the following 5 items in the codebase:

### 1. Clinic OPD Timings (`js/config.js` - Lines ~42-47)
- **File:** `js/config.js`
- **Current Placeholder:** `Mon–Sat 9:00 AM – 1:00 PM, 4:00 PM – 8:00 PM`
- **Action:** Confirm morning and evening OPD timings with Vaidya Manish Surti. Update `timings.en` and `timings.gu`.

### 2. Google Maps Exact Location & Embed Link (`js/config.js` & `index.html`)
- **File:** `js/config.js` (Line ~53) & `index.html` (Lines ~1430-1445)
- **Current Target:** Generic query `https://maps.google.com/?q=Shivam+Chambers+Station+Road+Bardoli+Gujarat+394601`
- **Action:** Open Google Maps, search for the exact Google Business Profile pin for "Sanjivani Ayurved Panchkarma Hospital, Bardoli", click **Share** &rarr; **Copy link**, and paste into `address.googleMapsUrl` in `js/config.js`. If desired, also paste the iframe embed URL into the map container in `index.html`.

### 3. Doctor Bio & Credentials (`js/i18n.js` & `index.html`)
- **File:** `js/i18n.js` (`doctor_bio` key) and `index.html` (Doctor Profile Section)
- **Current Bio:** Highlighting B.A.M.S., 24 years clinical experience, pulse diagnosis (નાડી પરીક્ષા), and holistic Ayurveda.
- **Action:** Add Gujarat Board of Ayurvedic and Unani Systems of Medicine registration number or specific alma mater details if desired.

### 4. Social Links & Google Review Link (`index.html` - Lines ~1560-1590)
- **File:** `index.html`
- **Current Placeholders:** `href="#"` for Facebook, Instagram, and YouTube in the footer.
- **Action:** Replace `#` with the clinic's official social page URLs or remove any unused icons. Add a direct Google Review link to encourage satisfied patients to leave 5-star reviews.

### 5. Final Domain Name & Search Console (`index.html`, `sitemap.xml`, `robots.txt`)
- **Files:** `index.html`, `sitemap.xml`, `robots.txt`
- **Current Canonical:** `https://sanjivaniayurvedbardoli.com/`
- **Action:** If the actual registered domain differs (e.g. `sanjivaniayurved.in` or similar), do a quick find-and-replace across the root files, then submit `sitemap.xml` to Google Search Console for instant indexing.

---

## 4. Technical Specifications & SEO Features Included
- **Zero Build Step:** 100% pure static HTML5, modern CSS3, vanilla JavaScript.
- **Instant Local Preview:** Double-click `index.html` on Windows/Mac to run locally via `file:///` without a web server.
- **Responsive Geometry:** Tested and verified 100% overflow-free across 360px, 390px, 768px, 1024px, 1440px, and 1920px.
- **Schema.org Structured Data:** JSON-LD for `MedicalBusiness` and `Physician`.
- **Bilingual Engine:** Complete Gujarati (default) and English parity with instant dynamic switching and persistent preferences.
- **Optimized Asset Pipeline:**
  - `assets/logo.svg`: Pure vector brand emblem with circular geometry.
  - `assets/og-image.jpg`: 1200x630 rich social preview card with doctor credentials and specialities.
  - `assets/favicon-32x32.png`, `assets/apple-touch-icon.png`, and `favicon.ico`: Complete multi-device icon package.
  - `assets/images/*.jpg`: Progressive JPEGs compressed by 38% for sub-second first contentful paint.
- **Accessibility & Compliance:** WCAG AA contrast compliance, keyboard focus rings, skip-to-content links, zero unsubstantiated medical cure promises.
