
import React, { useState } from "react";
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
} from "lucide-react";

import { SectionEyebrow } from "../components/UI";
import { SERVICES, SOCIAL_LINKS } from "../data/constants";
import FadeIn from "../components/FadeIn";

// Business contact information

const CONTACT = {
  phone: "+923340607521",
  displayPhone: "+92 334 060 7521",
  whatsapp: "923340607521",
  businessEmail: "business@ammarecommerce.com",
  servicesEmail: "services@ammarecommerce.com",
  location: "Pakistan",
  serviceArea: "Serving clients worldwide",
};

// Initial contact form

const INITIAL_FORM = {
  name: "",
  email: "",
  service: "",
  message: "",
};

const ContactPage = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const updateForm = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setStatus("");
    setError("");
  };

  const handleInquiry = (event) => {
    event.preventDefault();

    const channel =
      event.nativeEvent.submitter?.value || "whatsapp";

    if (
      !form.name.trim() ||
      !form.service ||
      !form.message.trim()
    ) {
      setError(
        "Please enter your name, select a service and provide your message."
      );

      return;
    }

    setError("");

    const message = [
      "Hello Ammar E-Commerce,",
      "",
      "I would like to inquire about your services.",
      "",
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim() || "Not provided"}`,
      `Interested In: ${form.service}`,
      "",
      "Message:",
      form.message.trim(),
    ].join("\n");

    if (channel === "email") {
      const recipient =
        form.service === "Existing Client Support"
          ? CONTACT.servicesEmail
          : CONTACT.businessEmail;

      const subject = encodeURIComponent(
        `Service Inquiry - ${form.service}`
      );

      const body = encodeURIComponent(message);

      setStatus(
        "Review and send your inquiry from your email application."
      );

      window.location.href =
        `mailto:${recipient}?subject=${subject}&body=${body}`;

      return;
    }

    const whatsappUrl =
      `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;

    setStatus(
      "Review and send your prepared inquiry in WhatsApp."
    );

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setStatus("");
    setError("");
  };

  const inputClass =
    "mt-2 w-full min-w-0 border ae-border-line rounded-lg px-4 py-3 text-sm text-slate-800 bg-white outline-none focus:border-[var(--orange)] focus:ring-2 focus:ring-orange-100 transition-colors";

  const labelClass =
    "text-xs font-bold ae-mono tracking-widest ae-text-steel";

  return (
    <div className="w-full min-w-0 max-w-5xl mx-auto px-6 pt-6 pb-6">

      {/* Hero section */}

      <FadeIn direction="up" delay={0.1}>

        <section>

          <SectionEyebrow>Get In Touch</SectionEyebrow>

          <h1 className="ae-display text-4xl mb-4">
            Let's Start Your{" "}
            <span className="ae-text-orange">
              Business
            </span>
          </h1>

          <p className="ae-text-steel max-w-2xl mb-12 leading-relaxed">
            Have a question about Amazon, company formation,
            tax filing or any of our business services?
            Tell us what you are looking for and our team
            will help you understand the next steps.
          </p>

        </section>

      </FadeIn>

      {/* Contact form and information */}

      <div className="grid md:grid-cols-2 gap-10">

        {/* Contact inquiry form */}

        <FadeIn
          direction="right"
          delay={0.2}
          className="min-w-0"
        >

          <div className="ae-card rounded-2xl p-8">

            <div className="mb-6">

              <h2 className="font-bold text-xl text-slate-900 mb-2">
                Send Us an Inquiry
              </h2>

              <p className="text-sm ae-text-steel leading-relaxed">
                Complete the form and choose how you
                would like to contact our team.
              </p>

            </div>

            <form
              onSubmit={handleInquiry}
              className="space-y-5"
            >

              {/* Full name */}

              <div>

                <label
                  htmlFor="contact-name"
                  className={labelClass}
                >
                  YOUR NAME{" "}
                  <span className="ae-text-orange">*</span>
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={updateForm}
                  placeholder="Full name"
                  maxLength={100}
                  className={inputClass}
                  required
                />

              </div>

              {/* Email address */}

              <div>

                <label
                  htmlFor="contact-email"
                  className={labelClass}
                >
                  EMAIL ADDRESS{" "}

                  <span className="normal-case tracking-normal font-normal">
                    (Optional)
                  </span>

                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={updateForm}
                  placeholder="you@example.com"
                  maxLength={150}
                  className={inputClass}
                />

              </div>

              {/* Service selection */}

              <div>

                <label
                  htmlFor="contact-service"
                  className={labelClass}
                >
                  INTERESTED IN{" "}
                  <span className="ae-text-orange">*</span>
                </label>

                <select
                  id="contact-service"
                  name="service"
                  value={form.service}
                  onChange={updateForm}
                  className={inputClass}
                  required
                >

                  <option value="">
                    Select a service
                  </option>

                  {SERVICES.map((service) => (
                    <option
                      key={service.title}
                      value={service.title}
                    >
                      {service.title}
                    </option>
                  ))}

                  <option value="Multiple Business Services">
                    Multiple Business Services
                  </option>

                  <option value="General Consultation">
                    General Consultation
                  </option>

                  <option value="Existing Client Support">
                    Existing Client Support
                  </option>

                  <option value="Other Inquiry">
                    Other Inquiry
                  </option>

                </select>

              </div>

              {/* Inquiry message */}

              <div>

                <label
                  htmlFor="contact-message"
                  className={labelClass}
                >
                  YOUR MESSAGE{" "}
                  <span className="ae-text-orange">*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={updateForm}
                  rows={4}
                  maxLength={1000}
                  placeholder="Tell us about your business goals, requirements or questions..."
                  className={`${inputClass} resize-y`}
                  required
                />

                <div className="flex justify-between items-center gap-3 mt-2">

                  <p className="text-xs ae-text-steel">
                    Share your general requirements only.
                  </p>

                  <span className="text-xs ae-text-steel shrink-0">
                    {form.message.length}/1000
                  </span>

                </div>

              </div>

              {/* Validation message */}

              {error && (

                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 rounded-lg p-3 text-xs font-medium text-red-700"
                >
                  {error}
                </div>

              )}

              {/* Communication buttons */}

              <div className="space-y-3">

                <button
                  type="submit"
                  name="channel"
                  value="whatsapp"
                  className="w-full bg-green-700 hover:bg-green-800 text-white py-3.5 px-5 rounded-full font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <MessageCircle size={18} />
                  Send via WhatsApp
                  <ArrowRight size={16} />
                </button>

                <button
                  type="submit"
                  name="channel"
                  value="email"
                  className="ae-btn-primary w-full py-3.5 px-5 rounded-full font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Mail size={17} />
                  Send Email Inquiry
                </button>

              </div>

              {/* Inquiry status */}

              {status && (

                <div
                  role="status"
                  className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex items-start gap-2"
                >

                  <CheckCircle2
                    size={18}
                    className="text-emerald-700 shrink-0"
                  />

                  <p className="text-xs font-medium text-emerald-800 leading-relaxed">
                    {status}
                  </p>

                </div>

              )}

              {/* Form information */}

              <div className="border-t ae-border-line pt-4">

                <p className="text-xs ae-text-steel leading-relaxed">
                  Your inquiry will open in WhatsApp or
                  your email application. Review your message
                  and send it directly to our team.
                  Please do not include passwords, payment
                  credentials or private identification documents.
                </p>

                {(form.name ||
                  form.email ||
                  form.service ||
                  form.message) && (

                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-xs font-semibold ae-text-orange hover:underline mt-3 cursor-pointer"
                  >
                    Clear Form
                  </button>

                )}

              </div>

            </form>

          </div>

        </FadeIn>

        {/* Contact information cards */}

        <div className="space-y-4 min-w-0">

          {/* WhatsApp contact */}

          <FadeIn direction="up" delay={0.2}>

            <a
              href={`https://wa.me/${CONTACT.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ae-card rounded-xl p-6 flex items-center gap-4 no-underline cursor-pointer group"
            >

              <div className="bg-green-700 text-white w-12 h-12 rounded-full flex items-center justify-center shrink-0">

                <MessageCircle size={22} />

              </div>

              <div className="min-w-0 flex-1">

                <h3 className="font-bold text-slate-900 mb-1">
                  WhatsApp
                </h3>

                <span className="text-sm text-green-700 font-semibold">
                  {CONTACT.displayPhone}
                </span>

                <p className="text-xs ae-text-steel mt-1">
                  Discuss your requirements directly
                </p>

              </div>

              <ArrowRight
                size={17}
                className="ae-text-orange shrink-0 group-hover:translate-x-1 transition-transform"
              />

            </a>

          </FadeIn>

          {/* Phone and SMS contact */}

          <FadeIn direction="up" delay={0.3}>

            <div className="ae-card rounded-xl p-6">

              <div className="flex items-center gap-4">

                <div className="ae-bg-navy text-white w-12 h-12 rounded-full flex items-center justify-center shrink-0">

                  <Phone size={20} />

                </div>

                <div className="min-w-0 flex-1">

                  <h3 className="font-bold text-slate-900 mb-1">
                    Call / SMS
                  </h3>

                  <a
                    href={`tel:${CONTACT.phone}`}
                    className="text-sm ae-text-navy font-semibold hover:underline"
                  >
                    {CONTACT.displayPhone}
                  </a>

                </div>

              </div>

              <div className="flex flex-wrap gap-2 mt-4">

                <a
                  href={`tel:${CONTACT.phone}`}
                  className="ae-bg-paper-dim rounded-full px-4 py-2 text-xs font-semibold ae-text-navy hover:bg-[var(--navy-pale)] inline-flex items-center gap-2 transition-colors"
                >
                  <Phone size={14} />
                  Call Now
                </a>

                <a
                  href={`sms:${CONTACT.phone}`}
                  className="ae-bg-paper-dim rounded-full px-4 py-2 text-xs font-semibold ae-text-navy hover:bg-[var(--navy-pale)] inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle size={14} />
                  Send SMS
                </a>

              </div>

            </div>

          </FadeIn>

          {/* Business email contact */}

          <FadeIn direction="up" delay={0.4}>

            <a
              href={`mailto:${CONTACT.businessEmail}`}
              className="ae-card rounded-xl p-6 flex items-center gap-4 no-underline cursor-pointer group"
            >

              <div className="bg-[var(--ink)] text-white w-12 h-12 rounded-full flex items-center justify-center shrink-0">

                <Mail size={20} />

              </div>

              <div className="flex-1 min-w-0">

                <h3 className="font-bold text-slate-900 mb-1">
                  Business Email
                </h3>

                <span className="text-sm text-slate-700 break-all">
                  {CONTACT.businessEmail}
                </span>

                <p className="text-xs ae-text-steel mt-1">
                  Business inquiries and communication
                </p>

              </div>

              <ArrowRight
                size={17}
                className="ae-text-orange shrink-0 group-hover:translate-x-1 transition-transform"
              />

            </a>

          </FadeIn>

          {/* Services email contact */}

          <FadeIn direction="up" delay={0.4}>

            <a
              href={`mailto:${CONTACT.servicesEmail}`}
              className="ae-card rounded-xl p-6 flex items-center gap-4 no-underline cursor-pointer group"
            >

              <div className="ae-bg-orange text-white w-12 h-12 rounded-full flex items-center justify-center shrink-0">

                <Mail size={20} />

              </div>

              <div className="flex-1 min-w-0">

                <h3 className="font-bold text-slate-900 mb-1">
                  Services &amp; Client Support
                </h3>

                <span className="text-sm text-slate-700 break-all">
                  {CONTACT.servicesEmail}
                </span>

                <p className="text-xs ae-text-steel mt-1">
                  Service-related inquiries and existing client support
                </p>

              </div>

              <ArrowRight
                size={17}
                className="ae-text-orange shrink-0 group-hover:translate-x-1 transition-transform"
              />

            </a>

          </FadeIn>

          {/* Business location */}

          <FadeIn direction="up" delay={0.5}>

            <div className="ae-card rounded-xl p-6 flex items-center gap-4">

              <div className="ae-bg-paper-dim text-[var(--ink)] w-12 h-12 rounded-full flex items-center justify-center shrink-0">

                <MapPin size={22} />

              </div>

              <div>

                <h3 className="font-bold text-slate-900 mb-1">
                  Based in {CONTACT.location}
                </h3>

                <p className="text-sm ae-text-steel">
                  {CONTACT.serviceArea}
                </p>

              </div>

            </div>

          </FadeIn>

          {/* Social media links */}

          <FadeIn direction="up" delay={0.5}>

            <div className="ae-card rounded-xl p-6">

              <h3 className="font-bold mb-1 text-slate-900">
                Connect With Us
              </h3>

              <p className="text-xs ae-text-steel mb-4 leading-relaxed">
                Follow our social media channels for
                e-commerce learning and business updates.
              </p>

              <div className="flex flex-wrap gap-3">

                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="w-10 h-10 rounded-full ae-bg-paper-dim flex items-center justify-center hover:bg-[var(--navy)] hover:text-white text-[var(--navy)] transition-all duration-300 cursor-pointer hover:-translate-y-0.5"
                    >

                      <Icon size={17} />

                    </a>
                  );
                })}

              </div>

            </div>

          </FadeIn>

        </div>

      </div>

      {/* Consultation assistance */}

      <FadeIn direction="up" delay={0.1}>

        <section className="ae-bg-navy rounded-2xl p-6 md:p-8 mt-10 text-white">

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

            <div className="flex items-start gap-4">

              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">

                <HelpCircle
                  size={26}
                  className="text-orange-300"
                />

              </div>

              <div>

                <h2 className="font-bold text-lg text-white mb-2">
                  Not Sure Which Service You Need?
                </h2>

                <p className="text-white/80 text-sm leading-relaxed max-w-lg">
                  Whether you are starting a new business or
                  managing an existing one, we can discuss
                  your goals and help you identify suitable
                  services for your requirements.
                </p>

              </div>

            </div>

            <a
              href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
                "Hello Ammar E-Commerce, I would like to discuss my business requirements and need your guidance."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ae-btn-primary font-bold px-6 py-3 rounded-full text-sm inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <MessageCircle size={18} />
              Talk to Our Team
              <ArrowRight size={16} />
            </a>

          </div>

        </section>

      </FadeIn>

    </div>
  );
};

export default ContactPage;
