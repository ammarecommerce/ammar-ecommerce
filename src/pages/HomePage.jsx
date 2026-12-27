
import React, { useState } from "react";

import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Star,
  Quote,
  ChevronDown,
} from "lucide-react";

import {
  SectionEyebrow,
  PageShell,
  PrimaryButton,
  OutlineButton,
} from "../components/UI";

import FounderPhoto from "../components/FounderPhoto";
import FAQItem from "../components/FAQItem";
import FadeIn from "../components/FadeIn";

import {
  BUSINESS_INFO,
  SERVICES,
  FAQS,
} from "../data/constants";

/* BUSINESS FORMATION PROCESS */

const formationSteps = [
  "Choose your state or country",
  "Prepare and file formation documents",
  "Obtain your EIN or company number",
  "Apply for a business bank account",
  "Prepare to launch your business",
];

/* BUSINESS STATISTICS */

const businessStats = [
  {
    value: "700+",
    label: "Businesses Formed",
  },
  {
    value: "2",
    label: "Countries - US & UK",
  },
  {
    value: "1:1",
    label: "Dedicated Support",
  },
];

/* WHY CHOOSE US */

const businessBenefits = [
  {
    icon: ShieldCheck,
    title: "Transparent Pricing",
    description:
      "Understand your service costs, package inclusions and applicable government fees before getting started.",
  },
  {
    icon: Sparkles,
    title: "Personalized Support",
    description:
      "Work directly with our team to find solutions based on your business goals, requirements and circumstances.",
  },
  {
    icon: TrendingUp,
    title: "Complete Business Solutions",
    description:
      "Access company formation, Amazon services, tax compliance and website development through one team.",
  },
];

/* COMPANY FORMATION LOCATIONS */

const formationLocations = [
  "Wyoming",
  "Delaware",
  "New Mexico",
  "Florida",
  "Texas",
  "United Kingdom",
];

/* CLIENT SUCCESS STORIES */

/* Original case studies supplied for the website.
   Confirm actual project outcomes before publishing. */

const clientCaseStudies = [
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

/* CLIENT TESTIMONIALS */

/* Original client feedback supplied for the website.
   Confirm accuracy and permission before publishing. */

const clientTestimonials = [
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

/* HOME PAGE COMPONENT */

const HomePage = ({ setPage }) => {

  /* FAQ VISIBILITY */

  const [showAllFAQs, setShowAllFAQs] =
    useState(false);

  const visibleFAQs = showAllFAQs
    ? FAQS
    : FAQS.slice(0, 6);

  /* HANDLE INTERNAL NAVIGATION */

  const navigate = (event, pageId) => {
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

    setPage(pageId);
  };

  return (
    <PageShell className="px-6! py-16!">

      {/* HERO SECTION */}

      <section className="grid md:grid-cols-2 gap-12 items-center -mt-10">

        <FadeIn direction="right" delay={0.1}>

          <div>

            <SectionEyebrow>

              <Sparkles
                size={12}
                aria-hidden="true"
              />

              Your Global Business Partner

            </SectionEyebrow>

            <h1 className="ae-display text-4xl md:text-6xl mb-6">

              Start, manage and{" "}

              <span className="ae-text-orange">
                grow your business
              </span>{" "}

              <span className="ae-text-navy">
                globally.
              </span>

            </h1>

            <p className="text-lg ae-text-steel mb-8 max-w-xl">

              US LLC and UK LTD formation, Amazon FBA
              training, tax compliance, banking assistance
              and e-commerce management - all under one roof.

            </p>

            {/* HERO BUTTONS */}

            <div className="flex gap-2 w-full">

              <PrimaryButton
                href="/contact"
                onClick={(event) =>
                  navigate(event, "contact")
                }
                className="flex-1 min-w-0 px-6!"
              >

                Get Started

                <ArrowRight
                  size={16}
                  aria-hidden="true"
                />

              </PrimaryButton>

              <OutlineButton
                href="/services"
                onClick={(event) =>
                  navigate(event, "services")
                }
                className="flex-1 min-w-0 px-6!"
              >

                View All Services

              </OutlineButton>

            </div>

            {/* BUSINESS STATISTICS */}

            <div className="flex gap-8 mt-10">

              {businessStats.map((stat) => (

                <div key={stat.label}>

                  <div className="ae-display text-2xl ae-text-orange">
                    {stat.value}
                  </div>

                  <div className="text-xs ae-text-steel">
                    {stat.label}
                  </div>

                </div>

              ))}

            </div>

          </div>

        </FadeIn>

        {/* FORMATION CHECKLIST */}

        <FadeIn direction="left" delay={0.2}>

          <div className="relative">

            <div className="ae-card rounded-2xl p-8">

              <div className="flex items-center justify-between mb-6">

                <h2 className="ae-mono text-xs tracking-widest ae-text-steel">

                  YOUR BUSINESS SETUP JOURNEY

                </h2>

                <ShieldCheck
                  className="ae-text-navy"
                  size={20}
                  aria-hidden="true"
                />

              </div>

              <ol>

                {formationSteps.map((step, index) => (

                  <li
                    key={step}
                    className="flex items-center gap-3 py-3 border-b ae-border-line last:border-0"
                  >

                    <div className="ae-bg-orange text-white w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0">

                      {index + 1}

                    </div>

                    <span className="text-sm">
                      {step}
                    </span>

                  </li>

                ))}

              </ol>

            </div>

            {/* FORMATION STAMP */}

            <div className="ae-stamp absolute -bottom-6 -right-6 w-28 h-28 rounded-full hidden md:flex items-center justify-center text-center p-3 bg-white">

              <span className="ae-mono text-[10px] leading-tight font-semibold">

                BUSINESS SETUP ASSISTANCE

              </span>

            </div>

          </div>

        </FadeIn>

      </section>

      {/* SERVICES PREVIEW */}

      <section className="mt-10">

        <FadeIn direction="up" delay={0.1}>

          <SectionEyebrow>
            What We Do
          </SectionEyebrow>

          <h2 className="ae-display text-3xl mb-10">

            Everything you need to start and grow
            your business

          </h2>

        </FadeIn>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">

          {SERVICES.slice(0, 6).map(
            (service, index) => {

              const Icon = service.icon;

              return (

                <FadeIn
                  key={service.pageKey}
                  direction="up"
                  delay={0.1 * (index + 1)}
                >

                  <a
                    href={`/${service.pageKey}`}
                    onClick={(event) =>
                      navigate(event, service.pageKey)
                    }
                    aria-label={`View ${service.title} details`}
                    className="ae-card rounded-xl p-6 flex flex-col justify-between hover:shadow-md transition-all duration-300 cursor-pointer group h-full"
                  >

                    <div>

                      <Icon
                        className="ae-text-orange mb-4 group-hover:scale-110 transition-transform motion-reduce:transform-none"
                        size={26}
                        aria-hidden="true"
                      />

                      <h3 className="font-bold mb-1 text-slate-900">

                        {service.title}

                      </h3>

                      <p className="text-sm ae-text-steel mb-4">

                        {service.desc}

                      </p>

                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#C0461C] group-hover:text-[#A93615] transition-colors pt-2 border-t border-slate-100">

                      <span>
                        View Details
                      </span>

                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className="group-hover:translate-x-1 transition-transform motion-reduce:transform-none"
                      />

                    </div>

                  </a>

                </FadeIn>

              );
            }
          )}

        </div>

        {/* VIEW ALL SERVICES */}

        <FadeIn direction="up" delay={0.2}>

          <div className="mt-8">

            <a
              href="/services"
              onClick={(event) =>
                navigate(event, "services")
              }
              className="ae-btn-primary text-white font-bold py-3 px-6 rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer shadow-md"
            >

              View All Services

              <ArrowRight
                size={18}
                aria-hidden="true"
              />

            </a>

          </div>

        </FadeIn>

      </section>

      {/* WHY CHOOSE US */}

      <section className="mt-10">

        <FadeIn direction="up" delay={0.1}>

          <SectionEyebrow>
            Why Choose Us
          </SectionEyebrow>

          <h2 className="ae-display text-3xl mb-3">

            A reliable partner for your business

          </h2>

          <p className="ae-text-steel max-w-2xl mb-10">

            We bring essential international business
            services together, making it easier to plan
            your next step and manage your business
            requirements.

          </p>

        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">

          {businessBenefits.map((benefit, index) => {

            const Icon = benefit.icon;

            return (

              <FadeIn
                key={benefit.title}
                direction="up"
                delay={0.1 * (index + 1)}
              >

                <div className="ae-card rounded-xl p-6 h-full">

                  <Icon
                    size={26}
                    className="ae-text-orange mb-4"
                    aria-hidden="true"
                  />

                  <h3 className="font-bold mb-1 ae-text-navy">

                    {benefit.title}

                  </h3>

                  <p className="text-sm ae-text-steel leading-relaxed">

                    {benefit.description}

                  </p>

                </div>

              </FadeIn>

            );
          })}

        </div>

      </section>

      {/* COMPANY FORMATION PACKAGES */}

      <FadeIn direction="up" delay={0.1}>

        <section className="mt-10 ae-bg-navy rounded-2xl p-10 md:p-14 text-white grid md:grid-cols-2 gap-10 items-center">

          <div>

            <SectionEyebrow>
              Company Formation
            </SectionEyebrow>

            <h2 className="ae-display text-3xl mb-4">

              USA LLC & UK LTD formation packages

            </h2>

            <p className="text-white/75 mb-6">

              Compare our company formation packages,
              understand the included services and choose
              the right solution for your business goals.

            </p>

            {/* PACKAGE BUTTONS */}

            <div className="flex gap-2 w-full">

              <PrimaryButton
                href="/llc"
                onClick={(event) =>
                  navigate(event, "llc")
                }
                className="flex-1 min-w-0 px-6!"
              >

                LLC Packages

              </PrimaryButton>

              <OutlineButton
                href="/ltd"
                onClick={(event) =>
                  navigate(event, "ltd")
                }
                className="flex-1 min-w-0 px-6! !border-white !text-white hover:!bg-white hover:!text-[var(--navy)]"
              >

                LTD Packages

              </OutlineButton>

            </div>

          </div>

          {/* FORMATION LOCATIONS */}

          <div className="grid grid-cols-2 gap-4">

            {formationLocations.map((location) => {

              const pageId =
                location === "United Kingdom"
                  ? "ltd"
                  : "llc";

              return (

                <a
                  key={location}
                  href={`/${pageId}`}
                  onClick={(event) =>
                    navigate(event, pageId)
                  }
                  aria-label={`Explore company formation packages for ${location}`}
                  className="bg-white/10 rounded-lg py-4 text-center font-bold text-sm transition-colors hover:bg-white/20"
                >

                  {location}

                </a>

              );
            })}

          </div>

        </section>

      </FadeIn>

      {/* FOUNDER INTRODUCTION */}

      <section className="mt-10 grid md:grid-cols-2 gap-12 items-center">

        <FadeIn
          direction="right"
          delay={0.1}
          className="order-2 md:order-1"
        >

          <FounderPhoto
            className="w-full aspect-square md:aspect-[4/5]"
          />

        </FadeIn>

        <FadeIn
          direction="left"
          delay={0.2}
          className="order-1 md:order-2"
        >

          <div>

            <SectionEyebrow>
              Meet the Founder
            </SectionEyebrow>

            <h2 className="ae-display text-3xl md:text-4xl mb-5">

              Hi, I'm Muhammad Ammar Hassan.

            </h2>

            <p className="ae-text-steel leading-relaxed mb-4">

              I founded Ammar E-Commerce to help entrepreneurs
              overcome the challenges of establishing and
              managing an international business. From choosing
              the right company structure to navigating
              documentation, banking and Amazon operations,
              our goal is to make the process clearer and
              more manageable.

            </p>

            <p className="ae-text-steel leading-relaxed mb-6">

              Today, Ammar E-Commerce provides company
              formation, Amazon FBA training, business setup,
              tax compliance assistance and digital solutions.
              Our team is committed to transparent communication,
              personalized support and long-term business
              relationships.

            </p>

            <div className="flex flex-wrap items-center gap-4">

              <div className="ae-display text-lg">

                {BUSINESS_INFO.founder}

              </div>

              <span className="ae-text-steel text-sm">

                - Founder & CEO, Ammar E-Commerce

              </span>

            </div>

            <a
              href="/about"
              onClick={(event) =>
                navigate(event, "about")
              }
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#C0461C] hover:text-[#A93615]"
            >

              Learn More About Us

              <ArrowRight
                size={15}
                aria-hidden="true"
              />

            </a>

          </div>

        </FadeIn>

      </section>

      {/* CLIENT SUCCESS STORIES */}

      <section className="mt-10">

        <FadeIn direction="up" delay={0.1}>

          <SectionEyebrow>

            <TrendingUp
              size={12}
              aria-hidden="true"
            />

            Success Stories

          </SectionEyebrow>

          <h2 className="ae-display text-3xl mb-3">

            Real businesses, real progress

          </h2>

          <p className="ae-text-steel max-w-2xl mb-10">

            Discover how we have supported clients
            with their business formation and
            e-commerce requirements.

          </p>

        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">

          {clientCaseStudies.map((study, index) => (

            <FadeIn
              key={study.title}
              direction="up"
              delay={0.1 * (index + 1)}
            >

              <article className="ae-card rounded-xl p-6 h-full">

                <h3 className="font-bold mb-4">

                  {study.title}

                </h3>

                <div className="mb-3">

                  <div className="ae-mono text-[10px] tracking-widest ae-text-steel mb-1">

                    BEFORE

                  </div>

                  <p className="text-sm">

                    {study.before}

                  </p>

                </div>

                <div className="flex justify-center my-3 ae-text-orange">

                  <ArrowRight
                    size={16}
                    className="rotate-90"
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <div className="ae-mono text-[10px] tracking-widest text-[#C0461C] mb-1">

                    AFTER

                  </div>

                  <p className="text-sm font-medium">

                    {study.after}

                  </p>

                </div>

              </article>

            </FadeIn>

          ))}

        </div>

      </section>

      {/* CLIENT TESTIMONIALS */}

      <section className="mt-10">

        <FadeIn direction="up" delay={0.1}>

          <SectionEyebrow>

            <Star
              size={12}
              aria-hidden="true"
            />

            Client Feedback

          </SectionEyebrow>

          <h2 className="ae-display text-3xl mb-3">

            What our clients say

          </h2>

          <p className="ae-text-steel max-w-2xl mb-10">

            Feedback from business owners who have
            worked with Ammar E-Commerce.

          </p>

        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">

          {clientTestimonials.map((testimonial, index) => (

            <FadeIn
              key={`${testimonial.name}-${index}`}
              direction="up"
              delay={0.1 * (index + 1)}
            >

              <figure className="ae-card rounded-xl p-6 flex flex-col h-full">

                <Quote
                  className="ae-text-orange mb-3"
                  size={24}
                  aria-hidden="true"
                />

                <blockquote className="text-sm ae-text-steel leading-relaxed flex-1 mb-5">

                  {testimonial.quote}

                </blockquote>

                <figcaption>

                  <div className="font-bold text-sm">

                    {testimonial.name}

                  </div>

                  <div className="text-xs ae-text-steel">

                    {testimonial.role}

                  </div>

                </figcaption>

              </figure>

            </FadeIn>

          ))}

        </div>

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

        {/* FAQ GRID */}

        <div
          id="homepage-faqs"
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

        {/* VIEW MORE FAQS */}

        {FAQS.length > 6 && (

          <div className="mt-8 flex justify-center">

            <OutlineButton
              onClick={() =>
                setShowAllFAQs(
                  (previous) => !previous
                )
              }
              aria-expanded={showAllFAQs}
              aria-controls="homepage-faqs"
            >

              {showAllFAQs
                ? "Show Less FAQs"
                : "View More FAQs"}

              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`transition-transform duration-200 ${
                  showAllFAQs
                    ? "rotate-180"
                    : ""
                }`}
              />

            </OutlineButton>

          </div>

        )}

      </section>

    </PageShell>
  );
};

export default HomePage;
