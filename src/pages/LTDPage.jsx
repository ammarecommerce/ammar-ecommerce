
import React, { useState } from "react";

import {
  CheckCircle2,
  ArrowRight,
  Building2,
  Calculator,
  Clock,
  ShieldCheck,
  FileText,
  MessageCircle,
  FolderCheck,
  CreditCard,
} from "lucide-react";

import {
  SectionEyebrow,
  PrimaryButton,
  OutlineButton,
} from "../components/UI";

import PackageCard from "../components/PackageCard";
import FAQItem from "../components/FAQItem";
import FadeIn from "../components/FadeIn";

import {
  LTD_PACKAGES,
  BUSINESS_INFO,
} from "../data/constants";

/* COMPANIES HOUSE GOVERNMENT FEES */

/* Digital filing fees effective from 1 February 2026.
   Confirm current fees before submitting applications. */

const incorporationFee = 100;
const confirmationStatementFee = 50;

/* FORMATION REQUIREMENTS */

const requirements = [
  "Proposed UK company name and alternative name options",
  "Director identification and residential address details",
  "Shareholder information and ownership percentages",
  "People with Significant Control (PSC) information",
  "Registered office address and registered email address",
  "Business activities and applicable SIC codes",
  "Companies House identity verification and personal codes, where required",
];

/* COMPANY FORMATION DOCUMENTS */

const companyDocuments = [
  {
    title: "Certificate of Incorporation",

    description:
      "Official Companies House document confirming your company's registration and company number.",
  },
  {
    title: "Memorandum of Association",

    description:
      "Official formation document confirming the subscribers' intention to establish the company.",
  },
  {
    title: "Articles of Association",

    description:
      "The company's constitutional rules governing its management and decision-making.",
  },
  {
    title: "Company Registration Details",

    description:
      "Registered company name, company number and relevant digital formation documents.",
  },
];

/* PACKAGE COMPARISON */

const packageComparison = [
  {
    name: "Companies House Registration",
    included: [true, true, true],
  },
  {
    name: "Registered Office - 1 Year",
    included: [true, true, true],
  },
  {
    name: "Certificate of Incorporation",
    included: [true, true, true],
  },
  {
    name: "Identity Verification Assistance",
    included: [true, true, true],
  },
  {
    name: "Memorandum & Articles of Association",
    included: [true, true, true],
  },
  {
    name: "Digital Company Documents",
    included: [true, true, true],
  },
  {
    name: "Business Bank Account Guidance",
    included: [false, true, true],
  },
  {
    name: "VAT Registration Assistance",
    included: [false, true, true],
  },
  {
    name: "Amazon UK/EU Account Guidance",
    included: [false, true, true],
  },
  {
    name: "Priority Setup Support",
    included: [false, true, true],
  },
  {
    name: "First-Year Confirmation Statement Filing",
    included: [false, false, true],
  },
  {
    name: "Annual Compliance Reminders",
    included: [false, false, true],
  },
  {
    name: "Discounted Website Design",
    included: [false, false, true],
  },
  {
    name: "Dedicated Account Manager",
    included: [false, false, true],
  },
];

/* UK COMPANY COMPLIANCE */

const complianceItems = [
  {
    icon: FileText,

    title: "Confirmation Statement",

    description:
      "Review and confirm your company information with Companies House at least once every 12 months. The current digital fee is £50 per annual payment period.",
  },
  {
    icon: FolderCheck,

    title: "Annual Company Accounts",

    description:
      "Prepare and submit annual accounts to Companies House. Dormant companies also have accounts filing obligations.",
  },
  {
    icon: CreditCard,

    title: "Corporation Tax",

    description:
      "Manage applicable HMRC registration, Corporation Tax reporting, tax payments and Company Tax Returns based on your company's activities.",
  },
  {
    icon: Building2,

    title: "Registered Office Renewal",

    description:
      "Maintain an appropriate registered office address in the UK jurisdiction where the company is incorporated and renew address services when required.",
  },
  {
    icon: ShieldCheck,

    title: "Identity Verification",

    description:
      "Ensure that company directors and people with significant control meet applicable Companies House identity verification requirements.",
  },
  {
    icon: CheckCircle2,

    title: "VAT Registration",

    description:
      "Review VAT registration requirements based on taxable turnover, business establishment and trading activities. VAT registration is not automatically included in company formation.",
  },
];

/* UK LTD FREQUENTLY ASKED QUESTIONS */

const ltdFAQs = [
  {
    q: "Can I register a UK LTD from Pakistan?",

    a: "Yes. UK company directors generally do not need to live in the United Kingdom. Your company must have an appropriate registered office address in its UK jurisdiction, and all applicable registration and identity verification requirements must be met.",
  },
  {
    q: "How long does UK company formation take?",

    a: "Companies House usually processes eligible standard online company registrations within 24 hours. Document preparation, identity verification and additional requirements can extend the total setup time.",
  },
  {
    q: "Do I need a UK residential address?",

    a: "Directors generally do not need a UK residential address. However, your company must have an appropriate registered office address in the UK jurisdiction where it is incorporated.",
  },
  {
    q: "What is the Companies House registration fee?",

    a: "The current standard digital incorporation fee is £100. This government fee is separate from our service fee. We confirm the applicable charges before submitting your application.",
  },
  {
    q: "Can you help with a UK business bank account?",

    a: "Yes. Banking application guidance is available in selected packages. Account approval depends on the financial institution's eligibility, verification and business requirements.",
  },
  {
    q: "What are the annual requirements for a UK LTD?",

    a: "UK limited companies generally have annual accounts and confirmation statement obligations, along with applicable Corporation Tax requirements. Registered office and other business services may also require renewal.",
  },
  {
    q: "Does a dormant UK company need to file accounts?",

    a: "Yes. Dormant companies must generally continue filing annual accounts and confirmation statements with Companies House. Separate Corporation Tax requirements depend on the company's HMRC status.",
  },
  {
    q: "Do I need VAT registration immediately?",

    a: "Not necessarily. VAT registration depends on your business establishment, taxable turnover and trading activities. We can help review the applicable registration requirements before you proceed.",
  },
];

/* PRICE FORMATTING */

const formatGBP = (amount) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(amount);

/* GENERATE WHATSAPP URL */

const getWhatsAppURL = (message) =>
  `https://wa.me/${BUSINESS_INFO.whatsapp}?text=` +
  encodeURIComponent(message);

/* LTD PAGE */

const LTDPage = ({ setPage }) => {

  /* CALCULATOR AND FAQ STATE */

  const [selectedPlan, setSelectedPlan] =
    useState("Growth");

  const [showAllFAQs, setShowAllFAQs] =
    useState(false);

  /* SELECTED PACKAGE */

  const currentPlan =
    LTD_PACKAGES.find(
      (plan) => plan.name === selectedPlan
    ) || LTD_PACKAGES[0];

  const serviceFee = Number(
    currentPlan.price.replace(/[^0-9.]/g, "")
  );

  const totalCost =
    serviceFee + incorporationFee;

  const visibleFAQs = showAllFAQs
    ? ltdFAQs
    : ltdFAQs.slice(0, 6);

  /* GENERAL CONSULTATION LINK */

  const whatsappUrl = getWhatsAppURL(
    "Hi, I would like to register a UK Limited company. Please share your formation packages and requirements."
  );

  /* PERSONALIZED QUOTATION LINK */

  const quoteUrl = getWhatsAppURL(
    `Hi, I am interested in the UK LTD ${currentPlan.name} package. The estimated formation cost is ${formatGBP(totalCost)}. Please confirm the final price and requirements.`
  );

  /* PACKAGE SELECTION */

  const handlePlanSelection = (plan) => {

    setSelectedPlan(plan.name);

    document
      .getElementById("ltd-calculator")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  /* CONTACT PAGE NAVIGATION */

  const navigateToContact = (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();

    setPage("contact");
  };

  return (

    <div className="w-full min-w-0 max-w-5xl mx-auto px-6 pt-6 pb-6">

      {/* UK LTD HERO SECTION */}

      <FadeIn direction="up" delay={0.1}>

        <SectionEyebrow>

          <Building2
            size={13}
            aria-hidden="true"
          />

          UK Company Formation

        </SectionEyebrow>

        <h1 className="ae-display text-4xl mb-4">

          Register your{" "}

          <span className="ae-text-orange">

            UK Limited company

          </span>{" "}

          from anywhere.

        </h1>

        <p className="ae-text-steel max-w-2xl mb-6">

          Establish your UK business with professional
          Companies House registration assistance.
          Our packages cover company formation,
          registered office services, business setup
          and ongoing compliance support.

        </p>

        {/* HERO BENEFITS */}

        <div className="flex flex-wrap gap-x-5 gap-y-2 mb-6">

          {[
            "Non-UK Resident Assistance",
            "Registered Office Services",
            "Transparent Pricing",
          ].map((benefit) => (

            <span
              key={benefit}
              className="inline-flex items-center gap-2 text-sm ae-text-steel"
            >

              <CheckCircle2
                size={16}
                className="text-emerald-600 shrink-0"
                aria-hidden="true"
              />

              {benefit}

            </span>

          ))}

        </div>

        {/* HERO BUTTONS */}

        <div className="flex flex-wrap items-center gap-2 mb-12">

          <PrimaryButton href="#ltd-plans">

            Compare Packages

            <ArrowRight
              size={16}
              aria-hidden="true"
            />

          </PrimaryButton>

          <OutlineButton href="#ltd-calculator">

            <Calculator
              size={16}
              aria-hidden="true"
            />

            Calculate Cost

          </OutlineButton>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#C0461C]"
          >

            <MessageCircle
              size={18}
              aria-hidden="true"
            />

            Talk to an Expert

          </a>

        </div>

      </FadeIn>

      {/* UK LTD FORMATION PACKAGES */}

      <section
        id="ltd-plans"
        className="scroll-mt-36"
      >

        <FadeIn direction="up" delay={0.1}>

          <SectionEyebrow>

            Formation Packages

          </SectionEyebrow>

          <h2 className="ae-display text-3xl mb-4">

            LTD Formation Packages

          </h2>

          <p className="ae-text-steel max-w-2xl mb-10">

            Choose a formation package based on your
            business goals, setup requirements and
            ongoing support needs.

          </p>

        </FadeIn>

        <FadeIn direction="up" delay={0.2}>

          <div className="grid md:grid-cols-3 gap-6 mb-16">

            {LTD_PACKAGES.map((pkg) => (

              <PackageCard
                key={pkg.name}
                pkg={pkg}
                setPage={setPage}
                onSelect={handlePlanSelection}
              />

            ))}

          </div>

        </FadeIn>

      </section>

      {/* UK LTD COST CALCULATOR */}

      <section
        id="ltd-calculator"
        className="scroll-mt-36"
      >

        <FadeIn direction="up" delay={0.1}>

          <SectionEyebrow>

            <Calculator
              size={13}
              aria-hidden="true"
            />

            Formation Cost Calculator

          </SectionEyebrow>

          <h2 className="ae-display text-3xl mb-4">

            Calculate your LTD formation cost

          </h2>

          <p className="ae-text-steel max-w-2xl mb-8">

            Select your preferred package to view the
            estimated initial company registration cost.

          </p>

          <div className="ae-card rounded-2xl p-4 md:p-6 mb-16">

            <div className="grid md:grid-cols-2 gap-6 items-stretch">

              {/* PACKAGE SELECTION */}

              <div className="min-w-0">

                <label
                  htmlFor="ltd-formation-plan"
                  className="block text-sm font-bold ae-text-navy mb-2"
                >

                  Select Formation Package

                </label>

                <select
                  id="ltd-formation-plan"
                  value={selectedPlan}
                  onChange={(event) =>
                    setSelectedPlan(event.target.value)
                  }
                  className="ae-input mb-6"
                >

                  {LTD_PACKAGES.map((pkg) => (

                    <option
                      key={pkg.name}
                      value={pkg.name}
                    >

                      {pkg.name} - {pkg.price}

                    </option>

                  ))}

                </select>

                {/* SELECTED PACKAGE FEATURES */}

                <h3 className="font-bold ae-text-navy text-sm mb-3">

                  Included in {currentPlan.name}

                </h3>

                <ul className="space-y-3">

                  {currentPlan.features.map((feature) => (

                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm ae-text-steel"
                    >

                      <CheckCircle2
                        size={16}
                        className="text-emerald-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />

                      {feature}

                    </li>

                  ))}

                </ul>

              </div>

              {/* CALCULATED TOTAL */}

              <div className="ae-bg-navy rounded-xl p-6 text-white flex flex-col min-w-0">

                <h3 className="font-bold text-lg mb-4">

                  Your Estimated Cost

                </h3>

                <div className="space-y-3">

                  <div className="flex justify-between items-center gap-3 text-sm">

                    <span className="text-white/75">

                      {currentPlan.name} Package

                    </span>

                    <span className="font-semibold">

                      {formatGBP(serviceFee)}

                    </span>

                  </div>

                  <div className="flex justify-between items-center gap-3 text-sm">

                    <span className="text-white/75">

                      Companies House Fee

                    </span>

                    <span className="font-semibold">

                      {formatGBP(incorporationFee)}

                    </span>

                  </div>

                </div>

                <div className="border-t border-white/20 my-6" />

                <p className="text-sm text-white/75 mb-2">

                  Estimated Formation Total

                </p>

                <div
                  className="ae-display text-4xl mb-4"
                  aria-live="polite"
                >

                  {formatGBP(totalCost)}{" "}

                  <span className="text-sm font-semibold">

                    GBP

                  </span>

                </div>

                <p className="text-xs text-white/75 leading-relaxed mb-6">

                  This estimate includes the selected
                  service package and standard digital
                  incorporation fee. Additional services,
                  annual fees and renewals are separate.

                </p>

                <div className="mt-auto">

                  <a
                    href={quoteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ae-btn-primary w-full inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold"
                  >

                    <MessageCircle
                      size={18}
                      aria-hidden="true"
                    />

                    Get Exact Quote

                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                    />

                  </a>

                </div>

              </div>

            </div>

            <p className="mt-4 text-xs ae-text-steel">

              Government fees are subject to change.
              Final pricing and package inclusions will
              be confirmed before filing.

            </p>

          </div>

        </FadeIn>

      </section>

      {/* PACKAGE COMPARISON TABLE */}

      <FadeIn direction="up" delay={0.1}>

        <SectionEyebrow>

          Compare Your Options

        </SectionEyebrow>

        <h2 className="ae-display text-3xl mb-4">

          UK LTD package comparison

        </h2>

        <p className="ae-text-steel max-w-2xl mb-8">

          Compare the services offered in each UK company
          formation package before making your decision.

        </p>

        <div className="ae-card rounded-2xl w-full max-w-full min-w-0 overflow-x-auto overscroll-x-contain ae-scrollbar mb-16">

          <table className="w-full min-w-[600px] text-sm">

            <thead>

              <tr className="ae-bg-paper-dim">

                <th
                  scope="col"
                  className="p-4 text-left font-bold"
                >

                  Included Services

                </th>

                {LTD_PACKAGES.map((plan) => (

                  <th
                    key={plan.name}
                    scope="col"
                    className={`p-4 text-center ${
                      plan.highlighted
                        ? "ae-bg-navy text-white"
                        : "ae-text-navy"
                    }`}
                  >

                    <div className="font-bold">

                      {plan.name}

                    </div>

                    <div className="mt-1 text-lg font-bold">

                      {plan.price}

                    </div>

                    <div className="text-[11px] font-normal">

                      + government fee

                    </div>

                  </th>

                ))}

              </tr>

            </thead>

            <tbody>

              {packageComparison.map((feature) => (

                <tr
                  key={feature.name}
                  className="border-t ae-border-line"
                >

                  <th
                    scope="row"
                    className="p-4 text-left font-medium text-slate-800"
                  >

                    {feature.name}

                  </th>

                  {feature.included.map(
                    (included, index) => (

                      <td
                        key={LTD_PACKAGES[index].name}
                        className="p-4 text-center"
                      >

                        {included ? (

                          <span className="inline-flex items-center">

                            <CheckCircle2
                              size={19}
                              className="text-emerald-600"
                              aria-hidden="true"
                            />

                            <span className="sr-only">

                              Included

                            </span>

                          </span>

                        ) : (

                          <span
                            className="text-slate-400"
                            aria-label="Not listed in this plan"
                          >

                            -

                          </span>

                        )}

                      </td>

                    )
                  )}

                </tr>

              ))}

            </tbody>

          </table>

          <p className="text-xs ae-text-steel p-4 border-t ae-border-line bg-slate-50">

            Banking, marketplace and VAT applications
            are subject to applicable eligibility and
            approval requirements. Confirmation statement
            government fees should be confirmed separately.

          </p>

        </div>

      </FadeIn>

      {/* ORIGINAL PACKAGE INFORMATION */}

      <FadeIn direction="up" delay={0.3}>

        <div className="grid md:grid-cols-2 gap-6">

          {/* INCLUDED IN EVERY PACKAGE */}

          <div className="ae-card rounded-xl p-8">

            <h2 className="font-bold text-lg mb-3">

              What's included in every LTD package

            </h2>

            <ul className="space-y-2 text-sm ae-text-steel">

              {[
                "Companies House registration and company number",
                "Registered office address for one year",
                "Certificate of incorporation and company documents",
                "Guidance on director and shareholder setup",
              ].map((item) => (

                <li
                  key={item}
                  className="flex gap-2"
                >

                  <CheckCircle2
                    size={16}
                    className="ae-text-orange shrink-0 mt-0.5"
                    aria-hidden="true"
                  />

                  {item}

                </li>

              ))}

            </ul>

          </div>

          {/* IMPORTANT FEE INFORMATION */}

          <div className="ae-card rounded-xl p-8">

            <h2 className="font-bold text-lg mb-3">

              Good to Know

            </h2>

            <p className="text-sm ae-text-steel mb-3">

              Companies House charges its registration
              fee separately from our service price.
              The current standard digital incorporation
              fee is {formatGBP(incorporationFee)}.

            </p>

            <p className="text-sm ae-text-steel">

              The current digital confirmation statement
              fee is {formatGBP(confirmationStatementFee)}
              {" "}per annual payment period. We will confirm
              applicable government fees and renewal charges
              before you proceed.

            </p>

            <a
              href="https://www.gov.uk/government/publications/companies-house-fees/companies-house-fees"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C0461C] hover:underline"
            >

              View Official Companies House Fees

              <ArrowRight
                size={13}
                aria-hidden="true"
              />

            </a>

          </div>

        </div>

      </FadeIn>

      {/* FORMATION REQUIREMENTS AND PROCESSING */}

      <FadeIn direction="up" delay={0.2}>

        <div className="mt-10 bg-white rounded-2xl p-4 md:p-6 shadow-sm border ae-border-line mb-6">

          <div className="grid md:grid-cols-2 gap-8 items-start">

            {/* REQUIREMENTS */}

            <div>

              <SectionEyebrow>

                Prerequisites

              </SectionEyebrow>

              <h2 className="text-2xl font-bold text-slate-900 mb-4">

                Requirements for LTD Formation

              </h2>

              <p className="text-sm ae-text-steel leading-relaxed mb-6">

                Our team will guide you through the
                information and documentation required
                to register your UK company.

              </p>

              <ul className="space-y-3">

                {requirements.map((requirement) => (

                  <li
                    key={requirement}
                    className="flex items-start gap-3 text-sm font-medium text-slate-700"
                  >

                    <CheckCircle2
                      size={18}
                      className="text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />

                    {requirement}

                  </li>

                ))}

              </ul>

              <p className="mt-4 text-xs ae-text-steel">

                Identification documents and personal
                verification codes should only be shared
                through an agreed secure process.

              </p>

            </div>

            {/* PROCESSING TIMELINE */}

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">

              <div className="flex items-center gap-3 border-b border-slate-200 pb-3">

                <Clock
                  size={24}
                  className="ae-text-orange shrink-0"
                  aria-hidden="true"
                />

                <h3 className="font-bold text-slate-900 text-lg">

                  Formation Timeline

                </h3>

              </div>

              {[
                {
                  title: "Document Preparation",
                  time: "Depends on requirements",
                },
                {
                  title: "Identity Verification",
                  time: "Before registration",
                },
                {
                  title: "Digital Incorporation",
                  time: "Usually within 24 hours",
                },
                {
                  title: "Business Banking",
                  time: "Subject to provider approval",
                },
              ].map((item) => (

                <div
                  key={item.title}
                  className="flex flex-wrap justify-between items-center gap-2 bg-white p-3 rounded-xl border border-slate-100"
                >

                  <span className="text-sm font-semibold text-slate-800">

                    {item.title}

                  </span>

                  <span className="text-xs font-semibold text-[#C0461C]">

                    {item.time}

                  </span>

                </div>

              ))}

              <p className="text-xs ae-text-steel leading-relaxed">

                Companies House processing times are
                estimates and may vary. The total setup
                time depends on document readiness and
                any additional verification requirements.

              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold"
              >

                <MessageCircle
                  size={18}
                  aria-hidden="true"
                />

                Consult LTD Expert

              </a>

            </div>

          </div>

        </div>

      </FadeIn>

      {/* COMPANY FORMATION DOCUMENTS */}

      <FadeIn direction="up" delay={0.2}>

        <section className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border ae-border-line mb-16">

          <div className="text-center max-w-2xl mx-auto mb-10">

            <SectionEyebrow>

              Formation Deliverables

            </SectionEyebrow>

            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">

              What documents will you receive?

            </h2>

            <p className="text-sm ae-text-steel">

              Essential company documents following
              successful Companies House registration.

            </p>

          </div>

          <div className="grid md:grid-cols-2 gap-4">

            {companyDocuments.map((document) => (

              <article
                key={document.title}
                className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100"
              >

                <FolderCheck
                  size={20}
                  className="text-emerald-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />

                <div>

                  <h3 className="font-semibold text-sm md:text-base text-slate-800">

                    {document.title}

                  </h3>

                  <p className="mt-1 text-xs leading-relaxed ae-text-steel">

                    {document.description}

                  </p>

                </div>

              </article>

            ))}

          </div>

        </section>

      </FadeIn>

      {/* ONGOING UK COMPANY COMPLIANCE */}

      <section className="mt-10">

        <FadeIn direction="up" delay={0.1}>

          <SectionEyebrow>

            Ongoing Company Compliance

          </SectionEyebrow>

          <h2 className="ae-display text-3xl mb-4">

            What happens after company registration?

          </h2>

          <p className="ae-text-steel max-w-2xl mb-8">

            Registering your company is the first step.
            UK limited companies also have ongoing
            reporting, verification and tax obligations.

          </p>

        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6">

          {complianceItems.map((item, index) => {

            const Icon = item.icon;

            return (

              <FadeIn
                key={item.title}
                direction="up"
                delay={0.1 * (index + 1)}
              >

                <article className="ae-card rounded-xl p-6 h-full">

                  <Icon
                    size={24}
                    className="ae-text-orange mb-3"
                    aria-hidden="true"
                  />

                  <h3 className="font-bold ae-text-navy mb-2">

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

        {/* IMPORTANT IDENTITY VERIFICATION NOTICE */}

        <FadeIn direction="up" delay={0.2}>

          <div className="mt-6 ae-card rounded-xl p-6">

            <h3 className="flex items-center gap-2 font-bold ae-text-navy mb-2">

              <ShieldCheck
                size={19}
                className="ae-text-orange"
                aria-hidden="true"
              />

              Important Identity Verification Requirements

            </h3>

            <p className="text-sm ae-text-steel leading-relaxed">

              Companies House requires identity verification
              for new directors and applicable people with
              significant control. We provide guidance with
              the verification process and explain the
              requirements before your company is registered.

            </p>

            <a
              href="https://www.gov.uk/guidance/verifying-your-identity-for-companies-house"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C0461C] hover:underline"
            >

              View Official Verification Guidance

              <ArrowRight
                size={13}
                aria-hidden="true"
              />

            </a>

          </div>

        </FadeIn>

      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}

      <section className="mt-10">

        <FadeIn direction="up" delay={0.1}>

          <SectionEyebrow>

            Common Questions

          </SectionEyebrow>

          <h2 className="ae-display text-3xl mb-10">

            Frequently Asked Questions

          </h2>

        </FadeIn>

        <div
          id="ltd-faqs"
          className="grid md:grid-cols-2 gap-4 items-start"
        >

          {visibleFAQs.map((faq, index) => (

            <FadeIn
              key={faq.q}
              direction="up"
              delay={0.05 * (index + 1)}
            >

              <FAQItem
                q={faq.q}
                a={faq.a}
              />

            </FadeIn>

          ))}

        </div>

        {ltdFAQs.length > 6 && (

          <div className="mt-8 flex justify-center">

            <OutlineButton
              onClick={() =>
                setShowAllFAQs(
                  (previous) => !previous
                )
              }
              aria-expanded={showAllFAQs}
              aria-controls="ltd-faqs"
            >

              {showAllFAQs
                ? "Show Less FAQs"
                : "View More FAQs"}

              <ArrowRight
                size={16}
                aria-hidden="true"
              />

            </OutlineButton>

          </div>

        )}

      </section>

      {/* FINAL CALL TO ACTION */}

      <FadeIn direction="up" delay={0.2}>

        <section className="mt-10 ae-bg-navy rounded-2xl p-6 md:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

          <div className="min-w-0">

            <h2 className="ae-display text-2xl md:text-3xl mb-3">

              Ready to register your UK LTD?

            </h2>

            <p className="text-white/75 text-sm max-w-xl">

              Discuss your requirements with our team
              and receive professional assistance with
              your UK company formation and business
              setup journey.

            </p>

          </div>

          <div className="flex flex-wrap gap-2 max-w-full">

            <PrimaryButton
              href={whatsappUrl}
            >

              <MessageCircle
                size={17}
                aria-hidden="true"
              />

              WhatsApp Us

            </PrimaryButton>

            <OutlineButton
              href="/contact"
              onClick={navigateToContact}
              className="!border-white !text-white hover:!bg-white hover:!text-[var(--navy)]"
            >

              Contact Us

            </OutlineButton>

          </div>

        </section>

      </FadeIn>

    </div>

  );
};

export default LTDPage;
