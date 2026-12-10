export interface ServiceItem {
  title: string;
  description: string;
  icon: "pill" | "heart-pulse" | "stethoscope" | "shield-check" | "baby" | "clipboard-check";
}

export interface CategoryItem {
  title: string;
  description: string;
  examples: string[];
  icon: "tablets" | "bandage" | "heart" | "apple" | "baby" | "activity";
}

export interface PharmacyConfig {
  name: string;
  shortName: string;
  tagline: string;
  heroBadge: string;
  description: string;
  seoDescription: string;
  siteUrl: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappPrefill: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  cityStatePin: string;
  landmark: string;
  openingHours: {
    days: string;
    hours: string;
    closedOn: string;
  };
  owner: {
    name: string;
    role: string;
    photo: string;
    photoAlt: string;
    photoBadge: string;
  };
  shopPhoto: {
    src: string;
    alt: string;
    badge: string;
  };
  pharmacist: {
    name: string;
    qualification: string;
    registrationNo: string;
    council: string;
  };
  licensing: {
    holderName: string;
    form20No: string;
    form21No: string;
    validity: string;
    authorityNote: string;
    disclaimer: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    highlights: string[];
  };
  services: ServiceItem[];
  productCategories: CategoryItem[];
  mapEmbedUrl: string;
  mapDirectionsUrl: string;
}

export const pharmacy: PharmacyConfig = {
  name: "Your Pharmacy Name",
  shortName: "Your Shop Name",
  tagline: "Genuine Medicines & Trusted Care, Right in Your Neighbourhood",
  heroBadge: "Your City • Open for Walk-In & Phone Enquiries",
  description:
    "Looking for prescribed medicines or everyday healthcare essentials without the guesswork? Call or message our counter before you step out to confirm availability, or visit us directly for personal assistance from our qualified pharmacist.",
  seoDescription:
    "Your Pharmacy Name | Trusted neighbourhood medical store for genuine prescribed medicines, healthcare essentials, and personal care. Call, WhatsApp, or visit our store.",
  siteUrl: "https://yourpharmacyname.in",
  phoneDisplay: "+91 XXXXX XXXXX",
  phoneHref: "tel:+919876543210",
  whatsappNumber: "919876543210",
  whatsappPrefill:
    "Hello! I would like to check if a medicine/item is available at your store before visiting.",
  email: "yourname@yourpharmacy.in",
  addressLine1: "Your Shop No. & Building Name",
  addressLine2: "Your Street / Main Road, Near Your Landmark",
  cityStatePin: "Your City, Your State - 000000",
  landmark: "Near Your Local Landmark",
  openingHours: {
    days: "Monday - Saturday",
    hours: "8:30 AM - 10:00 PM",
    closedOn: "Sunday: 9:30 AM - 2:00 PM (Or Your Weekly Timing)",
  },
  owner: {
    name: "Your Name",
    role: "Proprietor & Store Lead",
    photo: "/images/pharmacist-owner.jpg",
    photoAlt: "Your photo at your pharmacy counter",
    photoBadge: "Your Photo Here",
  },
  shopPhoto: {
    src: "/images/shop-front.jpg",
    alt: "Your pharmacy storefront and medicine counter",
    badge: "Your Shop Photo",
  },
  pharmacist: {
    name: "Your Registered Pharmacist Name",
    qualification: "D.Pharma / B.Pharma",
    registrationNo: "YOUR-REG-NO-000000",
    council: "Your State Pharmacy Council",
  },
  licensing: {
    holderName: "Your Licence Holder Name",
    form20No: "YOUR-FORM-20-LICENCE-NO",
    form21No: "YOUR-FORM-21-LICENCE-NO",
    validity: "Valid Until: DD MMM YYYY",
    authorityNote: "Your State Food Safety & Drug Administration",
    disclaimer:
      "Licence and pharmacist details displayed here are supplied and approved by the store owner.",
  },
  about: {
    heading: "A Local Medical Store Families Can Rely On",
    paragraphs: [
      "When someone in the family is unwell, you want genuine medicines, clear answers, and a familiar counter you can trust. Our store is built around honest service, proper medicine storage, and personal attention to every customer who walks in or calls.",
      "Whether you need regular monthly prescriptions, first-aid supplies, or quick guidance on store availability before travelling, our registered pharmacist and counter team are just one phone call or WhatsApp message away.",
    ],
    highlights: [
      "100% genuine medicines sourced from authorised stockists",
      "Personal guidance at the counter from a qualified pharmacist",
      "Call or WhatsApp first to confirm availability before visiting",
      "Temperature-aware storage and neatly organised shelves",
    ],
  },
  services: [
    {
      title: "Prescription Dispensing",
      description:
        "Careful in-store dispensing of doctor-prescribed medicines under qualified pharmacist supervision.",
      icon: "pill",
    },
    {
      title: "Quick Availability Check",
      description:
        "Save time before stepping out. Call or WhatsApp our counter to confirm if your items are ready in-store.",
      icon: "clipboard-check",
    },
    {
      title: "In-Store Pharmacist Advice",
      description:
        "Clear, respectful explanations at the counter on dosage timings, storage, and everyday wellness.",
      icon: "stethoscope",
    },
    {
      title: "Everyday Health & First Aid",
      description:
        "Reliable stock of bandages, antiseptics, thermometers, ORS, and essential home care items.",
      icon: "heart-pulse",
    },
    {
      title: "Mother & Baby Care",
      description:
        "Trusted infant nutrition, diapers, gentle baby skincare, and maternity essentials stocked fresh.",
      icon: "baby",
    },
    {
      title: "Personal & Hygiene Essentials",
      description:
        "Dermatologist-recommended cleansers, oral care, sanitisers, and daily hygiene products.",
      icon: "shield-check",
    },
  ],
  productCategories: [
    {
      title: "Prescription & Chronic Care",
      description: "Doctor-prescribed medicines for daily and ongoing health needs, dispensed in-store.",
      examples: ["General Medicine", "BP & Cardiac Care", "Diabetes Care", "Respiratory"],
      icon: "tablets",
    },
    {
      title: "OTC & First Aid",
      description: "Everyday relief and home first-aid essentials for minor aches, cuts, and seasonal care.",
      examples: ["Bandages & Antiseptics", "Pain Relief", "Digestive Care", "Cold & Cough"],
      icon: "bandage",
    },
    {
      title: "Vitamins & Nutrition",
      description: "Daily supplements and nutritional support for energy, recovery, and immunity.",
      examples: ["Multivitamins", "Calcium & Vitamin D", "Protein & Energy", "Immunity Support"],
      icon: "apple",
    },
    {
      title: "Personal & Skin Care",
      description: "Gentle skincare, medicated washes, and everyday hygiene products for all ages.",
      examples: ["Medicated Cleansers", "Sunscreen & Moisturisers", "Oral Hygiene", "Hair Care"],
      icon: "heart",
    },
    {
      title: "Mother & Baby Care",
      description: "Carefully selected essentials for babies, toddlers, and expectant mothers.",
      examples: ["Infant Formula", "Baby Lotions & Diapers", "Feeding Essentials", "Maternity Care"],
      icon: "baby",
    },
    {
      title: "Home Health Devices",
      description: "Essential home monitoring tools and orthopaedic supports available at our counter.",
      examples: ["BP Monitors", "Glucometers & Strips", "Thermometers", "Knee & Wrist Supports"],
      icon: "activity",
    },
  ],
  mapEmbedUrl: "https://www.google.com/maps?q=India&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Your+Pharmacy+Name",
};
