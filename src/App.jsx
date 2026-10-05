import React, { useState, useEffect } from "react";
import BrandStyles from "./styles/BrandStyles";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import LLCPage from "./pages/LLCPage";
import LTDPage from "./pages/LTDPage";
import ContactPage from "./pages/ContactPage";
import AmazonCourse from "./pages/AmazonCourse";
import AmazonStoreHandling from "./pages/AmazonStoreHandling";
import BankSetup from "./pages/BankSetup";
import ITIN from "./pages/ITIN";
import TaxFiling from "./pages/TaxFiling";
import WebsiteDesign from "./pages/WebsiteDesign";
import AmazonStoreCreation from "./pages/AmazonStoreCreation";
import LoginPage from "./pages/LoginPage";

/* ------------------------------------------------------------------ */
/* PAGE URLS                                                          */
/* ------------------------------------------------------------------ */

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

/* ------------------------------------------------------------------ */
/* GET PAGE FROM URL                                                  */
/* ------------------------------------------------------------------ */

function getPageFromURL() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  return (
    Object.keys(paths).find((pageName) => paths[pageName] === path) ||
    "home"
  );
}

/* ------------------------------------------------------------------ */
/* APP ROOT                                                           */
/* ------------------------------------------------------------------ */

export default function App() {
  const [page, setPageState] = useState(getPageFromURL);

  // Change page and update URL
  const setPage = (newPage) => {
    const targetPage = Object.prototype.hasOwnProperty.call(paths, newPage)
      ? newPage
      : "home";

    // If the same page is clicked again, scroll to the top
    if (page === targetPage) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    window.history.pushState({}, "", paths[targetPage]);
    setPageState(targetPage);
  };

  // Browser Back / Forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setPageState(getPageFromURL());
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Scroll to the top whenever the page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  // Website pages
  const pages = {
    home: <HomePage setPage={setPage} />,
    about: <AboutPage />,
    services: <ServicesPage setPage={setPage} />,
    llc: <LLCPage setPage={setPage} />,
    ltd: <LTDPage setPage={setPage} />,
    contact: <ContactPage />,
    "amazon-course": <AmazonCourse setPage={setPage} />,
    "store-handling": <AmazonStoreHandling setPage={setPage} />,
    "store-creation": <AmazonStoreCreation setPage={setPage} />,
    "bank-setup": <BankSetup setPage={setPage} />,
    itin: <ITIN setPage={setPage} />,
    "tax-filing": <TaxFiling setPage={setPage} />,
    "website-design": <WebsiteDesign setPage={setPage} />,
    login: <LoginPage />,
  };

  return (
    <div className="ae-root min-h-screen relative">
      <BrandStyles />

      <NavBar
        page={page}
        setPage={setPage}
      />

      <main key={page}>
        {pages[page]}
      </main>

      <Footer
        setPage={setPage}
      />

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />
    </div>
  );
}