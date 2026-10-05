import React, { useState, useEffect } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "../data/constants";
import { PrimaryButton } from "./UI";

/* ------------------------------------------------------------------ */
/* NAVIGATION                                                         */
/* ------------------------------------------------------------------ */

const NavBar = ({ page, setPage }) => {
  const [open, setOpen] = useState(false);

  // Page change hone par mobile menu band ho jaye
  useEffect(() => {
    setOpen(false);
  }, [page]);

  const goToPage = (pageId) => {
    setPage(pageId);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b ae-border-line bg-white/90 backdrop-blur">
      {/* TOP ANNOUNCEMENT BAR */}
      <div className="ae-bg-navy flex items-center justify-center gap-3 border-b border-white/10 px-4 py-2.5 text-center text-sm font-semibold text-white md:gap-4 md:text-base">
        <span className="tracking-wide">Join Our Free Group To Learn</span>

        <a
          href="https://chat.whatsapp.com/LblCy5nt4Fd9Omg39aViqm"
          target="_blank"
          rel="noopener noreferrer"
          className="ae-btn-primary inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold shadow-md transition-all duration-300 hover:scale-105 md:text-sm"
        >
          Join Group
        </a>
      </div>

      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        {/* LOGO / BRAND */}
        <button
          onClick={() => goToPage("home")}
          className="flex items-center gap-3"
        >
          <img
            src="/logo.png"
            alt="Ammar E-Commerce"
            className="h-14 w-auto object-contain"
          />
        </button>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => goToPage(item.id)}
              className={`ae-tab text-sm ${
                page === item.id ? "active" : ""
              }`}
            >
              {item.label}
            </button>
          ))}

          <button
            onClick={() => goToPage("login")}
            className={`ae-tab text-sm ${
              page === "login" ? "active" : ""
            }`}
          >
            Client Login
          </button>
        </nav>

        {/* BOOK A CALL BUTTON */}
        <div className="hidden md:block">
          <PrimaryButton
            onClick={() =>
              window.open(
                "https://wa.me/923340607521?text=Hi,%20I%20want%20to%20book%20a%20call",
                "_blank"
              )
            }
          >
            Book a Call
            <ArrowRight size={16} />
          </PrimaryButton>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {open && (
        <div className="flex flex-col gap-4 border-t ae-border-line bg-white px-6 py-4 md:hidden">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => goToPage(item.id)}
              className={`text-left text-sm font-bold ${
                page === item.id ? "ae-text-orange" : "ae-text-steel"
              }`}
            >
              {item.label}
            </button>
          ))}

          <button
            onClick={() => goToPage("login")}
            className={`text-left text-sm font-bold ${
              page === "login" ? "ae-text-orange" : "ae-text-steel"
            }`}
          >
            Client Login
          </button>
        </div>
      )}
    </header>
  );
};

export default NavBar;