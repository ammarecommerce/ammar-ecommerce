
import React, { useState } from "react";
import {
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Building2,
  User,
  ShieldCheck,
  FileText,
  MessageCircle,
  HelpCircle,
} from "lucide-react";

import FadeIn from "../components/FadeIn";
import FAQItem from "../components/FAQItem";

// WhatsApp contact links

const createWhatsAppLink = (message) =>
  `https://wa.me/923340607521?text=${encodeURIComponent(message)}`;

const LINKS = {
  setup: createWhatsAppLink(
    "Hi, I want to create an Amazon Seller Account. Please share the complete setup process."
  ),

  individual: createWhatsAppLink(
    "Hi, I want to create an Amazon Seller Account as an individual seller. Please guide me."
  ),

  business: createWhatsAppLink(
    "Hi, I want to create an Amazon Seller Account using my registered business. Please guide me."
  ),

  verification: createWhatsAppLink(
    "Hi, my Amazon Seller Account is rejected or facing verification issues. Please help me."
  ),

  amazonPricing: "https://sell.amazon.com/pricing",

  amazonRegistration: "https://sell.amazon.com/sell/registration-guide",
};

// Personal account requirements

const INDIVIDUAL_REQUIREMENTS = [
  {
    id: "email",
    label: "Active Email Address",
    description: "Gmail or another accessible email account",
  },
  {
    id: "phone",
    label: "Active Phone Number",
    description: "For account registration and security verification",
  },
  {
    id: "identity",
    label: "Passport or National ID Card",
    description: "Valid government-issued identification accepted by Amazon",
  },
  {
    id: "address",
    label: "Bank Statement or Proof of Address",
    description: "Recent document showing your correct name and address",
  },
  {
    id: "bank",
    label: "Bank Account Details",
    description: "US bank account or another Amazon-supported payout account",
  },
  {
    id: "card",
    label: "International Credit Card",
    description: "Internationally chargeable card for Amazon billing",
  },
  {
    id: "tax",
    label: "Applicable Tax Information",
    description: "Based on your country and business structure",
  },
];

// Additional business account requirements

const BUSINESS_REQUIREMENTS = [
  {
    id: "company",
    label: "Business Registration Documents",
    description: "Articles of Organization or Certificate of Incorporation",
  },
  {
    id: "business-address",
    label: "Official Business Address",
    description: "Address matching your company registration records",
  },
  {
    id: "business-bank",
    label: "Business Bank Account or Statement",
    description: "Banking information and supporting documents",
  },
  {
    id: "ownership",
    label: "Company Ownership Details",
    description: "Required director, owner or representative information",
  },
];

// Service inclusions

const SERVICE_FEATURES = [
  {
    icon: FileText,
    title: "Document Review",
    description:
      "Review of your personal and company information before starting registration.",
  },
  {
    icon: User,
    title: "Seller Account Registration",
    description:
      "Guidance through individual or registered business account creation.",
  },
  {
    icon: Building2,
    title: "Business Profile Setup",
    description:
      "Assistance entering accurate business, banking and billing information.",
  },
  {
    icon: ShieldCheck,
    title: "Identity Verification",
    description:
      "Guidance through Amazon's document and identity verification requirements.",
  },
];

// Account creation process

const CREATION_STEPS = [
  {
    title: "Initial Consultation",
    description:
      "Discuss your business structure, target marketplace and registration requirements.",
  },
  {
    title: "Document Preparation",
    description:
      "Prepare and review your identification, business and banking documents.",
  },
  {
    title: "Account Registration",
    description:
      "Complete your Seller Central registration using accurate business information.",
  },
  {
    title: "Verification Assistance",
    description:
      "Follow Amazon's identity verification process and prepare for a video call if required.",
  },
];

// Verification support topics

const VERIFICATION_ISSUES = [
  "Identity verification failure",
  "Rejected or unreadable documents",
  "Business name or address mismatch",
  "Bank account verification issues",
  "Pending seller account verification",
  "Additional document requests",
];

// Frequently asked questions

const FAQS = [
  {
    q: "How much does Amazon account creation cost?",
    a: "Our standard account creation and verification assistance fee is $30. This is our service fee and does not include Amazon selling plan charges, third-party fees or any required company formation costs.",
  },
  {
    q: "Can I create an Amazon Seller Account without an LLC?",
    a: "Yes. Amazon allows eligible individuals to register without an LLC or LTD. The appropriate registration structure depends on your business circumstances and marketplace requirements.",
  },
  {
    q: "Do I need a US bank account?",
    a: "Not necessarily. Amazon supports eligible bank accounts in different countries and currencies. We can guide you according to your marketplace and available banking options.",
  },
  {
    q: "How long does account verification take?",
    a: "The timeline depends on your documents and Amazon's verification process. Some applications are reviewed within a few business days, while others may require additional information or checks.",
  },
  {
    q: "Will I need to attend a video verification call?",
    a: "Amazon may request a video verification call or another identity verification method. We guide you through the preparation, but the account owner must personally complete any required identity checks.",
  },
  {
    q: "Can you help if my Amazon account has already been rejected?",
    a: "Yes. We can review the rejection notice, identify possible document or information problems and guide you through the available verification or appeal process.",
  },
  {
    q: "Is Amazon account approval guaranteed?",
    a: "No. All account approvals and verification decisions are controlled by Amazon. Our service helps you prepare accurate information and follow the required registration process.",
  },
  {
    q: "Can you manage my store after account creation?",
    a: "Yes. We also offer Amazon Store Handling services for sellers who need continued assistance with their Amazon business operations.",
  },
];

// Reusable document checklist

function DocumentChecklist({
  requirements,
  checkedItems,
  onToggle,
}) {
  const completed = requirements.filter(
    (item) => checkedItems[item.id]
  ).length;

  const progress = Math.round(
    (completed / requirements.length) * 100
  );

  return (
    <div>

      <div className="mb-5">

        <div className="flex justify-between items-center gap-3 mb-2">

          <span className="text-xs font-semibold ae-text-steel">
            Preparation Progress
          </span>

          <span className="text-xs font-bold ae-text-navy">
            {completed} of {requirements.length}
          </span>

        </div>

        <div
          className="h-2 rounded-full bg-slate-100 overflow-hidden"
          role="progressbar"
          aria-label="Document preparation progress"
          aria-valuenow={completed}
          aria-valuemin={0}
          aria-valuemax={requirements.length}
        >
          <div
            className="h-full rounded-full bg-emerald-600 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

      </div>

      <div className="space-y-3">

        {requirements.map((item) => (
          <label
            key={item.id}
            className={`flex items-start gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
              checkedItems[item.id]
                ? "bg-emerald-50 border-emerald-200"
                : "bg-white ae-border-line hover:border-orange-300"
            }`}
          >

            <input
              type="checkbox"
              checked={Boolean(checkedItems[item.id])}
              onChange={() => onToggle(item.id)}
              className="w-4 h-4 mt-1 accent-emerald-600 shrink-0 cursor-pointer"
            />

            <div className="min-w-0">

              <div className="text-sm font-semibold text-slate-800">
                {item.label}
              </div>

              <p className="text-xs ae-text-steel leading-relaxed mt-1">
                {item.description}
              </p>

            </div>

          </label>
        ))}

      </div>

      {completed === requirements.length && (
        <div
          className="flex items-start gap-2 text-emerald-700 bg-emerald-50 rounded-lg p-3 mt-4 text-xs font-semibold"
          aria-live="polite"
        >
          <CheckCircle2 size={17} className="shrink-0" />

          <span>
            All checklist items marked as ready. Contact us
            to confirm your requirements before registration.
          </span>
        </div>
      )}

    </div>
  );
}

export default function AmazonStoreCreation({ setPage }) {
  const [checkedItems, setCheckedItems] = useState({});

  const toggleRequirement = (id) => {
    setCheckedItems((previous) => ({
      ...previous,
      [id]: !previous[id],
    }));
  };

  const scrollToRequirements = () => {
    document
      .getElementById("account-requirements")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  return (
    <div className="w-full min-w-0 max-w-5xl mx-auto px-6 pt-4 pb-12">

      {/* Hero section */}

      <FadeIn direction="up" delay={0.1}>
        <section className="text-center max-w-3xl mx-auto mb-12">

          <span className="ae-chip mb-3 inline-block">
            Amazon Seller Central Setup
          </span>

          <h1 className="ae-display text-3xl md:text-5xl text-slate-900 mb-4 leading-tight">
            Amazon Store{" "}
            <span className="ae-text-orange">
              Creation &amp; Verification
            </span>
          </h1>

          <p className="ae-text-steel text-base md:text-lg leading-relaxed mb-6">
            Start your Amazon selling journey with professional
            account registration, document preparation and
            identity verification assistance. We help individual
            sellers and registered businesses set up their
            accounts correctly from day one.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-3">

            <a
              href={LINKS.setup}
              target="_blank"
              rel="noopener noreferrer"
              className="ae-btn-primary font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg inline-flex items-center justify-center gap-2 text-sm md:text-base cursor-pointer"
            >
              <MessageCircle size={20} />
              Start Store Creation ($30)
              <ArrowRight size={18} />
            </a>

            <button
              type="button"
              onClick={scrollToRequirements}
              className="ae-btn-outline font-bold px-6 py-3.5 rounded-full inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <FileText size={17} />
              Check Requirements
            </button>

          </div>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-6 text-xs font-medium ae-text-steel">

            {[
              "Individual & Business Accounts",
              "Document Verification Assistance",
              "Transparent Pricing",
            ].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5"
              >
                <CheckCircle2
                  size={15}
                  className="text-emerald-600 shrink-0"
                />

                {item}
              </span>
            ))}

          </div>

        </section>
      </FadeIn>

      {/* Pricing and service fee */}

      <FadeIn direction="up" delay={0.2}>

        <section className="ae-bg-navy rounded-2xl p-8 md:p-10 text-white mb-12 shadow-xl border border-slate-800">

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

            <div className="min-w-0">

              <span className="text-xs font-bold text-[var(--navy)] bg-white px-3 py-1.5 rounded-full inline-block mb-3">
                Standard Setup Fee
              </span>

              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2">
                $30{" "}
                <span className="text-lg font-normal text-white/80">
                  / Complete Account Setup
                </span>
              </h2>

              <p className="text-white/85 text-sm max-w-md leading-relaxed">
                Available for both individual and registered
                business Amazon Seller Account creation,
                including step-by-step document and
                verification assistance.
              </p>

            </div>

            <a
              href={LINKS.setup}
              target="_blank"
              rel="noopener noreferrer"
              className="ae-btn-primary font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-md inline-flex items-center justify-center gap-2 text-sm shrink-0"
            >
              Get Started for $30
              <ArrowRight size={16} />
            </a>

          </div>

          <div className="border-t border-white/15 mt-6 pt-4">

            <p className="text-xs text-white/75 leading-relaxed">
              This is a one-time Ammar E-Commerce setup service fee.
              Amazon selling plan charges, company registration
              costs and third-party fees are separate.
            </p>

          </div>

        </section>

      </FadeIn>

      {/* Service inclusions */}

      <section className="mb-12">

        <FadeIn direction="up" delay={0.1}>

          <div className="text-center max-w-2xl mx-auto mb-8">

            <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-2">
              What's Included in Our Setup Service?
            </h2>

            <p className="ae-text-steel text-sm leading-relaxed">
              Professional assistance throughout your Amazon
              Seller Account registration process.
            </p>

          </div>

        </FadeIn>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">

          {SERVICE_FEATURES.map((item, index) => {
            const Icon = item.icon;

            return (
              <FadeIn
                key={item.title}
                direction="up"
                delay={0.1 * (index + 1)}
                className="h-full min-w-0"
              >

                <article className="ae-card rounded-xl p-6 h-full">

                  <div className="w-12 h-12 rounded-xl bg-[var(--orange-light)] flex items-center justify-center mb-4">

                    <Icon
                      size={24}
                      className="ae-text-orange"
                    />

                  </div>

                  <h3 className="font-bold text-sm md:text-base text-slate-900 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs ae-text-steel leading-relaxed">
                    {item.description}
                  </p>

                </article>

              </FadeIn>
            );
          })}

        </div>

      </section>

      {/* Document requirements */}

      <section
        id="account-requirements"
        className="mb-12 scroll-mt-36"
      >

        <FadeIn direction="up" delay={0.1}>

          <div className="text-center max-w-2xl mx-auto mb-8">

            <span className="ae-chip mb-3">
              Interactive Checklist
            </span>

            <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-2">
              Required Documents &amp; Information
            </h2>

            <p className="ae-text-steel text-sm leading-relaxed">
              Check the documents you already have to track
              your preparation before starting the
              account registration process.
            </p>

          </div>

        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Individual account requirements */}

          <FadeIn
            direction="right"
            delay={0.1}
            className="h-full min-w-0"
          >

            <article className="ae-card rounded-2xl p-6 md:p-8 border ae-border-line h-full flex flex-col">

              <div className="flex items-center gap-3 mb-6 pb-4 border-b ae-border-line">

                <div className="w-12 h-12 rounded-xl bg-[var(--orange-light)] flex items-center justify-center shrink-0">
                  <User
                    className="ae-text-orange"
                    size={26}
                  />
                </div>

                <div>

                  <h3 className="font-bold text-slate-900 text-lg">
                    Individual Account
                  </h3>

                  <p className="text-xs ae-text-steel mt-1">
                    For sellers operating in their personal name
                  </p>

                </div>

              </div>

              <DocumentChecklist
                requirements={INDIVIDUAL_REQUIREMENTS}
                checkedItems={checkedItems}
                onToggle={toggleRequirement}
              />

              <div className="mt-auto pt-6">

                <a
                  href={LINKS.individual}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ae-btn-primary w-full font-bold px-5 py-3 rounded-full text-sm inline-flex items-center justify-center gap-2"
                >
                  Start Individual Setup
                  <ArrowRight size={16} />
                </a>

              </div>

            </article>

          </FadeIn>

          {/* Business account requirements */}

          <FadeIn
            direction="left"
            delay={0.2}
            className="h-full min-w-0"
          >

            <article className="ae-card rounded-2xl p-6 md:p-8 border ae-border-line h-full flex flex-col">

              <div className="flex items-center gap-3 mb-6 pb-4 border-b ae-border-line">

                <div className="w-12 h-12 rounded-xl bg-[var(--navy-pale)] flex items-center justify-center shrink-0">
                  <Building2
                    className="ae-text-navy"
                    size={26}
                  />
                </div>

                <div>

                  <h3 className="font-bold text-slate-900 text-lg">
                    Business Account
                  </h3>

                  <p className="text-xs ae-text-steel mt-1">
                    For registered companies, including LLCs and LTDs
                  </p>

                </div>

              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 mb-5">

                <p className="text-xs font-semibold text-blue-900 leading-relaxed">
                  Prepare the applicable personal account
                  requirements listed alongside this section,
                  plus the following company documents.
                </p>

              </div>

              <DocumentChecklist
                requirements={BUSINESS_REQUIREMENTS}
                checkedItems={checkedItems}
                onToggle={toggleRequirement}
              />

              <div className="flex items-start gap-2 mt-5 text-sm">

                <CheckCircle2
                  size={17}
                  className="ae-text-orange shrink-0 mt-0.5"
                />

                <div>

                  <p className="font-semibold text-slate-800">
                    Authorization Letter
                  </p>

                  <p className="text-xs ae-text-steel mt-1">
                    Required if applicable to your authorized
                    business representative.
                  </p>

                </div>

              </div>

              <div className="mt-auto pt-6">

                <a
                  href={LINKS.business}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ae-btn-navy w-full font-bold px-5 py-3 rounded-full text-sm inline-flex items-center justify-center gap-2"
                >
                  Start Business Setup
                  <ArrowRight size={16} />
                </a>

              </div>

            </article>

          </FadeIn>

        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-4">

          <p className="text-xs ae-text-steel leading-relaxed max-w-2xl">
            Requirements may vary by marketplace, business type
            and Amazon's verification requests. This checklist
            is for preparation only and does not upload or
            collect your private documents.
          </p>

          <button
            type="button"
            onClick={() => setCheckedItems({})}
            className="text-xs font-semibold ae-text-orange hover:underline shrink-0 cursor-pointer"
          >
            Reset Checklist
          </button>

        </div>

      </section>

      {/* Company formation services */}

      <FadeIn direction="up" delay={0.1}>

        <section className="ae-bg-paper-dim rounded-2xl p-6 md:p-8 border ae-border-line mb-12">

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

            <div className="min-w-0">

              <h3 className="font-bold text-slate-900 text-lg mb-1">
                Don't Have a US LLC or UK LTD Yet?
              </h3>

              <p className="ae-text-steel text-sm leading-relaxed">
                If you want to operate through a registered
                international business, we can help you establish
                your US LLC or UK LTD before starting your
                Amazon business account registration.
              </p>

            </div>

            <div className="flex items-center gap-3 flex-wrap">

              <button
                type="button"
                onClick={() => setPage("llc")}
                className="ae-btn-primary font-bold px-5 py-2.5 rounded-full text-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                Register US LLC
                <ArrowRight size={14} />
              </button>

              <button
                type="button"
                onClick={() => setPage("ltd")}
                className="ae-btn-navy font-bold px-5 py-2.5 rounded-full text-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                Register UK LTD
                <ArrowRight size={14} />
              </button>

            </div>

          </div>

        </section>

      </FadeIn>

      {/* Account creation process */}

      <section className="mb-12">

        <FadeIn direction="up" delay={0.1}>

          <div className="text-center max-w-2xl mx-auto mb-8">

            <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-2">
              How Our Account Creation Process Works
            </h2>

            <p className="ae-text-steel text-sm">
              From your first consultation to the Amazon
              verification stage.
            </p>

          </div>

        </FadeIn>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">

          {CREATION_STEPS.map((step, index) => (
            <FadeIn
              key={step.title}
              direction="up"
              delay={0.1 * (index + 1)}
              className="h-full min-w-0"
            >

              <article className="ae-card rounded-xl p-6 h-full relative">

                <div className="w-10 h-10 rounded-full ae-bg-navy text-white font-bold flex items-center justify-center mb-4">
                  {index + 1}
                </div>

                <h3 className="font-bold text-sm md:text-base text-slate-900 mb-2">
                  {step.title}
                </h3>

                <p className="text-xs ae-text-steel leading-relaxed">
                  {step.description}
                </p>

              </article>

            </FadeIn>
          ))}

        </div>

        <p className="text-xs ae-text-steel text-center mt-5">
          Final approval and verification timelines depend on Amazon.
        </p>

      </section>

      {/* Amazon selling plans */}

      <section className="mb-12">

        <FadeIn direction="up" delay={0.1}>

          <div className="text-center max-w-2xl mx-auto mb-8">

            <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-2">
              Understand Amazon Selling Plans
            </h2>

            <p className="ae-text-steel text-sm leading-relaxed">
              Amazon selling plans are separate from your
              personal or registered business account type.
              Choose a plan based on your selling needs.
            </p>

          </div>

        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Individual selling plan */}

          <FadeIn
            direction="right"
            delay={0.1}
            className="h-full"
          >

            <article className="ae-card rounded-2xl p-6 md:p-8 h-full">

              <h3 className="font-bold text-lg text-slate-900 mb-3">
                Individual Selling Plan
              </h3>

              <div className="ae-display text-3xl ae-text-navy mb-2">
                $0.99
              </div>

              <p className="text-sm ae-text-steel mb-5">
                Per item sold on Amazon US
              </p>

              <ul className="space-y-3 text-sm text-slate-700">

                {[
                  "No fixed monthly selling plan subscription",
                  "Suitable for low-volume sellers",
                  "Applicable Amazon selling fees are additional",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2"
                  >

                    <CheckCircle2
                      size={17}
                      className="text-emerald-600 shrink-0 mt-0.5"
                    />

                    <span>{item}</span>

                  </li>
                ))}

              </ul>

            </article>

          </FadeIn>

          {/* Professional selling plan */}

          <FadeIn
            direction="left"
            delay={0.2}
            className="h-full"
          >

            <article className="ae-bg-navy text-white rounded-2xl p-6 md:p-8 h-full">

              <h3 className="font-bold text-lg mb-3">
                Professional Selling Plan
              </h3>

              <div className="ae-display text-3xl text-white mb-2">
                $39.99
              </div>

              <p className="text-sm text-white/75 mb-5">
                Per month on Amazon US
              </p>

              <ul className="space-y-3 text-sm">

                {[
                  "Designed for active sellers",
                  "Access to advanced selling tools",
                  "Applicable Amazon selling fees are additional",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2"
                  >

                    <CheckCircle2
                      size={17}
                      className="text-orange-300 shrink-0 mt-0.5"
                    />

                    <span>{item}</span>

                  </li>
                ))}

              </ul>

            </article>

          </FadeIn>

        </div>

        <p className="text-xs ae-text-steel text-center mt-4 leading-relaxed">
          Amazon fees are separate from our $30 setup service
          and are subject to change.{" "}

          <a
            href={LINKS.amazonPricing}
            target="_blank"
            rel="noopener noreferrer"
            className="ae-text-orange font-semibold hover:underline"
          >
            View official Amazon pricing
          </a>

        </p>

      </section>

      {/* Account rejection and verification support */}

      <FadeIn direction="up" delay={0.1}>

        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-6 md:p-8 mb-12">

          <div className="flex items-start gap-4 mb-5">

            <div className="p-3 bg-amber-500/10 rounded-xl text-amber-700 shrink-0">
              <AlertTriangle size={30} />
            </div>

            <div className="min-w-0">

              <h2 className="font-bold text-slate-900 text-lg mb-2">
                Facing Amazon Account Rejection or
                Identity Verification Failure?
              </h2>

              <p className="text-slate-700 text-sm leading-relaxed">
                Incorrect information, inconsistent documents
                or unresolved verification requests can delay
                or prevent Amazon account approval.
                If your account has been rejected or your
                verification is pending, our team can review
                your situation and guide you through the
                appropriate next steps.
              </p>

            </div>

          </div>

          <div className="grid md:grid-cols-2 gap-3 mb-6">

            {VERIFICATION_ISSUES.map((issue) => (
              <div
                key={issue}
                className="flex items-start gap-2 text-sm text-slate-700"
              >

                <CheckCircle2
                  size={17}
                  className="text-amber-700 shrink-0 mt-0.5"
                />

                <span>{issue}</span>

              </div>
            ))}

          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-amber-200 pt-5">

            <p className="text-xs text-amber-900 leading-relaxed max-w-md">
              Verification and rejection assistance is reviewed
              individually. Final approval remains subject to
              Amazon's policies and decisions.
            </p>

            <a
              href={LINKS.verification}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-700 hover:bg-amber-800 text-white font-bold px-6 py-3 rounded-full text-sm transition-colors inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-md"
            >
              <HelpCircle size={18} />
              Contact for Account Assistance
            </a>

          </div>

        </section>

      </FadeIn>

      {/* Frequently asked questions */}

      <section className="mb-12">

        <FadeIn direction="up" delay={0.1}>

          <div className="text-center max-w-2xl mx-auto mb-8">

            <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-2">
              Frequently Asked Questions
            </h2>

            <p className="ae-text-steel text-sm">
              Common questions about Amazon Seller Account
              creation and verification.
            </p>

          </div>

        </FadeIn>

        <div className="grid md:grid-cols-2 items-start gap-4">

          <div className="space-y-4 min-w-0">

            {FAQS.slice(0, 4).map((faq, index) => (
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

            {FAQS.slice(4).map((faq, index) => (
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

      {/* Related services */}

      <FadeIn direction="up" delay={0.1}>

        <section className="ae-card rounded-2xl p-6 md:p-8 mb-12">

          <h2 className="font-bold text-xl text-slate-900 mb-2">
            Need More Than Account Creation?
          </h2>

          <p className="text-sm ae-text-steel leading-relaxed mb-5">
            We also help Amazon sellers with business banking,
            store management and professional Amazon training.
          </p>

          <div className="grid sm:grid-cols-3 gap-3">

            {[
              {
                label: "Business Bank Setup",
                page: "bank-setup",
              },
              {
                label: "Amazon Store Handling",
                page: "store-handling",
              },
              {
                label: "Amazon Seller Course",
                page: "amazon-course",
              },
            ].map((service) => (
              <button
                key={service.page}
                type="button"
                onClick={() => setPage(service.page)}
                className="flex items-center justify-between gap-3 text-left border ae-border-line rounded-xl p-4 text-sm font-semibold text-slate-800 hover:border-orange-400 hover:text-[var(--orange-dark)] transition-colors cursor-pointer"
              >
                <span>{service.label}</span>

                <ArrowRight
                  size={17}
                  className="ae-text-orange shrink-0"
                />
              </button>
            ))}

          </div>

        </section>

      </FadeIn>

      {/* Final call to action */}

      <FadeIn direction="up" delay={0.1}>

        <section className="ae-bg-navy rounded-2xl p-8 md:p-10 text-center text-white shadow-xl">

          <ShieldCheck
            size={36}
            className="text-orange-300 mx-auto mb-4"
          />

          <h2 className="ae-display text-2xl md:text-3xl mb-4">
            Ready to Start Selling on Amazon?
          </h2>

          <p className="text-white/80 text-sm md:text-base max-w-xl mx-auto mb-6 leading-relaxed">
            Start your Amazon Seller Account registration with
            professional guidance, transparent pricing and
            verification assistance from Ammar E-Commerce.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">

            <a
              href={LINKS.setup}
              target="_blank"
              rel="noopener noreferrer"
              className="ae-btn-primary font-bold px-8 py-3.5 rounded-full inline-flex items-center justify-center gap-2 text-sm shadow-lg"
            >
              <MessageCircle size={18} />
              Get Started for $30
              <ArrowRight size={16} />
            </a>

            <button
              type="button"
              onClick={() => setPage("contact")}
              className="border border-white/40 text-white hover:bg-white hover:text-[var(--navy)] transition-colors font-bold px-6 py-3.5 rounded-full text-sm cursor-pointer"
            >
              Contact Our Team
            </button>

          </div>

          <a
            href={LINKS.amazonRegistration}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-xs text-white/70 hover:text-white hover:underline mt-5"
          >
            Read Amazon's official registration guide
          </a>

        </section>

      </FadeIn>

    </div>
  );
}
