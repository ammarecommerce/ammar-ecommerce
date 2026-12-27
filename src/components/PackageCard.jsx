
import React from "react";

import {
  CheckCircle2,
  ArrowRight,
  Star,
} from "lucide-react";

/* SHARED PACKAGE CARD */

const PackageCard = ({
  pkg,
  setPage,
  onSelect,
}) => {

  const isHighlighted =
    Boolean(pkg.highlighted);

  const features =
    Array.isArray(pkg.features)
      ? pkg.features
      : [];

  /* HANDLE PACKAGE SELECTION */

  const handleGetStarted = () => {
    if (typeof onSelect === "function") {
      onSelect(pkg);
      return;
    }

    setPage("contact");
  };

  return (
    <article
      className={`relative flex h-full min-w-0 flex-col rounded-2xl border p-5 transition-all duration-300 sm:p-6 lg:p-8 ${
        isHighlighted
          ? "border-[#1F3A5C] ae-bg-navy text-white shadow-xl"
          : "ae-card ae-border-line"
      }`}
    >

      {/* RECOMMENDED PACKAGE BADGE */}

      {isHighlighted && (
        <div
          className="mb-5 inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold shadow-sm"
          style={{
            backgroundColor: "#FFFFFF",
            color: "#1F3A5C",
          }}
        >

          <Star
            size={14}
            aria-hidden="true"
            style={{
              color: "#C84A20",
              fill: "#C84A20",
            }}
          />

          Recommended

        </div>
      )}

      {/* PACKAGE TITLE AND DESCRIPTION */}

      <div className="mb-6">

        <h3
          className={`text-xl font-bold leading-snug lg:text-[21px] ${
            isHighlighted
              ? "text-white"
              : "ae-text-navy"
          }`}
        >
          {pkg.name}
        </h3>

        {pkg.tagline && (
          <p
            className={`mt-2 text-sm leading-relaxed ${
              isHighlighted
                ? "text-white/75"
                : "ae-text-steel"
            }`}
          >
            {pkg.tagline}
          </p>
        )}

      </div>

      {/* PACKAGE PRICE */}

      <div className="mb-5">

        <div
          className={`ae-display text-4xl tracking-tight lg:text-[38px] ${
            isHighlighted
              ? "text-white"
              : "ae-text-navy"
          }`}
        >
          {pkg.price}
        </div>

        {pkg.priceNote && (
          <p
            className={`mt-2 text-xs font-medium leading-relaxed ${
              isHighlighted
                ? "text-white/75"
                : "ae-text-steel"
            }`}
          >
            {pkg.priceNote}
          </p>
        )}

      </div>

      {/* PRICE SECTION DIVIDER */}

      <div
        className={`mb-5 border-t ${
          isHighlighted
            ? "border-white/15"
            : "ae-border-line"
        }`}
      />

      {/* FEATURES HEADING */}

      <p
        className={`mb-4 text-xs font-bold uppercase tracking-wider ${
          isHighlighted
            ? "text-white/85"
            : "ae-text-navy"
        }`}
      >
        What's Included
      </p>

      {/* PACKAGE FEATURES */}

      <ul className="mb-7 flex-1 space-y-3.5">

        {features.map((feature, index) => (
          <li
            key={`${feature}-${index}`}
            className="flex items-start gap-2.5"
          >

            <CheckCircle2
              size={18}
              aria-hidden="true"
              className={`mt-0.5 shrink-0 ${
                isHighlighted
                  ? "text-orange-300"
                  : "text-[#C84A20]"
              }`}
            />

            <span
              className={`text-sm leading-relaxed ${
                isHighlighted
                  ? "text-white/90"
                  : "text-[#17181C]"
              }`}
            >
              {feature}
            </span>

          </li>
        ))}

      </ul>

      {/* PACKAGE CALL TO ACTION */}

      <div className="mt-auto">

        <button
          type="button"
          onClick={handleGetStarted}
          aria-label={`Get started with the ${pkg.name} package`}
          className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors duration-200 ${
            isHighlighted
              ? "bg-white text-[#1F3A5C] hover:bg-[#E7ECF2]"
              : "ae-btn-primary"
          }`}
        >

          Get Started

          <ArrowRight
            size={16}
            aria-hidden="true"
          />

        </button>

        {/* PACKAGE NOTICE */}

        <p
          className={`mt-3 text-center text-[11px] leading-relaxed ${
            isHighlighted
              ? "text-white/70"
              : "ae-text-steel"
          }`}
        >
          Final fees confirmed before filing.
        </p>

      </div>

    </article>
  );
};

export default PackageCard;
