export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudySection {
  number: string;
  title: string;
  leadIn: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    label: string;
    text: string;
  };
}

export interface CaseStudyImage {
  src: string;
  caption: string;
  group?: string;
}

export interface CaseStudy {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  category: string;
  year: string;
  role: string;
  timeline: string;
  team: string;
  tools: string[];
  accent: string;
  externalDirectUrl?: string;
  drivePdfUrl?: string;
  drivePreviewUrl?: string;
  passwordProtectedHtml?: {
    password: string;
    pages: { label: string; path: string }[];
  };
  interactivePrototype?: "onboarding" | "disha";
  metrics: CaseStudyMetric[];
  overview: string;
  sections: CaseStudySection[];
  images: CaseStudyImage[];
}

export const PORTFOLIO_PROFILE = {
  name: "Rajatkumar Shahare",
  role: "Experience Designer & Researcher",
  location: "Bengaluru, India",
  availability: "Open to full-time roles",
  headline: "Product & visual designer with 3+ years of experience.",
  summary:
    "Designer and researcher with 3+ years of experience in product and visual design, currently pursuing a Master's at Srishti Manipal Institute of Design.",
  email: "rajatkumarshahare78@gmail.com",
  resumeUrl: "/resume.pdf",
  linkedin: "https://www.linkedin.com/in/rajatshahare/",
  behance: "https://www.behance.net/Rajatkumars",
  gridskip: "https://gridskip.vercel.app/",
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "curelink-website-redesign",
    index: "01",
    title: "Curelink Website Redesign",
    shortTitle: "Curelink",
    shortDescription:
      "Built Curelink's first public website to explain five careplans, support field sales on tablets, and bring in ₹80,000 in first-month leads.",
    category: "Website Design",
    year: "2025",
    role: "Lead Designer",
    timeline: "2 months",
    team: "2 Designers, 1 Product Manager",
    tools: ["Figma", "Framer", "Illustrator", "Photoshop"],
    accent: "#E05A2B",
    passwordProtectedHtml: {
      password: "curelink2025",
      pages: [
        { label: "Home", path: "/curelink-live/index.html" },
        { label: "For Doctors", path: "/curelink-live/for-doctors.html" },
        { label: "PCOS / PCOD", path: "/curelink-live/pcos.html" },
        { label: "Pregnancy", path: "/curelink-live/pregnancy.html" },
        { label: "Preconception", path: "/curelink-live/preconception.html" },
        { label: "Postpartum", path: "/curelink-live/postpartum.html" },
        { label: "Weight Loss", path: "/curelink-live/weight-loss.html" },
      ],
    },
    metrics: [
      { label: "First-Month Revenue", value: "₹80,000" },
      { label: "Careplans Covered", value: "5 Verticals" },
      { label: "Sales Enablement", value: "Tablet-First" },
    ],
    overview:
      "Curelink works with doctors on a profit-sharing model to run lifestyle careplans for patients, covering preconception, pregnancy, postpartum, weight management, and PCOS/PCOD. When a doctor prescribes a plan, Curelink's dietitians onboard the patient and stay in touch daily over WhatsApp. Before this project, none of that was visible online.",
    sections: [
      {
        number: "01",
        title: "Why we needed a website",
        leadIn:
          "Patients only heard about Curelink through doctor referrals, and our sales team was stuck carrying printed brochures that went outdated every month.",
        paragraphs: [
          "Every time a careplan changed, we had to redesign brochures, send them to print, and ship them to sales teams across cities. Meanwhile, doctors who wanted to know how the profit-sharing model worked or how to prescribe through our app had nowhere to look.",
        ],
        bullets: [
          "Zero public information online for patients or doctors to verify Curelink.",
          "Doctors struggled to understand what each careplan included and how referrals worked.",
          "Sales reps lost time waiting for updated print collaterals.",
        ],
      },
      {
        number: "02",
        title: "Talking to dietitians and inside sales",
        leadIn:
          "Before sketching pages, I spoke with Riya (Lead Dietitian) and Arpit (Inside Sales Manager) to find out what actually convinces patients to sign up and renew.",
        paragraphs: [
          "Riya pointed out that patients trust a program more when they can see the real dietitian team, partner doctors, and practical nutrition content like recipes and care tips. Arpit shared that pregnancy leads respond to having one organized plan for the entire journey, while PCOS and weight-loss leads want clarity on personalisation and doctor-approved services like yoga.",
        ],
        callout: {
          label: "What changed our direction",
          text: "The website couldn't just be a marketing page. It had to work as a live pitch deck that sales reps could open on a tablet right inside a clinic.",
        },
      },
      {
        number: "03",
        title: "Structuring the site around real questions",
        leadIn:
          "We split the architecture into dedicated pages for each careplan plus a separate 'For Doctors' flow.",
        paragraphs: [
          "Instead of hiding everything under one generic services page, each condition got its own breakdown, FAQs, patient stories, and a direct contact form. We also built the live HTML pages so field reps could carry tablets instead of paper brochures.",
        ],
      },
      {
        number: "04",
        title: "What happened after launch",
        leadIn:
          "Within the first month, direct website leads brought in ₹80,000 in revenue.",
        paragraphs: [
          "Field sales reps switched to tablets, which cut out printing and shipping delays completely. Whenever a careplan changed, we updated the site once and every team had the latest version immediately.",
        ],
      },
    ],
    images: [
      { src: "/images/curelink/final/Home page.png", caption: "Final Website — Home Page", group: "Final Website" },
      { src: "/images/curelink/final/for Doctors.png", caption: "Final Website — For Doctors", group: "Final Website" },
      { src: "/images/curelink/final/Pcos.png", caption: "Final Website — PCOS / PCOD", group: "Final Website" },
      { src: "/images/curelink/final/Pregnancy careplan.png", caption: "Final Website — Pregnancy", group: "Final Website" },
      { src: "/images/curelink/final/Preconception.png", caption: "Final Website — Preconception", group: "Final Website" },
      { src: "/images/curelink/final/Postpartum.png", caption: "Final Website — Postpartum", group: "Final Website" },
      { src: "/images/curelink/final/About us.png", caption: "Final Website — About Us", group: "Final Website" },
    ],
  },
  {
    slug: "patient-onboarding-form",
    index: "02",
    title: "Patient Onboarding Form",
    shortTitle: "Onboarding",
    shortDescription:
      "Moved basic patient intake out of live onboarding calls into a quick mobile form, giving dietitians more time for actual care.",
    category: "Product Design · CRM",
    year: "2025",
    role: "Lead Designer",
    timeline: "1 week",
    team: "1 Designer, 2 Product Managers",
    tools: ["Figma", "Illustrator", "Photoshop"],
    accent: "#7c3aed",
    interactivePrototype: "onboarding",
    metrics: [
      { label: "Sprint Time", value: "1 Week" },
      { label: "Flow Length", value: "11 Screens" },
      { label: "Languages", value: "EN + HI" },
    ],
    overview:
      "Curelink's dietitians were spending too much of their first consultation call asking routine questions while typing into Aceso, our internal CRM. We designed an 11-screen bilingual (English + Hindi) pre-consultation flow for the Pregnancy Careplan so patients book their slot and share their lifestyle, cooking, and medical history beforehand.",
    sections: [
      {
        number: "01",
        title: "Why onboarding calls felt rushed",
        leadIn:
          "Too many things were happening in a single first call, and dietitians had no patient context beforehand.",
        paragraphs: [
          "Because dietitians started the call with a blank screen in Aceso, they had to rush through basic data entry while trying to listen to the patient's health concerns. That left less time to build trust or give thoughtful dietary advice.",
        ],
      },
      {
        number: "02",
        title: "Sitting with 5 dietitians",
        leadIn:
          "I spoke with 5 dietitians to watch how they actually filled out Aceso during live calls.",
        paragraphs: [
          "Seeing their screen in real time made it obvious which fields were purely factual (DOB, height, weight, EDD, schedule, water/sleep habits, cooking preferences, pregnancy history) and didn't need a live conversation to collect.",
        ],
        callout: {
          label: "The shift",
          text: "Less time typing basic profile fields on the call means more time talking about food habits, health goals, and building rapport.",
        },
      },
      {
        number: "03",
        title: "Designing the 11-screen pre-consult flow",
        leadIn:
          "I broke the intake into 10 bite-sized steps with a clear purple progress bar, slot booking, and a Hindi mirror.",
        paragraphs: [
          "Patients start from their doctor's welcome screen, enter basic pregnancy metrics, pick an available consultation slot, meet their assigned dietitian (e.g., Michelle Christopher), and complete short lifestyle, cooking, and prenatal yoga readiness cards before hitting Submit.",
        ],
      },
    ],
    images: [],
  },
  {
    slug: "disha-ai-mvp",
    index: "03",
    title: "Disha AI (MVP)",
    shortTitle: "Disha AI",
    shortDescription:
      "A 1-week mobile MVP for Curelink's AI health coach—covering daily meal advice, photo/audio check-ins, and investor pitch flows.",
    category: "AI Product · Mobile MVP",
    year: "2025",
    role: "Lead Designer",
    timeline: "1 week",
    team: "1 Designer, 1 Product Manager",
    tools: ["Figma", "Illustrator", "Photoshop"],
    accent: "#119944",
    metrics: [
      { label: "Delivery", value: "1 Week" },
      { label: "Core Modes", value: "Call + Chat" },
      { label: "Built For", value: "Investor Pitch" },
    ],
    overview:
      "We wanted to see how AI could fit into Curelink's dietitian-led care. Disha was designed in a 1-week sprint as an AI health coach that suggests meals, guides exercise, tracks calories, and checks in through familiar chat and voice calls.",
    sections: [
      {
        number: "01",
        title: "Keeping the MVP focused",
        leadIn:
          "With only one week before investor conversations, the biggest risk was trying to design too many features at once.",
        paragraphs: [
          "Instead of building complex calorie dashboards or charts, I kept the MVP focused on Disha's core loop: a warm welcome call to understand goals, followed by a simple WhatsApp-like chat where users can ask questions, send a photo of their plate, or drop a voice note.",
        ],
      },
      {
        number: "02",
        title: "Tone and visual trust",
        leadIn:
          "Health coaching only works if people feel comfortable being honest about skipping lunch or grabbing chai.",
        paragraphs: [
          "The copy and UI stay conversational and non-judgmental—paired with an explicit privacy note ('All conversations with Disha are private and judgment-free') and clear 'What happens next?' cards on the home screen.",
        ],
        callout: {
          label: "Design rule",
          text: "If users already know how to message a dietitian on WhatsApp, Disha shouldn't force them to learn a new interface.",
        },
      },
      {
        number: "03",
        title: "Every state covered",
        leadIn:
          "Alongside the main chat, I designed the supporting states needed for a real product demo.",
        paragraphs: [
          "This included streaming answer generation, meal photo replies, audio attachments, profile editing, support links, and recommended/forced app update prompts.",
        ],
      },
    ],
    images: [
      { src: "/images/disha/onboarding/Splash.png", caption: "Splash Screen", group: "Onboarding & Auth" },
      { src: "/images/disha/onboarding/Sign Up.png", caption: "Phone Login — Active", group: "Onboarding & Auth" },
      { src: "/images/disha/onboarding/OTP V2.png", caption: "OTP Verification", group: "Onboarding & Auth" },
      { src: "/images/disha/onboarding/Onboarding form - default-1.png", caption: "Disha Onboarding Form", group: "Onboarding & Auth" },
      { src: "/images/disha/messaging/Home.png", caption: "Welcome & Start Call", group: "Core Coaching Screens" },
      { src: "/images/disha/messaging/Home - question send.png", caption: "Coaching Chat", group: "Core Coaching Screens" },
      { src: "/images/disha/messaging/Home - photo sent attachment.png", caption: "Meal Photo Reply", group: "Core Coaching Screens" },
      { src: "/images/disha/messaging/Home - audio sent attachment.png", caption: "Audio Attachment", group: "Core Coaching Screens" },
      { src: "/images/disha/messaging/Profile.png", caption: "Disha Profile & Support", group: "Supporting States" },
      { src: "/images/disha/profile/Profile - edit.png", caption: "Edit Profile", group: "Supporting States" },
      { src: "/images/disha/updates/Recommended Update.png", caption: "Recommended Update", group: "Supporting States" },
      { src: "/images/disha/updates/Forced Update.png", caption: "Forced Update", group: "Supporting States" },
    ],
  },
  {
    slug: "gridskip",
    index: "04",
    title: "GridSkip",
    shortTitle: "GridSkip",
    shortDescription:
      "An open-hardware 433 MHz LoRa off-grid text communicator and 3D emulator built around right-to-repair principles.",
    category: "Open Hardware · Web",
    year: "2025",
    role: "Creator & Designer",
    timeline: "Live Project",
    team: "Solo",
    tools: ["ESP32", "LoRa SX1278", "Three.js", "CAD"],
    accent: "#2563EB",
    externalDirectUrl: "https://gridskip.vercel.app/",
    metrics: [],
    overview: "",
    sections: [],
    images: [],
  },
  {
    slug: "language-norms-bengaluru-healthcare",
    index: "05",
    title: "Language Norms in Bengaluru Healthcare",
    shortTitle: "FishBowl Research",
    shortDescription:
      "A qualitative field study by Team FishBowl examining how language barriers affect trust, case histories, and care in Bengaluru clinics.",
    category: "Design Research",
    year: "2025",
    role: "Design Researcher (Team FishBowl)",
    timeline: "Srishti Manipal",
    team: "Rajatkumar Shahare, Aastha Lathia, Pooja Kamath",
    tools: ["Semi-Structured Interviews", "Thematic Coding", "PESTEL", "Field Notes"],
    accent: "#C84B31",
    drivePdfUrl:
      "https://drive.google.com/file/d/1BRy-vXmGU7z0W5rvoyw3j-dCLSwl7G9g/view?usp=sharing",
    drivePreviewUrl:
      "https://drive.google.com/file/d/1BRy-vXmGU7z0W5rvoyw3j-dCLSwl7G9g/preview",
    metrics: [
      { label: "Interviews", value: "10+ Participants" },
      { label: "Report Length", value: "58 Pages" },
      { label: "Location", value: "Bengaluru" },
    ],
    overview:
      "In a city like Bengaluru, people move between Kannada, Hindi, English, Tamil, Telugu, and Malayalam every day. As Team FishBowl at Srishti Manipal Institute of Design, we wanted to understand what happens when those language gaps show up inside clinics, hospitals, and pharmacies—where a misunderstanding isn't just awkward, it affects someone's health and dignity.",
    sections: [
      {
        number: "01",
        title: "How we narrowed down to healthcare",
        leadIn:
          "We started by mapping everyday language friction across Bengaluru—commuting, banking, house hunting, and public services.",
        paragraphs: [
          "Healthcare stood out immediately because of the stakes involved. Taking a case history, explaining dosage, or reassuring an anxious patient all depend on clear communication. We shifted from a narrow case-study assumption to a broader qualitative inquiry looking at both sides: patients and healthcare providers.",
        ],
      },
      {
        number: "02",
        title: "Fieldwork across clinics and hospitals",
        leadIn:
          "We conducted semi-structured interviews with nurses, duty doctors, a gynaecologist, a dentist, and migrant patients.",
        paragraphs: [
          "Rather than relying on surveys, we sat with practitioners and patients to hear real stories. When audio recording wasn't possible, detailed reflexive field notes became essential. Each interview helped us refine our follow-up questions for the next.",
        ],
      },
      {
        number: "03",
        title: "What emerged from thematic coding",
        leadIn:
          "Language turned out to be the first tile in a domino effect across the entire clinical visit.",
        paragraphs: [
          "Providers told us patients open up faster and trust the diagnosis more when spoken to in their mother tongue. When no shared language exists, female patients often have to rely on husbands or colleagues to translate sensitive gynaecological instructions. Meanwhile, many doctors and nurses actually want structured regional-language training, even though hospital support is inconsistent.",
        ],
        callout: {
          label: "Key finding",
          text: "Language is the first tile of the domino. When it falls, case history accuracy, medication adherence, and emotional reassurance all take a hit.",
        },
      },
      {
        number: "04",
        title: "Recommendations & full report",
        leadIn:
          "Expanding multilingual clinical training and bilingual prescription explanations can close this gap without slowing down care.",
        paragraphs: [
          "Doctors we spoke with suggested keeping written prescriptions standardized in English while explaining them verbally in Kannada or the patient's preferred language. You can read the complete 58-page study—including full interview transcripts, thematic codes, and citations—in the PDF reader below.",
        ],
      },
    ],
    images: [],
  },
];
