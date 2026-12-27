
import React from "react";

/* SECTION EYEBROW */

export const SectionEyebrow = ({
  children,
  className = "",
}) => (
  <div className={`ae-chip mb-4 ${className}`}>
    {children}
  </div>
);

/* PAGE CONTAINER */

export const PageShell = ({
  children,
  className = "",
}) => (
  <div
    className={`ae-fade-in mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16 ${className}`}
  >
    {children}
  </div>
);

/* REUSABLE SECTION HEADING */

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}) => (
  <div
    className={`mb-8 md:mb-10 ${
      align === "center"
        ? "mx-auto max-w-3xl text-center"
        : "max-w-3xl text-left"
    } ${className}`}
  >

    {eyebrow && (
      <SectionEyebrow>
        {eyebrow}
      </SectionEyebrow>
    )}

    <h2 className="ae-display text-2xl ae-text-navy sm:text-3xl lg:text-4xl">
      {title}
    </h2>

    {description && (
      <p className="mt-3 text-sm leading-relaxed ae-text-steel sm:text-base">
        {description}
      </p>
    )}

  </div>
);

/* BUTTON LOADING INDICATOR */

const ButtonSpinner = () => (
  <span
    aria-hidden="true"
    className="inline-block h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none"
  />
);

/* BASE BUTTON COMPONENT */

const BaseButton = ({
  children,
  onClick,
  href,
  target,
  rel,
  className = "",
  variant = "primary",
  type = "button",
  disabled = false,
  loading = false,
  loadingText,
  fullWidth = false,
  ...rest
}) => {

  /* BUTTON VARIANTS */

  const variants = {
    primary: "ae-btn-primary",
    navy: "ae-btn-navy",
    outline: "ae-btn-outline",
  };

  const variantClass =
    variants[variant] || variants.primary;

  const isDisabled = disabled || loading;

  /* SHARED BUTTON STYLE */

  const buttonClass = `
    ${variantClass}
    inline-flex
    min-h-11
    items-center
    justify-center
    gap-2
    rounded-full
    px-5
    py-3
    text-center
    text-sm
    font-semibold
    leading-snug
    sm:px-6
    ${fullWidth ? "w-full" : ""}
    ${className}
  `.trim();

  /* BUTTON CONTENT */

  const buttonContent = (
    <>
      {loading && <ButtonSpinner />}

      {loading
        ? loadingText || children
        : children}
    </>
  );

  /* EXTERNAL AND INTERNAL LINKS */

  if (href) {
    const isExternal =
      /^(https?:)?\/\//i.test(href);

    const linkTarget =
      target || (isExternal ? "_blank" : undefined);

    const linkRel =
      rel ||
      (linkTarget === "_blank"
        ? "noopener noreferrer"
        : undefined);

    return (
      <a
        {...rest}
        href={isDisabled ? undefined : href}
        target={isDisabled ? undefined : linkTarget}
        rel={isDisabled ? undefined : linkRel}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        tabIndex={
          isDisabled ? -1 : rest.tabIndex
        }
        onClick={(event) => {
          if (isDisabled) {
            event.preventDefault();
            return;
          }

          onClick?.(event);
        }}
        className={buttonClass}
      >
        {buttonContent}
      </a>
    );
  }

  /* STANDARD BUTTON */

  return (
    <button
      {...rest}
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={buttonClass}
    >
      {buttonContent}
    </button>
  );
};

/* PRIMARY BUTTON */

export const PrimaryButton = (props) => (
  <BaseButton
    {...props}
    variant="primary"
  />
);

/* NAVY BUTTON */

export const NavyButton = (props) => (
  <BaseButton
    {...props}
    variant="navy"
  />
);

/* OUTLINE BUTTON */

export const OutlineButton = (props) => (
  <BaseButton
    {...props}
    variant="outline"
  />
);
