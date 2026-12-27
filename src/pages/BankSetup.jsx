
import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  CreditCard,
  ShieldCheck,
  Globe,
  MessageCircle,
  FileText,
  AlertTriangle,
  User,
  HelpCircle,
} from "lucide-react";

import FadeIn from "../components/FadeIn";
import FAQItem from "../components/FAQItem";

// WhatsApp contact links

const createWhatsAppLink = (message) =>
  `https://wa.me/923340607521?text=${encodeURIComponent(message)}`;

const LINKS = {
  consultation: createWhatsAppLink(
    "Hi, I need assistance with Business Bank Account Setup. Please share the available options and requirements."
  ),

  verification: createWhatsAppLink(
    "Hi, my business bank account or payment gateway application is facing verification issues. Please guide me."
  ),

  mercuryEligibility:
    "https://support.mercury.com/hc/en-us/articles/28771710754580-Prohibited-countries",

  stripeEligibility:
    "https://stripe.com/global",

  wiseEligibility:
    "https://wise.com/help/articles/2769792/how-can-i-verify-my-business",

  airwallexEligibility:
    "https://help.airwallex.com/hc/en-gb/articles/4408591334937-Eligible-Countries-and-Territories",
};

// Supported service providers

const PLATFORMS = [
  {
    id: "wise",
    name: "Wise Business",
    initials: "W",
    category: "payments",
    type: "International Business Payments",
    description:
      "Business account application assistance for eligible international payments and currency management.",
    background: "#E5F8DC",
    color: "#214D25",
  },
  {
    id: "payoneer",
    name: "Payoneer Business",
    initials: "P",
    category: "payments",
    type: "Marketplace & Business Payments",
    description:
      "Application guidance for international receiving accounts, marketplace payouts and business payments.",
    background: "#FFF0E5",
    color: "#C2410C",
  },
  {
    id: "stripe",
    name: "Stripe",
    initials: "S",
    category: "gateway",
    type: "Online Payment Gateway",
    description:
      "Payment gateway setup guidance for eligible e-commerce stores, websites and online businesses.",
    background: "#EEEAFF",
    color: "#635BFF",
  },
  {
    id: "airwallex",
    name: "Airwallex",
    initials: "A",
    category: "payments",
    type: "Global Business Payments",
    description:
      "Business payment account application assistance for eligible international companies.",
    background: "#FFF1E9",
    color: "#D65325",
  },
  {
    id: "relay",
    name: "Relay Financial",
    initials: "R",
    category: "banking",
    type: "US Business Banking Platform",
    description:
      "Business banking application guidance for eligible US companies and their owners.",
    background: "#E8F4F1",
    color: "#136B50",
  },
  {
    id: "mercury",
    name: "Mercury",
    initials: "M",
    category: "banking",
    type: "US Business Banking Platform",
    description:
      "Application guidance for eligible US companies, subject to founder residence and business activity restrictions.",
    background: "#EBEDF9",
    color: "#36417A",
    restricted: true,
  },
  {
    id: "sunrate",
    name: "SUNRATE",
    initials: "S",
    category: "payments",
    type: "International Business Payments",
    description:
      "Application assistance for eligible businesses requiring cross-border payment solutions.",
    background: "#E6F1FF",
    color: "#245DA3",
  },
  {
    id: "us-bank",
    name: "Other US Banks",
    initials: "US",
    category: "banking",
    type: "Traditional Business Banking",
    description:
      "Consultation on suitable business banking options based on your company structure and eligibility.",
    background: "#E7ECF2",
    color: "#1F3A5C",
  },
];

// Platform filters

const PLATFORM_FILTERS = [
  {
    id: "all",
    label: "All Platforms",
  },
  {
    id: "banking",
    label: "Business Banking",
  },
  {
    id: "payments",
    label: "International Payments",
  },
  {
    id: "gateway",
    label: "Payment Gateways",
  },
];

// Service highlights

const FEATURES = [
  {
    icon: CreditCard,
    title: "Physical & Virtual Cards",
    description:
      "Eligible card options for inventory, advertising and other business expenses.",
  },
  {
    icon: Globe,
    title: "International Transfers",
    description:
      "Access to supported US ACH, UK local transfers and international wire payment options.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance-Focused Setup",
    description:
      "Application guidance based on accurate ownership, business activity and verification information.",
  },
];

// Account opening requirements

const REQUIREMENTS = [
  {
    title: "Valid Company Registration Documents",
    description:
      "LLC Articles of Organization, LTD incorporation certificate or other applicable business records.",
  },
  {
    title: "Business Tax Identification Number",
    description:
      "An EIN for applicable US businesses or the relevant tax identification information for your jurisdiction.",
  },
  {
    title: "Business Address Documentation",
    description:
      "Genuine registered and operating address information accepted by the selected provider.",
  },
  {
    title: "Owner Identity & Address Verification",
    description:
      "Valid government-issued identification and residential address evidence where required.",
  },
  {
    title: "Business Email Address",
    description:
      "An active email address for business-related communication and account verification.",
  },
  {
    title: "Active Business Website",
    description:
      "A functional business website or accepted online storefront where required by the provider.",
  },
  {
    title: "Business Activity & Ownership Information",
    description:
      "Accurate information about your products, services, company owners and intended account usage.",
  },
];

// Application process

const APPLICATION_STEPS = [
  {
    icon: MessageCircle,
    title: "Initial Consultation",
    description:
      "Discuss your business jurisdiction, country of residence and intended financial account usage.",
  },
  {
    icon: Building2,
    title: "Provider Selection",
    description:
      "Review available banking and payment providers according to your business circumstances.",
  },
  {
    icon: FileText,
    title: "Document Preparation",
    description:
      "Review your company documents, ownership information and applicable verification requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Application & Verification",
    description:
      "Guide you through the application process and any additional information requested by the provider.",
  },
];

// Frequently asked questions

const FAQS = [
  {
    q: "Can non-US residents open US business bank accounts?",
    a: "Some banking and financial service providers accept eligible non-US business owners. Requirements depend on the company's registration country, the owner's residence, business activities and the provider's current policies.",
  },
  {
    q: "Can I open Mercury from Pakistan?",
    a: "Mercury currently lists Pakistan among its restricted countries of residence. Registering a US LLC does not automatically remove this restriction. We can discuss alternative options based on your circumstances.",
  },
  {
    q: "Do I need an LLC or LTD to open a business account?",
    a: "Requirements depend on the provider and account type. Some providers accept eligible sole proprietors, while others require a registered business. We review your business structure before recommending an option.",
  },
  {
    q: "Is an EIN mandatory?",
    a: "An EIN is generally relevant to US registered business applications. Other jurisdictions and account types may require different tax identification information.",
  },
  {
    q: "Do I need an ITIN for business banking?",
    a: "Not always. Some providers may request personal taxpayer identification information, while others use different verification requirements. An ITIN does not guarantee approval and requires a qualifying federal tax purpose.",
  },
  {
    q: "Can I use a registered agent address?",
    a: "Some providers accept a registered agent address for legal registration information but require a separate genuine operating address and residential address. A registered agent address must not be misrepresented as your actual business operating location.",
  },
  {
    q: "Is a business website required?",
    a: "Website requirements depend on the provider. Payment gateways may require an active website that clearly explains your products or services. We also provide website designing services when needed.",
  },
  {
    q: "How much does account setup cost?",
    a: "Our service charges depend on the selected provider, business structure, jurisdiction and application requirements. We provide a customized quotation before proceeding.",
  },
  {
    q: "How long does account verification take?",
    a: "Verification timelines depend on the provider, your documentation and any additional review requirements. We discuss the application process with you but cannot guarantee an approval date.",
  },
  {
    q: "Can you guarantee account approval?",
    a: "No. Final account eligibility, verification and approval decisions are controlled by the relevant financial institution or payment service provider.",
  },
];

// Initial quotation form

const INITIAL_FORM = {
  provider: "",
  businessType: "",
  residence: "",
  purpose: "",
  applicationStatus: "",
};

export default function BankSetup({ setPage }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [form, setForm] = useState(INITIAL_FORM);

  const filteredPlatforms =
    activeFilter === "all"
      ? PLATFORMS
      : PLATFORMS.filter(
          (platform) => platform.category === activeFilter
        );

  const mercuryRestricted =
    form.provider === "Mercury" &&
    form.residence.trim().toLowerCase() === "pakistan";

  const updateForm = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const selectProvider = (provider) => {
    setForm((previous) => ({
      ...previous,
      provider,
    }));

    scrollToSection("bank-quotation");
  };

  const handleQuotation = (event) => {
    event.preventDefault();

    const message = [
      "Hello Ammar E-Commerce,",
      "",
      mercuryRestricted
        ? "I would like guidance on alternative business banking options because Mercury is not available for my country of residence."
        : "I am interested in your Business Bank Account Setup services.",
      "",
      `Preferred Provider: ${form.provider}`,
      `Business Structure: ${form.businessType}`,
      `Country of Residence: ${form.residence}`,
      `Account Purpose: ${form.purpose}`,
      `Application Status: ${form.applicationStatus}`,
      "",
      "Please review my eligibility and share the appropriate account options, requirements and service charges.",
    ].join("\n");

    window.open(
      createWhatsAppLink(message),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const inputClass =
    "w-full min-w-0 rounded-xl border ae-border-line bg-white px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition-colors";

  return (
    <div className="w-full min-w-0 max-w-5xl mx-auto px-2 pt-6 pb-6">
      <div className="w-full min-w-0 max-w-5xl mx-auto px-6">

        {/* Hero section */}

        <FadeIn direction="up" delay={0.1}>

          <section className="text-center max-w-3xl mx-auto mb-14">

            <span className="ae-chip mb-4">
              Global Banking &amp; Payment Solutions
            </span>

            <h1 className="ae-display text-3xl md:text-5xl text-slate-900 mb-6 leading-tight">
              Business Bank Account{" "}
              <span className="ae-text-orange">
                Setup Services
              </span>
            </h1>

            <p className="ae-text-steel text-base md:text-lg leading-relaxed mb-8">
              Simplify your international business banking
              and payment setup. We help e-commerce sellers,
              entrepreneurs and registered businesses
              identify suitable financial providers,
              prepare documents and navigate account
              application requirements.
            </p>

            <div className="flex justify-center items-center gap-4 flex-wrap">

              <a
                href={LINKS.consultation}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg inline-flex items-center justify-center gap-2 text-sm md:text-base cursor-pointer"
              >
                <MessageCircle size={20} />
                Consult Banking Expert
                <ArrowRight size={18} />
              </a>

              <button
                type="button"
                onClick={() => scrollToSection("bank-platforms")}
                className="ae-btn-outline font-bold px-8 py-3.5 rounded-full inline-flex items-center justify-center gap-2 text-sm md:text-base cursor-pointer"
              >
                <Building2 size={18} />
                Explore Platforms
              </button>

            </div>

            <div className="flex justify-center flex-wrap gap-x-5 gap-y-3 mt-6 text-xs font-medium ae-text-steel">

              {[
                "Business Banking",
                "International Payments",
                "Payment Gateways",
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5"
                >

                  <CheckCircle2
                    size={16}
                    className="text-emerald-600 shrink-0"
                  />

                  {item}

                </span>
              ))}

            </div>

          </section>

        </FadeIn>

        {/* Financial account features */}

        <section className="grid md:grid-cols-3 gap-6 mb-16">

          {FEATURES.map((item, index) => {
            const Icon = item.icon;

            return (
              <FadeIn
                key={item.title}
                direction="up"
                delay={0.1 * (index + 1)}
                className="h-full min-w-0"
              >

                <article className="ae-card p-6 rounded-2xl text-center h-full">

                  <Icon
                    size={32}
                    className="ae-text-orange mx-auto mb-3"
                  />

                  <h3 className="font-bold text-slate-900 mb-1 text-base">
                    {item.title}
                  </h3>

                  <p className="ae-text-steel text-xs leading-relaxed">
                    {item.description}
                  </p>

                </article>

              </FadeIn>
            );
          })}

        </section>

        {/* Supported platforms */}

        <section
          id="bank-platforms"
          className="mb-16 scroll-mt-36"
        >

          <FadeIn direction="up" delay={0.1}>

            <div className="ae-card rounded-2xl p-8 md:p-12">

              <div className="text-center max-w-2xl mx-auto mb-10">

                <span className="ae-chip mb-3">
                  Supported Platforms
                </span>

                <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mt-3 mb-3">
                  Business Accounts &amp; Payment Gateways
                </h2>

                <p className="ae-text-steel text-sm leading-relaxed">
                  Explore the financial account and payment
                  service providers for which we offer
                  application consultation and setup assistance.
                </p>

              </div>

              {/* Platform category filters */}

              <div className="flex flex-wrap justify-center gap-2 mb-8">

                {PLATFORM_FILTERS.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={activeFilter === filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`rounded-full px-4 py-2.5 font-semibold text-xs transition-colors cursor-pointer border ${
                      activeFilter === filter.id
                        ? "ae-bg-navy text-white border-transparent"
                        : "bg-white ae-border-line text-slate-600 hover:border-orange-400"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}

              </div>

              <div
                key={activeFilter}
                className="grid md:grid-cols-2 gap-4"
              >

                {filteredPlatforms.map((platform, index) => (
                  <FadeIn
                    key={platform.id}
                    direction="up"
                    delay={0.05 * (index + 1)}
                    className="h-full min-w-0"
                  >

                    <article className="ae-bg-paper-dim p-4 rounded-xl border ae-border-line h-full flex flex-col">

                      <div className="flex items-center gap-3 mb-3">

                        <div
                          style={{
                            backgroundColor: platform.background,
                            color: platform.color,
                          }}
                          className="w-11 h-11 rounded-lg flex items-center justify-center font-extrabold text-lg shrink-0"
                          aria-hidden="true"
                        >
                          {platform.initials}
                        </div>

                        <div className="min-w-0">

                          <h3 className="font-bold text-slate-900 text-base">
                            {platform.name}
                          </h3>

                          <p className="text-xs ae-text-steel mt-0.5">
                            {platform.type}
                          </p>

                        </div>

                      </div>

                      <p className="text-sm ae-text-steel leading-relaxed mb-4">
                        {platform.description}
                      </p>

                      {platform.restricted && (

                        <div className="flex items-start gap-2 bg-amber-50 rounded-lg border border-amber-200 p-3 mb-4">

                          <AlertTriangle
                            size={16}
                            className="text-amber-700 shrink-0 mt-0.5"
                          />

                          <p className="text-xs text-amber-900 leading-relaxed">
                            Residence restrictions apply,
                            including Pakistan.{" "}

                            <a
                              href={LINKS.mercuryEligibility}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-bold underline"
                            >
                              Check eligibility
                            </a>

                          </p>

                        </div>

                      )}

                      <button
                        type="button"
                        onClick={() => selectProvider(platform.name)}
                        className="mt-auto text-sm font-bold ae-text-orange inline-flex items-center gap-2 hover:underline cursor-pointer w-fit"
                      >
                        {platform.restricted
                          ? "Discuss Eligibility"
                          : "Request Setup"}

                        <ArrowRight size={15} />

                      </button>

                    </article>

                  </FadeIn>
                ))}

              </div>

              <p className="text-xs ae-text-steel text-center leading-relaxed mt-5">
                Provider availability depends on your company
                jurisdiction, residence, business activity and
                current onboarding policies. Ammar E-Commerce
                provides independent application assistance
                and does not operate these financial services.
              </p>

            </div>

          </FadeIn>

        </section>

        {/* Services for different business needs */}

        <section className="mb-16">

          <FadeIn direction="up" delay={0.1}>

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                Find the Right Account for Your Business
              </h2>

              <p className="ae-text-steel text-sm">
                Different business models require different
                banking and payment solutions.
              </p>

            </div>

          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">

            {[
              {
                icon: Building2,
                title: "Amazon & Marketplace Sellers",
                description:
                  "Explore eligible payout accounts for Amazon, eBay, Walmart and other international marketplaces.",
              },
              {
                icon: CreditCard,
                title: "Shopify & Online Stores",
                description:
                  "Find suitable options for accepting online customer payments and managing business expenses.",
              },
              {
                icon: Globe,
                title: "Freelancers & Service Providers",
                description:
                  "Explore available financial services for receiving international client payments and managing business transactions.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <FadeIn
                  key={item.title}
                  direction="up"
                  delay={0.1 * (index + 1)}
                  className="h-full"
                >

                  <article className="ae-card rounded-xl p-6 h-full">

                    <Icon
                      size={28}
                      className="ae-text-orange mb-4"
                    />

                    <h3 className="font-bold text-slate-900 mb-2">
                      {item.title}
                    </h3>

                    <p className="text-sm ae-text-steel leading-relaxed">
                      {item.description}
                    </p>

                  </article>

                </FadeIn>
              );
            })}

          </div>

        </section>

        {/* Documentation and custom pricing */}

        <section className="ae-card rounded-2xl p-8 md:p-12 mb-16 grid md:grid-cols-2 gap-8 items-start">

          <FadeIn direction="right" delay={0.1}>

            <div>

              <span className="ae-chip mb-3">
                Prerequisites
              </span>

              <h2 className="ae-display text-2xl text-slate-900 mt-3 mb-4">
                Required Documents for Setup
              </h2>

              <p className="ae-text-steel text-sm leading-relaxed mb-6">
                Prepare your applicable personal and company
                information before starting a business account
                or payment gateway application.
              </p>

              <div className="space-y-4">

                {REQUIREMENTS.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3"
                  >

                    <CheckCircle2
                      className="text-emerald-600 shrink-0 mt-0.5"
                      size={18}
                    />

                    <div>

                      <h3 className="text-slate-800 text-sm font-semibold">
                        {item.title}
                      </h3>

                      <p className="text-xs ae-text-steel leading-relaxed mt-1">
                        {item.description}
                      </p>

                    </div>

                  </div>
                ))}

              </div>

            </div>

          </FadeIn>

          {/* Custom pricing */}

          <FadeIn direction="left" delay={0.2}>

            <div className="ae-bg-navy rounded-2xl p-8 text-white text-center shadow-xl border border-slate-800">

              <FileText
                size={36}
                className="text-orange-300 mx-auto mb-3"
              />

              <span className="inline-block bg-white/15 text-white text-xs font-bold rounded-full px-3 py-1.5 mb-4">
                Customized Service Package
              </span>

              <h3 className="ae-display text-2xl text-white mb-3">
                Custom Pricing
              </h3>

              <p className="text-white/75 text-sm mb-6 leading-relaxed">
                Service fees depend on the selected account
                provider, country jurisdiction, company
                structure and application requirements.
              </p>

              <div className="border-y border-white/15 py-5 mb-6 text-left space-y-4 text-sm">

                {[
                  "Initial account eligibility review",
                  "Suitable provider consultation",
                  "Business documentation review",
                  "Account application guidance",
                  "Verification requirements assistance",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2"
                  >

                    <CheckCircle2
                      size={18}
                      className="text-orange-300 shrink-0 mt-0.5"
                    />

                    <span>{item}</span>

                  </div>
                ))}

              </div>

              <button
                type="button"
                onClick={() => scrollToSection("bank-quotation")}
                className="ae-btn-primary font-bold w-full py-3.5 rounded-full transition-all duration-300 shadow-md inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                Request Exact Quotation
                <ArrowRight size={16} />
              </button>

              <a
                href={LINKS.consultation}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 text-sm text-white/80 hover:text-white mt-4 hover:underline"
              >
                <MessageCircle size={17} />
                Discuss on WhatsApp
              </a>

              <p className="text-white/65 text-xs mt-5 leading-relaxed">
                Provider charges, transaction fees and any
                applicable account fees will be confirmed
                separately from our service charges.
              </p>

            </div>

          </FadeIn>

        </section>

        {/* Application process */}

        <section className="mb-16">

          <FadeIn direction="up" delay={0.1}>

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                How Our Account Setup Process Works
              </h2>

              <p className="ae-text-steel text-sm">
                A clear process from provider selection
                to account application and verification.
              </p>

            </div>

          </FadeIn>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">

            {APPLICATION_STEPS.map((step, index) => {
              const Icon = step.icon;

              return (
                <FadeIn
                  key={step.title}
                  direction="up"
                  delay={0.1 * (index + 1)}
                  className="h-full min-w-0"
                >

                  <article className="ae-card rounded-xl p-6 h-full">

                    <div className="flex items-center justify-between gap-2 mb-4">

                      <div className="w-10 h-10 rounded-full ae-bg-navy text-white font-bold text-sm flex items-center justify-center">
                        {index + 1}
                      </div>

                      <Icon
                        size={25}
                        className="ae-text-orange"
                      />

                    </div>

                    <h3 className="font-bold text-sm text-slate-900 mb-2">
                      {step.title}
                    </h3>

                    <p className="text-xs ae-text-steel leading-relaxed">
                      {step.description}
                    </p>

                  </article>

                </FadeIn>
              );
            })}

          </div>

        </section>

        {/* Customized quotation form */}

        <section
          id="bank-quotation"
          className="mb-16 scroll-mt-36"
        >

          <FadeIn direction="up" delay={0.1}>

            <div className="ae-card rounded-2xl overflow-hidden">

              <div className="ae-bg-navy text-white p-8 md:p-10">

                <h2 className="ae-display text-2xl md:text-3xl mb-3">
                  Find Your Business Banking Solution
                </h2>

                <p className="text-white/80 text-sm leading-relaxed max-w-2xl">
                  Tell us about your company and the account
                  you need. We will review your circumstances
                  and discuss suitable options with you.
                </p>

              </div>

              <form
                onSubmit={handleQuotation}
                className="p-8 md:p-10"
              >

                <div className="grid md:grid-cols-2 gap-6">

                  {/* Provider selection */}

                  <div className="min-w-0">

                    <label
                      htmlFor="provider"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Preferred Platform
                    </label>

                    <select
                      id="provider"
                      name="provider"
                      value={form.provider}
                      onChange={updateForm}
                      className={inputClass}
                      required
                    >

                      <option value="">
                        Select a Platform
                      </option>

                      {PLATFORMS.map((platform) => (
                        <option
                          key={platform.id}
                          value={platform.name}
                        >
                          {platform.name}
                        </option>
                      ))}

                      <option value="Need Recommendation">
                        Need Your Recommendation
                      </option>

                    </select>

                  </div>

                  {/* Company structure */}

                  <div className="min-w-0">

                    <label
                      htmlFor="businessType"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Business Structure
                    </label>

                    <select
                      id="businessType"
                      name="businessType"
                      value={form.businessType}
                      onChange={updateForm}
                      className={inputClass}
                      required
                    >

                      <option value="">
                        Select Business Type
                      </option>

                      <option value="US LLC">
                        US LLC
                      </option>

                      <option value="US Corporation">
                        US Corporation
                      </option>

                      <option value="UK LTD">
                        UK LTD
                      </option>

                      <option value="Sole Proprietor">
                        Sole Proprietor
                      </option>

                      <option value="Other Registered Business">
                        Other Registered Business
                      </option>

                      <option value="Not Registered Yet">
                        Not Registered Yet
                      </option>

                    </select>

                  </div>

                  {/* Country of residence */}

                  <div className="min-w-0">

                    <label
                      htmlFor="residence"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Country of Residence
                    </label>

                    <input
                      id="residence"
                      name="residence"
                      type="text"
                      value={form.residence}
                      onChange={updateForm}
                      placeholder="e.g. Pakistan"
                      maxLength={80}
                      className={inputClass}
                      required
                    />

                  </div>

                  {/* Account purpose */}

                  <div className="min-w-0">

                    <label
                      htmlFor="purpose"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Account Purpose
                    </label>

                    <select
                      id="purpose"
                      name="purpose"
                      value={form.purpose}
                      onChange={updateForm}
                      className={inputClass}
                      required
                    >

                      <option value="">
                        Select Account Purpose
                      </option>

                      <option value="Amazon Seller Payouts">
                        Amazon Seller Payouts
                      </option>

                      <option value="E-Commerce Payments">
                        E-Commerce Payments
                      </option>

                      <option value="Shopify Payment Gateway">
                        Shopify Payment Gateway
                      </option>

                      <option value="International Client Payments">
                        International Client Payments
                      </option>

                      <option value="Supplier and Business Payments">
                        Supplier and Business Payments
                      </option>

                      <option value="General Business Banking">
                        General Business Banking
                      </option>

                    </select>

                  </div>

                  {/* Application status */}

                  <div className="md:col-span-2 min-w-0">

                    <label
                      htmlFor="applicationStatus"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Current Application Status
                    </label>

                    <select
                      id="applicationStatus"
                      name="applicationStatus"
                      value={form.applicationStatus}
                      onChange={updateForm}
                      className={inputClass}
                      required
                    >

                      <option value="">
                        Select Current Status
                      </option>

                      <option value="New Account Application">
                        I Need a New Account
                      </option>

                      <option value="Verification Pending">
                        Verification Pending
                      </option>

                      <option value="Previously Rejected">
                        Previously Rejected
                      </option>

                      <option value="Need Additional Business Account">
                        Need an Additional Business Account
                      </option>

                      <option value="Need Consultation">
                        Need Consultation Before Applying
                      </option>

                    </select>

                  </div>

                </div>

                {/* Mercury residence notice */}

                {mercuryRestricted && (

                  <div
                    className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-5 flex items-start gap-3"
                    role="status"
                  >

                    <AlertTriangle
                      size={20}
                      className="text-amber-700 shrink-0"
                    />

                    <div>

                      <p className="font-bold text-sm text-amber-900 mb-1">
                        Mercury Residence Restriction
                      </p>

                      <p className="text-xs text-amber-900 leading-relaxed">
                        Mercury currently does not support
                        applicants residing in Pakistan.
                        We can help you review alternative
                        banking options without misrepresenting
                        your residence or business information.
                      </p>

                    </div>

                  </div>

                )}

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">

                  <p className="text-xs ae-text-steel leading-relaxed max-w-md">
                    Your selected information will be prepared
                    as a WhatsApp message for you to review
                    and send. No bank account numbers, passwords
                    or identification documents are collected here.
                  </p>

                  <button
                    type="submit"
                    className="bg-green-700 hover:bg-green-800 text-white rounded-full px-6 py-3.5 font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors shrink-0"
                  >

                    <MessageCircle size={18} />

                    {mercuryRestricted
                      ? "Discuss Alternatives"
                      : "Request Quotation"}

                    <ArrowRight size={16} />

                  </button>

                </div>

              </form>

            </div>

          </FadeIn>

        </section>

        {/* Account rejection assistance */}

        <FadeIn direction="up" delay={0.1}>

          <section className="bg-amber-50 border border-amber-200 rounded-2xl p-8 mb-16">

            <div className="flex items-start gap-4 mb-5">

              <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700 shrink-0">
                <AlertTriangle size={27} />
              </div>

              <div>

                <h2 className="ae-display text-xl md:text-2xl text-slate-900 mb-3">
                  Facing Account Rejection or Verification Issues?
                </h2>

                <p className="text-sm text-slate-700 leading-relaxed">
                  Financial service providers may request
                  additional documentation or reject
                  applications that do not meet their
                  eligibility and verification requirements.
                  We can review your situation and discuss
                  suitable next steps.
                </p>

              </div>

            </div>

            <div className="grid md:grid-cols-2 gap-3 mb-6">

              {[
                "Business document verification issues",
                "Personal identity verification requests",
                "Business operating address requirements",
                "Website and business activity reviews",
                "Pending account application status",
                "Alternative provider eligibility assessment",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 text-sm text-slate-700"
                >

                  <CheckCircle2
                    size={17}
                    className="text-amber-700 shrink-0 mt-0.5"
                  />

                  <span>{item}</span>

                </div>
              ))}

            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-amber-200 pt-5">

              <p className="text-xs text-amber-900 leading-relaxed max-w-md">
                We provide legitimate application guidance.
                Account approval, reinstatement and verification
                decisions remain with the provider.
              </p>

              <a
                href={LINKS.verification}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber-700 hover:bg-amber-800 text-white font-bold px-6 py-3 rounded-full text-sm inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
              >
                <HelpCircle size={18} />
                Get Verification Assistance
              </a>

            </div>

          </section>

        </FadeIn>

        {/* Account security and ownership */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-card rounded-2xl p-8 md:p-10 mb-16 grid md:grid-cols-2 gap-8 items-center">

            <div>

              <ShieldCheck
                size={36}
                className="ae-text-orange mb-4"
              />

              <h2 className="ae-display text-2xl text-slate-900 mb-4">
                Your Business. Your Account. Your Control.
              </h2>

              <p className="text-sm ae-text-steel leading-relaxed">
                Our service focuses on account application
                assistance. Your financial account should
                remain under your ownership, control and
                authorized business management.
              </p>

            </div>

            <div className="space-y-3">

              {[
                "Accurate ownership and business information",
                "Genuine identity and address documentation",
                "Owner-controlled account credentials",
                "No sharing of OTPs or banking passwords",
                "Provider-controlled financial transactions",
              ].map((item) => (
                <div
                  key={item}
                  className="ae-bg-paper-dim border ae-border-line rounded-xl p-4 flex items-start gap-3"
                >

                  <CheckCircle2
                    size={19}
                    className="text-emerald-600 shrink-0 mt-0.5"
                  />

                  <span className="text-sm font-medium text-slate-800">
                    {item}
                  </span>

                </div>
              ))}

            </div>

          </section>

        </FadeIn>

        {/* Related business services */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-bg-paper-dim border ae-border-line rounded-2xl p-8 mb-16">

            <h2 className="font-bold text-xl text-slate-900 mb-2">
              Missing Your Required Business Documents?
            </h2>

            <p className="text-sm ae-text-steel leading-relaxed mb-5">
              We also provide company formation, ITIN filing
              and professional website designing services
              to help prepare your business for applicable
              financial account requirements.
            </p>

            <div className="grid sm:grid-cols-2 gap-3">

              {[
                {
                  icon: Building2,
                  label: "US LLC Formation",
                  description: "Register your US business",
                  page: "llc",
                },
                {
                  icon: Building2,
                  label: "UK LTD Formation",
                  description: "Register your UK company",
                  page: "ltd",
                },
                {
                  icon: User,
                  label: "ITIN Filing",
                  description: "Personal tax identification assistance",
                  page: "itin",
                },
                {
                  icon: Globe,
                  label: "Website Designing",
                  description: "Professional business website",
                  page: "website-design",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => setPage(item.page)}
                    className="bg-white border ae-border-line hover:border-orange-400 rounded-xl p-4 text-left flex items-center justify-between gap-3 cursor-pointer transition-colors"
                  >

                    <div className="flex items-center gap-3 min-w-0">

                      <Icon
                        size={22}
                        className="ae-text-orange shrink-0"
                      />

                      <div className="min-w-0">

                        <div className="text-sm font-bold text-slate-900">
                          {item.label}
                        </div>

                        <p className="text-xs ae-text-steel mt-1">
                          {item.description}
                        </p>

                      </div>

                    </div>

                    <ArrowRight
                      size={17}
                      className="ae-text-orange shrink-0"
                    />

                  </button>
                );
              })}

            </div>

          </section>

        </FadeIn>

        {/* Frequently asked questions */}

        <section className="mb-16">

          <FadeIn direction="up" delay={0.1}>

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                Frequently Asked Questions
              </h2>

              <p className="ae-text-steel text-sm leading-relaxed">
                Common questions about international business
                banking and payment gateway applications.
              </p>

            </div>

          </FadeIn>

          <div className="grid md:grid-cols-2 items-start gap-4">

            <div className="space-y-4 min-w-0">

              {FAQS.slice(0, 5).map((faq, index) => (
                <FadeIn
                  key={faq.q}
                  direction="up"
                  delay={index * 0.05}
                >
                  <FAQItem q={faq.q} a={faq.a} />
                </FadeIn>
              ))}

            </div>

            <div className="space-y-4 min-w-0">

              {FAQS.slice(5).map((faq, index) => (
                <FadeIn
                  key={faq.q}
                  direction="up"
                  delay={index * 0.05}
                >
                  <FAQItem q={faq.q} a={faq.a} />
                </FadeIn>
              ))}

            </div>

          </div>

        </section>

        {/* Final call to action */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-bg-navy rounded-2xl p-8 md:p-12 text-center text-white shadow-xl">

            <Building2
              size={38}
              className="text-orange-300 mx-auto mb-4"
            />

            <h2 className="ae-display text-2xl md:text-4xl mb-4 text-white">
              Need Help Opening Your Business Account?
            </h2>

            <p className="text-white/80 max-w-2xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
              Get professional assistance selecting a suitable
              banking or payment provider and preparing your
              business account application requirements.
            </p>

            <div className="flex justify-center items-center gap-4 flex-wrap">

              <a
                href={LINKS.consultation}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <MessageCircle size={18} />
                Start Account Opening Process
                <ArrowRight size={18} />
              </a>

              <button
                type="button"
                onClick={() => scrollToSection("bank-quotation")}
                className="border border-white/40 hover:bg-white hover:text-[var(--navy)] text-white font-bold px-6 py-3.5 rounded-full transition-colors inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                Request a Quote
                <ArrowRight size={17} />
              </button>

            </div>

            <div className="flex justify-center flex-wrap gap-x-5 gap-y-3 mt-6 text-xs text-white/70">

              <a
                href={LINKS.wiseEligibility}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline"
              >
                Wise Requirements
              </a>

              <a
                href={LINKS.stripeEligibility}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline"
              >
                Stripe Availability
              </a>

              <a
                href={LINKS.mercuryEligibility}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline"
              >
                Mercury Eligibility
              </a>

              <a
                href={LINKS.airwallexEligibility}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline"
              >
                Airwallex Eligibility
              </a>

            </div>

          </section>

        </FadeIn>

      </div>
    </div>
  );
}
