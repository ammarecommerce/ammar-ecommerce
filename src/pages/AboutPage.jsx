
import React from "react";

import {
  Award,
  Clock,
  ShieldCheck,
  ArrowRight,
  MessageCircle,
  ClipboardCheck,
} from "lucide-react";

import {
  SectionEyebrow,
  PrimaryButton,
  OutlineButton,
} from "../components/UI";

import FounderPhoto from "../components/FounderPhoto";
import FadeIn from "../components/FadeIn";

/* BUSINESS STATISTICS */

const businessStats = [
  {
    value: "700+",
    label: "Businesses Formed",
  },
  {
    value: "2",
    label: "Countries - US & UK",
  },
  {
    value: "1:1",
    label: "Dedicated Support",
  },
];

/* BUSINESS PROCESS */

const businessProcess = [
  {
    icon: MessageCircle,

    title: "Consultation",

    description:
      "We discuss your business goals, understand your requirements and recommend suitable services before you get started.",
  },
  {
    icon: ClipboardCheck,

    title: "Setup & Execution",

    description:
      "Our team assists with the documentation, applications and setup requirements for your selected services.",
  },
  {
    icon: ShieldCheck,

    title: "Ongoing Support",

    description:
      "We keep you informed throughout the process and provide support with your ongoing business requirements.",
  },
];

/* ABOUT PAGE */

const AboutPage = ({ setPage }) => {

  /* HANDLE INTERNAL NAVIGATION */

  const navigate = (event, pageId) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      typeof setPage !== "function"
    ) {
      return;
    }

    event.preventDefault();

    setPage(pageId);
  };

  return (

    <div className="max-w-5xl mx-auto px-6 pt-6 pb-6">

      {/* SECTION LABEL */}

      <FadeIn direction="up" delay={0.1}>

        <div className="mb-2">

          <SectionEyebrow>
            About Us
          </SectionEyebrow>

        </div>

      </FadeIn>

      <div className="grid md:grid-cols-3 gap-6">

        {/* FOUNDER BIOGRAPHY */}

        <FadeIn
          direction="right"
          delay={0.2}
          className="md:col-span-2"
        >

          <div>

            {/* FOUNDER PROFILE */}

            <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-4">

              <div className="w-28 sm:w-32 shrink-0">

                <FounderPhoto
                  className="w-full aspect-square"
                />

              </div>

              <div className="min-w-0">

                <h1 className="ae-display text-4xl mb-6">

                  Muhammad Ammar Hassan

                </h1>

                <p className="text-lg ae-text-steel mb-4">

                  Founder & CEO, Ammar E-Commerce

                </p>

              </div>

            </div>

            {/* COMPANY INTRODUCTION */}

            <p className="ae-text-steel leading-relaxed mb-4">

              Ammar E-Commerce was built on a simple idea:
              entrepreneurs should not be held back by
              complicated legal paperwork or the challenges
              of establishing an international business
              from abroad.

              Muhammad Ammar Hassan founded the company
              to guide entrepreneurs through every stage
              of building their Amazon business - from
              company formation and tax documentation to
              establishing and managing their online stores.

            </p>

            <p className="ae-text-steel leading-relaxed mb-4">

              What began as helping a handful of friends
              start their Amazon journey has grown into a
              full-service business solutions company.

              Today, Ammar E-Commerce provides USA LLC
              formation, UK LTD registration, ITIN filing,
              tax return filing, business banking assistance,
              professional website development, Amazon FBA
              training and hands-on Amazon store management.

            </p>

            <p className="ae-text-steel leading-relaxed">

              Our approach is built around direct
              communication, personalized guidance and
              long-term business relationships.

              Every client works directly with our team,
              receiving a clear plan based on their business
              requirements, regular communication and
              professional support throughout the process.

              Our mission is to make international business
              ownership more accessible and help entrepreneurs
              build, manage and grow their businesses with
              confidence.

            </p>

            {/* ABOUT PAGE BUTTONS */}

            <div className="flex flex-wrap items-center gap-2 mt-6">

              <PrimaryButton
                href="/services"
                onClick={(event) =>
                  navigate(event, "services")
                }
              >

                Explore Services

                <ArrowRight
                  size={16}
                  aria-hidden="true"
                />

              </PrimaryButton>

              <OutlineButton
                href="/contact"
                onClick={(event) =>
                  navigate(event, "contact")
                }
              >

                Contact Our Team

              </OutlineButton>

            </div>

            {/* BUSINESS STATISTICS */}

            <div className="grid grid-cols-3 gap-4 mt-6">

              {businessStats.map((stat) => (

                <div key={stat.label}>

                  <div className="ae-display text-2xl ae-text-orange">

                    {stat.value}

                  </div>

                  <div className="text-xs ae-text-steel">

                    {stat.label}

                  </div>

                </div>

              ))}

            </div>

          </div>

        </FadeIn>

        {/* COMPANY VALUES */}

        <aside
          className="space-y-4"
          aria-label="Our business approach"
        >

          {/* HANDS-ON APPROACH */}

          <FadeIn direction="up" delay={0.3}>

            <div className="ae-card rounded-xl p-6">

              <Award
                className="ae-text-orange mb-3"
                size={24}
                aria-hidden="true"
              />

              <h2 className="font-bold mb-1">

                Hands-On Approach

              </h2>

              <p className="text-sm ae-text-steel">

                Our team takes a hands-on approach to
                company formation and store management,
                providing personalized support rather
                than relying entirely on automated solutions.

              </p>

            </div>

          </FadeIn>

          {/* CLEAR TIMELINES */}

          <FadeIn direction="up" delay={0.4}>

            <div className="ae-card rounded-xl p-6">

              <Clock
                className="ae-text-orange mb-3"
                size={24}
                aria-hidden="true"
              />

              <h2 className="font-bold mb-1">

                Clear Timelines

              </h2>

              <p className="text-sm ae-text-steel">

                Stay informed about your application
                progress, estimated processing times and
                upcoming steps throughout your business
                setup journey.

              </p>

            </div>

          </FadeIn>

          {/* COMPLIANCE FIRST */}

          <FadeIn direction="up" delay={0.5}>

            <div className="ae-card rounded-xl p-6">

              <ShieldCheck
                className="ae-text-orange mb-3"
                size={24}
                aria-hidden="true"
              />

              <h2 className="font-bold mb-1">

                Compliance First

              </h2>

              <p className="text-sm ae-text-steel">

                We prioritize applicable company formation,
                tax, banking and documentation requirements
                to help establish a strong foundation for
                your business from day one.

              </p>

            </div>

          </FadeIn>

        </aside>

      </div>

      {/* HOW WE WORK SECTION */}

      <section className="mt-10">

        <FadeIn direction="up" delay={0.1}>

          <SectionEyebrow>
            Our Process
          </SectionEyebrow>

          <h2 className="ae-display text-3xl mb-3">

            How We Work

          </h2>

          <p className="ae-text-steel max-w-2xl mb-6">

            A straightforward process designed to help you
            understand your options and move forward with
            your business requirements.

          </p>

        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">

          {businessProcess.map((step, index) => {

            const Icon = step.icon;

            return (

              <FadeIn
                key={step.title}
                direction="up"
                delay={0.1 * (index + 1)}
              >

                <div className="ae-card rounded-xl p-6 h-full">

                  <div className="flex items-center justify-between mb-3">

                    <Icon
                      size={26}
                      className="ae-text-orange"
                      aria-hidden="true"
                    />

                    <span
                      className="ae-mono text-xs ae-text-steel"
                      aria-label={`Step ${index + 1}`}
                    >

                      STEP 0{index + 1}

                    </span>

                  </div>

                  <h3 className="font-bold mb-1 ae-text-navy">

                    {step.title}

                  </h3>

                  <p className="text-sm ae-text-steel leading-relaxed">

                    {step.description}

                  </p>

                </div>

              </FadeIn>

            );
          })}

        </div>

      </section>

    </div>

  );
};

export default AboutPage;
