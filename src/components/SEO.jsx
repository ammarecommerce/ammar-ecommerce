import { useEffect } from "react";

// Website configuration

const SITE_URL = "https://www.ammarecommerce.com";

const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

// Individual page SEO configuration

const PAGE_SEO = {
  home: {
    path: "/",
    title:
      "Ammar E-Commerce | USA LLC, UK LTD & Amazon Services",
    description:
      "Start and grow your global business with Ammar E-Commerce. Professional LLC and LTD formation, Amazon FBA, ITIN, tax filing, banking and website development services.",
  },

  about: {
    path: "/about",
    title:
      "About Us | Muhammad Ammar Hassan - Ammar E-Commerce",
    description:
      "Meet Muhammad Ammar Hassan, founder of Ammar E-Commerce. Learn about our approach to company formation, Amazon FBA and international business services.",
  },

  services: {
    path: "/services",
    title:
      "E-Commerce & Business Services | Ammar E-Commerce",
    description:
      "Explore our professional services including USA LLC formation, UK LTD registration, Amazon FBA management, tax filing, banking assistance and website development.",
  },

  llc: {
    path: "/llc",
    title:
      "USA LLC Formation for Non-US Residents | Ammar E-Commerce",
    description:
      "Register your US LLC from anywhere. Get professional assistance with company formation, EIN applications, business banking and ongoing compliance.",
  },

  ltd: {
    path: "/ltd",
    title:
      "UK LTD Company Formation Services | Ammar E-Commerce",
    description:
      "Register your UK Limited company with professional Companies House registration, registered office address and business compliance assistance.",
  },

  "amazon-course": {
    path: "/amazon-course",
    title:
      "Amazon FBA Wholesale VA Course | Ammar E-Commerce",
    description:
      "Learn Amazon FBA Wholesale and virtual assistant skills with live classes, recorded lectures, product research, supplier sourcing and mentorship.",
  },

  "store-creation": {
    path: "/store-creation",
    title:
      "Amazon Seller Account Creation & Verification | Ammar E-Commerce",
    description:
      "Get professional assistance creating and verifying your Amazon Seller Central account, including individual and registered business accounts.",
  },

  "store-handling": {
    path: "/store-handling",
    title:
      "Amazon FBA Store Management & VA Services | Ammar E-Commerce",
    description:
      "Professional Amazon FBA Wholesale store management for US, UK and Canada marketplaces. Product sourcing, inventory, listings and account health support.",
  },

  "bank-setup": {
    path: "/bank-setup",
    title:
      "International Business Bank Account Setup | Ammar E-Commerce",
    description:
      "Get assistance with international business bank accounts and payment platforms including Mercury, Wise, Payoneer, Relay, Airwallex and Stripe.",
  },

  itin: {
    path: "/itin",
    title:
      "US ITIN Application & Filing Services | Ammar E-Commerce",
    description:
      "Professional ITIN application assistance for eligible non-US residents, including IRS Form W-7 preparation, documentation review and filing guidance.",
  },

  "tax-filing": {
    path: "/tax-filing",
    title:
      "US LLC Tax Return Filing Services | Ammar E-Commerce",
    description:
      "Get professional assistance with US LLC federal and state tax filings, business tax returns, annual compliance and filing requirements.",
  },

  "website-design": {
    path: "/website-design",
    title:
      "Professional Website Design & Development | Ammar E-Commerce",
    description:
      "Professional business websites, Amazon wholesale websites, responsive designs, business emails, domain registration and hosting services.",
  },

  contact: {
    path: "/contact",
    title:
      "Contact Us | Ammar E-Commerce",
    description:
      "Contact Ammar E-Commerce for company formation, Amazon FBA services, ITIN filing, tax filing, business banking and website development assistance.",
  },

  login: {
    path: "/login",
    title:
      "Client Login | Ammar E-Commerce",
    description:
      "Access your Ammar E-Commerce client dashboard, company information, business documents and account settings.",
    noIndex: true,
  },
};

// Create or update metadata

function updateMeta(attribute, key, content) {
  let element = document.head.querySelector(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement("meta");

    element.setAttribute(attribute, key);

    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

// Create or update canonical URL

function updateCanonical(url) {
  let canonical = document.head.querySelector(
    'link[rel="canonical"]'
  );

  if (!canonical) {
    canonical = document.createElement("link");

    canonical.setAttribute("rel", "canonical");

    document.head.appendChild(canonical);
  }

  canonical.setAttribute("href", url);
}

// SEO component

export default function SEO({ page = "home" }) {
  useEffect(() => {
    const seo = PAGE_SEO[page] || PAGE_SEO.home;

    const pageUrl = `${SITE_URL}${seo.path}`;

    const image = seo.image || DEFAULT_IMAGE;

    const robots = seo.noIndex
      ? "noindex, nofollow"
      : "index, follow, max-image-preview:large";

    // Page title

    document.title = seo.title;

    // Primary metadata

    updateMeta(
      "name",
      "description",
      seo.description
    );

    updateMeta(
      "name",
      "robots",
      robots
    );

    // Canonical URL

    updateCanonical(pageUrl);

    // Open Graph metadata

    updateMeta(
      "property",
      "og:title",
      seo.title
    );

    updateMeta(
      "property",
      "og:description",
      seo.description
    );

    updateMeta(
      "property",
      "og:url",
      pageUrl
    );

    updateMeta(
      "property",
      "og:type",
      "website"
    );

    updateMeta(
      "property",
      "og:site_name",
      "Ammar E-Commerce"
    );

    updateMeta(
      "property",
      "og:image",
      image
    );

    updateMeta(
      "property",
      "og:image:alt",
      "Ammar E-Commerce"
    );

    // Twitter and X metadata

    updateMeta(
      "name",
      "twitter:card",
      "summary"
    );

    updateMeta(
      "name",
      "twitter:title",
      seo.title
    );

    updateMeta(
      "name",
      "twitter:description",
      seo.description
    );

    updateMeta(
      "name",
      "twitter:image",
      image
    );

    updateMeta(
      "name",
      "twitter:image:alt",
      "Ammar E-Commerce"
    );
  }, [page]);

  return null;
}