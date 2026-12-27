
import React, { useState } from "react";

import {
  ArrowRight,
  MessageCircle,
} from "lucide-react";

import {
  SectionEyebrow,
  PrimaryButton,
  OutlineButton,
} from "../components/UI";

import {
  SERVICES,
  SERVICE_CATEGORIES,
  BUSINESS_INFO,
} from "../data/constants";

import FadeIn from "../components/FadeIn";

/* SERVICE FILTER OPTIONS */

const filterOptions = [
  {
    id: "all",
    title: "All Services",
  },
  ...SERVICE_CATEGORIES,
];

/* WHATSAPP CONSULTATION URL */

const consultationURL =
  `https://wa.me/${BUSINESS_INFO.whatsapp}?text=` +
  encodeURIComponent(
    "Hi, I would like to learn more about your services and discuss my business requirements."
  );

/* SERVICES PAGE */

const ServicesPage = ({ setPage }) => {

  /* ACTIVE SERVICE CATEGORY */

  const [activeCategory, setActiveCategory] =
    useState("all");

  /* FILTER SERVICES BY CATEGORY */

  const filteredServices =
    activeCategory === "all"
      ? SERVICES
      : SERVICES.filter(
          (service) =>
            service.category === activeCategory
        );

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

    <div className="max-w-5xl mx-auto px-6 pt-6 pb-6">

      {/* PAGE HEADER */}

      <FadeIn direction="up" delay={0.1}>

        <SectionEyebrow>
          Our Services
        </SectionEyebrow>

        <h1 className="ae-display text-4xl mb-4 font-bold text-slate-900">

          One team, every step of your business

        </h1>

        <p className="ae-text-steel max-w-2xl mb-12 text-base">

          From learning how Amazon works to registering
          your international company and managing your
          online store - explore professional business
          solutions designed around your requirements
          and long-term goals.

        </p>

      </FadeIn>

      {/* SERVICE CATEGORY FILTER */}

      <FadeIn direction="up" delay={0.2}>

        <div
          role="group"
          aria-label="Filter services by category"
          className="flex flex-wrap items-center gap-2 mb-6"
        >

          {filterOptions.map((category) => (

            <button
              key={category.id}
              type="button"
              onClick={() =>
                setActiveCategory(category.id)
              }
              aria-pressed={
                activeCategory === category.id
              }
              aria-controls="service-results"
              className={`rounded-full px-4 py-2 text-xs font-semibold border transition-colors duration-200 sm:text-sm ${
                activeCategory === category.id
                  ? "ae-bg-navy text-white border-transparent"
                  : "bg-white ae-border-line ae-text-navy hover:border-[#1F3A5C] hover:bg-[#E7ECF2]"
              }`}
            >

              {category.title}

            </button>

          ))}

        </div>

      </FadeIn>

      {/* ACCESSIBLE FILTER STATUS */}

      <p
        className="sr-only"
        role="status"
        aria-live="polite"
      >

        Showing {filteredServices.length} services.

      </p>

      {/* SERVICES GRID */}

      <div id="service-results">

        <FadeIn
          key={activeCategory}
          direction="up"
          delay={0.2}
        >

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

            {filteredServices.map((service) => {

              const Icon = service.icon;

              return (

                <a
                  key={service.pageKey}
                  href={`/${service.pageKey}`}
                  onClick={(event) =>
                    navigate(event, service.pageKey)
                  }
                  aria-label={`View details and pricing for ${service.title}`}
                  className="ae-card rounded-xl p-7 flex flex-col justify-between hover:shadow-lg transition-all duration-300 cursor-pointer group hover:-translate-y-1 motion-reduce:transform-none h-full"
                >

                  <div>

                    {/* SERVICE ICON */}

                    <Icon
                      className="ae-text-orange mb-4 group-hover:scale-110 transition-transform duration-300 motion-reduce:transform-none"
                      size={30}
                      aria-hidden="true"
                    />

                    {/* SERVICE TITLE */}

                    <h2 className="font-bold text-lg mb-2 text-slate-900">

                      {service.title}

                    </h2>

                    {/* SERVICE DESCRIPTION */}

                    <p className="text-sm ae-text-steel leading-relaxed mb-6">

                      {service.desc}

                    </p>

                  </div>

                  {/* VIEW SERVICE DETAILS */}

                  <div className="flex items-center gap-2 text-xs font-bold text-[#C0461C] group-hover:text-[#A93615] transition-colors pt-2">

                    <span>

                      View Details & Pricing

                    </span>

                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="group-hover:translate-x-1 transition-transform motion-reduce:transform-none"
                    />

                  </div>

                </a>

              );
            })}

          </div>

          {/* EMPTY SERVICE CATEGORY */}

          {filteredServices.length === 0 && (

            <div className="ae-card rounded-xl p-7 text-center">

              <h2 className="font-bold text-lg ae-text-navy">

                No Services Found

              </h2>

              <p className="mt-2 text-sm ae-text-steel">

                Explore our complete list of services
                to find the right solution for your business.

              </p>

              <PrimaryButton
                onClick={() =>
                  setActiveCategory("all")
                }
                className="mt-4"
              >

                View All Services

                <ArrowRight
                  size={16}
                  aria-hidden="true"
                />

              </PrimaryButton>

            </div>

          )}

        </FadeIn>

      </div>

      {/* BOTTOM CALL TO ACTION */}

      <FadeIn direction="up" delay={0.3}>

        <section className="mt-16 ae-bg-paper-dim rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-6">

          <div>

            <h2 className="font-bold text-xl mb-1 text-slate-900">

              Not sure what you need?

            </h2>

            <p className="ae-text-steel text-sm">

              Tell us about your business goals - our team
              will help you choose the right service or package
              based on your requirements.

            </p>

          </div>

          {/* CONSULTATION BUTTONS */}

          <div className="flex flex-wrap items-center gap-2">

            <PrimaryButton
              href="/contact"
              onClick={(event) =>
                navigate(event, "contact")
              }
            >

              Talk to Us

              <ArrowRight
                size={16}
                aria-hidden="true"
              />

            </PrimaryButton>

            <OutlineButton
              href={consultationURL}
            >

              <MessageCircle
                size={16}
                aria-hidden="true"
              />

              WhatsApp

            </OutlineButton>

          </div>

        </section>

      </FadeIn>

    </div>

  );
};

export default ServicesPage;
