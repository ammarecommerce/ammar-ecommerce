
import {
  GraduationCap,
  Building2,
  Globe,
  FileText,
  ClipboardCheck,
  Landmark,
  CreditCard,
  ShoppingCart,
  Store,
} from "lucide-react";

import {
  InstagramIcon,
  TiktokIcon,
  YoutubeIcon,
} from "../components/SocialIcons";

/* BUSINESS INFORMATION */

export const BUSINESS_INFO = {
  name: "Ammar E-Commerce",
  founder: "Muhammad Ammar Hassan",
  founderTitle: "Founder & CEO",
  website: "https://www.ammarecommerce.com",
  email: "business@ammarecommerce.com",
  phone: "+92 334 0607521",
  whatsapp: "923340607521",
  location: "Pakistan",
  serviceArea: "Serving Clients Worldwide",
};

/* NAVIGATION ITEMS */

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "llc", label: "LLC Packages" },
  { id: "ltd", label: "LTD Packages" },
  { id: "contact", label: "Contact" },
];

/* SERVICE CATEGORIES */

export const SERVICE_CATEGORIES = [
  {
    id: "company-formation",
    title: "Company Formation",
    description:
      "Establish your international business with professional company formation assistance.",
  },
  {
    id: "amazon-services",
    title: "Amazon Services",
    description:
      "Launch, manage and grow your Amazon business with practical training and professional support.",
  },
  {
    id: "tax-compliance",
    title: "Tax & Compliance",
    description:
      "Manage your business filing requirements with professional tax and compliance assistance.",
  },
  {
    id: "digital-services",
    title: "Website Development",
    description:
      "Build a professional online presence with modern and responsive website solutions.",
  },
  {
    id: "business-banking",
    title: "Business Banking",
    description:
      "Get guidance with international business banking and payment platform applications.",
  },
];

/* ALL SERVICES */

export const SERVICES = [
  {
    icon: GraduationCap,
    title: "Amazon Seller Course",
    desc: "Practical Amazon FBA Wholesale training covering product research, sourcing, account management and virtual assistant skills.",
    pageKey: "amazon-course",
    category: "amazon-services",
  },
  {
    icon: Building2,
    title: "LLC Formation (USA)",
    desc: "Professional US LLC formation assistance, including company registration, EIN application and essential business setup services.",
    pageKey: "llc",
    category: "company-formation",
  },
  {
    icon: Globe,
    title: "LTD Formation (UK)",
    desc: "Register your UK Limited company with Companies House, including registered office services and company documentation.",
    pageKey: "ltd",
    category: "company-formation",
  },
  {
    icon: FileText,
    title: "Website Designing",
    desc: "Professional, responsive and conversion-focused websites designed around your brand and business requirements.",
    pageKey: "website-design",
    category: "digital-services",
  },
  {
    icon: ClipboardCheck,
    title: "ITIN Filing",
    desc: "Professional assistance with ITIN eligibility, IRS Form W-7 preparation, documentation review and application guidance.",
    pageKey: "itin",
    category: "tax-compliance",
  },
  {
    icon: Landmark,
    title: "Tax Return Filing",
    desc: "Federal and state tax filing assistance for LLC owners, including applicable annual returns and sales tax reporting.",
    pageKey: "tax-filing",
    category: "tax-compliance",
  },
  {
    icon: CreditCard,
    title: "Business Bank Account Setup",
    desc: "Personalized assistance with international business bank accounts and payment platforms based on your business structure and eligibility.",
    pageKey: "bank-setup",
    category: "business-banking",
  },
  {
    icon: ShoppingCart,
    title: "Amazon Account Creation",
    desc: "Guided Amazon seller account registration, documentation preparation and verification assistance.",
    pageKey: "store-creation",
    category: "amazon-services",
  },
  {
    icon: Store,
    title: "Amazon Store Handling",
    desc: "Professional Amazon store management covering product research, sourcing, listings, inventory and account health monitoring.",
    pageKey: "store-handling",
    category: "amazon-services",
  },
];

/* USA LLC FORMATION PLANS */

export const LLC_PLANS = [
  {
    name: "Starter",

    tagline:
      "Everything you need to establish your US LLC",

    price: "$149",

    priceNote: "+ state filing fee",

    features: [
      "LLC Formation and Articles of Organization",
      "EIN Application Assistance",
      "Registered Agent Service - 1 Year",
      "Business Bank Account Setup Assistance",
      "BOI Reporting Guidance, if applicable",
      "Lifetime Customer Support",
    ],
  },
  {
    name: "Growth",

    tagline:
      "Establish your company and prepare to start selling",

    price: "$299",

    priceNote: "+ state filing fee",

    highlighted: true,

    features: [
      "Everything in Starter",
      "Unique Business Address",
      "Amazon Seller Account Setup Assistance",
      "ITIN Application Assistance, subject to eligibility",
    ],
  },
  {
    name: "Complete Business Suite",

    tagline:
      "Complete business setup and ongoing compliance assistance",

    price: "$399",

    priceNote: "+ state filing fee",

    features: [
      "Everything in Growth",
      "Seller Permit or Resale Certificate Assistance",
      "State Tax Registration, if applicable",
      "First-Year Federal Tax Return Filing",
      "Annual Compliance Reminders",
      "Discounted Website Design Add-on",
      "Dedicated Account Manager",
    ],
  },
];

/* STATE-SPECIFIC LLC PACKAGE FEATURES */

const completeLLCFeatures = [
  "Registered Agent Service - 1 Year",
  "Business Address - 1 Year",
  "LLC Formation and Articles of Organization",
  "EIN Application Assistance",
  "Resale Certificate Assistance, if applicable",
  "Business Bank Account Setup Assistance",
  "Lifetime Customer Support",
  "BOI Reporting Guidance, if applicable",
  "Amazon Seller Account Setup Assistance, if needed",
];

/* STATE-SPECIFIC LLC PACKAGES */

export const LLC_PACKAGES = [
  {
    name: "Texas Complete Package",

    state: "Texas",

    stateCode: "TX",

    tagline:
      "Complete Texas LLC formation and business setup",

    price: "$699",

    priceNote: "Complete Package",

    features: [...completeLLCFeatures],
  },
  {
    name: "Florida Complete Package",

    state: "Florida",

    stateCode: "FL",

    tagline:
      "Complete Florida LLC formation and business setup",

    price: "$499",

    priceNote: "Complete Package",

    features: [...completeLLCFeatures],
  },
  {
    name: "Wyoming Complete Package",

    state: "Wyoming",

    stateCode: "WY",

    tagline:
      "Complete Wyoming LLC formation and business setup",

    price: "$399",

    priceNote: "Complete Package",

    features: [...completeLLCFeatures],
  },
];

/* UK LTD FORMATION PACKAGES */

export const LTD_PACKAGES = [
  {
    name: "Starter",

    tagline:
      "Establish your UK Limited company",

    price: "£149",

    priceNote: "+ Companies House fee",

    features: [
      "Companies House Registration Assistance",
      "Registered Office Address - 1 Year",
      "Certificate of Incorporation",
      "Director Identity Verification Assistance",
      "Memorandum & Articles of Association",
      "Digital Company Documents",
    ],
  },
  {
    name: "Growth",

    tagline:
      "Prepare your UK company for business operations",

    price: "£249",

    priceNote: "+ Companies House fee",

    highlighted: true,

    features: [
      "Everything in Starter",
      "UK Business Bank Account Guidance",
      "VAT Registration Assistance, if required",
      "Amazon UK and EU Seller Account Guidance",
      "Priority Support During Setup",
    ],
  },
  {
    name: "Complete Business Suite",

    tagline:
      "Company formation and ongoing compliance support",

    price: "£349",

    priceNote: "+ Companies House fee",

    features: [
      "Everything in Growth",
      "First-Year Confirmation Statement Filing",
      "Annual Compliance Reminders",
      "Discounted Website Design Add-on",
      "Dedicated Account Manager",
    ],
  },
];

/* US STATE COMPARISON */

export const STATES = [
  {
    state: "Wyoming",

    stateCode: "WY",

    fee: "$100",

    filingFee: 100,

    annual: "$60/year minimum license tax",

    privacy: "Limited public ownership disclosure",

    bestFor:
      "Entrepreneurs seeking relatively low state costs and limited public ownership disclosure",

    speed:
      "Fast online filing when eligible, mail processing varies",
  },
  {
    state: "Delaware",

    stateCode: "DE",

    fee: "$110",

    filingFee: 110,

    annual: "$400/year annual LLC tax",

    privacy: "Limited public ownership disclosure",

    bestFor:
      "Businesses seeking Delaware's established business law framework",

    speed:
      "Standard processing varies, expedited options available",
  },
  {
    state: "New Mexico",

    stateCode: "NM",

    fee: "$50",

    filingFee: 50,

    annual: "No routine LLC annual report fee",

    privacy: "Limited public ownership disclosure",

    bestFor:
      "Entrepreneurs seeking low formation and ongoing state filing costs",

    speed:
      "Online processing time varies",
  },
  {
    state: "Florida",

    stateCode: "FL",

    fee: "$125",

    filingFee: 125,

    annual: "$138.75/year annual report",

    privacy: "Public management information",

    bestFor:
      "Businesses operating or establishing a presence in Florida",

    speed:
      "Processing depends on the state's current workload",
  },
  {
    state: "Texas",

    stateCode: "TX",

    fee: "$300",

    filingFee: 300,

    annual:
      "Franchise tax and information reporting requirements vary",

    privacy: "Public management information",

    bestFor:
      "Businesses operating or establishing a presence in Texas",

    speed:
      "Standard processing varies",
  },
];

/* PRICING AND COMPLIANCE NOTICES */

export const PRICING_NOTICES = {
  stateFees:
    "Government filing fees are subject to change. Final costs will be confirmed before filing.",

  additionalFees:
    "Government fees, payment processing fees, expedited filing charges and optional services may apply.",

  renewals:
    "Registered agent services, business addresses and other recurring services may require annual renewal.",

  completePackages:
    "Please confirm the final package inclusions, government fees and renewal costs before placing an order.",

  processing:
    "Processing times are estimates and depend on government agencies, document requirements and third-party service providers.",

  approvals:
    "All bank account, marketplace, payment platform and government applications are subject to eligibility, verification and approval by the relevant provider or authority.",

  tax:
    "Tax and compliance requirements vary depending on your business structure, activities and jurisdiction.",

  boi:
    "Under current FinCEN regulations, companies formed in the United States are exempt from BOI reporting. Other entities may have separate reporting obligations.",

  texas:
    "Entities qualifying for the Texas no-tax-due threshold generally do not need to file a No Tax Due Report. Applicable Public Information Reports or Ownership Information Reports may still be required.",
};

/* CLIENT TESTIMONIALS */

/* Original client reviews supplied for the website.
   Confirm accuracy and permission before publishing. */

export const TESTIMONIALS = [
  {
    name: "Junaid Amjad",

    role: "Amazon FBA Seller, Lahore",

    quote:
      "I formed my LLC in Texas and received excellent service. Highly recommended!",
  },
  {
    name: "Tayyaba Zahoor",

    role: "Private Label Seller, Lahore",

    quote:
      "Very happy with my website design. Professional, modern, and exactly what I needed.",
  },
  {
    name: "Moshin",

    role: "Amazon Seller, Islamabad",

    quote:
      "Got my UK LTD registered smoothly. The whole process was quick and professional.",
  },
];

/* CLIENT SUCCESS STORIES */

/* Original case studies supplied for the website.
   Confirm actual project outcomes before publishing. */

export const CASE_STUDIES = [
  {
    title: "From idea to registered business",

    before:
      "No US company, no EIN, unsure which state to choose",

    after:
      "Wyoming LLC formed, EIN issued, bank account opened within weeks",
  },
  {
    title: "From registered LLC to active seller",

    before:
      "LLC formed but no Amazon account or ITIN",

    after:
      "ITIN approved, Amazon seller account verified, first listings live",
  },
  {
    title: "From solo seller to managed store",

    before:
      "Store running but no time for listings, PPC or customer service",

    after:
      "Full store handling in place, consistent restocks and ad management",
  },
];

/* FREQUENTLY ASKED QUESTIONS */

export const FAQS = [
  {
    q: "How long does US LLC formation take?",

    a: "LLC formation processing times vary depending on the selected state and filing method. State registration may be completed quickly in some cases, while EIN issuance, banking applications and other business setup requirements can take additional time. Our team will provide an estimated timeline based on your selected services.",
  },
  {
    q: "Can I register a US LLC from Pakistan?",

    a: "Yes. Non-US residents can generally register a US LLC remotely. Our team assists with company formation, registered agent arrangements, EIN applications and related business setup requirements.",
  },
  {
    q: "Which state should I choose for my LLC?",

    a: "The right state depends on your business activities, operating location, formation costs, ongoing compliance obligations and business goals. Our team can help you compare available options before making a decision.",
  },
  {
    q: "Do I need an SSN to register a US LLC?",

    a: "Non-US residents generally do not need a Social Security Number to form a US LLC. EIN applications and other services may have separate documentation and eligibility requirements.",
  },
  {
    q: "Can I sell on Amazon without a US Social Security Number?",

    a: "Some international sellers can register on Amazon without a US Social Security Number, depending on their business structure, supported country, tax information and marketplace verification requirements. Our team can guide you through the applicable registration process.",
  },
  {
    q: "Do you provide business bank account assistance?",

    a: "Yes. We assist clients with business bank account and payment platform applications based on their business structure and eligibility. Final approval depends on the relevant financial institution or service provider.",
  },
  {
    q: "Do you provide tax filing services after company formation?",

    a: "Yes. We offer assistance with applicable US federal tax returns, state tax filings and ongoing business compliance. Filing requirements depend on your company structure, business activities and jurisdiction.",
  },
  {
    q: "Does every LLC owner need an ITIN?",

    a: "No. An ITIN is intended for individuals who have a US federal tax purpose and are not eligible for a Social Security Number. Our team can assist with reviewing your circumstances and applicable application requirements.",
  },
  {
    q: "Are there any annual company renewal costs?",

    a: "Annual costs depend on your company jurisdiction and selected services. They may include state fees, registered agent renewals, business address renewals, tax filings and other applicable compliance requirements.",
  },
  {
    q: "What is the difference between a US LLC and a UK LTD?",

    a: "A US LLC is a business entity formed under the laws of a US state, while a UK LTD is a private limited company registered with Companies House. They have different taxation, reporting and ongoing compliance requirements.",
  },
  {
    q: "Are government and state fees included in the packages?",

    a: "Package inclusions depend on the selected service. Government fees are listed separately where applicable, and our team will confirm the final formation cost and any additional charges before filing.",
  },
  {
    q: "How can I get started with Ammar E-Commerce?",

    a: "Select your required service and contact our team through WhatsApp or the website contact page. We will review your requirements, explain the available options and guide you through the next steps.",
  },
];

/* SOCIAL MEDIA LINKS */

export const SOCIAL_LINKS = [
  {
    icon: InstagramIcon,

    label: "Instagram",

    href: "https://www.instagram.com/ammarecommerce/",
  },
  {
    icon: TiktokIcon,

    label: "TikTok",

    href: "https://www.tiktok.com/@ammarecommerce",
  },
  {
    icon: YoutubeIcon,

    label: "YouTube",

    href: "https://www.youtube.com/@ammarecommerce",
  },
];
