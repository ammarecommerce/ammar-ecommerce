
import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Mail,
  ShieldCheck,
  Zap,
  MessageCircle,
  HelpCircle,
} from "lucide-react";

import FadeIn from "../components/FadeIn";
import FAQItem from "../components/FAQItem";

// Website service pricing

const WEBSITE_PRICE = 100;

// WhatsApp contact links

const createWhatsAppLink = (message) =>
  `https://wa.me/923340607521?text=${encodeURIComponent(message)}`;

const whatsappUrl = createWhatsAppLink(
  "Hi, I need a professional website for my business. Please share your website design package and requirements."
);

// Website categories

const WEBSITE_TYPES = [
  {
    icon: ShieldCheck,
    title: "Amazon Wholesale Website",
    description:
      "A professional business website designed to introduce your wholesale company to brands, suppliers and authorized distributors.",
    features: [
      "Professional company introduction",
      "Wholesale business information",
      "Supplier inquiry and contact sections",
    ],
    price: "Starting from $100",
  },
  {
    icon: Globe,
    title: "Corporate Business Website",
    description:
      "Build a professional online presence for your registered company, agency, consulting firm or service-based business.",
    features: [
      "Company profile and services",
      "Professional business identity",
      "Customer inquiry options",
    ],
    price: "Custom Pricing",
  },
  {
    icon: Zap,
    title: "E-Commerce Website",
    description:
      "Discuss a customized online store designed to showcase your products and support your online selling requirements.",
    features: [
      "Product showcase and categories",
      "Online store design",
      "Custom shopping requirements",
    ],
    price: "Custom Pricing",
  },
  {
    icon: Mail,
    title: "Landing Page & Website Redesign",
    description:
      "Improve an existing website or create a focused landing page for a new product, brand or business service.",
    features: [
      "Modern website layout",
      "Improved mobile experience",
      "Contact and inquiry integration",
    ],
    price: "Custom Pricing",
  },
];

// Standard wholesale website package features

const WEBSITE_FEATURES = [
  {
    title: "Complete Professional Website Design",
    description:
      "A website designed according to your business identity, brand requirements and agreed content.",
  },
  {
    title: "Amazon Wholesale Business Presentation",
    description:
      "A professional company website that supports brand approval applications, supplier outreach and distributor communication.",
  },
  {
    title: "2 Professional Business Email Accounts",
    description:
      "Custom email addresses on your domain, such as info@yourdomain.com and sales@yourdomain.com.",
  },
  {
    title: "Free Domain & High-Speed Hosting",
    description:
      "Domain registration and hosting included within the agreed standard wholesale website package.",
  },
  {
    title: "1 Year Hosting & Maintenance",
    description:
      "One year of hosting coverage and website maintenance support within the agreed service scope.",
  },
  {
    title: "Mobile & Desktop Responsive Design",
    description:
      "A responsive layout designed to work across smartphones, tablets and desktop screens.",
  },
  {
    title: "Fast Loading & Modern UI",
    description:
      "A clean, modern website layout with performance-conscious design and development.",
  },
  {
    title: "WhatsApp & Direct Contact Integration",
    description:
      "Allow visitors to contact your business through WhatsApp and other agreed communication channels.",
  },
];

// Development process

const DEVELOPMENT_STEPS = [
  {
    icon: MessageCircle,
    title: "Business Consultation",
    description:
      "Discuss your business model, target audience, website requirements and preferred design.",
  },
  {
    icon: Globe,
    title: "Design & Planning",
    description:
      "Prepare the website structure, brand presentation, page layout and required content.",
  },
  {
    icon: Zap,
    title: "Website Development",
    description:
      "Develop your responsive website and configure the agreed features, domain and hosting.",
  },
  {
    icon: CheckCircle2,
    title: "Review & Launch",
    description:
      "Review the website with you, complete agreed adjustments and prepare it for launch.",
  },
];

// Information required

const REQUIREMENTS = [
  "Business or company name",
  "Business logo, if available",
  "Company introduction and service details",
  "Preferred domain name",
  "Business email and contact information",
  "Brand colors or preferred design style",
  "Product images or business photographs, if applicable",
  "Any additional website requirements",
];

// Frequently asked questions

const FAQS = [
  {
    q: "How much does an Amazon Wholesale website cost?",
    a: "Our standard Amazon Wholesale website package starts at $100. This package is specifically designed for businesses that need a professional website for brand approval applications, supplier outreach and distributor communication.",
  },
  {
    q: "Is every website priced at $100?",
    a: "No. The $100 price applies to the standard Amazon Wholesale website package. Corporate websites, e-commerce stores, custom layouts, additional pages and advanced functionality are quoted separately according to individual requirements.",
  },
  {
    q: "Is domain registration included in the package?",
    a: "Yes. Domain registration is included in our standard wholesale website package, subject to domain availability and the agreed domain type. Premium or unusually priced domains may require a separate quotation.",
  },
  {
    q: "Is hosting included?",
    a: "Yes. Our standard wholesale website package includes one year of website hosting and maintenance support within the agreed service scope.",
  },
  {
    q: "Will I receive professional business email addresses?",
    a: "Yes. The standard package includes two professional email accounts using your business domain, such as info@yourdomain.com and sales@yourdomain.com.",
  },
  {
    q: "Can you design a website for Amazon brand approvals?",
    a: "Yes. We design professional wholesale business websites that help present your company to brands, suppliers and distributors. A website supports your applications, but approval decisions remain with the relevant company or marketplace.",
  },
  {
    q: "Can you create an online e-commerce store?",
    a: "Yes. We can discuss online store requirements, including product pages, payment integration and other shopping features. E-commerce website pricing depends on the required functionality and project scope.",
  },
  {
    q: "Will my website work on mobile devices?",
    a: "Yes. Our websites are designed with responsive layouts to support mobile phones, tablets and desktop computers.",
  },
  {
    q: "How long does website development take?",
    a: "The development timeline depends on the number of pages, content availability, design requirements and additional functionality. We confirm an estimated delivery schedule before beginning your project.",
  },
  {
    q: "What happens after the first year?",
    a: "The initial standard package includes one year of hosting and maintenance coverage. Any applicable domain, hosting, email and maintenance renewal costs will be discussed before renewal.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. We can review your existing website and discuss improvements to its design, responsiveness, navigation, content and overall functionality. Pricing depends on the required changes.",
  },
  {
    q: "Will additional requirements increase the website cost?",
    a: "Yes. Additional pages, premium designs, advanced integrations, payment gateways, custom development and other specific functionality may increase the overall website cost. We confirm your final quotation before starting development.",
  },
];

// Initial quotation form

const INITIAL_FORM = {
  websiteType: "",
  businessName: "",
  domainStatus: "",
  businessEmail: "",
  requirements: "",
};

export default function WebsiteDesign({ setPage }) {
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

  const selectWebsiteType = (websiteType) => {
    setForm((previous) => ({
      ...previous,
      websiteType,
    }));

    scrollToSection("website-quotation");
  };

  const handleQuotation = (event) => {
    event.preventDefault();

    const message = [
      "Hello Ammar E-Commerce,",
      "",
      "I am interested in your Website Design & Development services.",
      "",
      `Website Type: ${form.websiteType}`,
      `Business Name: ${form.businessName}`,
      `Domain Status: ${form.domainStatus}`,
      `Business Email Requirement: ${form.businessEmail}`,
      "",
      `Additional Requirements: ${
        form.requirements.trim() || "To be discussed"
      }`,
      "",
      "Please share a customized quotation and estimated development timeline.",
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
    <div className="w-full min-w-0 max-w-5xl mx-auto px-1 pt-6 pb-6">
      <div className="w-full min-w-0 max-w-5xl mx-auto px-6">

        {/* Hero section */}

        <FadeIn direction="up" delay={0.1}>

          <section className="text-center max-w-3xl mx-auto mb-14">

            <span className="ae-chip mb-4">
              Build Trust &amp; Grow Your Business
            </span>

            <h1 className="ae-display text-3xl md:text-5xl text-slate-900 mb-6 leading-tight">
              Professional Website Design &amp;{" "}
              <span className="ae-text-orange">
                Development
              </span>
            </h1>

            <p className="ae-text-steel text-base md:text-lg leading-relaxed mb-8">
              Build a professional digital presence for your
              business with a modern, responsive website.
              Whether you are an Amazon Wholesale seller,
              a registered company or an e-commerce brand,
              we design websites that represent your
              business and support your growth.
            </p>

            <div className="flex justify-center items-center gap-4 flex-wrap">

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg inline-flex items-center justify-center gap-2 text-sm md:text-base cursor-pointer"
              >
                <MessageCircle size={20} />
                Get a Free Quote
                <ArrowRight size={18} />
              </a>

              <button
                type="button"
                onClick={() => scrollToSection("website-package")}
                className="ae-btn-outline font-bold px-8 py-3.5 rounded-full inline-flex items-center justify-center gap-2 text-sm md:text-base cursor-pointer"
              >
                View Website Package
                <ArrowRight size={17} />
              </button>

            </div>

          </section>

        </FadeIn>

        {/* Standard package highlights */}

        <section className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">

          {[
            {
              icon: Globe,
              title: "Free Domain",
              description: "Included in standard package",
            },
            {
              icon: Zap,
              title: "Free Hosting",
              description: "One year included",
            },
            {
              icon: Mail,
              title: "2 Business Emails",
              description: "Professional domain emails",
            },
            {
              icon: ShieldCheck,
              title: "1 Year Support",
              description: "Maintenance coverage",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <FadeIn
                key={item.title}
                direction="up"
                delay={0.1 * (index + 1)}
                className="h-full min-w-0"
              >

                <article className="ae-card rounded-2xl p-6 text-center h-full">

                  <Icon
                    size={30}
                    className="ae-text-orange mx-auto mb-3"
                  />

                  <h3 className="font-bold text-sm md:text-base text-slate-900 mb-1">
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

        {/* Website categories */}

        <section className="mb-16">

          <FadeIn direction="up" delay={0.1}>

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                Websites Designed for Your Business
              </h2>

              <p className="ae-text-steel text-sm leading-relaxed">
                Choose the type of website that matches
                your business model and goals.
              </p>

            </div>

          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6">

            {WEBSITE_TYPES.map((item, index) => {
              const Icon = item.icon;

              return (
                <FadeIn
                  key={item.title}
                  direction="up"
                  delay={0.1 * (index + 1)}
                  className="h-full min-w-0"
                >

                  <article className="ae-card rounded-2xl p-6 h-full flex flex-col">

                    <div className="flex items-center justify-between flex-wrap gap-3 mb-4">

                      <div className="w-12 h-12 rounded-xl bg-[var(--orange-light)] flex items-center justify-center shrink-0">

                        <Icon
                          size={25}
                          className="ae-text-orange"
                        />

                      </div>

                      <span
                        className={`text-xs font-bold rounded-full px-3 py-1.5 ${
                          index === 0
                            ? "bg-emerald-100 text-emerald-800"
                            : "ae-bg-paper-dim ae-text-navy"
                        }`}
                      >
                        {item.price}
                      </span>

                    </div>

                    <h3 className="font-bold text-lg text-slate-900 mb-3">
                      {item.title}
                    </h3>

                    <p className="ae-text-steel text-sm leading-relaxed mb-5">
                      {item.description}
                    </p>

                    <ul className="space-y-3 mb-5 text-sm text-slate-700">

                      {item.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2"
                        >

                          <CheckCircle2
                            size={17}
                            className="text-emerald-600 shrink-0 mt-0.5"
                          />

                          <span>{feature}</span>

                        </li>
                      ))}

                    </ul>

                    <button
                      type="button"
                      onClick={() => selectWebsiteType(item.title)}
                      className="mt-auto text-sm font-bold ae-text-orange inline-flex items-center gap-2 hover:underline cursor-pointer w-fit"
                    >
                      Discuss This Website
                      <ArrowRight size={16} />
                    </button>

                  </article>

                </FadeIn>
              );
            })}

          </div>

        </section>

        {/* Business benefits and package pricing */}

        <section
          id="website-package"
          className="mb-16 scroll-mt-36"
        >

          <FadeIn direction="up" delay={0.1}>

            <div className="ae-card rounded-2xl p-8 md:p-12">

              <div className="text-center max-w-2xl mx-auto mb-10">

                <span className="ae-chip mb-3">
                  Professional Business Presence
                </span>

                <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mt-3 mb-3">
                  Why Your Business Needs a Website
                </h2>

                <p className="ae-text-steel text-sm leading-relaxed">
                  Represent your company professionally,
                  build trust with customers and create
                  a reliable online presence for your business.
                </p>

              </div>

              <div className="grid md:grid-cols-2 gap-8 items-center">

                <div className="space-y-4">

                  <div className="ae-bg-paper-dim p-5 rounded-xl border ae-border-line">

                    <h3 className="font-bold text-slate-900 text-base mb-2 flex items-center gap-2">

                      <ShieldCheck
                        className="ae-text-orange shrink-0"
                        size={20}
                      />

                      Amazon Wholesale &amp; Brand Approvals

                    </h3>

                    <p className="ae-text-steel text-sm leading-relaxed">
                      Many suppliers and distributors review
                      a company's website when evaluating
                      wholesale account applications.
                      A professional website helps present
                      your business identity and operations
                      clearly to potential suppliers.
                    </p>

                  </div>

                  <div className="ae-bg-paper-dim p-5 rounded-xl border ae-border-line">

                    <h3 className="font-bold text-slate-900 text-base mb-2 flex items-center gap-2">

                      <Globe
                        className="ae-text-orange shrink-0"
                        size={20}
                      />

                      Professional Business Presence

                    </h3>

                    <p className="ae-text-steel text-sm leading-relaxed">
                      Give customers and business partners
                      confidence with a professional domain,
                      branded website design and clear
                      company information.
                    </p>

                  </div>

                  <div className="ae-bg-paper-dim p-5 rounded-xl border ae-border-line">

                    <h3 className="font-bold text-slate-900 text-base mb-2 flex items-center gap-2">

                      <Mail
                        className="ae-text-orange shrink-0"
                        size={20}
                      />

                      Branded Business Communication

                    </h3>

                    <p className="ae-text-steel text-sm leading-relaxed">
                      Use professional email addresses
                      on your own domain when contacting
                      suppliers, clients and business partners.
                    </p>

                  </div>

                </div>

                {/* Standard wholesale package pricing */}

                <div className="ae-bg-navy rounded-2xl p-8 text-white text-center shadow-xl border border-slate-800">

                  <span className="text-xs font-bold text-[var(--navy)] bg-white px-3 py-1.5 rounded-full inline-block mb-4">
                    Amazon Wholesale Website Package
                  </span>

                  <p className="text-white/75 text-sm mb-2">
                    Starting From
                  </p>

                  <div className="ae-display text-4xl md:text-5xl text-white mb-2">
                    ${WEBSITE_PRICE}
                  </div>

                  <p className="text-white/80 text-sm leading-relaxed mb-6">
                    Standard Website for Amazon Wholesale
                    &amp; Supplier Approvals
                  </p>

                  <div className="border-y border-white/15 py-5 mb-6 text-left space-y-4 text-sm">

                    {[
                      "Professional responsive website",
                      "Free domain and high-speed hosting",
                      "2 branded business email accounts",
                      "1 year hosting and maintenance",
                      "WhatsApp and contact integration",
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

                  <button
                    type="button"
                    onClick={() =>
                      selectWebsiteType("Amazon Wholesale Website")
                    }
                    className="ae-btn-primary font-bold w-full py-3.5 rounded-full transition-all duration-300 shadow-md inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
                  >
                    Get Your Website
                    <ArrowRight size={17} />
                  </button>

                  <p className="text-emerald-300 text-xs font-medium mt-4 leading-relaxed">
                    Contact us for available package discounts.
                  </p>

                  {/* Important pricing note */}

                  <div className="bg-white/10 border border-white/15 rounded-xl p-4 mt-5 text-left">

                    <p className="text-orange-300 font-bold text-sm mb-2">
                      Important Pricing Note
                    </p>

                    <p className="text-white/85 text-xs leading-relaxed">
                      The $100 package applies to standard
                      business websites designed for Amazon
                      Wholesale brand and supplier approval
                      purposes. Websites requiring additional
                      pages, custom designs, e-commerce
                      functionality, advanced integrations
                      or other specific features may incur
                      additional charges. Final pricing depends
                      on your individual business requirements.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </FadeIn>

        </section>

        {/* Complete website package features */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-card rounded-2xl p-8 md:p-12 mb-16">

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                What Is Included in the $100 Package?
              </h2>

              <p className="ae-text-steel text-sm leading-relaxed">
                Essential website features included in our
                standard Amazon Wholesale business website
                package for brand and supplier outreach.
              </p>

            </div>

            <div className="grid md:grid-cols-2 gap-6">

              {WEBSITE_FEATURES.map((item, index) => (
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

          </section>

        </FadeIn>

        {/* Website and business email example */}

        <section className="grid md:grid-cols-2 gap-6 mb-16">

          <FadeIn
            direction="right"
            delay={0.1}
            className="h-full min-w-0"
          >

            <article className="ae-card rounded-2xl p-8 h-full">

              <Globe
                size={30}
                className="ae-text-orange mb-4"
              />

              <h2 className="ae-display text-xl text-slate-900 mb-3">
                Your Own Professional Domain
              </h2>

              <p className="text-sm ae-text-steel leading-relaxed mb-5">
                Establish a dedicated online presence with
                a website address representing your business.
              </p>

              {/* Illustrative domain example */}

              <div className="rounded-xl border ae-border-line overflow-hidden">

                <div className="flex items-center gap-1.5 bg-slate-100 px-4 py-3">

                  <span className="w-2 h-2 rounded-full bg-red-400" />

                  <span className="w-2 h-2 rounded-full bg-amber-400" />

                  <span className="w-2 h-2 rounded-full bg-green-400" />

                </div>

                <div className="bg-white p-4">

                  <div className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-3 text-sm border ae-border-line min-w-0">

                    <Globe
                      className="text-emerald-600 shrink-0"
                      size={17}
                    />

                    <span className="font-semibold text-slate-800 break-all">
                      www.yourbusiness.com
                    </span>

                  </div>

                </div>

              </div>

              <p className="text-xs ae-text-steel mt-4">
                Example domain. Registration is subject to availability.
              </p>

            </article>

          </FadeIn>

          <FadeIn
            direction="left"
            delay={0.2}
            className="h-full min-w-0"
          >

            <article className="ae-card rounded-2xl p-8 h-full">

              <Mail
                size={30}
                className="ae-text-orange mb-4"
              />

              <h2 className="ae-display text-xl text-slate-900 mb-3">
                Professional Business Emails
              </h2>

              <p className="text-sm ae-text-steel leading-relaxed mb-5">
                Communicate with clients and suppliers through
                your two included branded email accounts.
              </p>

              <div className="space-y-3">

                {[
                  "info@yourbusiness.com",
                  "sales@yourbusiness.com",
                ].map((email) => (
                  <div
                    key={email}
                    className="ae-bg-paper-dim border ae-border-line rounded-xl p-4 flex items-center gap-3 min-w-0"
                  >

                    <Mail
                      size={18}
                      className="ae-text-orange shrink-0"
                    />

                    <span className="text-xs sm:text-sm font-semibold text-slate-800 break-all">
                      {email}
                    </span>

                  </div>
                ))}

              </div>

              <p className="text-xs ae-text-steel mt-4">
                Email addresses can be selected according
                to your business requirements.
              </p>

            </article>

          </FadeIn>

        </section>

        {/* Additional website requirements */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-bg-paper-dim border ae-border-line rounded-2xl p-8 mb-16">

            <h2 className="ae-display text-xl md:text-2xl text-slate-900 mb-3">
              Need a More Advanced Website?
            </h2>

            <p className="text-sm ae-text-steel leading-relaxed mb-6">
              Our $100 standard package is designed for
              Amazon Wholesale businesses. If your project
              requires more advanced functionality, we can
              prepare a customized development plan and
              quotation based on your specific requirements.
            </p>

            <div className="grid md:grid-cols-2 gap-3 mb-6">

              {[
                "Additional website pages",
                "Customized layouts and animations",
                "E-commerce store development",
                "Payment gateway integration",
                "Custom forms and business functionality",
                "Advanced integrations and development",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 text-sm text-slate-700"
                >

                  <CheckCircle2
                    size={17}
                    className="ae-text-orange shrink-0 mt-0.5"
                  />

                  <span>{item}</span>

                </div>
              ))}

            </div>

            <button
              type="button"
              onClick={() =>
                selectWebsiteType("Other Custom Website")
              }
              className="ae-btn-primary font-bold px-6 py-3 rounded-full text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Request Custom Pricing
              <ArrowRight size={16} />
            </button>

          </section>

        </FadeIn>

        {/* Development process */}

        <section className="mb-16">

          <FadeIn direction="up" delay={0.1}>

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                How We Build Your Website
              </h2>

              <p className="ae-text-steel text-sm">
                A clear development process from the first
                consultation to your website launch.
              </p>

            </div>

          </FadeIn>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">

            {DEVELOPMENT_STEPS.map((step, index) => {
              const Icon = step.icon;

              return (
                <FadeIn
                  key={step.title}
                  direction="up"
                  delay={0.1 * (index + 1)}
                  className="h-full"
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

        {/* Project requirements */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-card rounded-2xl p-8 md:p-10 mb-16 grid md:grid-cols-2 gap-8 items-center">

            <div>

              <h2 className="ae-display text-2xl text-slate-900 mb-4">
                What We Need to Get Started
              </h2>

              <p className="text-sm ae-text-steel leading-relaxed mb-5">
                Share your business information and design
                requirements with our team. We will discuss
                any missing details and prepare an appropriate
                website development plan.
              </p>

              <button
                type="button"
                onClick={() => scrollToSection("website-quotation")}
                className="ae-btn-primary font-bold px-6 py-3 rounded-full text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                Start Your Project
                <ArrowRight size={16} />
              </button>

            </div>

            <div className="space-y-3">

              {REQUIREMENTS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 text-sm text-slate-700"
                >

                  <CheckCircle2
                    size={18}
                    className="text-emerald-600 shrink-0 mt-0.5"
                  />

                  <span>{item}</span>

                </div>
              ))}

            </div>

          </section>

        </FadeIn>

        {/* Customized website quotation form */}

        <section
          id="website-quotation"
          className="mb-16 scroll-mt-36"
        >

          <FadeIn direction="up" delay={0.1}>

            <div className="ae-card rounded-2xl overflow-hidden">

              <div className="ae-bg-navy text-white p-8 md:p-10">

                <h2 className="ae-display text-2xl md:text-3xl mb-3">
                  Request Your Free Website Quote
                </h2>

                <p className="text-white/80 text-sm leading-relaxed max-w-2xl">
                  Tell us about your business and website
                  requirements. We will discuss the suitable
                  package, development scope and delivery schedule.
                </p>

              </div>

              <form
                onSubmit={handleQuotation}
                className="p-8 md:p-10"
              >

                <div className="grid md:grid-cols-2 gap-6">

                  {/* Website type */}

                  <div className="min-w-0">

                    <label
                      htmlFor="websiteType"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Website Type
                    </label>

                    <select
                      id="websiteType"
                      name="websiteType"
                      value={form.websiteType}
                      onChange={updateForm}
                      className={inputClass}
                      required
                    >

                      <option value="">
                        Select Website Type
                      </option>

                      {WEBSITE_TYPES.map((item) => (
                        <option
                          key={item.title}
                          value={item.title}
                        >
                          {item.title}
                        </option>
                      ))}

                      <option value="Other Custom Website">
                        Other Custom Website
                      </option>

                      <option value="Need Recommendation">
                        Need Your Recommendation
                      </option>

                    </select>

                  </div>

                  {/* Business name */}

                  <div className="min-w-0">

                    <label
                      htmlFor="businessName"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Business Name
                    </label>

                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      value={form.businessName}
                      onChange={updateForm}
                      placeholder="Enter your business or brand name"
                      maxLength={120}
                      className={inputClass}
                      required
                    />

                  </div>

                  {/* Domain requirements */}

                  <div className="min-w-0">

                    <label
                      htmlFor="domainStatus"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Domain Requirements
                    </label>

                    <select
                      id="domainStatus"
                      name="domainStatus"
                      value={form.domainStatus}
                      onChange={updateForm}
                      className={inputClass}
                      required
                    >

                      <option value="">
                        Select Domain Status
                      </option>

                      <option value="Need New Domain">
                        I Need a New Domain
                      </option>

                      <option value="Already Own a Domain">
                        I Already Have a Domain
                      </option>

                      <option value="Need Domain Recommendation">
                        Need Domain Name Suggestions
                      </option>

                    </select>

                  </div>

                  {/* Business email requirements */}

                  <div className="min-w-0">

                    <label
                      htmlFor="businessEmail"
                      className="block text-sm font-bold text-slate-800 mb-2"
                    >
                      Business Email Requirements
                    </label>

                    <select
                      id="businessEmail"
                      name="businessEmail"
                      value={form.businessEmail}
                      onChange={updateForm}
                      className={inputClass}
                      required
                    >

                      <option value="">
                        Select Email Requirement
                      </option>

                      <option value="Need 2 Business Email Accounts">
                        Need 2 Business Emails
                      </option>

                      <option value="Already Have Business Emails">
                        Already Have Business Emails
                      </option>

                      <option value="Need Additional Email Accounts">
                        Need Additional Email Accounts
                      </option>

                    </select>

                  </div>

                  {/* Additional project requirements */}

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
                      maxLength={800}
                      value={form.requirements}
                      onChange={updateForm}
                      placeholder="Describe your website, required pages, preferred design, features or existing website link..."
                      className={`${inputClass} resize-y`}
                    />

                  </div>

                </div>

                {/* Dynamic quotation information */}

                {form.websiteType && (

                  <div className="ae-bg-paper-dim border ae-border-line rounded-xl p-4 mt-5">

                    <p className="font-bold ae-text-navy text-sm mb-1">

                      {form.websiteType === "Amazon Wholesale Website"
                        ? "Standard Package - Starting From $100"
                        : "Customized Website Quotation"}

                    </p>

                    <p className="text-xs ae-text-steel leading-relaxed">

                      {form.websiteType === "Amazon Wholesale Website"
                        ? "The standard package is designed for brand and supplier approval purposes. Additional pages and advanced functionality may increase the final price."
                        : "Pricing for this website type depends on your design, number of pages, features and project requirements."}

                    </p>

                  </div>

                )}

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">

                  <p className="text-xs ae-text-steel leading-relaxed max-w-md">
                    Your website requirements will be prepared
                    as a WhatsApp message for you to review
                    and send directly to our development team.
                  </p>

                  <button
                    type="submit"
                    className="bg-green-700 hover:bg-green-800 text-white rounded-full px-6 py-3.5 font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors shrink-0"
                  >
                    <MessageCircle size={18} />
                    Request Free Quote
                    <ArrowRight size={16} />
                  </button>

                </div>

              </form>

            </div>

          </FadeIn>

        </section>

        {/* Related business services */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-bg-paper-dim border ae-border-line rounded-2xl p-8 mb-16">

            <h2 className="font-bold text-xl text-slate-900 mb-2">
              Complete Your International Business Setup
            </h2>

            <p className="text-sm ae-text-steel leading-relaxed mb-5">
              Along with website development, we can help
              you establish and manage your international business.
            </p>

            <div className="grid sm:grid-cols-2 gap-3">

              {[
                {
                  label: "US LLC Formation",
                  page: "llc",
                },
                {
                  label: "UK LTD Formation",
                  page: "ltd",
                },
                {
                  label: "Amazon Store Creation",
                  page: "store-creation",
                },
                {
                  label: "Business Bank Account Setup",
                  page: "bank-setup",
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

              <HelpCircle
                size={30}
                className="ae-text-orange mx-auto mb-3"
              />

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                Frequently Asked Questions
              </h2>

              <p className="ae-text-steel text-sm">
                Common questions about our website design
                and development services.
              </p>

            </div>

          </FadeIn>

          <div className="grid md:grid-cols-2 items-start gap-4">

            <div className="space-y-4 min-w-0">

              {FAQS.slice(0, 6).map((faq, index) => (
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

              {FAQS.slice(6).map((faq, index) => (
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

            <Globe
              size={38}
              className="text-orange-300 mx-auto mb-4"
            />

            <h2 className="ae-display text-2xl md:text-4xl mb-4 text-white">
              Need a Custom Website for Your Brand?
            </h2>

            <p className="text-white/80 max-w-2xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
              Build your professional online presence with
              Ammar E-Commerce. Contact our development
              team to discuss your website requirements,
              receive a personalized quotation and explore
              available package discounts.
            </p>

            <div className="flex flex-wrap justify-center items-center gap-4">

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <MessageCircle size={18} />
                Chat with Developer
                <ArrowRight size={18} />
              </a>

              <button
                type="button"
                onClick={() => scrollToSection("website-quotation")}
                className="border border-white/40 hover:bg-white hover:text-[var(--navy)] text-white font-bold px-6 py-3.5 rounded-full inline-flex items-center justify-center gap-2 text-sm transition-colors cursor-pointer"
              >
                Request Free Quote
              </button>

            </div>

          </section>

        </FadeIn>

      </div>
    </div>
  );
}
