
import React, { useState } from "react";

import {
  CheckCircle2,
  Clock,
  Building2,
  FolderCheck,
  MessageCircle,
  ArrowRight,
  Calculator,
  ShieldCheck,
  FileText,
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
  LLC_PLANS,
  LLC_PACKAGES,
  STATES,
  BUSINESS_INFO,
  PRICING_NOTICES,
} from "../data/constants";

/* LLC FORMATION REQUIREMENTS */

const requirements = [
  "Valid passport copy for identity verification",
  "Proposed LLC name and alternative name options",
  "Owner's physical residential address",
  "Active email address and contact number",
  "Business activity and intended marketplace",
  "US phone number, if required for additional services",
];

/* FORMATION DOCUMENTS AND SERVICES */

const deliverables = [
  {
    title: "Articles of Organization",
    description:
      "Official state formation documents issued after successful company registration.",
  },
  {
    title: "IRS EIN Confirmation",
    description:
      "Official EIN confirmation documentation following successful IRS processing.",
  },
  {
    title: "Customized Operating Agreement",
    description:
      "A document outlining your LLC ownership and management arrangements, where included.",
  },
  {
    title: "Registered Agent Service",
    description:
      "One year of registered agent service as included in your selected formation package.",
  },
  {
    title: "US Business Address",
    description:
      "Business address services based on the selected package and address provider terms.",
  },
  {
    title: "Seller Permit Assistance",
    description:
      "Sales tax registration or resale certificate assistance where applicable to your business.",
  },
];

/* ESTIMATED PROCESSING TIMES */

const processingTimes = [
  {
    title: "State LLC Filing",
    time: "2-5 Business Days",
  },
  {
    title: "EIN Application",
    time: "10-15 Business Days",
  },
  {
    title: "Core Business Setup",
    time: "2-3 Weeks Target",
  },
];

/* FORMATION PLAN COMPARISON */

const packageComparison = [
  {
    name: "LLC Formation",
    included: [true, true, true],
  },
  {
    name: "EIN Application Assistance",
    included: [true, true, true],
  },
  {
    name: "Registered Agent - 1 Year",
    included: [true, true, true],
  },
  {
    name: "Business Banking Assistance",
    included: [true, true, true],
  },
  {
    name: "Lifetime Customer Support",
    included: [true, true, true],
  },
  {
    name: "Unique Business Address",
    included: [false, true, true],
  },
  {
    name: "Amazon Account Setup Assistance",
    included: [false, true, true],
  },
  {
    name: "ITIN Application Assistance",
    included: [false, true, true],
  },
  {
    name: "Seller Permit Assistance",
    included: [false, false, true],
  },
  {
    name: "State Tax Registration",
    included: [false, false, true],
  },
  {
    name: "First-Year Federal Tax Filing",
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

/* LLC COMPLIANCE REQUIREMENTS */

const complianceItems = [
  {
    icon: FileText,

    title: "Federal Tax Reporting",

    description:
      "Your federal reporting obligations depend on your LLC's tax classification, ownership and business activities. Foreign-owned disregarded entities may need Form 5472 with a pro forma Form 1120.",
  },
  {
    icon: Building2,

    title: "State Annual Requirements",

    description:
      "Annual reports, franchise taxes and state information filings depend on your formation state and business circumstances.",
  },
  {
    icon: ShieldCheck,

    title: "Registered Agent Renewal",

    description:
      "Maintain an eligible registered agent in your formation state. Registered agent and business address services may require separate renewals.",
  },
  {
    icon: CreditCard,

    title: "Sales Tax Compliance",

    description:
      "Sales tax registration and reporting requirements depend on your business activities, state nexus and applicable marketplace rules.",
  },
];

/* LLC FREQUENTLY ASKED QUESTIONS */

const llcFAQs = [
  {
    q: "Can I register a US LLC from Pakistan?",

    a: "Yes. Non-US residents can generally establish a US LLC remotely. Our team assists with company formation, registered agent services, EIN applications and other business setup requirements.",
  },
  {
    q: "Do I need an SSN to form a US LLC?",

    a: "A Social Security Number is generally not required to form a US LLC. EIN applications, banking and marketplace verification may have additional eligibility and documentation requirements.",
  },
  {
    q: "Which state is best for my LLC?",

    a: "The right state depends on your operating location, business activities, formation costs, privacy preferences and ongoing compliance obligations. We help you compare your options before filing.",
  },
  {
    q: "Is a business bank account guaranteed?",

    a: "No. We provide professional assistance with business banking applications. Final approval is determined by the financial institution based on its eligibility and verification requirements.",
  },
  {
    q: "Is an ITIN mandatory for LLC owners?",

    a: "No. An ITIN is issued for eligible individuals who have a US federal tax purpose and cannot obtain an SSN. It is not a universal LLC formation requirement.",
  },
  {
    q: "What are the annual costs of maintaining an LLC?",

    a: "Annual costs vary according to your formation state, registered agent service, business address, tax filing requirements and other services. We recommend reviewing renewal costs before selecting a package.",
  },
  {
    q: "Do US LLCs need to file a BOI report?",

    a: "Under current FinCEN regulations, companies formed in the United States are exempt from BOI reporting. Certain foreign-formed entities registered in the United States may have separate obligations.",
  },
  {
    q: "Do you provide tax filing services after formation?",

    a: "Yes. We offer assistance with applicable federal tax returns, state tax filings, annual compliance and sales tax reporting. The required services depend on your company structure and business activities.",
  },
];

/* PRICE FORMATTING */

const formatUSD = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);

/* CONVERT PRICE STRING TO NUMBER */

const getNumericPrice = (price) =>
  Number(String(price).replace(/[^0-9.]/g, ""));

/* GENERATE WHATSAPP LINK */

const getWhatsAppURL = (message) =>
  `https://wa.me/${BUSINESS_INFO.whatsapp}?text=` +
  encodeURIComponent(message);

/* LLC PAGE */

const LLCPage = ({ setPage }) => {

  /* CALCULATOR STATE */

  const [selectedState, setSelectedState] =
    useState("WY");

  const [selectedPlan, setSelectedPlan] =
    useState("Growth");

  const [showAllFAQs, setShowAllFAQs] =
    useState(false);

  /* SELECTED CALCULATOR DATA */

  const currentState =
    STATES.find(
      (state) =>
        state.stateCode === selectedState
    ) || STATES[0];

  const currentPlan =
    LLC_PLANS.find(
      (plan) =>
        plan.name === selectedPlan
    ) || LLC_PLANS[0];

  const serviceFee =
    getNumericPrice(currentPlan.price);

  const stateFee =
    currentState.filingFee ??
    getNumericPrice(currentState.fee);

  const totalCost = serviceFee + stateFee;

  const visibleFAQs = showAllFAQs
    ? llcFAQs
    : llcFAQs.slice(0, 6);

  /* GENERAL CONSULTATION LINK */

  const whatsappUrl = getWhatsAppURL(
    "Hi, I would like to register a US LLC. Please share more details about your formation services."
  );

  /* PERSONALIZED CALCULATOR QUOTE */

  const quoteUrl = getWhatsAppURL(
    `Hi, I am interested in the ${currentState.state} LLC ${currentPlan.name} package. The estimated formation cost is ${formatUSD(totalCost)}. Please confirm the complete pricing and requirements.`
  );

  /* SCROLL TO CALCULATOR */

  const scrollToCalculator = () => {
    document
      .getElementById("llc-calculator")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  /* HANDLE FORMATION PACKAGE SELECTION */

  const handlePlanSelection = (plan) => {
    setSelectedPlan(plan.name);
    scrollToCalculator();
  };

  /* SELECT STATE FROM COMPARISON TABLE */

  const handleStateSelection = (state) => {
    setSelectedState(state.stateCode);
    scrollToCalculator();
  };

  /* HANDLE CONTACT NAVIGATION */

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

      {/* LLC HERO SECTION */}

      <FadeIn direction="up" delay={0.1}>

        <SectionEyebrow>

          <Building2
            size={13}
            aria-hidden="true"
          />

          US Company Formation

        </SectionEyebrow>

        <h1 className="ae-display text-3xl md:text-5xl mb-4 font-extrabold text-slate-900">

          Start your US LLC{" "}

          <span className="ae-text-orange">

            from anywhere.

          </span>

        </h1>

        <p className="ae-text-steel max-w-2xl mb-4 text-base md:text-lg">

          Establish your international business with
          professional USA LLC formation assistance.
          From state registration and EIN applications to
          business banking and ongoing compliance,
          our team helps you through every stage.

        </p>

        {/* HERO BENEFITS */}

        <div className="flex flex-wrap gap-x-5 gap-y-2 mb-6">

          {[
            "Non-US Resident Assistance",
            "Transparent Pricing",
            "Dedicated Support",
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

        {/* HERO ACTION BUTTONS */}

        <div className="flex flex-wrap items-center gap-2 mb-10">

          <PrimaryButton href="#llc-plans">

            Compare Packages

            <ArrowRight
              size={16}
              aria-hidden="true"
            />

          </PrimaryButton>

          <OutlineButton href="#llc-calculator">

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

      {/* LLC FORMATION PLANS */}

      <section
        id="llc-plans"
        className="scroll-mt-36"
      >

        <FadeIn direction="up" delay={0.1}>

          <SectionEyebrow>

            Formation Packages

          </SectionEyebrow>

          <h2 className="ae-display text-3xl mb-4 text-slate-900">

            Choose the right plan for your business

          </h2>

          <p className="ae-text-steel max-w-2xl mb-10 text-base">

            Select a package based on your business
            requirements. Each plan offers a different
            level of formation, banking, tax and business
            setup assistance.

          </p>

        </FadeIn>

        <FadeIn direction="up" delay={0.2}>

          <div className="grid md:grid-cols-3 gap-6 mb-16">

            {LLC_PLANS.map((pkg) => (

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

      {/* INTERACTIVE LLC COST CALCULATOR */}

      <section
        id="llc-calculator"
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

          <h2 className="ae-display text-3xl mb-4 text-slate-900">

            Calculate your LLC formation cost

          </h2>

          <p className="ae-text-steel max-w-2xl mb-8">

            Choose your preferred state and formation plan
            to calculate your estimated initial setup cost.

          </p>

          <div className="ae-card rounded-2xl p-4 md:p-6 mb-16">

            <div className="grid md:grid-cols-2 gap-6 items-stretch">

              {/* CALCULATOR OPTIONS */}

              <div>

                {/* STATE SELECTION */}

                <label
                  htmlFor="formation-state"
                  className="block text-sm font-bold ae-text-navy mb-2"
                >

                  Select Formation State

                </label>

                <select
                  id="formation-state"
                  value={selectedState}
                  onChange={(event) =>
                    setSelectedState(event.target.value)
                  }
                  className="ae-input mb-6"
                >

                  {STATES.map((state) => (

                    <option
                      key={state.stateCode}
                      value={state.stateCode}
                    >

                      {state.state} - {state.fee}

                    </option>

                  ))}

                </select>

                {/* PLAN SELECTION */}

                <label
                  htmlFor="formation-plan"
                  className="block text-sm font-bold ae-text-navy mb-2"
                >

                  Select Formation Package

                </label>

                <select
                  id="formation-plan"
                  value={selectedPlan}
                  onChange={(event) =>
                    setSelectedPlan(event.target.value)
                  }
                  className="ae-input mb-6"
                >

                  {LLC_PLANS.map((plan) => (

                    <option
                      key={plan.name}
                      value={plan.name}
                    >

                      {plan.name} - {plan.price}

                    </option>

                  ))}

                </select>

                {/* SELECTED STATE INFORMATION */}

                <div className="rounded-xl border ae-border-line bg-[#FBF9F5] p-4">

                  <h3 className="font-bold text-sm ae-text-navy mb-2">

                    About {currentState.state}

                  </h3>

                  <p className="text-sm ae-text-steel mb-3">

                    {currentState.bestFor}

                  </p>

                  <p className="text-xs ae-text-steel">

                    <strong>
                      Ongoing state requirements:
                    </strong>{" "}

                    {currentState.annual}

                  </p>

                </div>

              </div>

              {/* CALCULATED PRICE */}

              <div
                className="ae-bg-navy rounded-xl p-6 text-white flex flex-col"
                aria-live="polite"
              >

                <h3 className="font-bold text-lg mb-4">

                  Your Estimated Cost

                </h3>

                <div className="space-y-3">

                  <div className="flex justify-between items-center gap-3 text-sm">

                    <span className="text-white/75">

                      {currentPlan.name} Package

                    </span>

                    <span className="font-semibold">

                      {formatUSD(serviceFee)}

                    </span>

                  </div>

                  <div className="flex justify-between items-center gap-3 text-sm">

                    <span className="text-white/75">

                      {currentState.state} Filing Fee

                    </span>

                    <span className="font-semibold">

                      {formatUSD(stateFee)}

                    </span>

                  </div>

                </div>

                <div className="border-t border-white/20 my-6" />

                <p className="text-sm text-white/75 mb-2">

                  Estimated Formation Total

                </p>

                <div className="ae-display text-4xl mb-4">

                  {formatUSD(totalCost)}{" "}

                  <span className="text-sm font-semibold">

                    USD

                  </span>

                </div>

                <p className="text-xs text-white/75 leading-relaxed mb-6">

                  This estimate includes the selected service
                  fee and listed state filing fee. Additional
                  charges, optional services and annual
                  renewals are not included.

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

              This calculator applies to the three standard
              formation plans. State-specific complete packages
              are priced separately below.

            </p>

          </div>

        </FadeIn>

      </section>

      {/* PACKAGE COMPARISON TABLE */}

      <FadeIn direction="up" delay={0.1}>

        <SectionEyebrow>

          Compare Your Options

        </SectionEyebrow>

        <h2 className="ae-display text-3xl mb-4 text-slate-900">

          LLC package comparison

        </h2>

        <p className="ae-text-steel max-w-2xl mb-8">

          Compare the features included in each formation
          plan before selecting your package.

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

                {LLC_PLANS.map((plan) => (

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

                      + state fee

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
                        key={LLC_PLANS[index].name}
                        className="p-4 text-center"
                      >

                        {included ? (

                          <span className="inline-flex flex-col items-center gap-1">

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

            Application-based services are subject to
            eligibility and approval. Confirm all package
            inclusions before placing an order.

          </p>

        </div>

      </FadeIn>

      {/* REQUIREMENTS AND PROCESSING TIMES */}

      <FadeIn direction="up" delay={0.3}>

        <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border ae-border-line mb-6">

          <div className="grid md:grid-cols-2 gap-8 items-start">

            {/* REQUIREMENTS */}

            <div>

              <span className="text-xs font-bold tracking-wider text-[#C0461C] bg-orange-100 px-3 py-1 rounded-full uppercase">

                Prerequisites

              </span>

              <h2 className="text-2xl font-bold text-slate-900 mt-3 mb-4">

                Requirements for LLC Formation

              </h2>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">

                The following information helps our team
                prepare your formation request. Additional
                documentation may be required depending on
                your selected services.

              </p>

              <ul className="space-y-3">

                {requirements.map((requirement) => (

                  <li
                    key={requirement}
                    className="flex items-start gap-3 text-slate-700 text-sm font-medium"
                  >

                    <CheckCircle2
                      className="text-emerald-600 shrink-0 mt-0.5"
                      size={18}
                      aria-hidden="true"
                    />

                    <span>

                      {requirement}

                    </span>

                  </li>

                ))}

              </ul>

              <p className="mt-4 text-xs ae-text-steel">

                Sensitive identification documents should
                only be provided through an agreed secure
                submission method.

              </p>

            </div>

            {/* TIMELINE BOX */}

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">

              <div className="flex items-center gap-3 border-b border-slate-200 pb-3">

                <Clock
                  className="ae-text-orange shrink-0"
                  size={24}
                  aria-hidden="true"
                />

                <h3 className="font-bold text-slate-900 text-lg">

                  Estimated Processing Times

                </h3>

              </div>

              <div className="space-y-3 text-sm">

                {processingTimes.map((item) => (

                  <div
                    key={item.title}
                    className="flex flex-wrap justify-between items-center gap-2 bg-white p-3 rounded-xl border border-slate-100"
                  >

                    <span className="font-semibold text-slate-800">

                      {item.title}

                    </span>

                    <span className="ae-mono text-xs font-bold text-[#C0461C] bg-orange-50 px-2.5 py-1 rounded-full">

                      {item.time}

                    </span>

                  </div>

                ))}

              </div>

              <p className="text-xs ae-text-steel leading-relaxed">

                These are service planning estimates,
                not guaranteed government processing times.
                State approvals, EIN issuance and additional
                third-party verification may take longer.

              </p>

              <div className="pt-2">

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ae-btn-primary w-full font-bold py-3 rounded-xl transition-all inline-flex items-center justify-center gap-3 text-sm shadow-md px-2"
                >

                  <MessageCircle
                    size={22}
                    aria-hidden="true"
                  />

                  Consult LLC Expert

                </a>

              </div>

            </div>

          </div>

        </div>

      </FadeIn>

      {/* LLC FORMATION DOCUMENTS */}

      <FadeIn direction="up" delay={0.4}>

        <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border ae-border-line mb-16">

          <div className="text-center max-w-2xl mx-auto mb-10">

            <span className="text-xs font-bold tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full uppercase">

              Formation Deliverables

            </span>

            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-3 mb-3">

              What you can receive

            </h2>

            <p className="text-slate-600 text-sm">

              Essential company documents and business setup
              services based on your selected package and
              applicable approval requirements.

            </p>

          </div>

          <div className="grid md:grid-cols-2 gap-4">

            {deliverables.map((item) => (

              <div
                key={item.title}
                className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100"
              >

                <FolderCheck
                  className="text-emerald-600 shrink-0 mt-0.5"
                  size={20}
                  aria-hidden="true"
                />

                <div>

                  <h3 className="text-slate-800 font-semibold text-sm md:text-base">

                    {item.title}

                  </h3>

                  <p className="mt-1 text-xs ae-text-steel leading-relaxed">

                    {item.description}

                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </FadeIn>

      {/* STATE COMPARISON TABLE */}

      <section
        id="state-comparison"
        className="scroll-mt-36"
      >

        <FadeIn direction="up" delay={0.2}>

          <SectionEyebrow>

            Choosing a State

          </SectionEyebrow>

          <h2 className="ae-display text-3xl mb-4 font-bold text-slate-900">

            Compare LLC formation by state

          </h2>

          <p className="ae-text-steel max-w-2xl mb-8">

            Compare five commonly requested states based
            on their formation fees, annual requirements,
            public disclosure and processing considerations.
            Our team can also discuss formation in other
            US states.

          </p>

          <div className="ae-card rounded-2xl overflow-x-auto ae-scrollbar mb-16">

            <table className="w-full text-sm min-w-[720px]">

              <thead>

                <tr className="ae-bg-paper-dim text-left">

                  <th scope="col" className="p-4 font-bold">
                    State
                  </th>

                  <th scope="col" className="p-4 font-bold">
                    State Filing Fee
                  </th>

                  <th scope="col" className="p-4 font-bold">
                    Annual State Costs
                  </th>

                  <th scope="col" className="p-4 font-bold">
                    Public Disclosure
                  </th>

                  <th scope="col" className="p-4 font-bold">
                    Best For
                  </th>

                  <th scope="col" className="p-4 font-bold">
                    Processing Time
                  </th>

                </tr>

              </thead>

              <tbody>

                {STATES.map((state) => (

                  <tr
                    key={state.state}
                    className="border-t ae-border-line hover:bg-slate-50 transition-colors"
                  >

                    <td className="p-4">

                      <div className="font-bold ae-text-navy">

                        {state.state}

                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleStateSelection(state)
                        }
                        className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#C0461C] hover:underline"
                      >

                        Calculate

                        <ArrowRight
                          size={12}
                          aria-hidden="true"
                        />

                      </button>

                    </td>

                    <td className="p-4 ae-mono font-semibold">

                      {state.fee}

                    </td>

                    <td className="p-4">

                      {state.annual}

                    </td>

                    <td className="p-4">

                      {state.privacy}

                    </td>

                    <td className="p-4 ae-text-steel">

                      {state.bestFor}

                    </td>

                    <td className="p-4 ae-text-steel font-medium">

                      {state.speed}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

            <div className="text-xs ae-text-steel p-4 border-t ae-border-line bg-slate-50 space-y-2">

              <p>

                {PRICING_NOTICES.stateFees}

              </p>

              <p>

                {PRICING_NOTICES.texas}

              </p>

              <p>

                Annual state costs do not include separate
                registered agent, address, tax preparation
                or other service renewal charges.

              </p>

            </div>

          </div>

        </FadeIn>

      </section>

      {/* STATE-SPECIFIC COMPLETE PACKAGES */}

      <FadeIn direction="up" delay={0.2}>

        <section className="mt-10">

          <SectionEyebrow>

            Complete LLC Packages

          </SectionEyebrow>

          <h2 className="ae-display text-3xl mb-4 font-bold text-slate-900">

            Texas, Florida & Wyoming Complete Packages

          </h2>

          <p className="ae-text-steel max-w-2xl mb-10">

            Explore our dedicated state-specific packages
            combining essential company formation, registered
            agent, address, banking and business setup services.

          </p>

          <div className="grid md:grid-cols-3 gap-6">

            {LLC_PACKAGES.map((pkg) => (

              <PackageCard
                key={pkg.name}
                pkg={pkg}
                setPage={setPage}
              />

            ))}

          </div>

          {/* PRICING NOTICE */}

          <div className="ae-card rounded-2xl p-6 mt-10">

            <h3 className="font-bold mb-2 text-[#C0461C] flex items-center gap-2 text-base">

              <Building2
                size={18}
                aria-hidden="true"
              />

              Pricing Notice & Custom Requests

            </h3>

            <p className="text-sm ae-text-steel leading-relaxed">

              Package prices may vary depending on your
              existing documentation and business requirements.
              Contact our team to confirm the applicable
              government fees, package inclusions and
              renewal costs before placing an order.

            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#C0461C] hover:underline"
            >

              Request a Customized Quote

              <ArrowRight
                size={15}
                aria-hidden="true"
              />

            </a>

          </div>

        </section>

      </FadeIn>

      {/* POST-FORMATION COMPLIANCE */}

      <section className="mt-14">

        <FadeIn direction="up" delay={0.1}>

          <SectionEyebrow>

            Ongoing Business Compliance

          </SectionEyebrow>

          <h2 className="ae-display text-3xl mb-4 text-slate-900">

            What happens after your LLC is formed?

          </h2>

          <p className="ae-text-steel max-w-2xl mb-8">

            Company registration is the first step.
            Understanding your ongoing obligations helps
            you manage your business responsibly.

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

                  <h3 className="font-bold text-base ae-text-navy mb-2">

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

        <FadeIn direction="up" delay={0.2}>

          <div className="mt-6 rounded-xl border ae-border-line bg-white p-4 md:p-6">

            <h3 className="font-bold ae-text-navy mb-2">

              BOI Reporting Update

            </h3>

            <p className="text-sm ae-text-steel leading-relaxed">

              {PRICING_NOTICES.boi}

            </p>

            <a
              href="https://www.fincen.gov/boi"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#C0461C] hover:underline"
            >

              View Official FinCEN Guidance

              <ArrowRight
                size={13}
                aria-hidden="true"
              />

            </a>

          </div>

        </FadeIn>

      </section>

      {/* LLC INFORMATION CARDS */}

      <FadeIn direction="up" delay={0.2}>

        <div className="mt-14 grid md:grid-cols-3 gap-6 mb-12">

          {/* EIN */}

          <article className="ae-card rounded-xl p-6">

            <h3 className="font-bold mb-2 text-slate-900 text-base">

              What is an EIN?

            </h3>

            <p className="text-sm ae-text-steel leading-relaxed">

              An Employer Identification Number is a federal
              tax identification number issued by the IRS.
              It is commonly used for business banking,
              federal tax reporting and other business
              registration requirements.

            </p>

          </article>

          {/* REGISTERED AGENT */}

          <article className="ae-card rounded-xl p-6">

            <h3 className="font-bold mb-2 text-slate-900 text-base">

              What is a Registered Agent?

            </h3>

            <p className="text-sm ae-text-steel leading-relaxed">

              A registered agent is an eligible person or
              service with a physical address in your
              formation state, responsible for receiving
              legal notices and official correspondence
              on behalf of your LLC.

            </p>

          </article>

          {/* ITIN */}

          <article className="ae-card rounded-xl p-6">

            <h3 className="font-bold mb-2 text-slate-900 text-base">

              Do I need an ITIN?

            </h3>

            <p className="text-sm ae-text-steel leading-relaxed">

              An ITIN is issued to eligible individuals
              who need a US federal taxpayer identification
              number but cannot obtain an SSN. Not every
              LLC owner requires an ITIN.

            </p>

            <button
              type="button"
              onClick={() => setPage("itin")}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C0461C] hover:underline"
            >

              Learn More

              <ArrowRight
                size={14}
                aria-hidden="true"
              />

            </button>

          </article>

        </div>

      </FadeIn>

      {/* LLC FREQUENTLY ASKED QUESTIONS */}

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
          id="llc-faqs"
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

        {llcFAQs.length > 6 && (

          <div className="mt-8 flex justify-center">

            <OutlineButton
              onClick={() =>
                setShowAllFAQs(
                  (previous) => !previous
                )
              }
              aria-expanded={showAllFAQs}
              aria-controls="llc-faqs"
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

      {/* FINAL CONSULTATION SECTION */}

      <FadeIn direction="up" delay={0.2}>

        <section className="mt-10 ae-bg-navy rounded-2xl p-6 md:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

          <div>

            <h2 className="ae-display text-2xl md:text-3xl mb-3">

              Ready to establish your US LLC?

            </h2>

            <p className="text-white/75 text-sm max-w-xl">

              Discuss your business requirements with our
              team and receive guidance on the right
              formation package, state and next steps.

            </p>

          </div>

          <div className="flex flex-wrap gap-2 shrink-0">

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

export default LLCPage;
