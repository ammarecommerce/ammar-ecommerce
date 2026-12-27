
import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MessageCircle,
  FileText,
  ShieldCheck,
  Building2,
  User,
  HelpCircle,
  AlertTriangle,
} from "lucide-react";

import FadeIn from "../components/FadeIn";
import FAQItem from "../components/FAQItem";

// Service and official IRS links

const createWhatsAppLink = (message) =>
  `https://wa.me/923340607521?text=${encodeURIComponent(message)}`;

const LINKS = {
  application: createWhatsAppLink(
    "Hi, I want to apply for an Individual Taxpayer Identification Number (ITIN). Please share the application requirements."
  ),

  status: createWhatsAppLink(
    "Hi, I have already applied for an ITIN and need assistance with my application status."
  ),

  renewal: createWhatsAppLink(
    "Hi, I need assistance with renewing my ITIN. Please share the requirements."
  ),

  rejected: createWhatsAppLink(
    "Hi, my ITIN application requires additional documents or has been rejected. Please guide me."
  ),

  irs: "https://www.irs.gov/tin/itin/individual-taxpayer-identification-number-itin",

  applicationGuide:
    "https://www.irs.gov/tin/itin/how-to-apply-for-an-itin",

  formW7:
    "https://www.irs.gov/forms-pubs/about-form-w-7",
};

// ITIN use cases

const ITIN_USE_CASES = [
  {
    title: "US Federal Tax Filing",
    description:
      "Report applicable income, file required US federal income tax returns and meet personal tax obligations.",
  },
  {
    title: "Tax Refunds & Eligible Tax Benefits",
    description:
      "Claim eligible tax refunds or applicable tax benefits when the legal requirements are satisfied.",
  },
  {
    title: "US Business & Banking Requirements",
    description:
      "Provide a personal taxpayer identification number where requested by an eligible financial institution.",
  },
  {
    title: "Payment Gateway Tax Information",
    description:
      "Complete applicable personal tax information requests from payment service providers.",
  },
  {
    title: "E-Commerce Tax Verification",
    description:
      "Assist with applicable taxpayer identification requirements for international e-commerce sellers.",
  },
  {
    title: "US Tax Record Management",
    description:
      "Maintain an individual US taxpayer identification number for relevant federal tax purposes.",
  },
];

// Application requirements

const REQUIREMENTS = [
  {
    title: "Valid Passport",
    description:
      "A clear passport scan for initial review, followed by IRS-acceptable original or certified documentation.",
  },
  {
    title: "Signed IRS Form W-7",
    description:
      "Prepared with accurate personal information and the applicable application reason.",
  },
  {
    title: "Tax Return or Exception Documents",
    description:
      "A required US federal tax return or documents establishing an applicable filing exception.",
  },
  {
    title: "Business or Income Documentation",
    description:
      "LLC documents, business information or income records where relevant to your federal tax purpose.",
  },
  {
    title: "Reliable Mailing Address",
    description:
      "An appropriate address for receiving IRS correspondence. US mailing address assistance is available if applicable.",
  },
];

// Application process

const APPLICATION_STEPS = [
  {
    icon: MessageCircle,
    title: "Eligibility Consultation",
    description:
      "Review your circumstances, federal tax purpose and eligibility for an ITIN.",
  },
  {
    icon: FileText,
    title: "Document Preparation",
    description:
      "Prepare Form W-7 and review the supporting documents required for your application.",
  },
  {
    icon: ShieldCheck,
    title: "Application Submission",
    description:
      "Guide you through the appropriate IRS submission and identity documentation process.",
  },
  {
    icon: CheckCircle2,
    title: "IRS Review & Issuance",
    description:
      "The IRS reviews your application and issues an ITIN if all applicable requirements are satisfied.",
  },
];

// Frequently asked questions

const FAQS = [
  {
    q: "What is an ITIN?",
    a: "An Individual Taxpayer Identification Number is a nine-digit number issued by the IRS to individuals who need a US taxpayer identification number for federal tax purposes but are not eligible for a Social Security Number.",
  },
  {
    q: "Can I apply for an ITIN from Pakistan?",
    a: "Yes. Eligible applicants outside the United States can apply through an appropriate IRS application method. Your federal tax purpose and supporting documentation must satisfy IRS requirements.",
  },
  {
    q: "Do I need an LLC before applying for an ITIN?",
    a: "No. An LLC is not a universal requirement for obtaining an ITIN. Eligibility depends on your federal tax purpose and circumstances. Owning an LLC alone does not automatically qualify you.",
  },
  {
    q: "Can I apply using only a passport scan?",
    a: "A clear scan is useful for initial document review. However, the IRS generally requires original documents, copies certified by the issuing authority or an accepted document authentication process.",
  },
  {
    q: "Do I need to file a tax return with Form W-7?",
    a: "Generally, yes. An appropriate federal income tax return must accompany the application unless you qualify for a specific IRS exception and provide the required supporting documents.",
  },
  {
    q: "How long does it take to receive an ITIN?",
    a: "The IRS normally advises allowing seven weeks for an application response. Overseas applications and applications during peak filing season may take nine to eleven weeks or longer. Our general planning estimate is eight to twelve weeks, excluding unexpected delays.",
  },
  {
    q: "Can I open a bank account or payment gateway with an ITIN?",
    a: "Some banks and payment providers may accept an ITIN for particular taxpayer information requirements. However, each provider has its own identification, residency, business and verification policies. An ITIN does not guarantee acceptance or approval.",
  },
  {
    q: "What is included in the $230 ITIN package?",
    a: "Our $230 service package includes Form W-7 preparation, document review and application guidance. Any additional tax return preparation, external authentication or delivery requirements will be discussed before proceeding.",
  },
  {
    q: "Does an ITIN expire?",
    a: "An ITIN can expire if it is not used on a US federal tax return for three consecutive tax years. Renewal is generally required when an expired ITIN is needed on a federal tax return.",
  },
  {
    q: "Is ITIN approval guaranteed?",
    a: "No. The IRS alone determines applicant eligibility and issues ITINs. Our role is to help prepare accurate documentation and guide you through the application process.",
  },
];

// Initial inquiry values

const INITIAL_INQUIRY = {
  applicationType: "",
  country: "",
  ssnStatus: "",
  taxPurpose: "",
  business: "",
};

export default function ITIN({ setPage }) {
  const [inquiry, setInquiry] = useState(INITIAL_INQUIRY);

  const updateInquiry = (event) => {
    const { name, value } = event.target;

    setInquiry((previous) => ({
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

  const handleInquiry = (event) => {
    event.preventDefault();

    const message = [
      "Hello Ammar E-Commerce,",
      "",
      "I would like an ITIN eligibility consultation.",
      "",
      `Application Type: ${inquiry.applicationType}`,
      `Country of Residence: ${inquiry.country}`,
      `SSN Eligibility: ${inquiry.ssnStatus}`,
      `Application Purpose: ${inquiry.taxPurpose}`,
      `Business Status: ${inquiry.business || "Not specified"}`,
      "",
      "Please review my circumstances and guide me through the applicable requirements.",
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
              IRS Individual Taxpayer Identification Number
            </span>

            <h1 className="ae-display text-3xl md:text-5xl text-slate-900 mb-6 leading-tight">
              ITIN Filing &amp;{" "}
              <span className="ae-text-orange">
                Verification Services
              </span>
            </h1>

            <p className="ae-text-steel text-base md:text-lg leading-relaxed mb-8">
              Apply for your Individual Taxpayer Identification
              Number with professional guidance. We assist eligible
              non-US residents, international business owners
              and taxpayers with IRS Form W-7 preparation,
              supporting documentation and application requirements.
            </p>

            <div className="flex justify-center items-center gap-4 flex-wrap">

              <a
                href={LINKS.application}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg inline-flex items-center justify-center gap-2 text-sm md:text-base cursor-pointer"
              >
                <MessageCircle size={20} />
                Apply for ITIN
                <ArrowRight size={18} />
              </a>

              <button
                type="button"
                onClick={() => scrollToSection("itin-eligibility")}
                className="ae-btn-outline font-bold px-8 py-3.5 rounded-full inline-flex items-center justify-center gap-2 text-sm md:text-base cursor-pointer"
              >
                <HelpCircle size={18} />
                Check Eligibility
              </button>

            </div>

            <div className="flex justify-center flex-wrap gap-x-5 gap-y-3 mt-6 text-xs font-medium ae-text-steel">

              {[
                "Form W-7 Preparation",
                "Document Review",
                "Application Guidance",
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

        {/* Processing time highlight */}

        <FadeIn direction="up" delay={0.2}>

          <section className="ae-card rounded-2xl p-6 mb-16 border ae-border-line">

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">

              <div className="flex items-center gap-4">

                <div className="p-3 ae-bg-paper-dim ae-text-orange rounded-xl shrink-0 border ae-border-line">
                  <Clock size={32} />
                </div>

                <div>

                  <h2 className="font-bold text-slate-900 text-lg">
                    Estimated Processing Time
                  </h2>

                  <p className="ae-text-steel text-sm">
                    General planning estimate for ITIN applications.
                  </p>

                </div>

              </div>

              <div className="ae-bg-paper-dim px-6 py-2.5 rounded-full border ae-border-line ae-text-orange font-extrabold text-lg shadow-sm shrink-0">
                8 to 12 Weeks
              </div>

            </div>

            <p className="text-xs ae-text-steel leading-relaxed mt-4 pt-4 border-t ae-border-line">
              Official IRS guidance generally allows seven weeks
              for an application response, or nine to eleven weeks
              for overseas applications and peak filing periods.
              Additional review or delivery delays may extend
              the timeline.
            </p>

          </section>

        </FadeIn>

        {/* ITIN explanation */}

        <section className="grid md:grid-cols-2 gap-6 mb-16">

          <FadeIn
            direction="right"
            delay={0.1}
            className="h-full"
          >

            <article className="ae-card rounded-2xl p-8 h-full">

              <User
                size={30}
                className="ae-text-orange mb-4"
              />

              <h2 className="ae-display text-xl text-slate-900 mb-3">
                What Is an ITIN?
              </h2>

              <p className="ae-text-steel text-sm leading-relaxed">
                An Individual Taxpayer Identification Number
                is a nine-digit tax processing number issued
                by the Internal Revenue Service to individuals
                who need a US taxpayer identification number
                for federal tax purposes but are not eligible
                for a Social Security Number.
              </p>

            </article>

          </FadeIn>

          <FadeIn
            direction="left"
            delay={0.2}
            className="h-full"
          >

            <article className="ae-card rounded-2xl p-8 h-full">

              <ShieldCheck
                size={30}
                className="ae-text-orange mb-4"
              />

              <h2 className="ae-display text-xl text-slate-900 mb-3">
                Who May Need an ITIN?
              </h2>

              <ul className="space-y-3 text-sm text-slate-700">

                {[
                  "Individuals with a US federal tax filing obligation",
                  "Non-US residents with applicable US taxable income",
                  "Eligible individuals claiming tax refunds or benefits",
                  "Individuals with another qualifying federal tax purpose",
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

              <p className="text-xs ae-text-steel leading-relaxed mt-4">
                Applicants must not be eligible for an SSN.
                Individual eligibility is subject to IRS requirements.
              </p>

            </article>

          </FadeIn>

        </section>

        {/* ITIN use cases */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-card rounded-2xl p-8 md:p-12 mb-16">

            <div className="text-center max-w-2xl mx-auto mb-10">

              <span className="ae-chip mb-3">
                ITIN Uses &amp; Benefits
              </span>

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mt-3 mb-3">
                Supporting Your US Tax Compliance
              </h2>

              <p className="ae-text-steel text-sm leading-relaxed">
                An ITIN can help eligible individuals meet their
                US federal tax identification requirements
                and manage applicable tax information requests.
              </p>

            </div>

            <div className="grid md:grid-cols-2 gap-6">

              {ITIN_USE_CASES.map((item, index) => (
                <FadeIn
                  key={item.title}
                  direction="up"
                  delay={0.05 * (index + 1)}
                  className="h-full"
                >

                  <article className="flex items-start gap-3.5 ae-bg-paper-dim p-4 rounded-xl border ae-border-line h-full">

                    <CheckCircle2
                      className="text-emerald-600 shrink-0 mt-0.5"
                      size={22}
                    />

                    <div>

                      <h3 className="text-slate-800 font-semibold text-sm md:text-base mb-1.5">
                        {item.title}
                      </h3>

                      <p className="text-xs ae-text-steel leading-relaxed">
                        {item.description}
                      </p>

                    </div>

                  </article>

                </FadeIn>
              ))}

            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 mt-6">

              <div className="flex items-start gap-3">

                <HelpCircle
                  size={22}
                  className="text-blue-700 shrink-0 mt-0.5"
                />

                <div>

                  <h3 className="font-bold text-sm text-blue-900 mb-2">
                    Banking, Payment Gateways &amp; Seller Accounts
                  </h3>

                  <p className="text-xs text-blue-900 leading-relaxed">
                    Banks and financial services such as Mercury,
                    Relay, Chase, Stripe, PayPal and Wise, as well
                    as marketplaces such as Amazon, eBay, Walmart
                    and Etsy, have their own eligibility and
                    verification requirements.
                    An ITIN may be relevant to certain tax information
                    requests but does not guarantee account approval,
                    satisfy every identity verification requirement
                    or establish ITIN eligibility by itself.
                  </p>

                </div>

              </div>

            </div>

          </section>

        </FadeIn>

        {/* Document requirements and pricing */}

        <FadeIn direction="up" delay={0.1}>

          <section
            id="itin-pricing"
            className="ae-card rounded-2xl p-8 md:p-12 mb-16 grid md:grid-cols-2 gap-8 items-start scroll-mt-36"
          >

            <div>

              <span className="ae-chip mb-3">
                Application Documentation
              </span>

              <h2 className="ae-display text-2xl text-slate-900 mt-3 mb-4">
                What We Need From You
              </h2>

              <p className="ae-text-steel text-sm leading-relaxed mb-6">
                Our team helps prepare Form W-7 and review
                your documentation according to the
                applicable IRS requirements.
              </p>

              <div className="space-y-4">

                {REQUIREMENTS.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3"
                  >

                    <CheckCircle2
                      size={18}
                      className="text-emerald-600 shrink-0 mt-0.5"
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

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-6">

                <div className="flex items-start gap-2">

                  <AlertTriangle
                    size={19}
                    className="text-amber-700 shrink-0"
                  />

                  <div>

                    <p className="text-sm font-bold text-amber-900 mb-1">
                      Important Passport Requirement
                    </p>

                    <p className="text-xs text-amber-900 leading-relaxed">
                      Ordinary photocopies or scans are not
                      generally sufficient for final IRS identity
                      documentation. An accepted original,
                      issuing-agency-certified copy or authorized
                      authentication method is required.
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* Package pricing */}

            <div className="ae-bg-navy rounded-2xl p-8 text-white text-center shadow-xl border border-slate-800">

              <span className="text-xs font-bold text-[var(--navy)] bg-white px-3 py-1.5 rounded-full inline-block mb-4">
                Complete ITIN Filing Package
              </span>

              <div className="ae-display text-4xl md:text-5xl text-white mb-2">
                $230
              </div>

              <p className="text-white/80 text-sm mb-6">
                One-time service fee
              </p>

              <div className="border-y border-white/15 py-5 mb-6 text-left space-y-4 text-sm">

                {[
                  "Initial eligibility review",
                  "IRS Form W-7 preparation",
                  "Supporting documentation review",
                  "Full application guidance",
                  "8 - 12 weeks estimated processing period",
                  "Guidance on applicable bank and seller tax requirements",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2"
                  >

                    <CheckCircle2
                      className="text-orange-300 shrink-0 mt-0.5"
                      size={18}
                    />

                    <span>{item}</span>

                  </div>
                ))}

              </div>

              <a
                href={LINKS.application}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary font-bold w-full py-3.5 rounded-full transition-all duration-300 shadow-md inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <MessageCircle size={18} />
                Start ITIN Application
                <ArrowRight size={16} />
              </a>

              <p className="text-white/70 text-xs leading-relaxed mt-4">
                The IRS does not charge an ITIN issuance fee.
                Our $230 package is a professional service fee.
                Any additional tax filing, authentication or
                delivery requirements will be confirmed before proceeding.
              </p>

            </div>

          </section>

        </FadeIn>

        {/* Application process */}

        <section className="mb-16">

          <FadeIn direction="up" delay={0.1}>

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                How Our ITIN Application Process Works
              </h2>

              <p className="ae-text-steel text-sm">
                From the initial eligibility review to your
                official IRS application response.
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

        {/* ITIN, EIN and SSN comparison */}

        <section className="mb-16">

          <FadeIn direction="up" delay={0.1}>

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                ITIN vs EIN vs SSN
              </h2>

              <p className="ae-text-steel text-sm">
                Understand the difference between personal
                and business identification numbers in the US.
              </p>

            </div>

          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">

            <FadeIn
              direction="up"
              delay={0.1}
              className="h-full"
            >

              <article className="ae-bg-navy rounded-2xl p-6 text-white h-full">

                <User
                  size={28}
                  className="text-orange-300 mb-4"
                />

                <h3 className="ae-display text-2xl mb-2">
                  ITIN
                </h3>

                <p className="text-sm font-semibold mb-3">
                  Individual Taxpayer Identification Number
                </p>

                <p className="text-xs text-white/75 leading-relaxed">
                  Used for federal tax purposes by eligible
                  individuals who cannot obtain an SSN.
                </p>

              </article>

            </FadeIn>

            <FadeIn
              direction="up"
              delay={0.2}
              className="h-full"
            >

              <article className="ae-card rounded-2xl p-6 h-full">

                <Building2
                  size={28}
                  className="ae-text-orange mb-4"
                />

                <h3 className="ae-display text-2xl ae-text-navy mb-2">
                  EIN
                </h3>

                <p className="text-sm font-semibold text-slate-900 mb-3">
                  Employer Identification Number
                </p>

                <p className="text-xs ae-text-steel leading-relaxed mb-4">
                  A federal tax identification number used
                  for businesses and other eligible entities.
                </p>

                <button
                  type="button"
                  onClick={() => setPage("llc")}
                  className="text-xs font-bold ae-text-orange inline-flex items-center gap-2 hover:underline cursor-pointer"
                >
                  Explore LLC Formation
                  <ArrowRight size={14} />
                </button>

              </article>

            </FadeIn>

            <FadeIn
              direction="up"
              delay={0.3}
              className="h-full"
            >

              <article className="ae-card rounded-2xl p-6 h-full">

                <ShieldCheck
                  size={28}
                  className="ae-text-orange mb-4"
                />

                <h3 className="ae-display text-2xl ae-text-navy mb-2">
                  SSN
                </h3>

                <p className="text-sm font-semibold text-slate-900 mb-3">
                  Social Security Number
                </p>

                <p className="text-xs ae-text-steel leading-relaxed">
                  A number issued by the Social Security
                  Administration to eligible individuals
                  for Social Security and other authorized uses.
                </p>

              </article>

            </FadeIn>

          </div>

        </section>

        {/* ITIN eligibility inquiry */}

        <section
          id="itin-eligibility"
          className="mb-16 scroll-mt-36"
        >

          <FadeIn direction="up" delay={0.1}>

            <div className="ae-card rounded-2xl overflow-hidden">

              <div className="ae-bg-navy text-white p-8 md:p-10">

                <h2 className="ae-display text-2xl md:text-3xl mb-3">
                  Check Your ITIN Eligibility
                </h2>

                <p className="text-white/80 text-sm leading-relaxed max-w-2xl">
                  Provide a few basic details about your situation
                  so we can review the appropriate IRS application
                  requirements with you.
                </p>

              </div>

              <form
                onSubmit={handleInquiry}
                className="p-8 md:p-10"
              >

                <div className="grid md:grid-cols-2 gap-6">

                  {/* Application type */}

                  <div className="min-w-0">

                    <label
                      htmlFor="applicationType"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Application Type
                    </label>

                    <select
                      id="applicationType"
                      name="applicationType"
                      value={inquiry.applicationType}
                      onChange={updateInquiry}
                      className={inputClass}
                      required
                    >

                      <option value="">
                        Select Application Type
                      </option>

                      <option value="New ITIN Application">
                        New ITIN Application
                      </option>

                      <option value="ITIN Renewal">
                        ITIN Renewal
                      </option>

                      <option value="Existing Application Status">
                        Existing Application Status
                      </option>

                      <option value="Rejected Application">
                        Rejected Application
                      </option>

                      <option value="Not Sure">
                        Not Sure
                      </option>

                    </select>

                  </div>

                  {/* Country of residence */}

                  <div className="min-w-0">

                    <label
                      htmlFor="country"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Country of Residence
                    </label>

                    <input
                      type="text"
                      id="country"
                      name="country"
                      value={inquiry.country}
                      onChange={updateInquiry}
                      placeholder="e.g. Pakistan"
                      maxLength={80}
                      className={inputClass}
                      required
                    />

                  </div>

                  {/* SSN eligibility */}

                  <div className="min-w-0">

                    <label
                      htmlFor="ssnStatus"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Social Security Number Status
                    </label>

                    <select
                      id="ssnStatus"
                      name="ssnStatus"
                      value={inquiry.ssnStatus}
                      onChange={updateInquiry}
                      className={inputClass}
                      required
                    >

                      <option value="">
                        Select SSN Status
                      </option>

                      <option value="Not Eligible for SSN">
                        Not Eligible for an SSN
                      </option>

                      <option value="Already Have an SSN">
                        Already Have an SSN
                      </option>

                      <option value="Eligible for SSN">
                        Eligible for an SSN
                      </option>

                      <option value="Unsure About SSN Eligibility">
                        Not Sure
                      </option>

                    </select>

                  </div>

                  {/* Business ownership */}

                  <div className="min-w-0">

                    <label
                      htmlFor="business"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Existing Business
                    </label>

                    <select
                      id="business"
                      name="business"
                      value={inquiry.business}
                      onChange={updateInquiry}
                      className={inputClass}
                    >

                      <option value="">
                        Select Business Status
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

                      <option value="Other Business">
                        Other Business
                      </option>

                      <option value="No Registered Business">
                        No Registered Business
                      </option>

                    </select>

                  </div>

                  {/* Application purpose */}

                  <div className="md:col-span-2 min-w-0">

                    <label
                      htmlFor="taxPurpose"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Reason for Applying
                    </label>

                    <select
                      id="taxPurpose"
                      name="taxPurpose"
                      value={inquiry.taxPurpose}
                      onChange={updateInquiry}
                      className={inputClass}
                      required
                    >

                      <option value="">
                        Select Application Purpose
                      </option>

                      <option value="US Federal Tax Return">
                        US Federal Tax Return
                      </option>

                      <option value="Tax Refund or Eligible Tax Benefit">
                        Tax Refund or Eligible Tax Benefit
                      </option>

                      <option value="US Business or Income Tax Requirements">
                        US Business or Income Tax Requirements
                      </option>

                      <option value="Banking or Payment Gateway Inquiry">
                        Banking or Payment Gateway Inquiry
                      </option>

                      <option value="E-Commerce Tax Verification Inquiry">
                        E-Commerce Tax Verification Inquiry
                      </option>

                      <option value="Other or Unsure About Eligibility">
                        Other / Not Sure
                      </option>

                    </select>

                  </div>

                </div>

                {/* Eligibility information */}

                {(inquiry.ssnStatus === "Already Have an SSN" ||
                  inquiry.ssnStatus === "Eligible for SSN") && (

                  <div
                    className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-5 flex items-start gap-3"
                    role="status"
                  >

                    <AlertTriangle
                      size={20}
                      className="text-amber-700 shrink-0"
                    />

                    <p className="text-sm text-amber-900 leading-relaxed">
                      Individuals who have or are eligible for
                      an SSN generally should not apply for an ITIN.
                      Request a consultation to clarify your situation
                      before submitting any application.
                    </p>

                  </div>
                )}

                {(inquiry.taxPurpose ===
                  "Banking or Payment Gateway Inquiry" ||
                  inquiry.taxPurpose ===
                  "E-Commerce Tax Verification Inquiry") && (

                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mt-5 flex items-start gap-3">

                    <HelpCircle
                      size={20}
                      className="text-blue-700 shrink-0"
                    />

                    <p className="text-sm text-blue-900 leading-relaxed">
                      A bank account or seller verification request
                      does not automatically establish a qualifying
                      federal tax purpose. Our team will review
                      your circumstances before proceeding.
                    </p>

                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">

                  <p className="text-xs ae-text-steel leading-relaxed max-w-md">
                    This inquiry does not determine official IRS
                    eligibility or submit Form W-7. Your selected
                    details are prepared as a WhatsApp message.
                    No passport number, tax ID or private
                    documents are collected.
                  </p>

                  <button
                    type="submit"
                    className="bg-green-700 hover:bg-green-800 text-white rounded-full px-6 py-3.5 font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors shrink-0"
                  >
                    <MessageCircle size={18} />
                    Request Consultation
                    <ArrowRight size={16} />
                  </button>

                </div>

              </form>

            </div>

          </FadeIn>

        </section>

        {/* Existing ITIN support */}

        <section className="mb-16">

          <FadeIn direction="up" delay={0.1}>

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                Already Applied for an ITIN?
              </h2>

              <p className="ae-text-steel text-sm leading-relaxed">
                Contact our team if you need assistance with
                an existing application, renewal or IRS notice.
              </p>

            </div>

          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">

            {[
              {
                icon: Clock,
                title: "Application Status",
                description:
                  "Get guidance if your ITIN application is pending or you have not received an IRS response.",
                link: LINKS.status,
                button: "Check Status",
              },
              {
                icon: FileText,
                title: "ITIN Renewal",
                description:
                  "Discuss the applicable renewal requirements if your ITIN has expired and is needed for tax filing.",
                link: LINKS.renewal,
                button: "Request Renewal",
              },
              {
                icon: AlertTriangle,
                title: "Rejected Application",
                description:
                  "Get assistance reviewing an IRS rejection notice or a request for additional documents.",
                link: LINKS.rejected,
                button: "Get Assistance",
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

                  <article className="ae-card rounded-xl p-6 h-full flex flex-col">

                    <Icon
                      size={28}
                      className="ae-text-orange mb-4"
                    />

                    <h3 className="font-bold text-slate-900 mb-2">
                      {item.title}
                    </h3>

                    <p className="text-sm ae-text-steel leading-relaxed mb-5">
                      {item.description}
                    </p>

                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto text-sm font-bold ae-text-orange inline-flex items-center gap-2 hover:underline"
                    >
                      {item.button}
                      <ArrowRight size={15} />
                    </a>

                  </article>

                </FadeIn>
              );
            })}

          </div>

        </section>

        {/* Related services */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-bg-paper-dim rounded-2xl border ae-border-line p-8 mb-16">

            <h2 className="font-bold text-xl text-slate-900 mb-2">
              Complete Your US Business Setup
            </h2>

            <p className="text-sm ae-text-steel leading-relaxed mb-5">
              Explore our additional business registration,
              banking and tax compliance services.
            </p>

            <div className="grid sm:grid-cols-2 gap-3">

              {[
                {
                  label: "US LLC Formation",
                  page: "llc",
                },
                {
                  label: "US Tax Return Filing",
                  page: "tax-filing",
                },
                {
                  label: "Business Bank Account Setup",
                  page: "bank-setup",
                },
                {
                  label: "Amazon Seller Account Creation",
                  page: "store-creation",
                },
              ].map((item) => (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => setPage(item.page)}
                  className="bg-white border ae-border-line hover:border-orange-400 rounded-xl p-4 text-left text-sm font-semibold text-slate-800 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >

                  <span>{item.label}</span>

                  <ArrowRight
                    size={17}
                    className="ae-text-orange shrink-0"
                  />

                </button>
              ))}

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

              <p className="ae-text-steel text-sm">
                Everything you need to know about applying
                for an Individual Taxpayer Identification Number.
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

            <ShieldCheck
              size={36}
              className="text-orange-300 mx-auto mb-4"
            />

            <h2 className="ae-display text-2xl md:text-4xl mb-4 text-white">
              Ready to Apply for Your ITIN?
            </h2>

            <p className="text-white/80 max-w-2xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
              Get professional assistance with your ITIN
              eligibility review, Form W-7 preparation and
              IRS application requirements.
              Contact our filing team today.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">

              <a
                href={LINKS.application}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <MessageCircle size={18} />
                Apply Now on WhatsApp
                <ArrowRight size={18} />
              </a>

              <button
                type="button"
                onClick={() => scrollToSection("itin-eligibility")}
                className="border border-white/40 hover:bg-white hover:text-[var(--navy)] text-white font-bold px-6 py-3.5 rounded-full transition-colors inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                Check Eligibility
              </button>

            </div>

            <div className="flex justify-center items-center flex-wrap gap-x-5 gap-y-3 mt-6 text-xs">

              <a
                href={LINKS.irs}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white hover:underline"
              >
                Official IRS ITIN Guide
              </a>

              <a
                href={LINKS.formW7}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white hover:underline"
              >
                IRS Form W-7
              </a>

              <a
                href={LINKS.applicationGuide}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white hover:underline"
              >
                Application Requirements
              </a>

            </div>

          </section>

        </FadeIn>

      </div>
    </div>
  );
}
