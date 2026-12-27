
import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  FileCheck2,
  DollarSign,
  MessageCircle,
  ShieldAlert,
  CalendarCheck,
  FileText,
  Building2,
} from "lucide-react";

import FadeIn from "../components/FadeIn";
import FAQItem from "../components/FAQItem";

// Service pricing

const PRICES = {
  federal: 60,
  salesTax: 40,
};

// WhatsApp contact links

const createWhatsAppLink = (message) =>
  `https://wa.me/923340607521?text=${encodeURIComponent(message)}`;

const LINKS = {
  general: createWhatsAppLink(
    "Hi, I want to file my US Federal and/or Sales Tax Returns. Please share the requirements."
  ),

  federal: createWhatsAppLink(
    "Hi, I am interested in your $60 annual Federal Tax Filing service. Please share the requirements."
  ),

  salesTax: createWhatsAppLink(
    "Hi, I am interested in your $40 quarterly State Sales Tax Filing service. Please guide me."
  ),

  penalty: createWhatsAppLink(
    "Hi, I need assistance with a late tax return, penalty notice or tax compliance issue."
  ),

  irsForm5472: "https://www.irs.gov/instructions/i5472",

  irsForm1120: "https://www.irs.gov/instructions/i1120",

  irsPenalty: "https://www.irs.gov/payments/failure-to-file-penalty",

  floridaTax:
    "https://floridarevenue.com/taxes/taxesfees/pages/sales_tax.aspx",
};

// Quarterly reporting periods

const QUARTERS = [
  {
    id: "Q1",
    period: "January - March",
    reportingMonth: "April",
  },
  {
    id: "Q2",
    period: "April - June",
    reportingMonth: "July",
  },
  {
    id: "Q3",
    period: "July - September",
    reportingMonth: "October",
  },
  {
    id: "Q4",
    period: "October - December",
    reportingMonth: "January of the following year",
  },
];

// Comprehensive tax services

const TAX_SERVICES = [
  {
    title: "IRS Federal Tax Return Filing",
    description:
      "Preparation and filing assistance for Form 1120, Form 1040-NR and Form 5472, as applicable to your business and tax circumstances.",
  },
  {
    title: "State Sales Tax Registration & Filing",
    description:
      "Sales tax registration assistance and preparation of required quarterly returns for eligible businesses.",
  },
  {
    title: "Zero Tax Return Filing",
    description:
      "Review and filing assistance for inactive or newly registered businesses where returns are still required.",
  },
  {
    title: "Penalty & IRS Compliance Guidance",
    description:
      "Assistance reviewing penalty notices, outstanding filing requirements and available compliance options.",
  },
  {
    title: "Sales Tax Exemption Certificates",
    description:
      "Guidance on applicable resale and exemption certificate requirements for wholesale and e-commerce businesses.",
  },
  {
    title: "E-Commerce Seller Tax Reports",
    description:
      "Review of relevant sales and transaction records from Amazon, eBay, Shopify, Walmart and other sales channels.",
  },
];

// Federal return requirements

const FEDERAL_REQUIREMENTS = [
  "LLC Articles of Organization or company documents",
  "IRS EIN confirmation letter",
  "Business and ownership information",
  "Annual income and expense records",
  "Business bank statements or transaction records",
  "Previous tax returns, if applicable",
  "Owner contributions and related-party transactions",
];

// State sales tax requirements

const SALES_TAX_REQUIREMENTS = [
  "State sales tax registration or seller permit",
  "Applicable reporting period",
  "Gross sales and taxable sales reports",
  "Marketplace-collected sales tax records",
  "Exempt sales and resale documentation",
  "Previous state tax returns, if applicable",
];

// Tax penalties and compliance risks

const PENALTIES = [
  {
    title: "Federal Failure-to-File Penalty",
    description:
      "For many income tax returns, the penalty is generally 5% of unpaid tax for each month or partial month of delay, up to 25%. Other rules may apply.",
  },
  {
    title: "$25,000 Form 5472 Penalty",
    description:
      "A reporting entity that fails to properly file a required Form 5472 may face an initial $25,000 penalty, with additional penalties possible for continued noncompliance.",
  },
  {
    title: "State Sales Tax Compliance Risks",
    description:
      "Late or missing state sales tax returns may result in penalties, interest and further enforcement action under applicable state rules.",
  },
  {
    title: "Business & Marketplace Verification Issues",
    description:
      "Incomplete tax information and unresolved compliance requests may create difficulties with business operations, account verification or marketplace payments.",
  },
];

// Filing process

const FILING_STEPS = [
  {
    title: "Initial Consultation",
    description:
      "Review your company structure, tax year, filing history and applicable filing requirements.",
  },
  {
    title: "Document Collection",
    description:
      "Prepare your company information, financial records and relevant supporting documents.",
  },
  {
    title: "Return Preparation",
    description:
      "Prepare the applicable federal or state tax returns for review before submission.",
  },
  {
    title: "Filing & Confirmation",
    description:
      "Submit the applicable returns and provide available filing records or submission confirmation.",
  },
];

// Frequently asked questions

const FAQS = [
  {
    q: "How much does federal tax filing cost?",
    a: "Our standard annual federal tax filing service costs $60. The applicable forms and any additional preparation requirements are confirmed after reviewing your business circumstances.",
  },
  {
    q: "How much does quarterly sales tax filing cost?",
    a: "Our standard quarterly sales tax filing service costs $40 per quarter. Four quarters therefore cost $160 for the standard filing scope. Additional state registrations or multi-state requirements are reviewed separately.",
  },
  {
    q: "Do foreign-owned single-member LLCs need to file tax returns?",
    a: "A foreign-owned US disregarded entity generally must file Form 5472 with a pro forma Form 1120 when it has reportable transactions and the filing requirement applies. Separate tax obligations may also apply to the owner.",
  },
  {
    q: "Do I need to file if my LLC has no sales?",
    a: "Possibly. No sales does not automatically mean there are no filing obligations. Formation expenses, owner contributions, distributions and other reportable transactions may create filing requirements.",
  },
  {
    q: "When is the federal tax return deadline?",
    a: "For many calendar-year businesses filing Form 1120, including applicable foreign-owned disregarded entity filings, the standard deadline is April 15 of the following year. Different entity types, fiscal years, extensions and holidays can change the deadline.",
  },
  {
    q: "Is sales tax always filed quarterly?",
    a: "No. Sales tax reporting may be monthly, quarterly, semiannual or annual depending on state requirements and your assigned filing frequency.",
  },
  {
    q: "Does Amazon collecting sales tax mean I do not need to file?",
    a: "Not necessarily. Marketplace collection rules vary by state. Your own sales tax registration, direct sales and assigned filing obligations must also be reviewed.",
  },
  {
    q: "Can you help with previous years and missed tax returns?",
    a: "Yes. We can review outstanding filing periods, available records and relevant notices to determine the appropriate next steps. Additional work is quoted according to the circumstances.",
  },
  {
    q: "Are government taxes included in the service price?",
    a: "No. The listed prices are professional filing service fees. Any actual tax liability, interest, government penalties or additional services are separate.",
  },
  {
    q: "Can you guarantee that IRS penalties will be removed?",
    a: "No. Penalty relief depends on the applicable rules, supporting circumstances and decisions made by the relevant tax authority. We can provide guidance concerning available compliance options.",
  },
];

export default function TaxFiling({ setPage }) {
  const [includeFederal, setIncludeFederal] = useState(true);

  const [selectedQuarters, setSelectedQuarters] = useState([
    "Q1",
    "Q2",
    "Q3",
    "Q4",
  ]);

  const federalTotal = includeFederal ? PRICES.federal : 0;

  const salesTaxTotal =
    selectedQuarters.length * PRICES.salesTax;

  const totalCost = federalTotal + salesTaxTotal;

  const toggleQuarter = (quarter) => {
    setSelectedQuarters((previous) => {
      if (previous.includes(quarter)) {
        return previous.filter((item) => item !== quarter);
      }

      return [...previous, quarter].sort();
    });
  };

  const scrollToCalculator = () => {
    document
      .getElementById("tax-calculator")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  const quotationUrl = createWhatsAppLink(
    [
      "Hello Ammar E-Commerce,",
      "",
      "I am interested in your tax filing services.",
      "",
      `Federal Tax Filing: ${
        includeFederal ? "Yes - $60" : "Not selected"
      }`,
      `Sales Tax Quarters: ${
        selectedQuarters.length
          ? selectedQuarters.join(", ")
          : "Not selected"
      }`,
      `Sales Tax Filing Fee: $${salesTaxTotal}`,
      `Estimated Total Service Fee: $${totalCost}`,
      "",
      "Please confirm the applicable filing requirements and final service scope.",
    ].join("\n")
  );

  return (
    <div className="w-full min-w-0 max-w-5xl mx-auto px-2 pt-6 pb-6">
      <div className="w-full min-w-0 max-w-5xl mx-auto px-6">

        {/* Hero section */}

        <FadeIn direction="up" delay={0.1}>

          <section className="text-center max-w-3xl mx-auto mb-14">

            <span className="ae-chip mb-4">
              US Federal &amp; State Tax Compliance
            </span>

            <h1 className="ae-display text-3xl md:text-5xl text-slate-900 mb-6 leading-tight">
              US Federal &amp; Sales{" "}
              <span className="ae-text-orange">
                Tax Filing Services
              </span>
            </h1>

            <p className="ae-text-steel text-base md:text-lg leading-relaxed mb-8">
              Stay on top of your US federal and state tax
              obligations with professional filing assistance.
              We help international entrepreneurs, LLC owners
              and e-commerce sellers prepare applicable
              tax returns and manage their compliance requirements.
            </p>

            <div className="flex justify-center items-center gap-4 flex-wrap">

              <a
                href={LINKS.general}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg inline-flex items-center justify-center gap-2 text-sm md:text-base cursor-pointer"
              >
                <MessageCircle size={20} />
                File Your Tax Return
                <ArrowRight size={18} />
              </a>

              <button
                type="button"
                onClick={scrollToCalculator}
                className="ae-btn-outline font-bold px-8 py-3.5 rounded-full inline-flex items-center justify-center gap-2 text-sm md:text-base cursor-pointer"
              >
                <DollarSign size={18} />
                Calculate Filing Cost
              </button>

            </div>

            <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 mt-6 text-xs font-medium ae-text-steel">

              {[
                "Federal Tax Returns",
                "State Sales Tax Filing",
                "Foreign-Owned LLC Support",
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

        {/* Pricing cards */}

        <section className="grid md:grid-cols-2 gap-8 mb-16">

          {/* Federal tax filing */}

          <FadeIn
            direction="right"
            delay={0.1}
            className="h-full min-w-0"
          >

            <article className="ae-card rounded-2xl p-8 flex flex-col h-full">

              <span className="ae-chip mb-3 w-fit">
                Annual Compliance
              </span>

              <h2 className="ae-display text-2xl text-slate-900 mb-4">
                IRS Federal Tax Filing
              </h2>

              <div className="mb-5">

                <span className="ae-display text-4xl ae-text-navy">
                  $60
                </span>

                <span className="text-sm ae-text-steel ml-2">
                  / annual return
                </span>

              </div>

              <p className="ae-text-steel text-sm mb-6 leading-relaxed">
                Federal tax return preparation and submission
                assistance for eligible foreign-owned LLCs
                and US corporations.
              </p>

              <ul className="space-y-3 text-sm text-slate-700 mb-8">

                {[
                  "Applicable Form 1120 and Form 5472 preparation",
                  "Zero-activity filing review for inactive businesses",
                  "Annual financial information review",
                  "Available filing submission records",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2"
                  >

                    <CheckCircle2
                      className="text-emerald-600 shrink-0 mt-0.5"
                      size={18}
                    />

                    <span>{item}</span>

                  </li>
                ))}

              </ul>

              <a
                href={LINKS.federal}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-navy mt-auto w-full font-bold py-3.5 px-5 rounded-full inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <MessageCircle size={18} />
                File Federal Tax ($60)
                <ArrowRight size={16} />
              </a>

            </article>

          </FadeIn>

          {/* State sales tax filing */}

          <FadeIn
            direction="left"
            delay={0.2}
            className="h-full min-w-0"
          >

            <article className="ae-card rounded-2xl p-8 flex flex-col h-full">

              <span className="ae-chip mb-3 w-fit">
                Quarterly Compliance
              </span>

              <h2 className="ae-display text-2xl text-slate-900 mb-4">
                State Sales Tax Filing
              </h2>

              <div className="mb-5">

                <span className="ae-display text-4xl ae-text-navy">
                  $40
                </span>

                <span className="text-sm ae-text-steel ml-2">
                  / quarter
                </span>

              </div>

              <p className="ae-text-steel text-sm mb-6 leading-relaxed">
                Sales tax computation and quarterly return
                filing assistance for e-commerce businesses
                with applicable state reporting obligations.
              </p>

              <ul className="space-y-3 text-sm text-slate-700 mb-8">

                {[
                  "Quarterly reporting for Q1, Q2, Q3 and Q4",
                  "Sales and marketplace tax report review",
                  "Zero sales tax returns where required",
                  "Multi-state filing assistance upon review",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2"
                  >

                    <CheckCircle2
                      className="text-emerald-600 shrink-0 mt-0.5"
                      size={18}
                    />

                    <span>{item}</span>

                  </li>
                ))}

              </ul>

              <a
                href={LINKS.salesTax}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary mt-auto w-full font-bold py-3.5 px-5 rounded-full inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <MessageCircle size={18} />
                File Sales Tax ($40)
                <ArrowRight size={16} />
              </a>

            </article>

          </FadeIn>

        </section>

        {/* Tax filing cost calculator */}

        <section
          id="tax-calculator"
          className="mb-16 scroll-mt-36"
        >

          <FadeIn direction="up" delay={0.1}>

            <div className="ae-card rounded-2xl p-8 md:p-12">

              <div className="text-center max-w-2xl mx-auto mb-10">

                <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                  Calculate Your Tax Filing Cost
                </h2>

                <p className="ae-text-steel text-sm leading-relaxed">
                  Select the filing services you need to estimate
                  your professional service fees.
                </p>

              </div>

              <div className="grid md:grid-cols-2 gap-8 items-start">

                {/* Service selection */}

                <div className="min-w-0">

                  <h3 className="font-bold text-slate-900 mb-3">
                    Federal Tax Filing
                  </h3>

                  <label
                    className={`flex items-center justify-between gap-3 border rounded-xl p-4 mb-6 cursor-pointer transition-colors ${
                      includeFederal
                        ? "bg-orange-50 border-orange-300"
                        : "bg-white ae-border-line"
                    }`}
                  >

                    <div className="flex items-center gap-3">

                      <input
                        type="checkbox"
                        checked={includeFederal}
                        onChange={(event) =>
                          setIncludeFederal(event.target.checked)
                        }
                        className="w-4 h-4 accent-orange-600 shrink-0"
                      />

                      <span className="text-sm font-semibold text-slate-800">
                        Annual Federal Filing
                      </span>

                    </div>

                    <span className="font-bold ae-text-navy shrink-0">
                      $60
                    </span>

                  </label>

                  <div className="flex items-center justify-between gap-2 mb-3">

                    <h3 className="font-bold text-slate-900">
                      Sales Tax Quarters
                    </h3>

                    <button
                      type="button"
                      onClick={() =>
                        setSelectedQuarters(
                          selectedQuarters.length === 4
                            ? []
                            : ["Q1", "Q2", "Q3", "Q4"]
                        )
                      }
                      className="text-xs font-semibold ae-text-orange hover:underline cursor-pointer"
                    >
                      {selectedQuarters.length === 4
                        ? "Clear All"
                        : "Select All"}
                    </button>

                  </div>

                  <div className="grid grid-cols-2 gap-3">

                    {QUARTERS.map((quarter) => {
                      const selected =
                        selectedQuarters.includes(quarter.id);

                      return (
                        <button
                          key={quarter.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() =>
                            toggleQuarter(quarter.id)
                          }
                          className={`text-left border rounded-xl p-4 transition-colors cursor-pointer ${
                            selected
                              ? "bg-orange-50 border-orange-300"
                              : "bg-white ae-border-line hover:border-orange-300"
                          }`}
                        >

                          <div className="flex items-center justify-between gap-2 mb-1">

                            <span className="font-bold text-slate-900">
                              {quarter.id}
                            </span>

                            {selected && (
                              <CheckCircle2
                                size={17}
                                className="ae-text-orange shrink-0"
                              />
                            )}

                          </div>

                          <p className="text-xs ae-text-steel mb-2">
                            {quarter.period}
                          </p>

                          <span className="text-sm font-bold ae-text-navy">
                            $40
                          </span>

                        </button>
                      );
                    })}

                  </div>

                </div>

                {/* Calculated total */}

                <div className="ae-bg-navy rounded-2xl p-8 text-white">

                  <h3 className="font-bold text-lg mb-6">
                    Estimated Service Fees
                  </h3>

                  <div className="space-y-4 text-sm">

                    <div className="flex justify-between gap-3">

                      <span className="text-white/80">
                        Federal Tax Filing
                      </span>

                      <span className="font-semibold">
                        ${federalTotal}
                      </span>

                    </div>

                    <div className="flex justify-between gap-3">

                      <span className="text-white/80">
                        Sales Tax ({selectedQuarters.length} quarters)
                      </span>

                      <span className="font-semibold">
                        ${salesTaxTotal}
                      </span>

                    </div>

                  </div>

                  <div className="border-t border-white/20 mt-6 pt-6 mb-6">

                    <p className="text-white/75 text-sm mb-2">
                      Total Estimated Cost
                    </p>

                    <div
                      className="ae-display text-4xl text-white"
                      aria-live="polite"
                    >
                      ${totalCost}
                    </div>

                  </div>

                  {totalCost > 0 ? (

                    <a
                      href={quotationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ae-btn-primary w-full font-bold py-3.5 px-5 rounded-full inline-flex items-center justify-center gap-2 text-sm"
                    >
                      <MessageCircle size={18} />
                      Request Filing
                      <ArrowRight size={16} />
                    </a>

                  ) : (

                    <button
                      type="button"
                      disabled
                      className="w-full py-3.5 px-5 rounded-full bg-white/15 text-white/50 font-bold text-sm cursor-not-allowed"
                    >
                      Select a Filing Service
                    </button>

                  )}

                  <p className="text-xs text-white/65 leading-relaxed mt-4">
                    Estimates cover the standard annual federal
                    service and quarterly sales tax filings
                    for one state. Additional states, complex
                    returns, actual taxes and penalties are separate.
                  </p>

                </div>

              </div>

            </div>

          </FadeIn>

        </section>

        {/* Federal and state tax comparison */}

        <section className="mb-16">

          <FadeIn direction="up" delay={0.1}>

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                Federal Tax vs State Sales Tax
              </h2>

              <p className="ae-text-steel text-sm">
                Understand the different tax obligations
                that may apply to your US business.
              </p>

            </div>

          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6">

            <FadeIn
              direction="right"
              delay={0.1}
              className="h-full"
            >

              <article className="ae-card rounded-2xl p-8 h-full">

                <Building2
                  size={30}
                  className="ae-text-orange mb-4"
                />

                <h3 className="font-bold text-xl text-slate-900 mb-3">
                  Federal Tax
                </h3>

                <p className="text-sm ae-text-steel leading-relaxed mb-5">
                  Federal reporting and income tax obligations
                  are administered by the Internal Revenue Service.
                  Required forms depend on the entity's
                  tax classification and transactions.
                </p>

                <ul className="space-y-3 text-sm text-slate-700">

                  {[
                    "Administered by the IRS",
                    "Generally includes annual reporting",
                    "May include income or information returns",
                    "Depends on ownership and tax classification",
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

            <FadeIn
              direction="left"
              delay={0.2}
              className="h-full"
            >

              <article className="ae-card rounded-2xl p-8 h-full">

                <DollarSign
                  size={30}
                  className="ae-text-orange mb-4"
                />

                <h3 className="font-bold text-xl text-slate-900 mb-3">
                  State Sales Tax
                </h3>

                <p className="text-sm ae-text-steel leading-relaxed mb-5">
                  State sales tax relates to applicable taxable
                  transactions. Registration, collection and
                  filing requirements depend on state law,
                  business activities and assigned filing schedules.
                </p>

                <ul className="space-y-3 text-sm text-slate-700">

                  {[
                    "Administered by state tax authorities",
                    "Monthly, quarterly or other assigned periods",
                    "Based on applicable taxable sales",
                    "Marketplace collection rules may apply",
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

          </div>

        </section>

        {/* Annual federal tax deadline */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-bg-navy text-white rounded-2xl p-8 md:p-10 mb-16">

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

              <div>

                <div className="inline-flex items-center gap-2 text-orange-300 text-sm font-semibold mb-3">
                  <CalendarCheck size={20} />
                  Annual Federal Filing
                </div>

                <h2 className="ae-display text-2xl mb-3">
                  Federal Tax Filing Deadline
                </h2>

                <p className="text-white/80 text-sm leading-relaxed max-w-xl">
                  For many calendar-year Form 1120 filers and
                  applicable Form 5472 filings with a pro forma
                  Form 1120, the standard annual filing deadline
                  is April 15 of the following year.
                </p>

              </div>

              <div className="bg-white/10 rounded-xl p-5 text-center shrink-0">

                <p className="text-white/75 text-xs mb-2">
                  Standard Calendar-Year Deadline
                </p>

                <div className="ae-display text-3xl">
                  April 15
                </div>

              </div>

            </div>

            <p className="text-xs text-white/65 mt-5 border-t border-white/15 pt-4 leading-relaxed">
              Filing deadlines can differ based on tax
              classification, fiscal year, applicable extensions,
              weekends and holidays. An extension to file
              generally does not extend the deadline to pay
              any tax owed.
            </p>

          </section>

        </FadeIn>

        {/* Quarterly filing calendar */}

        <section className="mb-16">

          <FadeIn direction="up" delay={0.1}>

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                Quarterly Sales Tax Filing Calendar
              </h2>

              <p className="ae-text-steel text-sm">
                General calendar-quarter reporting periods
                for businesses assigned quarterly filing.
              </p>

            </div>

          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {QUARTERS.map((quarter, index) => (
              <FadeIn
                key={quarter.id}
                direction="up"
                delay={0.1 * (index + 1)}
                className="h-full min-w-0"
              >

                <article className="ae-card rounded-xl p-6 h-full">

                  <CalendarCheck
                    size={27}
                    className="ae-text-orange mb-3"
                  />

                  <h3 className="ae-display text-2xl ae-text-navy mb-2">
                    {quarter.id}
                  </h3>

                  <p className="font-semibold text-sm text-slate-800 mb-4">
                    {quarter.period}
                  </p>

                  <div className="border-t ae-border-line pt-3">

                    <p className="text-xs ae-text-steel mb-1">
                      Typical Reporting Month
                    </p>

                    <p className="text-sm font-bold text-slate-900">
                      {quarter.reportingMonth}
                    </p>

                  </div>

                </article>

              </FadeIn>
            ))}

          </div>

          <p className="text-xs ae-text-steel leading-relaxed text-center mt-5">
            These are general calendar-quarter periods, not
            universal filing deadlines. Your state authority
            determines your actual filing frequency and due dates.{" "}

            <a
              href={LINKS.floridaTax}
              target="_blank"
              rel="noopener noreferrer"
              className="ae-text-orange font-semibold hover:underline"
            >
              View Florida filing rules as an example
            </a>

          </p>

        </section>

        {/* Inactive businesses */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-bg-paper-dim border ae-border-line rounded-2xl p-8 mb-16">

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

              <div className="min-w-0">

                <h2 className="ae-display text-xl md:text-2xl text-slate-900 mb-3">
                  No Sales? You May Still Need to File.
                </h2>

                <p className="ae-text-steel text-sm leading-relaxed">
                  Newly formed or inactive LLCs may still have
                  federal reporting or state filing obligations.
                  Owner contributions, formation-related
                  transactions and other reportable activities
                  can affect your required filings.
                  Registered sales tax accounts may also
                  require returns reporting zero tax due.
                </p>

              </div>

              <a
                href={createWhatsAppLink(
                  "Hi, my LLC has no sales or business activity. Please review my tax filing requirements."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary font-bold px-6 py-3 rounded-full text-sm inline-flex items-center justify-center gap-2 shrink-0"
              >
                Check Zero Filing
                <ArrowRight size={16} />
              </a>

            </div>

          </section>

        </FadeIn>

        {/* Required documents */}

        <section className="mb-16">

          <FadeIn direction="up" delay={0.1}>

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                Documents Required for Tax Filing
              </h2>

              <p className="ae-text-steel text-sm">
                Prepare the applicable records before beginning
                your federal or state tax filing process.
              </p>

            </div>

          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6">

            <FadeIn
              direction="right"
              delay={0.1}
              className="h-full"
            >

              <article className="ae-card rounded-2xl p-8 h-full">

                <FileText
                  size={28}
                  className="ae-text-orange mb-3"
                />

                <h3 className="font-bold text-lg text-slate-900 mb-5">
                  Federal Tax Filing
                </h3>

                <ul className="space-y-3">

                  {FEDERAL_REQUIREMENTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-700"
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

            <FadeIn
              direction="left"
              delay={0.2}
              className="h-full"
            >

              <article className="ae-card rounded-2xl p-8 h-full">

                <FileCheck2
                  size={28}
                  className="ae-text-orange mb-3"
                />

                <h3 className="font-bold text-lg text-slate-900 mb-5">
                  State Sales Tax Filing
                </h3>

                <ul className="space-y-3">

                  {SALES_TAX_REQUIREMENTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-700"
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

          </div>

          <p className="text-xs ae-text-steel text-center leading-relaxed mt-5">
            Additional documents may be requested depending
            on your business structure and filing requirements.
            Contact us for secure document submission instructions.
          </p>

        </section>

        {/* Tax penalties and compliance risks */}

        <FadeIn direction="up" delay={0.1}>

          <section className="bg-red-50 border border-red-200 rounded-2xl p-8 md:p-10 mb-16">

            <div className="flex items-start gap-3 mb-6">

              <ShieldAlert
                className="text-red-700 shrink-0"
                size={32}
              />

              <div>

                <h2 className="ae-display text-xl md:text-2xl text-red-950 mb-2">
                  Risks &amp; Penalties for Non-Filing
                </h2>

                <p className="text-red-900 text-xs md:text-sm leading-relaxed">
                  Understand the potential consequences of
                  missing applicable federal and state filing deadlines.
                </p>

              </div>

            </div>

            <div className="grid md:grid-cols-2 gap-4">

              {PENALTIES.map((item) => (
                <article
                  key={item.title}
                  className="bg-white p-4 rounded-xl border border-red-100 flex items-start gap-3"
                >

                  <AlertTriangle
                    className="text-red-600 shrink-0 mt-0.5"
                    size={18}
                  />

                  <div>

                    <h3 className="text-slate-900 text-sm font-bold mb-2">
                      {item.title}
                    </h3>

                    <p className="text-slate-700 text-xs md:text-sm leading-relaxed">
                      {item.description}
                    </p>

                  </div>

                </article>
              ))}

            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-red-200 mt-6 pt-5">

              <p className="text-xs text-red-900 leading-relaxed max-w-md">
                Penalties depend on the return type,
                applicable filing requirements and individual
                circumstances. Relief may be available
                in qualifying cases.
              </p>

              <a
                href={LINKS.penalty}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-700 hover:bg-red-800 text-white font-bold px-6 py-3 rounded-full text-sm inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
              >
                Get Compliance Assistance
                <ArrowRight size={16} />
              </a>

            </div>

          </section>

        </FadeIn>

        {/* Comprehensive service details */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-card rounded-2xl p-8 md:p-12 mb-16">

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                Comprehensive Tax Services Offered
              </h2>

              <p className="ae-text-steel text-sm leading-relaxed">
                Professional assistance for applicable federal
                and state tax reporting requirements.
              </p>

            </div>

            <div className="grid md:grid-cols-2 gap-6">

              {TAX_SERVICES.map((item, index) => (
                <FadeIn
                  key={item.title}
                  direction="up"
                  delay={0.05 * (index + 1)}
                  className="h-full"
                >

                  <article className="flex items-start gap-3.5 ae-bg-paper-dim p-4 rounded-xl border ae-border-line h-full">

                    <FileCheck2
                      className="text-emerald-600 shrink-0 mt-0.5"
                      size={20}
                    />

                    <div>

                      <h3 className="text-slate-800 font-semibold text-sm md:text-base mb-2">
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

          </section>

        </FadeIn>

        {/* Tax filing process */}

        <section className="mb-16">

          <FadeIn direction="up" delay={0.1}>

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                How Our Tax Filing Process Works
              </h2>

              <p className="ae-text-steel text-sm">
                A clear process from initial review
                to return preparation and submission.
              </p>

            </div>

          </FadeIn>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">

            {FILING_STEPS.map((step, index) => (
              <FadeIn
                key={step.title}
                direction="up"
                delay={0.1 * (index + 1)}
                className="h-full"
              >

                <article className="ae-card p-6 rounded-xl h-full">

                  <div className="w-10 h-10 rounded-full ae-bg-navy text-white font-bold text-sm flex items-center justify-center mb-4">
                    {index + 1}
                  </div>

                  <h3 className="font-bold text-sm text-slate-900 mb-2">
                    {step.title}
                  </h3>

                  <p className="text-xs ae-text-steel leading-relaxed">
                    {step.description}
                  </p>

                </article>

              </FadeIn>
            ))}

          </div>

        </section>

        {/* Related services */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-bg-paper-dim rounded-2xl border ae-border-line p-8 mb-16">

            <h2 className="font-bold text-xl text-slate-900 mb-2">
              Additional Business Compliance Services
            </h2>

            <p className="text-sm ae-text-steel leading-relaxed mb-5">
              Explore our related services for your
              international business and tax requirements.
            </p>

            <div className="grid md:grid-cols-3 gap-3">

              {[
                {
                  label: "LLC Formation",
                  page: "llc",
                },
                {
                  label: "ITIN Filing",
                  page: "itin",
                },
                {
                  label: "Business Bank Setup",
                  page: "bank-setup",
                },
              ].map((item) => (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => setPage(item.page)}
                  className="bg-white border ae-border-line rounded-xl p-4 text-left text-sm font-semibold text-slate-800 flex items-center justify-between gap-3 hover:border-orange-400 transition-colors cursor-pointer"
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
                Common questions about federal tax returns,
                state sales taxes and LLC compliance.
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

            <ShieldAlert
              size={36}
              className="text-orange-300 mx-auto mb-4"
            />

            <h2 className="ae-display text-2xl md:text-4xl mb-4 text-white">
              Protect Your Business From Unnecessary Tax Penalties
            </h2>

            <p className="text-white/80 max-w-2xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
              Do not wait for overdue filing notices.
              Contact our team to review your federal
              and state tax obligations and prepare your
              applicable returns.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">

              <a
                href={LINKS.general}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <MessageCircle size={18} />
                Contact Tax Consultant
                <ArrowRight size={18} />
              </a>

              <button
                type="button"
                onClick={scrollToCalculator}
                className="border border-white/40 hover:bg-white hover:text-[var(--navy)] text-white font-bold px-6 py-3.5 rounded-full inline-flex items-center justify-center gap-2 text-sm transition-colors cursor-pointer"
              >
                Calculate Filing Cost
              </button>

            </div>

            <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 mt-6 text-xs text-white/70">

              <a
                href={LINKS.irsForm1120}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline"
              >
                IRS Form 1120 Guidance
              </a>

              <a
                href={LINKS.irsForm5472}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline"
              >
                IRS Form 5472 Guidance
              </a>

              <a
                href={LINKS.irsPenalty}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline"
              >
                IRS Penalty Information
              </a>

            </div>

          </section>

        </FadeIn>

      </div>
    </div>
  );
}
