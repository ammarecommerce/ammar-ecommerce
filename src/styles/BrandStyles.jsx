
import React from "react";

const BrandStyles = () => (
  <style>{`

    @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@500;600&display=swap');

    /* BRAND COLOR TOKENS */

    :root {
      --ink: #17181C;

      --orange: #E85C2B;
      --orange-dark: #C0461C;
      --orange-light: #FCE7DA;
      --orange-action: #C84A20;
      --orange-hover: #A93615;

      --navy: #1F3A5C;
      --navy-light: #2E5580;
      --navy-pale: #E7ECF2;

      --paper: #FBF9F5;
      --paper-dim: #F2EEE5;
      --white: #FFFFFF;

      --steel: #68676B;
      --line: #E5DFD2;

      --success: #15803D;
      --success-light: #DCFCE7;

      --warning: #B45309;
      --warning-light: #FEF3C7;

      --danger: #B91C1C;
      --danger-light: #FEE2E2;

      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 18px;
      --radius-xl: 24px;
      --radius-full: 999px;

      --shadow-sm:
        0 2px 8px rgba(23, 24, 28, 0.04);

      --shadow-md:
        0 8px 24px rgba(23, 24, 28, 0.07);

      --shadow-lg:
        0 18px 40px rgba(23, 24, 28, 0.10);

      --transition-fast: 150ms ease;
      --transition-normal: 220ms ease;
    }

    /* GLOBAL WEBSITE STYLES */

    .ae-root {
      background: var(--paper);
      color: var(--ink);
      font-family: 'Inter', Arial, sans-serif;
      font-size: 16px;
      line-height: 1.6;
      min-height: 100vh;

      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .ae-root *,
    .ae-root *::before,
    .ae-root *::after {
      box-sizing: border-box;
    }

    .ae-root button,
    .ae-root input,
    .ae-root select,
    .ae-root textarea {
      font-family: inherit;
    }

    .ae-root button:not(:disabled) {
      cursor: pointer;
    }

    .ae-root img {
      max-width: 100%;
    }

    .ae-root ::selection {
      background: var(--orange-light);
      color: var(--navy);
    }

    /* TYPOGRAPHY */

    .ae-display {
      font-family: 'Archivo Black', Arial, sans-serif;
      letter-spacing: -0.025em;
      line-height: 1.12;
      overflow-wrap: break-word;
    }

    .ae-mono {
      font-family: 'IBM Plex Mono', monospace;
    }

    /* BACKGROUND UTILITIES */

    .ae-bg-navy {
      background-color: var(--navy);
    }

    .ae-bg-orange {
      background-color: var(--orange);
    }

    .ae-bg-paper-dim {
      background-color: var(--paper-dim);
    }

    /* TEXT UTILITIES */

    .ae-text-orange {
      color: var(--orange);
    }

    .ae-text-navy {
      color: var(--navy);
    }

    .ae-text-steel {
      color: var(--steel);
    }

    .ae-border-line {
      border-color: var(--line);
    }

    /* PRIMARY BUTTON */

    .ae-btn-primary {
      background-color: var(--orange-action);
      color: var(--white);
      font-weight: 600;

      transition:
        background-color var(--transition-fast),
        transform var(--transition-fast),
        box-shadow var(--transition-fast);
    }

    /* NAVY BUTTON */

    .ae-btn-navy {
      background-color: var(--navy);
      color: var(--white);
      font-weight: 600;

      transition:
        background-color var(--transition-fast),
        transform var(--transition-fast),
        box-shadow var(--transition-fast);
    }

    /* OUTLINE BUTTON */

    .ae-btn-outline {
      border: 2px solid var(--ink);
      color: var(--ink);
      background-color: transparent;
      font-weight: 600;

      transition:
        background-color var(--transition-fast),
        color var(--transition-fast),
        border-color var(--transition-fast),
        transform var(--transition-fast);
    }

    /* BUTTON ACTIVE STATE */

    .ae-btn-primary:active,
    .ae-btn-navy:active,
    .ae-btn-outline:active {
      transform: translateY(0);
    }

    /* BUTTON DISABLED STATE */

    .ae-btn-primary:disabled,
    .ae-btn-navy:disabled,
    .ae-btn-outline:disabled,
    .ae-btn-primary[aria-disabled="true"],
    .ae-btn-navy[aria-disabled="true"],
    .ae-btn-outline[aria-disabled="true"] {
      opacity: 0.55;
      cursor: not-allowed;
      box-shadow: none;
      transform: none;
    }

    /* NAVIGATION TABS */

    .ae-tab {
      position: relative;
      font-weight: 700;
      color: var(--steel);
      transition: color var(--transition-fast);
    }

    .ae-tab.active {
      color: var(--ink);
    }

    .ae-tab.active::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: -13px;
      height: 3px;
      background-color: var(--orange);
      border-radius: 2px;
    }

    /* GLOBAL SERVICE CARDS */

    .ae-card {
      background-color: var(--white);
      border: 1px solid var(--line);
      box-shadow: var(--shadow-sm);

      transition:
        transform var(--transition-normal),
        box-shadow var(--transition-normal),
        border-color var(--transition-normal);
    }

    .ae-card:focus-within {
      border-color: var(--orange);
    }

    /* SECTION LABELS AND CHIPS */

    .ae-chip {
      display: inline-flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;

      max-width: 100%;
      padding: 5px 11px;

      font-family: 'IBM Plex Mono', monospace;
      font-size: 11px;
      font-weight: 600;
      line-height: 1.5;
      letter-spacing: 0.06em;
      text-transform: uppercase;

      color: var(--orange-dark);
      background-color: var(--orange-light);

      border-radius: var(--radius-full);
    }

    /* BRAND STAMP */

    .ae-stamp {
      border: 2px dashed var(--navy);
      border-radius: var(--radius-full);
      color: var(--navy);
    }

    /* FORM UTILITIES */

    .ae-input {
      width: 100%;
      min-width: 0;

      padding: 12px 14px;

      background-color: var(--white);
      color: var(--ink);

      border: 1px solid var(--line);
      border-radius: var(--radius-md);

      font-size: 15px;
      line-height: 1.5;

      transition:
        border-color var(--transition-fast),
        box-shadow var(--transition-fast);
    }

    .ae-input::placeholder {
      color: var(--steel);
    }

    .ae-input:focus {
      outline: none;
      border-color: var(--navy);
      box-shadow: 0 0 0 3px var(--navy-pale);
    }

    .ae-input[aria-invalid="true"] {
      border-color: var(--danger);
    }

    .ae-input:disabled {
      background-color: var(--paper-dim);
      cursor: not-allowed;
    }

    /* ACCESSIBILITY */

    .ae-root :where(
      a,
      button,
      input,
      select,
      textarea,
      [role="button"],
      [tabindex]:not([tabindex="-1"])
    ):focus-visible {
      outline: 3px solid var(--navy);
      outline-offset: 3px;
    }

    .ae-bg-navy :where(a, button):focus-visible,
    .ae-btn-navy:focus-visible,
    .ae-btn-primary:focus-visible {
      outline-color: var(--orange-light);
      box-shadow: 0 0 0 5px var(--navy);
    }

    /* DESKTOP HOVER EFFECTS */

    @media (hover: hover) and (pointer: fine) {

      .ae-btn-primary:not(:disabled):not(
        [aria-disabled="true"]
      ):hover {
        background-color: var(--orange-hover);
        transform: translateY(-2px);
        box-shadow: var(--shadow-md);
      }

      .ae-btn-navy:not(:disabled):not(
        [aria-disabled="true"]
      ):hover {
        background-color: var(--navy-light);
        transform: translateY(-2px);
        box-shadow: var(--shadow-md);
      }

      .ae-btn-outline:not(:disabled):not(
        [aria-disabled="true"]
      ):hover {
        background-color: var(--ink);
        color: var(--white);
      }

      .ae-tab:hover {
        color: var(--ink);
      }

      .ae-card:hover {
        transform: translateY(-3px);
        box-shadow: var(--shadow-md);
        border-color: var(--orange);
      }

    }

    /* FADE IN ANIMATION */

    .ae-fade-in {
      animation: aeFadeIn 0.4s ease both;
    }

    @keyframes aeFadeIn {
      from {
        opacity: 0;
        transform: translateY(8px);
      }

      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* CUSTOM SCROLLBAR */

    .ae-scrollbar {
      scrollbar-width: thin;
      scrollbar-color: var(--line) transparent;
    }

    .ae-scrollbar::-webkit-scrollbar {
      height: 6px;
      width: 6px;
    }

    .ae-scrollbar::-webkit-scrollbar-thumb {
      background-color: var(--line);
      border-radius: 4px;
    }

    .ae-scrollbar::-webkit-scrollbar-track {
      background-color: transparent;
    }

    /* RESPONSIVE STYLES */

    @media (max-width: 768px) {

      .ae-display {
        letter-spacing: -0.02em;
        line-height: 1.16;
      }

      .ae-card {
        box-shadow: var(--shadow-sm);
      }

      .ae-chip {
        font-size: 10px;
        letter-spacing: 0.04em;
      }

      .ae-input {
        font-size: 16px;
      }

    }

    /* REDUCED MOTION ACCESSIBILITY */

    @media (prefers-reduced-motion: reduce) {

      .ae-fade-in {
        animation: none;
      }

      .ae-card,
      .ae-btn-primary,
      .ae-btn-navy,
      .ae-btn-outline,
      .ae-tab,
      .ae-input {
        transition: none;
      }

      .ae-card:hover,
      .ae-btn-primary:hover,
      .ae-btn-navy:hover,
      .ae-btn-outline:hover {
        transform: none;
      }

    }

  `}</style>
);

export default BrandStyles;
