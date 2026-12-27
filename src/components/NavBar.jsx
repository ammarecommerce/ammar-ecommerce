
import React, {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  UserRound,
} from "lucide-react";

import {
  NAV_ITEMS,
  SERVICES,
  SERVICE_CATEGORIES,
  BUSINESS_INFO,
} from "../data/constants";

/* NAVIGATION UTILITIES */

function getPageHref(pageId) {
  return pageId === "home" ? "/" : `/${pageId}`;
}

const GROUP_URL =
  "https://chat.whatsapp.com/LblCy5nt4Fd9Omg39aViqm";

const BOOK_CALL_URL =
  `https://wa.me/${BUSINESS_INFO.whatsapp}?text=` +
  encodeURIComponent(
    "Hi, I would like to book a business consultation with Ammar E-Commerce."
  );

/* NAVIGATION COMPONENT */

const NavBar = ({ page, setPage }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const [servicesOpen, setServicesOpen] =
    useState(false);

  const [mobileServicesOpen, setMobileServicesOpen] =
    useState(false);

  const headerRef = useRef(null);
  const servicesMenuRef = useRef(null);
  const servicesButtonRef = useRef(null);
  const mobileButtonRef = useRef(null);

  /* CHECK CURRENT SERVICE PAGE */

  const isServicePage =
    page === "services" ||
    SERVICES.some(
      (service) => service.pageKey === page
    );

  /* CLOSE MENUS ON PAGE CHANGE */

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [page]);

  /* CLOSE MENUS WHEN CLICKING OUTSIDE */

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setMobileOpen(false);
        setServicesOpen(false);
        setMobileServicesOpen(false);

        return;
      }

      if (
        servicesMenuRef.current &&
        !servicesMenuRef.current.contains(event.target)
      ) {
        setServicesOpen(false);
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, []);

  /* KEYBOARD ACCESSIBILITY */

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key !== "Escape") return;

      if (servicesOpen) {
        setServicesOpen(false);
        servicesButtonRef.current?.focus();
      }

      if (mobileOpen) {
        setMobileOpen(false);
        setMobileServicesOpen(false);
        mobileButtonRef.current?.focus();
      }
    };

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [servicesOpen, mobileOpen]);

  /* HANDLE RESPONSIVE SCREEN CHANGES */

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 1280px)"
    );

    const handleScreenChange = (event) => {
      if (event.matches) {
        setMobileOpen(false);
        setMobileServicesOpen(false);
      } else {
        setServicesOpen(false);
      }
    };

    mediaQuery.addEventListener(
      "change",
      handleScreenChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleScreenChange
      );
    };
  }, []);

  /* WEBSITE NAVIGATION HANDLER */

  const goToPage = (event, pageId) => {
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

    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  };

  /* DESKTOP NAVIGATION STYLING */

  const getDesktopLinkClass = (pageId) =>
    `ae-tab whitespace-nowrap text-sm ${
      page === pageId ? "active" : ""
    }`;

  /* MOBILE NAVIGATION STYLING */

  const getMobileLinkClass = (pageId) =>
    `block rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
      page === pageId
        ? "bg-[#FCE7DA] text-[#C0461C]"
        : "ae-text-navy hover:bg-[#F2EEE5]"
    }`;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b ae-border-line bg-white/95 backdrop-blur-xl"
    >

      {/* TOP ANNOUNCEMENT BAR */}

      <div className="ae-bg-navy flex items-center justify-center gap-3 border-b border-white/10 px-3 py-2.5 text-center">

        <span className="text-xs font-semibold leading-relaxed text-white sm:text-sm">
          Join Our Free E-Commerce Learning Community
        </span>

        <a
          href={GROUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="ae-btn-primary inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold sm:px-4"
        >
          Join Group

          <ArrowRight
            size={13}
            aria-hidden="true"
          />
        </a>

      </div>

      {/* MAIN NAVIGATION CONTAINER */}

      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 xl:h-20">

        {/* BRAND LOGO */}

        <a
          href="/"
          onClick={(event) =>
            goToPage(event, "home")
          }
          aria-label="Ammar E-Commerce Home"
          className="flex shrink-0 items-center rounded-lg"
        >
          <img
            src="/logo.png"
            alt="Ammar E-Commerce"
            width={56}
            height={56}
            className="h-12 w-12 object-contain sm:h-14 sm:w-14"
          />
        </a>

        {/* DESKTOP NAVIGATION */}

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 xl:flex"
        >

          {NAV_ITEMS.map((item) => {

            /* SERVICES DROPDOWN */

            if (item.id === "services") {
              return (
                <div
                  key={item.id}
                  ref={servicesMenuRef}
                  className="relative flex items-center gap-1"
                  onBlur={(event) => {
                    if (
                      !event.currentTarget.contains(
                        event.relatedTarget
                      )
                    ) {
                      setServicesOpen(false);
                    }
                  }}
                >

                  <a
                    href="/services"
                    onClick={(event) =>
                      goToPage(event, "services")
                    }
                    aria-current={
                      page === "services"
                        ? "page"
                        : undefined
                    }
                    className={`ae-tab whitespace-nowrap text-sm ${
                      isServicePage ? "active" : ""
                    }`}
                  >
                    Services
                  </a>

                  <button
                    ref={servicesButtonRef}
                    type="button"
                    aria-label="Toggle services navigation"
                    aria-expanded={servicesOpen}
                    aria-controls="desktop-services-menu"
                    onClick={() =>
                      setServicesOpen((previous) => !previous)
                    }
                    className="flex h-9 w-8 items-center justify-center rounded-md ae-text-navy hover:bg-[#F2EEE5]"
                  >
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* DESKTOP MEGA MENU */}

                  <div
                    id="desktop-services-menu"
                    hidden={!servicesOpen}
                    className="absolute left-1/2 top-full mt-5 w-[680px] max-w-[calc(100vw-3rem)] -translate-x-1/2 rounded-2xl border ae-border-line bg-white p-6 shadow-xl"
                  >

                    <div className="mb-5">

                      <h2 className="text-lg font-bold ae-text-navy">
                        Explore Our Services
                      </h2>

                      <p className="mt-1 text-xs ae-text-steel">
                        Professional solutions for every stage
                        of your business.
                      </p>

                    </div>

                    <div className="grid grid-cols-2 gap-x-6 gap-y-5">

                      {SERVICE_CATEGORIES.map((category) => {

                        const categoryServices =
                          SERVICES.filter(
                            (service) =>
                              service.category === category.id
                          );

                        if (
                          categoryServices.length === 0
                        ) {
                          return null;
                        }

                        return (
                          <div key={category.id}>

                            <h3 className="mb-2 text-sm font-bold ae-text-navy">
                              {category.title}
                            </h3>

                            <div className="space-y-1">

                              {categoryServices.map(
                                (service) => {

                                  const Icon =
                                    service.icon;

                                  return (
                                    <a
                                      key={service.pageKey}
                                      href={getPageHref(
                                        service.pageKey
                                      )}
                                      onClick={(event) =>
                                        goToPage(
                                          event,
                                          service.pageKey
                                        )
                                      }
                                      aria-current={
                                        page ===
                                        service.pageKey
                                          ? "page"
                                          : undefined
                                      }
                                      className={`group flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-sm transition-colors ${
                                        page ===
                                        service.pageKey
                                          ? "bg-[#FCE7DA] text-[#C0461C]"
                                          : "ae-text-steel hover:bg-[#FBF9F5] hover:text-[#C0461C]"
                                      }`}
                                    >

                                      <Icon
                                        size={18}
                                        aria-hidden="true"
                                        className="shrink-0 ae-text-orange"
                                      />

                                      <span>
                                        {service.title}
                                      </span>

                                    </a>
                                  );
                                }
                              )}

                            </div>

                          </div>
                        );
                      })}

                    </div>

                    {/* ALL SERVICES LINK */}

                    <div className="mt-5 border-t ae-border-line pt-4">

                      <a
                        href="/services"
                        onClick={(event) =>
                          goToPage(event, "services")
                        }
                        className="inline-flex items-center gap-2 rounded-md text-sm font-bold text-[#C0461C]"
                      >
                        View All Services

                        <ArrowRight
                          size={16}
                          aria-hidden="true"
                        />
                      </a>

                    </div>

                  </div>

                </div>
              );
            }

            /* STANDARD NAVIGATION LINK */

            return (
              <a
                key={item.id}
                href={getPageHref(item.id)}
                onClick={(event) =>
                  goToPage(event, item.id)
                }
                aria-current={
                  page === item.id
                    ? "page"
                    : undefined
                }
                className={getDesktopLinkClass(
                  item.id
                )}
              >
                {item.label}
              </a>
            );
          })}

          {/* CLIENT LOGIN LINK */}

          <a
            href="/login"
            onClick={(event) =>
              goToPage(event, "login")
            }
            aria-current={
              page === "login"
                ? "page"
                : undefined
            }
            className={`${getDesktopLinkClass(
              "login"
            )} inline-flex items-center gap-1.5`}
          >
            <UserRound
              size={15}
              aria-hidden="true"
            />

            Client Login
          </a>

        </nav>

        {/* DESKTOP CONSULTATION BUTTON */}

        <div className="hidden shrink-0 xl:block">

          <a
            href={BOOK_CALL_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Request a consultation call on WhatsApp"
            className="ae-btn-primary inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            Book a Call

            <ArrowRight
              size={16}
              aria-hidden="true"
            />
          </a>

        </div>

        {/* MOBILE NAVIGATION CONTROLS */}

        <div className="flex items-center gap-2 xl:hidden">

          <a
            href={BOOK_CALL_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Request a consultation call on WhatsApp"
            className="ae-btn-primary hidden items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold sm:inline-flex"
          >
            Book a Call

            <ArrowRight
              size={14}
              aria-hidden="true"
            />
          </a>

          <button
            ref={mobileButtonRef}
            type="button"
            aria-label={
              mobileOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() =>
              setMobileOpen(
                (previous) => !previous
              )
            }
            className="flex h-11 w-11 items-center justify-center rounded-xl border ae-border-line ae-text-navy transition-colors hover:bg-[#F2EEE5]"
          >

            {mobileOpen ? (
              <X
                size={24}
                aria-hidden="true"
              />
            ) : (
              <Menu
                size={24}
                aria-hidden="true"
              />
            )}

          </button>

        </div>

      </div>

      {/* MOBILE NAVIGATION */}

      <div
        id="mobile-navigation"
        hidden={!mobileOpen}
        className="max-h-[70dvh] overflow-y-auto border-t ae-border-line bg-white px-4 py-4 shadow-lg xl:hidden"
      >

        <nav
          aria-label="Mobile navigation"
          className="mx-auto max-w-3xl space-y-1"
        >

          {NAV_ITEMS.map((item) => {

            /* MOBILE SERVICES DROPDOWN */

            if (item.id === "services") {
              return (
                <div key={item.id}>

                  <div className="flex items-center gap-1">

                    <a
                      href="/services"
                      onClick={(event) =>
                        goToPage(event, "services")
                      }
                      aria-current={
                        page === "services"
                          ? "page"
                          : undefined
                      }
                      className={`flex-1 ${getMobileLinkClass(
                        isServicePage
                          ? page
                          : "services"
                      )}`}
                    >
                      Services
                    </a>

                    <button
                      type="button"
                      aria-label="Toggle mobile services"
                      aria-expanded={mobileServicesOpen}
                      aria-controls="mobile-services-menu"
                      onClick={() =>
                        setMobileServicesOpen(
                          (previous) => !previous
                        )
                      }
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ae-text-navy hover:bg-[#F2EEE5]"
                    >
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={`transition-transform duration-200 ${
                          mobileServicesOpen
                            ? "rotate-180"
                            : ""
                        }`}
                      />
                    </button>

                  </div>

                  {/* MOBILE SERVICE CATEGORIES */}

                  <div
                    id="mobile-services-menu"
                    hidden={!mobileServicesOpen}
                    className="mx-2 my-2 space-y-4 rounded-xl bg-[#FBF9F5] p-4"
                  >

                    {SERVICE_CATEGORIES.map((category) => {

                      const categoryServices =
                        SERVICES.filter(
                          (service) =>
                            service.category === category.id
                        );

                      if (
                        categoryServices.length === 0
                      ) {
                        return null;
                      }

                      return (
                        <div key={category.id}>

                          <h3 className="mb-2 text-xs font-bold uppercase tracking-wide ae-text-navy">
                            {category.title}
                          </h3>

                          <div className="space-y-1">

                            {categoryServices.map(
                              (service) => {

                                const Icon =
                                  service.icon;

                                return (
                                  <a
                                    key={service.pageKey}
                                    href={getPageHref(
                                      service.pageKey
                                    )}
                                    onClick={(event) =>
                                      goToPage(
                                        event,
                                        service.pageKey
                                      )
                                    }
                                    aria-current={
                                      page ===
                                      service.pageKey
                                        ? "page"
                                        : undefined
                                    }
                                    className={`flex items-center gap-3 rounded-lg px-2 py-3 text-sm font-medium ${
                                      page ===
                                      service.pageKey
                                        ? "bg-[#FCE7DA] text-[#C0461C]"
                                        : "ae-text-steel hover:bg-white"
                                    }`}
                                  >

                                    <Icon
                                      size={17}
                                      aria-hidden="true"
                                      className="shrink-0 ae-text-orange"
                                    />

                                    {service.title}

                                  </a>
                                );
                              }
                            )}

                          </div>

                        </div>
                      );
                    })}

                  </div>

                </div>
              );
            }

            /* STANDARD MOBILE LINK */

            return (
              <a
                key={item.id}
                href={getPageHref(item.id)}
                onClick={(event) =>
                  goToPage(event, item.id)
                }
                aria-current={
                  page === item.id
                    ? "page"
                    : undefined
                }
                className={getMobileLinkClass(
                  item.id
                )}
              >
                {item.label}
              </a>
            );
          })}

          {/* MOBILE CLIENT LOGIN */}

          <div className="mt-3 border-t ae-border-line pt-3">

            <a
              href="/login"
              onClick={(event) =>
                goToPage(event, "login")
              }
              aria-current={
                page === "login"
                  ? "page"
                  : undefined
              }
              className={`${getMobileLinkClass(
                "login"
              )} inline-flex items-center gap-2`}
            >

              <UserRound
                size={17}
                aria-hidden="true"
              />

              Client Login

            </a>

          </div>

          {/* MOBILE CONSULTATION BUTTON */}

          <div className="pt-3">

            <a
              href={BOOK_CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Request a consultation call on WhatsApp"
              className="ae-btn-primary flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              Book a Call

              <ArrowRight
                size={16}
                aria-hidden="true"
              />
            </a>

          </div>

        </nav>

      </div>

    </header>
  );
};

export default NavBar;
