export const BRAZMAID_INFO = {
  brand: "BrazMaid",
  prototypeCredit: "Prototype by Dixio for CMT Catering",
  phoneDisplay: "(656) 252-6625",
  phoneHref: "tel:6562526625",
  email: "brazmaidfl@gmail.com",
  emailHref: "mailto:brazmaidfl@gmail.com",
  instagramHandle: "@brazmaid",
  instagramUrl: "https://www.instagram.com/brazmaid/",
  established: "Serving Tampa Bay Since 2017",
  ratingValue: "5.0",
  reviewCount: "21",
  tampaBayAreas: [
    "Tampa",
    "Hillsborough County",
    "Pinellas County",
    "Pasco County",
  ],
  orlandoNote: "Orlando and surrounding service areas, subject to confirmation.",
} as const;

export const SERVICES = [
  {
    code: "01",
    title: "Residential Cleaning",
    description:
      "Professional home cleaning that helps maintain a fresh, beautiful, and comfortable living environment.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    icon: "Home",
  },
  {
    code: "02",
    title: "Condo Cleaning",
    description:
      "Carefully maintained condos with attention to the details that make your space feel welcoming.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    icon: "Building2",
  },
  {
    code: "03",
    title: "Deep Cleaning",
    description:
      "A detailed cleaning experience designed to give your home extra attention from top to bottom.",
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
    icon: "Sparkles",
  },
  {
    code: "04",
    title: "Recurring Cleaning",
    description:
      "Maintain a consistently fresh home with flexible weekly and biweekly cleaning plans.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    icon: "Repeat",
  },
  {
    code: "05",
    title: "Commercial Cleaning",
    description:
      "Professional cleaning for businesses, offices, and commercial environments.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    icon: "Briefcase",
  },
  {
    code: "06",
    title: "Common Areas & Clubhouses",
    description:
      "Keep shared spaces, clubhouses, and community environments clean and welcoming.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    icon: "Users",
  },
  {
    code: "07",
    title: "Pool Area Cleaning",
    description:
      "Cleaning services for poolside and shared outdoor environments.",
    image:
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80",
    icon: "Waves",
  },
] as const;

export const ESTIMATE_SERVICE_OPTIONS = [
  "Luxury Residential Cleaning",
  "House Cleaning",
  "Condo Cleaning",
  "Deep Cleaning",
  "Weekly Cleaning",
  "Biweekly Cleaning",
  "Commercial Cleaning",
  "Office Cleaning",
  "Common Area Cleaning",
  "Clubhouse Cleaning",
  "Pool Area Cleaning",
] as const;

export const WHY_BRAZMAID_ITEMS = [
  {
    number: "01",
    title: "Licensed & Insured",
    description:
      "Choose a cleaning service with licensed and insured business credentials.",
  },
  {
    number: "02",
    title: "Detail-Focused Approach",
    description:
      "Every space deserves attention, care, and thoughtful cleaning.",
  },
  {
    number: "03",
    title: "Flexible Service Options",
    description:
      "Choose residential, commercial, deep cleaning, or recurring services.",
  },
  {
    number: "04",
    title: "Local Experience",
    description:
      "Serving Tampa Bay since 2017, with service coverage extending to Orlando.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Tell Us About Your Space",
    description: "Choose your cleaning service and share your requirements.",
  },
  {
    step: "02",
    title: "Request Your Estimate",
    description: "Submit your details online or contact our team directly.",
  },
  {
    step: "03",
    title: "Schedule Your Cleaning",
    description:
      "Discuss your preferred appointment and enjoy a professionally maintained space.",
  },
];

export const GALLERY_ITEMS = [
  {
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    alt: "Luxury living room with neutral seating and natural light",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80",
    alt: "Spotless kitchen with clean counters and cabinetry",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80",
    alt: "Refined bathroom with bright stone surfaces",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
    alt: "Modern office space maintained for daily work",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=900&q=80",
    alt: "Resort-style swimming pool and poolside deck",
    span: "",
  },
];