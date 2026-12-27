
import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  MessageCircle,
  Globe2,
  DollarSign,
  ShieldCheck,
  Users,
  FileText,
  Clock,
  ShoppingCart,
} from "lucide-react";

import FadeIn from "../components/FadeIn";
import FAQItem from "../components/FAQItem";

// WhatsApp links

const createWhatsAppLink = (message) =>
  `https://wa.me/923340607521?text=${encodeURIComponent(message)}`;

const whatsappUrl = createWhatsAppLink(
  "Hi, I want to hire Virtual Assistants for my Amazon Store Handling. Please share your service details."
);

// Supported marketplaces

const MARKETPLACES = [
  {
    name: "USA Market",
    flag: "🇺🇸",
    domain: "Amazon.com",
    description: "Amazon Wholesale & FBA Store Management",
  },
  {
    name: "UK Market",
    flag: "🇬🇧",
    domain: "Amazon.co.uk",
    description: "Amazon Seller Account Operations",
  },
  {
    name: "Canada Market",
    flag: "🇨🇦",
    domain: "Amazon.ca",
    description: "Store Growth & Inventory Management",
  },
];

// Store management services

const STORE_SERVICES = [
  {
    title: "Product Hunting & Analysis",
    description:
      "Research potential wholesale products using sales data, competition, pricing history and estimated profitability.",
  },
  {
    title: "Brand & Distributor Approvals",
    description:
      "Research relevant brands and distributors, contact suppliers and assist with approval applications.",
  },
  {
    title: "Product Listing & Optimization",
    description:
      "Manage product listings, review listing information and identify opportunities for optimization.",
  },
  {
    title: "FBA Shipment Creation & Labeling",
    description:
      "Assist with shipment planning, FBA label preparation and inventory shipment coordination.",
  },
  {
    title: "Inventory & Stock Management",
    description:
      "Monitor inventory levels, identify replenishment needs and help maintain stock availability.",
  },
  {
    title: "Supplier Communication & Sourcing",
    description:
      "Coordinate with suppliers, review product catalogs, request quotations and manage sourcing communication.",
  },
  {
    title: "Daily Account Health Monitoring",
    description:
      "Monitor account health notifications, identify potential problems and assist with relevant compliance requests.",
  },
  {
    title: "Buy Box & Pricing Strategy Optimization",
    description:
      "Monitor competitive pricing, product costs and estimated margins to support informed pricing decisions.",
  },
];

// Payment models

const PAYMENT_MODELS = [
  {
    id: "fixed",
    icon: DollarSign,
    title: "Fixed Monthly Salary",
    description:
      "Ideal for investors looking for a dedicated Virtual Assistant or team to manage daily operations on a predictable monthly budget.",
    features: [
      "Fixed and agreed monthly management fee",
      "Dedicated daily working hours",
      "Regular progress reports",
      "Customized operational responsibilities",
      "Suitable for new and established stores",
    ],
  },
  {
    id: "profit",
    icon: TrendingUp,
    title: "Percentage Profit Share",
    description:
      "Ideal for store owners looking for a performance-based arrangement where management fees are linked to an agreed percentage of net profit.",
    features: [
      "Agreed profit-sharing percentage",
      "Performance-based incentives",
      "Shared business growth goals",
      "Transparent profit calculations",
      "Customized management responsibilities",
    ],
  },
];

// Client onboarding process

const ONBOARDING_STEPS = [
  {
    icon: MessageCircle,
    title: "Initial Consultation",
    description:
      "Discuss your marketplace, investment, business goals and current store situation.",
  },
  {
    icon: FileText,
    title: "Store Assessment",
    description:
      "Review your existing account, inventory, sourcing needs and operational requirements.",
  },
  {
    icon: Users,
    title: "Management Agreement",
    description:
      "Agree on the payment model, responsibilities, working arrangements and service scope.",
  },
  {
    icon: TrendingUp,
    title: "Ongoing Management",
    description:
      "Begin agreed store operations, monitor progress and provide regular business updates.",
  },
];

// Frequently asked questions

const FAQS = [
  {
    q: "Which Amazon marketplaces do you manage?",
    a: "We provide Amazon FBA Wholesale store management services for the United States, United Kingdom and Canada marketplaces.",
  },
  {
    q: "How much do your Amazon VA services cost?",
    a: "Our pricing depends on your investment, store size, required working hours and management responsibilities. We offer fixed monthly salary and percentage profit-sharing arrangements.",
  },
  {
    q: "Can you manage a newly created Amazon Seller Account?",
    a: "Yes. We work with new and existing Amazon sellers. For new accounts, we can discuss sourcing, account preparation and the appropriate starting strategy.",
  },
  {
    q: "What is the minimum investment required?",
    a: "The appropriate investment depends on your marketplace, business model, supplier requirements and operating costs. Contact us to discuss a suitable plan based on your budget.",
  },
  {
    q: "How does your profit-sharing model work?",
    a: "We agree on a management percentage and define the applicable revenue, product costs, Amazon fees, operational expenses and net profit calculation before starting work.",
  },
  {
    q: "Will I receive regular reports about my store?",
    a: "Yes. Progress updates and reporting are part of our management service. The reporting frequency and details are agreed according to your service arrangement.",
  },
  {
    q: "Will I remain the owner of my Amazon Seller Account?",
    a: "Yes. You retain ownership of your business, seller account and inventory. We recommend granting appropriate user permissions instead of sharing your primary account password.",
  },
  {
    q: "Can you guarantee sales or monthly profits?",
    a: "No. Amazon business performance depends on market conditions, competition, product selection, investment, operating expenses and account status. We focus on responsible management and informed business decisions rather than guaranteed returns.",
  },
];

// Initial quotation form values

const INITIAL_FORM = {
  marketplace: "",
  accountStatus: "",
  investment: "",
  paymentModel: "",
  requirements: "",
};

export default function AmazonStoreHandling({ setPage }) {
  const [form, setForm] = useState(INITIAL_FORM);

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

  const selectPaymentModel = (paymentModel) => {
    setForm((previous) => ({
      ...previous,
      paymentModel,
    }));

    scrollToSection("request-quotation");
  };

  const handleQuotation = (event) => {
    event.preventDefault();

    const message = [
      "Hello Ammar E-Commerce,",
      "",
      "I am interested in your Amazon Store Handling services.",
      "",
      `Marketplace: ${form.marketplace}`,
      `Account Status: ${form.accountStatus}`,
      `Investment Budget: ${form.investment || "To be discussed"}`,
      `Preferred Payment Model: ${form.paymentModel}`,
      "",
      `Additional Requirements: ${
        form.requirements.trim() || "To be discussed"
      }`,
      "",
      "Please provide more details and a suitable management quotation.",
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
              3+ Years of Wholesale Experience
            </span>

            <h1 className="ae-display text-3xl md:text-5xl text-slate-900 mb-6 leading-tight">
              Complete Amazon Store Handling &amp;{" "}
              <span className="ae-text-orange">
                VA Services
              </span>
            </h1>

            <p className="ae-text-steel text-base md:text-lg leading-relaxed mb-8">
              With over three years of experience managing Amazon
              FBA Wholesale stores across the US, UK and Canada,
              we help business owners manage their day-to-day
              operations, from product sourcing to inventory
              management and account health monitoring.
            </p>

            <div className="flex justify-center items-center gap-4 flex-wrap">

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg inline-flex items-center justify-center gap-2 text-sm md:text-base cursor-pointer"
              >
                <MessageCircle size={20} />
                Hire Store Manager
                <ArrowRight size={18} />
              </a>

              <button
                type="button"
                onClick={() => scrollToSection("request-quotation")}
                className="ae-btn-outline font-bold px-8 py-3.5 rounded-full inline-flex items-center justify-center gap-2 text-sm md:text-base cursor-pointer"
              >
                Request a Quote
                <ArrowRight size={17} />
              </button>

            </div>

            <div className="flex justify-center flex-wrap gap-x-5 gap-y-3 mt-6 text-xs font-medium ae-text-steel">

              {[
                "Dedicated Store Management",
                "Flexible Payment Models",
                "Regular Progress Reports",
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

        {/* Supported marketplaces */}

        <section className="grid md:grid-cols-3 gap-6 mb-16">

          {MARKETPLACES.map((market, index) => (
            <FadeIn
              key={market.name}
              direction="up"
              delay={0.1 * (index + 1)}
              className="h-full min-w-0"
            >

              <article className="ae-card p-6 rounded-2xl text-center h-full">

                <div
                  className="text-4xl mb-3"
                  aria-hidden="true"
                >
                  {market.flag}
                </div>

                <h3 className="font-bold text-slate-900 mb-1 text-base">
                  {market.name}
                </h3>

                <div className="inline-flex items-center gap-1.5 text-xs font-semibold ae-text-orange mb-2">

                  <Globe2 size={13} />

                  {market.domain}

                </div>

                <p className="ae-text-steel text-xs leading-relaxed">
                  {market.description}
                </p>

              </article>

            </FadeIn>
          ))}

        </section>

        {/* Store management services */}

        <FadeIn direction="up" delay={0.1}>

          <section
            id="store-services"
            className="ae-card rounded-2xl p-8 md:p-12 mb-16 scroll-mt-36"
          >

            <div className="text-center max-w-2xl mx-auto mb-10">

              <span className="ae-chip mb-3">
                Complete Store Management
              </span>

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                A to Z Amazon Store Management Services
              </h2>

              <p className="ae-text-steel text-sm leading-relaxed">
                We manage the operational tasks required to
                support your Amazon FBA Wholesale business,
                maintain account health and identify
                opportunities for growth.
              </p>

            </div>

            <div className="grid md:grid-cols-2 gap-6">

              {STORE_SERVICES.map((item, index) => (
                <FadeIn
                  key={item.title}
                  direction="up"
                  delay={0.05 * (index + 1)}
                  className="h-full min-w-0"
                >

                  <article className="flex items-start gap-3.5 ae-bg-paper-dim p-4 rounded-xl border ae-border-line h-full">

                    <CheckCircle2
                      className="text-emerald-600 shrink-0 mt-0.5"
                      size={22}
                    />

                    <div className="min-w-0">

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

          </section>

        </FadeIn>

        {/* Flexible pricing and payment models */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-card rounded-2xl p-8 md:p-12 mb-16">

            <div className="text-center max-w-2xl mx-auto mb-10">

              <span className="ae-chip mb-3">
                Flexible Pricing Model
              </span>

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mt-3 mb-3">
                Tailored Payment Structure for Your Business
              </h2>

              <p className="ae-text-steel text-sm leading-relaxed">
                We offer customizable hiring arrangements based
                on your investment, store size, operational
                responsibilities and specific business requirements.
              </p>

            </div>

            <div className="grid md:grid-cols-2 gap-8">

              {PAYMENT_MODELS.map((model, index) => {
                const Icon = model.icon;
                const isFixed = model.id === "fixed";

                return (
                  <FadeIn
                    key={model.id}
                    direction={isFixed ? "right" : "left"}
                    delay={0.1 * (index + 1)}
                    className="h-full min-w-0"
                  >

                    <article
                      className={`p-6 rounded-2xl border h-full flex flex-col ${
                        isFixed
                          ? "ae-bg-paper-dim ae-border-line"
                          : "ae-bg-navy border-transparent text-white"
                      }`}
                    >

                      <Icon
                        className={`mb-3 ${
                          isFixed
                            ? "ae-text-orange"
                            : "text-orange-300"
                        }`}
                        size={28}
                      />

                      <h3
                        className={`text-xl font-bold mb-2 ${
                          isFixed ? "text-slate-900" : "text-white"
                        }`}
                      >
                        {model.title}
                      </h3>

                      <p
                        className={`text-sm leading-relaxed mb-5 ${
                          isFixed ? "ae-text-steel" : "text-white/80"
                        }`}
                      >
                        {model.description}
                      </p>

                      <div
                        className={`border-y py-4 mb-5 ${
                          isFixed
                            ? "ae-border-line"
                            : "border-white/15"
                        }`}
                      >

                        <div className="ae-display text-2xl mb-1">
                          Custom Quote
                        </div>

                        <p
                          className={`text-xs ${
                            isFixed
                              ? "ae-text-steel"
                              : "text-white/70"
                          }`}
                        >
                          Based on your business requirements
                        </p>

                      </div>

                      <ul
                        className={`text-sm space-y-3 mb-6 ${
                          isFixed
                            ? "text-slate-700"
                            : "text-white/90"
                        }`}
                      >

                        {model.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2"
                          >

                            <CheckCircle2
                              size={17}
                              className={`shrink-0 mt-0.5 ${
                                isFixed
                                  ? "text-emerald-600"
                                  : "text-orange-300"
                              }`}
                            />

                            <span>{feature}</span>

                          </li>
                        ))}

                      </ul>

                      <div className="mt-auto">

                        <button
                          type="button"
                          onClick={() =>
                            selectPaymentModel(model.title)
                          }
                          className={`w-full rounded-full px-5 py-3 font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                            isFixed
                              ? "ae-btn-primary"
                              : "bg-white text-[var(--navy)] hover:bg-orange-50"
                          }`}
                        >
                          Discuss This Model
                          <ArrowRight size={16} />
                        </button>

                      </div>

                    </article>

                  </FadeIn>
                );
              })}

            </div>

            <p className="text-xs ae-text-steel text-center leading-relaxed mt-5">
              Management fees, profit-sharing percentages,
              responsibilities and applicable expenses are
              agreed before starting the service.
            </p>

          </section>

        </FadeIn>

        {/* Client suitability */}

        <section className="mb-16">

          <FadeIn direction="up" delay={0.1}>

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                Who Can Benefit From Our VA Services?
              </h2>

              <p className="ae-text-steel text-sm leading-relaxed">
                Management support for different stages of
                your Amazon business.
              </p>

            </div>

          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">

            {[
              {
                icon: ShoppingCart,
                title: "New Amazon Sellers",
                description:
                  "Start your Amazon business with guidance on sourcing, account operations and inventory planning.",
              },
              {
                icon: TrendingUp,
                title: "Established Sellers",
                description:
                  "Delegate operational tasks and focus on improving your business processes and growth strategy.",
              },
              {
                icon: Clock,
                title: "Busy Business Owners",
                description:
                  "Receive dedicated operational support when you do not have enough time to manage your Amazon store personally.",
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

        {/* Client onboarding process */}

        <section className="mb-16">

          <FadeIn direction="up" delay={0.1}>

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                How Our Store Management Process Works
              </h2>

              <p className="ae-text-steel text-sm">
                A clear onboarding process before we begin
                managing your Amazon business.
              </p>

            </div>

          </FadeIn>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">

            {ONBOARDING_STEPS.map((step, index) => {
              const Icon = step.icon;

              return (
                <FadeIn
                  key={step.title}
                  direction="up"
                  delay={0.1 * (index + 1)}
                  className="h-full min-w-0"
                >

                  <article className="ae-card rounded-xl p-6 h-full">

                    <div className="flex items-center justify-between gap-3 mb-4">

                      <div className="w-10 h-10 rounded-full ae-bg-navy text-white flex items-center justify-center font-bold text-sm">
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

        {/* Security and account ownership */}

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

              <p className="ae-text-steel text-sm leading-relaxed">
                Our role is to support and manage your Amazon
                business operations according to our agreed
                responsibilities. You remain the owner of your
                business, seller account and inventory.
              </p>

            </div>

            <div className="space-y-3">

              {[
                "Client maintains account and business ownership",
                "Appropriate account user permissions",
                "Clearly defined management responsibilities",
                "Regular operational progress updates",
                "No sharing of primary account passwords",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 ae-bg-paper-dim border ae-border-line rounded-xl p-4"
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

        {/* Customized quotation request */}

        <section
          id="request-quotation"
          className="mb-16 scroll-mt-36"
        >

          <FadeIn direction="up" delay={0.1}>

            <div className="ae-card rounded-2xl overflow-hidden">

              <div className="ae-bg-navy text-white p-8 md:p-10">

                <h2 className="ae-display text-2xl md:text-3xl mb-3">
                  Request Your Custom Management Quote
                </h2>

                <p className="text-white/80 text-sm leading-relaxed max-w-2xl">
                  Tell us about your Amazon business and preferred
                  working arrangement. We will discuss a suitable
                  management plan based on your requirements.
                </p>

              </div>

              <form
                onSubmit={handleQuotation}
                className="p-8 md:p-10"
              >

                <div className="grid md:grid-cols-2 gap-6">

                  {/* Marketplace selection */}

                  <div className="min-w-0">

                    <label
                      htmlFor="marketplace"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Target Marketplace
                    </label>

                    <select
                      id="marketplace"
                      name="marketplace"
                      value={form.marketplace}
                      onChange={updateForm}
                      className={inputClass}
                      required
                    >
                      <option value="">
                        Select Marketplace
                      </option>

                      <option value="USA">
                        USA - Amazon.com
                      </option>

                      <option value="UK">
                        UK - Amazon.co.uk
                      </option>

                      <option value="Canada">
                        Canada - Amazon.ca
                      </option>

                      <option value="Multiple Marketplaces">
                        Multiple Marketplaces
                      </option>

                    </select>

                  </div>

                  {/* Account status */}

                  <div className="min-w-0">

                    <label
                      htmlFor="accountStatus"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Amazon Account Status
                    </label>

                    <select
                      id="accountStatus"
                      name="accountStatus"
                      value={form.accountStatus}
                      onChange={updateForm}
                      className={inputClass}
                      required
                    >
                      <option value="">
                        Select Account Status
                      </option>

                      <option value="No Seller Account">
                        Not Created Yet
                      </option>

                      <option value="New Seller Account">
                        Newly Created Account
                      </option>

                      <option value="Existing Active Store">
                        Existing Active Store
                      </option>

                      <option value="Verification or Account Issues">
                        Verification or Account Issues
                      </option>

                    </select>

                  </div>

                  {/* Investment budget */}

                  <div className="min-w-0">

                    <label
                      htmlFor="investment"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Investment Budget{" "}
                      <span className="font-normal ae-text-steel">
                        (Optional)
                      </span>
                    </label>

                    <select
                      id="investment"
                      name="investment"
                      value={form.investment}
                      onChange={updateForm}
                      className={inputClass}
                    >
                      <option value="">
                        Select Estimated Budget
                      </option>

                      <option value="Below $1,000 USD">
                        Below $1,000 USD
                      </option>

                      <option value="$1,000 - $3,000 USD">
                        $1,000 - $3,000 USD
                      </option>

                      <option value="$3,000 - $5,000 USD">
                        $3,000 - $5,000 USD
                      </option>

                      <option value="$5,000 - $10,000 USD">
                        $5,000 - $10,000 USD
                      </option>

                      <option value="Above $10,000 USD">
                        Above $10,000 USD
                      </option>

                      <option value="To Be Discussed">
                        To Be Discussed
                      </option>

                    </select>

                  </div>

                  {/* Payment model */}

                  <div className="min-w-0">

                    <label
                      htmlFor="paymentModel"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Preferred Payment Model
                    </label>

                    <select
                      id="paymentModel"
                      name="paymentModel"
                      value={form.paymentModel}
                      onChange={updateForm}
                      className={inputClass}
                      required
                    >
                      <option value="">
                        Select Payment Model
                      </option>

                      <option value="Fixed Monthly Salary">
                        Fixed Monthly Salary
                      </option>

                      <option value="Percentage Profit Share">
                        Percentage Profit Share
                      </option>

                      <option value="Need Professional Recommendation">
                        Need Your Recommendation
                      </option>

                    </select>

                  </div>

                  {/* Additional requirements */}

                  <div className="md:col-span-2 min-w-0">

                    <label
                      htmlFor="requirements"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Additional Requirements{" "}
                      <span className="font-normal ae-text-steel">
                        (Optional)
                      </span>
                    </label>

                    <textarea
                      id="requirements"
                      name="requirements"
                      rows={4}
                      maxLength={600}
                      value={form.requirements}
                      onChange={updateForm}
                      placeholder="Tell us about your store, current challenges or services you need..."
                      className={`${inputClass} resize-y`}
                    />

                  </div>

                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">

                  <p className="ae-text-steel text-xs leading-relaxed max-w-md">
                    Your selected details will be included in a
                    WhatsApp message for you to review and send.
                    No account password or private documents
                    are required.
                  </p>

                  <button
                    type="submit"
                    className="bg-green-700 hover:bg-green-800 text-white rounded-full px-6 py-3.5 font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors shrink-0"
                  >
                    <MessageCircle size={18} />
                    Request via WhatsApp
                    <ArrowRight size={16} />
                  </button>

                </div>

              </form>

            </div>

          </FadeIn>

        </section>

        {/* Related services */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-bg-paper-dim rounded-2xl border ae-border-line p-8 mb-16">

            <h2 className="font-bold text-xl text-slate-900 mb-2">
              Haven't Started Your Amazon Business Yet?
            </h2>

            <p className="text-sm ae-text-steel leading-relaxed mb-5">
              We can also help you register your company,
              create your seller account or learn Amazon FBA
              Wholesale through our professional training.
            </p>

            <div className="grid sm:grid-cols-2 gap-3">

              {[
                {
                  label: "Amazon Store Creation",
                  page: "store-creation",
                },
                {
                  label: "US LLC Formation",
                  page: "llc",
                },
                {
                  label: "UK LTD Formation",
                  page: "ltd",
                },
                {
                  label: "Amazon Seller Course",
                  page: "amazon-course",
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
                Common questions about our Amazon store
                management and Virtual Assistant services.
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

        {/* Final call to action */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-bg-navy rounded-2xl p-8 md:p-12 text-center text-white shadow-xl">

            <TrendingUp
              size={38}
              className="text-orange-300 mx-auto mb-4"
            />

            <h2 className="ae-display text-2xl md:text-4xl mb-4 text-white">
              Ready to Grow Your Amazon Store?
            </h2>

            <p className="text-white/80 max-w-2xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
              Let us discuss your Amazon account requirements,
              investment scope and suitable management model.
              Work with Ammar E-Commerce to build a more
              organized and efficiently managed Amazon business.
            </p>

            <div className="flex items-center justify-center gap-4 flex-wrap">

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <MessageCircle size={18} />
                Contact for Store Handling
                <ArrowRight size={18} />
              </a>

              <button
                type="button"
                onClick={() => scrollToSection("request-quotation")}
                className="border border-white/40 hover:bg-white hover:text-[var(--navy)] px-6 py-3.5 rounded-full text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Request a Quote
                <ArrowRight size={16} />
              </button>

            </div>

          </section>

        </FadeIn>

      </div>
    </div>
  );
}
