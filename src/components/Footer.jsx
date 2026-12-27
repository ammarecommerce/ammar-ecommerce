
import React from "react";

import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

import {
  SOCIAL_LINKS,
  BUSINESS_INFO,
} from "../data/constants";

/* FOOTER SERVICE LINKS */

const companyServices = [
  {
    id: "llc",
    label: "USA LLC Formation",
  },
  {
    id: "ltd",
    label: "UK LTD Formation",
  },
  {
    id: "itin",
    label: "ITIN Filing",
  },
  {
    id: "tax-filing",
    label: "Tax Return Filing",
  },
  {
    id: "bank-setup",
    label: "Business Banking",
  },
];

const ecommerceServices = [
  {
    id: "amazon-course",
    label: "Amazon Seller Course",
  },
  {
    id: "store-creation",
    label: "Amazon Account Creation",
  },
  {
    id: "store-handling",
    label: "Amazon Store Handling",
  },
  {
    id: "website-design",
    label: "Website Designing",
  },
];

/* FOOTER QUICK LINKS */

const quickLinks = [
  {
    id: "home",
    label: "Home",
  },
  {
    id: "about",
    label: "About Us",
  },
  {
    id: "services",
    label: "All Services",
  },
  {
    id: "contact",
    label: "Contact Us",
  },
  {
    id: "login",
    label: "Client Login",
  },
];

/* WHATSAPP LINKS */

const whatsappURL =
  `https://wa.me/${BUSINESS_INFO.whatsapp}`;

const consultationURL =
  `${whatsappURL}?text=` +
  encodeURIComponent(
    "Hi, I would like to discuss my business requirements with Ammar E-Commerce."
  );

/* FOOTER COMPONENT */

const Footer = ({ setPage }) => {

  /* INTERNAL NAVIGATION */

  const handleNavigation = (event, pageId) => {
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

  /* GENERATE PAGE URL */

  const getPageHref = (pageId) =>
    pageId === "home" ? "/" : `/${pageId}`;

  /* SHARED FOOTER LINK STYLE */

  const footerLinkClass =
    "inline-block rounded-sm text-sm leading-relaxed text-white/75 transition-colors duration-200 hover:text-white";

  return (
    <footer className="ae-bg-navy mt-6 text-white">

      <div className="mx-auto max-w-7xl px-6">

        {/* CONSULTATION SECTION */}

        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/15 py-9 md:flex-row md:items-center">

          <div>

            <h2 className="text-2xl font-bold leading-tight text-white md:text-3xl">
              Ready to Start Your Business?
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/75">
              Let our team help you find the right
              solution for your business goals.
            </p>

          </div>

          <a
            href={consultationURL}
            target="_blank"
            rel="noopener noreferrer"
            className="ae-btn-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
          >
            Get a Consultation

            <ArrowRight
              size={16}
              aria-hidden="true"
            />

          </a>

        </div>

        {/* MAIN FOOTER CONTENT */}

        <div className="grid grid-cols-1 gap-x-8 gap-y-9 py-10 sm:grid-cols-2 xl:grid-cols-[1.15fr_1fr_1fr_1.15fr]">

          {/* BRAND INFORMATION */}

          <div className="min-w-0">

            <a
              href="/"
              onClick={(event) =>
                handleNavigation(event, "home")
              }
              aria-label="Ammar E-Commerce Home"
              className="mb-4 inline-flex items-center gap-3 rounded-md"
            >

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1.5">

                <img
                  src="/logo.png"
                  alt="Ammar E-Commerce"
                  width={48}
                  height={48}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />

              </div>

              <span className="ae-display text-sm leading-snug">
                AMMAR E-COMMERCE
              </span>

            </a>

            <p className="max-w-xs text-sm leading-relaxed text-white/75">
              We help entrepreneurs establish, manage
              and grow international businesses through
              company formation, Amazon FBA, tax
              compliance and e-commerce solutions.
            </p>

            {/* FOUNDER INFORMATION */}

            <div className="mt-4">

              <p className="text-sm font-semibold text-white">
                {BUSINESS_INFO.founder}
              </p>

              <p className="mt-0.5 text-xs text-white/65">
                {BUSINESS_INFO.founderTitle}
              </p>

            </div>

            {/* SOCIAL MEDIA LINKS */}

            <div className="mt-5 flex flex-wrap items-center gap-3">

              {SOCIAL_LINKS.map((social) => {

                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ammar E-Commerce on ${social.label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors duration-200 hover:border-white/30 hover:bg-white/20"
                  >

                    <Icon
                      size={17}
                      aria-hidden="true"
                    />

                  </a>
                );
              })}

            </div>

          </div>

          {/* COMPANY AND TAX SERVICES */}

          <nav aria-label="Company and tax services">

            <h2 className="mb-4 text-sm font-bold text-white">
              Company & Tax Services
            </h2>

            <ul className="space-y-3">

              {companyServices.map((service) => (
                <li key={service.id}>

                  <a
                    href={getPageHref(service.id)}
                    onClick={(event) =>
                      handleNavigation(
                        event,
                        service.id
                      )
                    }
                    className={footerLinkClass}
                  >
                    {service.label}
                  </a>

                </li>
              ))}

            </ul>

          </nav>

          {/* E-COMMERCE SERVICES */}

          <nav aria-label="E-commerce services">

            <h2 className="mb-4 text-sm font-bold text-white">
              E-Commerce Services
            </h2>

            <ul className="space-y-3">

              {ecommerceServices.map((service) => (
                <li key={service.id}>

                  <a
                    href={getPageHref(service.id)}
                    onClick={(event) =>
                      handleNavigation(
                        event,
                        service.id
                      )
                    }
                    className={footerLinkClass}
                  >
                    {service.label}
                  </a>

                </li>
              ))}

            </ul>

            <a
              href="/services"
              onClick={(event) =>
                handleNavigation(event, "services")
              }
              className="mt-4 inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-white transition-colors hover:text-[#FCE7DA]"
            >
              View All Services

              <ArrowRight
                size={14}
                aria-hidden="true"
              />

            </a>

          </nav>

          {/* CONTACT INFORMATION */}

          <div className="min-w-0">

            <h2 className="mb-4 text-sm font-bold text-white">
              Contact Us
            </h2>

            <ul className="space-y-4">

              {/* PHONE NUMBER */}

              <li>

                <a
                  href={`tel:+${BUSINESS_INFO.whatsapp}`}
                  className="flex items-start gap-3 rounded-sm text-sm text-white/75 transition-colors hover:text-white"
                >

                  <Phone
                    size={17}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[#FCE7DA]"
                  />

                  <div>

                    <p className="text-xs text-white/65">
                      Phone / Call
                    </p>

                    <span className="mt-0.5 block">
                      {BUSINESS_INFO.phone}
                    </span>

                  </div>

                </a>

              </li>

              {/* EMAIL ADDRESS */}

              <li>

                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-start gap-3 rounded-sm text-sm text-white/75 transition-colors hover:text-white"
                >

                  <Mail
                    size={17}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[#FCE7DA]"
                  />

                  <div className="min-w-0">

                    <p className="text-xs text-white/65">
                      Email Address
                    </p>

                    <span className="mt-0.5 block break-all">
                      {BUSINESS_INFO.email}
                    </span>

                  </div>

                </a>

              </li>

              {/* BUSINESS LOCATION */}

              <li className="flex items-start gap-3 text-sm text-white/75">

                <MapPin
                  size={17}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[#FCE7DA]"
                />

                <div>

                  <p className="text-xs text-white/65">
                    Business Location
                  </p>

                  <span className="mt-0.5 block">
                    {BUSINESS_INFO.location}
                  </span>

                  <span className="mt-0.5 block text-xs">
                    {BUSINESS_INFO.serviceArea}
                  </span>

                </div>

              </li>

            </ul>

            {/* WHATSAPP CONTACT BUTTON */}

            <a
              href={whatsappURL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >

              <MessageCircle
                size={16}
                aria-hidden="true"
              />

              Chat on WhatsApp

            </a>

          </div>

        </div>

        {/* QUICK NAVIGATION */}

        <div className="border-t border-white/15 py-5">

          <nav
            aria-label="Footer quick links"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          >

            {quickLinks.map((link) => (
              <a
                key={link.id}
                href={getPageHref(link.id)}
                onClick={(event) =>
                  handleNavigation(event, link.id)
                }
                className="rounded-sm text-xs font-medium text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}

          </nav>

        </div>

        {/* COPYRIGHT SECTION */}

        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/15 py-5 text-center text-xs leading-relaxed text-white/65 sm:flex-row sm:text-left">

          <p>
            © {new Date().getFullYear()}{" "}
            {BUSINESS_INFO.name}. All rights reserved.
          </p>

          <p>
            Founded by {BUSINESS_INFO.founder}
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
