import React, {
  useState,
  useEffect,
  lazy,
  Suspense,
} from "react";

import BrandStyles from "./styles/BrandStyles";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

/* HOMEPAGE */

import HomePage from "./pages/HomePage";

/* LAZY-LOADED WEBSITE PAGES */

const AboutPage = lazy(() =>
  import("./pages/AboutPage")
);

const ServicesPage = lazy(() =>
  import("./pages/ServicesPage")
);

const LLCPage = lazy(() =>
  import("./pages/LLCPage")
);

const LTDPage = lazy(() =>
  import("./pages/LTDPage")
);

const ContactPage = lazy(() =>
  import("./pages/ContactPage")
);

const AmazonCourse = lazy(() =>
  import("./pages/AmazonCourse")
);

const AmazonStoreHandling = lazy(() =>
  import("./pages/AmazonStoreHandling")
);

const AmazonStoreCreation = lazy(() =>
  import("./pages/AmazonStoreCreation")
);

const BankSetup = lazy(() =>
  import("./pages/BankSetup")
);

const ITIN = lazy(() =>
  import("./pages/ITIN")
);

const TaxFiling = lazy(() =>
  import("./pages/TaxFiling")
);

const WebsiteDesign = lazy(() =>
  import("./pages/WebsiteDesign")
);

const LoginPage = lazy(() =>
  import("./pages/LoginPage")
);

/* WEBSITE CONFIGURATION */

const SITE_URL = "https://www.ammarecommerce.com";
const SITE_NAME = "Ammar E-Commerce";

/* PAGE ROUTES */

const paths = {
  home: "/",
  about: "/about",
  services: "/services",
  llc: "/llc",
  ltd: "/ltd",
  contact: "/contact",
  "amazon-course": "/amazon-course",
  "store-handling": "/store-handling",
  "store-creation": "/store-creation",
  "bank-setup": "/bank-setup",
  itin: "/itin",
  "tax-filing": "/tax-filing",
  "website-design": "/website-design",
  login: "/login",
};

/* PAGE SEO CONFIGURATION */

const pageSEO = {
  home: {
    title: "Ammar E-Commerce - LLC Formation & Amazon Services",
    description:
      "Start and grow your international business with Ammar E-Commerce. We offer USA LLC formation, UK LTD registration, Amazon FBA training, tax filing, banking assistance and website development.",
  },

  about: {
    title: "About Us & Our Founder - Ammar E-Commerce",
    description:
      "Meet Muhammad Ammar Hassan, Founder and CEO of Ammar E-Commerce. Learn about our mission to help entrepreneurs establish and grow international businesses.",
  },

  services: {
    title: "E-Commerce & Business Solutions - Ammar E-Commerce",
    description:
      "Explore professional company formation, Amazon FBA, ITIN filing, tax compliance, business banking and website development services.",
  },

  llc: {
    title: "USA LLC Formation for Non-US Residents - Ammar E-Commerce",
    description:
      "Register your US LLC from Pakistan or abroad. Compare Wyoming, Florida, Texas, Delaware and New Mexico LLC formation packages with EIN and business setup assistance.",
  },

  ltd: {
    title: "UK LTD Company Registration - Ammar E-Commerce",
    description:
      "Professional UK Limited company formation assistance, including Companies House registration, registered office services and ongoing compliance support.",
  },

  contact: {
    title: "Contact Us & Business Consultation - Ammar E-Commerce",
    description:
      "Contact Ammar E-Commerce for company formation, Amazon FBA, tax filing and other business solutions. Discuss your requirements with our team.",
  },

  "amazon-course": {
    title: "Amazon FBA Wholesale VA Course in Pakistan - Ammar E-Commerce",
    description:
      "Learn Amazon FBA Wholesale, product research, sourcing, distributor approvals, account management and virtual assistant skills through practical online training.",
  },

  "store-handling": {
    title: "Amazon FBA Store Management & VA Services - Ammar E-Commerce",
    description:
      "Professional Amazon store management including product research, inventory management, sourcing, listings and account health monitoring.",
  },

  "store-creation": {
    title: "Amazon Seller Account Setup Assistance - Ammar E-Commerce",
    description:
      "Get professional assistance with Amazon seller account registration, documentation and verification requirements for your e-commerce business.",
  },

  "bank-setup": {
    title: "International Business Banking Assistance - Ammar E-Commerce",
    description:
      "Get guidance with international business bank accounts, payment platforms and application requirements based on your business structure and eligibility.",
  },

  itin: {
    title: "ITIN Application Assistance - Ammar E-Commerce",
    description:
      "Professional ITIN application assistance for eligible non-US residents, including IRS Form W-7 preparation, documentation review and filing guidance.",
  },

  "tax-filing": {
    title: "US LLC Tax Return & Sales Tax Filing - Ammar E-Commerce",
    description:
      "Get assistance with US federal tax returns, foreign-owned LLC reporting, Form 5472, applicable state tax filings and sales tax compliance.",
  },

  "website-design": {
    title: "Professional Website Design & Development - Ammar E-Commerce",
    description:
      "Build a professional business or e-commerce website with responsive design, branded emails, hosting and customized development services.",
  },

  login: {
    title: "Client Login - Ammar E-Commerce",
    description:
      "Sign in to your Ammar E-Commerce client account.",
    noIndex: true,
  },

  "not-found": {
    title: "Page Not Found - Ammar E-Commerce",
    description:
      "The requested page could not be found. Explore our business and e-commerce services or return to the homepage.",
    noIndex: true,
  },
};

/* GET CURRENT PAGE FROM URL */

function getPageFromURL() {
  const path =
    window.location.pathname.replace(/\/+$/, "") || "/";

  return (
    Object.keys(paths).find(
      (pageName) => paths[pageName] === path
    ) || "not-found"
  );
}

/* UPDATE META TAG */

function updateMetaTag(attribute, name, content) {
  let meta = document.head.querySelector(
    `meta[${attribute}="${name}"]`
  );

  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attribute, name);
    document.head.appendChild(meta);
  }

  meta.setAttribute("content", content);
}

/* UPDATE CANONICAL URL */

function updateCanonical(url) {
  let canonical = document.head.querySelector(
    'link[rel="canonical"]'
  );

  if (!url) {
    canonical?.remove();
    return;
  }

  if (!canonical) {
    canonical = document.createElement("link");

    canonical.setAttribute("rel", "canonical");

    document.head.appendChild(canonical);
  }

  canonical.setAttribute("href", url);
}

/* UPDATE PAGE SEO */

function updatePageSEO(page) {
  const seo = pageSEO[page] || pageSEO.home;

  const pagePath =
    paths[page] || window.location.pathname;

  const pageURL = `${SITE_URL}${pagePath}`;

  /* Browser Title */

  document.title = seo.title;

  /* Search Engine Metadata */

  updateMetaTag(
    "name",
    "description",
    seo.description
  );

  updateMetaTag(
    "name",
    "robots",
    seo.noIndex
      ? "noindex, nofollow"
      : "index, follow, max-image-preview:large"
  );

  /* Open Graph Metadata */

  updateMetaTag(
    "property",
    "og:title",
    seo.title
  );

  updateMetaTag(
    "property",
    "og:description",
    seo.description
  );

  updateMetaTag(
    "property",
    "og:url",
    pageURL
  );

  updateMetaTag(
    "property",
    "og:type",
    "website"
  );

  updateMetaTag(
    "property",
    "og:site_name",
    SITE_NAME
  );

  updateMetaTag(
    "property",
    "og:locale",
    "en_US"
  );

  /* Twitter and X Metadata */

  updateMetaTag(
    "name",
    "twitter:card",
    "summary"
  );

  updateMetaTag(
    "name",
    "twitter:title",
    seo.title
  );

  updateMetaTag(
    "name",
    "twitter:description",
    seo.description
  );

  /* Canonical URL */

  updateCanonical(
    page === "not-found" ? null : pageURL
  );
}

/* PAGE LOADING COMPONENT */

function PageLoader() {
  return (
    <div
      role="status"
      className="min-h-[50vh] flex flex-col items-center justify-center gap-4 px-6"
    >
      <div
        aria-hidden="true"
        className="w-9 h-9 rounded-full border-[3px] border-orange-100 border-t-[var(--orange)] animate-spin motion-reduce:animate-none"
      />

      <p className="text-sm font-medium ae-text-steel">
        Loading page...
      </p>
    </div>
  );
}

/* CUSTOM NOT FOUND PAGE */

function NotFoundPage({ setPage }) {
  return (
    <section className="min-h-[65vh] flex items-center justify-center px-6 py-24">
      <div className="max-w-xl mx-auto text-center">

        <p
          className="text-7xl md:text-9xl font-bold mb-5"
          style={{ color: "#e85b2b" }}
        >
          404
        </p>

        <h1
          className="text-3xl md:text-4xl font-bold mb-4"
          style={{ color: "#1e3655" }}
        >
          Page Not Found
        </h1>

        <p className="text-gray-500 leading-relaxed mb-8">
          The page you are looking for may have been
          moved, removed or is temporarily unavailable.
          Explore our services or return to the homepage.
        </p>

        <div className="flex flex-wrap justify-center gap-4">

          <button
            type="button"
            onClick={() => setPage("home")}
            className="px-7 py-3 rounded-full font-semibold text-white transition-colors hover:opacity-90"
            style={{ backgroundColor: "#e85b2b" }}
          >
            Back to Home
          </button>

          <button
            type="button"
            onClick={() => setPage("services")}
            className="px-7 py-3 rounded-full border font-semibold transition-colors hover:bg-gray-100"
            style={{
              borderColor: "#1e3655",
              color: "#1e3655",
            }}
          >
            Explore Services
          </button>

        </div>
      </div>
    </section>
  );
}

/* APP ROOT */

export default function App() {
  const [page, setPageState] = useState(getPageFromURL);

  /* Navigation Handler */

  const setPage = (newPage) => {
    const targetPage =
      Object.prototype.hasOwnProperty.call(paths, newPage)
        ? newPage
        : "home";

    if (page === targetPage) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    window.history.pushState(
      {},
      "",
      paths[targetPage]
    );

    setPageState(targetPage);
  };

  /* Browser Back and Forward Support */

  useEffect(() => {
    const handlePopState = () => {
      setPageState(getPageFromURL());
    };

    window.addEventListener(
      "popstate",
      handlePopState
    );

    return () => {
      window.removeEventListener(
        "popstate",
        handlePopState
      );
    };
  }, []);

  /* Update SEO and Scroll on Navigation */

  useEffect(() => {
    updatePageSEO(page);

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [page]);

  /* WEBSITE PAGES */

  const pages = {
    home: <HomePage setPage={setPage} />,

    about: <AboutPage setPage={setPage} />,

    services: <ServicesPage setPage={setPage} />,

    llc: <LLCPage setPage={setPage} />,

    ltd: <LTDPage setPage={setPage} />,

    contact: <ContactPage />,

    "amazon-course": (
      <AmazonCourse setPage={setPage} />
    ),

    "store-handling": (
      <AmazonStoreHandling setPage={setPage} />
    ),

    "store-creation": (
      <AmazonStoreCreation setPage={setPage} />
    ),

    "bank-setup": (
      <BankSetup setPage={setPage} />
    ),

    itin: <ITIN setPage={setPage} />,

    "tax-filing": (
      <TaxFiling setPage={setPage} />
    ),

    "website-design": (
      <WebsiteDesign setPage={setPage} />
    ),

    login: <LoginPage />,

    "not-found": (
      <NotFoundPage setPage={setPage} />
    ),
  };

  return (
    <div className="ae-root min-h-screen relative">

      {/* Global Brand Styles */}

      <BrandStyles />

      {/* Accessibility Skip Link */}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-5 focus:py-3 focus:rounded-lg focus:bg-white focus:text-black focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Website Navigation */}

      <NavBar
        page={page}
        setPage={setPage}
      />

      {/* Main Page Content */}

      <main
        id="main-content"
        key={page}
        tabIndex={-1}
        className="w-full max-w-full min-w-0"
      >
        <Suspense fallback={<PageLoader />}>
          {pages[page]}
        </Suspense>
      </main>

      {/* Website Footer */}

      <Footer setPage={setPage} />

      {/* Floating WhatsApp Button */}

      <WhatsAppButton />

    </div>
  );
}