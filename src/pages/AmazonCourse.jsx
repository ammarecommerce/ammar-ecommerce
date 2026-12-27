
import React from "react";
import {
  ArrowRight,
  CheckCircle2,
  Video,
  Users,
  Clock,
  DollarSign,
  MessageCircle,
  Play,
  BookOpen,
  GraduationCap,
  Briefcase,
  ShoppingCart,
  ExternalLink,
  Globe,
  Headphones,
} from "lucide-react";

import FadeIn from "../components/FadeIn";
import FAQItem from "../components/FAQItem";

// Course and community links

const LINKS = {
  enrollment:
    "https://wa.me/923340607521?text=" +
    encodeURIComponent(
      "Hi, I want to enroll in the Amazon FBA Wholesale VA Course. Please share the enrollment details."
    ),

  youtube: "https://www.youtube.com/@ammarecommerce",

  freeCourse: "https://www.youtube.com/@ammarecommerce/videos",

  sampleLecture: "https://www.youtube.com/watch?v=eECSqHeHzzI",

  community: "https://chat.whatsapp.com/LblCy5nt4Fd9Omg39aViqm",
};

// YouTube icon

const YouTubeIcon = ({ size = 30 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
  </svg>
);

// Course highlights

const COURSE_HIGHLIGHTS = [
  {
    icon: Video,
    title: "Live Classes",
    description: "Interactive live online sessions",
  },
  {
    icon: Clock,
    title: "Recorded Lectures",
    description: "Access recorded lectures for revision",
  },
  {
    icon: Users,
    title: "24/7 Support",
    description: "Lifetime mentorship and guidance",
  },
  {
    icon: DollarSign,
    title: "Fee: 10,000 PKR",
    description: "2 Months Complete Duration",
  },
];

// Course curriculum

const COURSE_FEATURES = [
  "Product Hunting Techniques",
  "Product Sourcing Strategies",
  "Brand Hunting & Approvals",
  "Distributor Hunting & Account Opening",
  "How to Create an Amazon Seller Account",
  "How to Earn Through Amazon VA Services Without Purchasing Inventory",
  "How to Find Clients & Provide VA Services",
  "Practical Amazon Tips & Advanced Strategies",
];

// Course audience

const COURSE_AUDIENCE = [
  {
    icon: GraduationCap,
    title: "Students & Beginners",
    description:
      "Start learning Amazon FBA Wholesale from the basics and develop practical e-commerce skills.",
  },
  {
    icon: Briefcase,
    title: "Aspiring Virtual Assistants",
    description:
      "Learn how to manage Amazon seller operations and offer professional services to international clients.",
  },
  {
    icon: ShoppingCart,
    title: "Amazon Business Owners",
    description:
      "Understand product research, sourcing, brand approvals and the process of running an Amazon business.",
  },
];

// Frequently asked questions

const COURSE_FAQS = [
  {
    q: "Do I need previous Amazon experience?",
    a: "No. This course is designed for beginners as well as individuals who want to improve their existing Amazon FBA Wholesale skills.",
  },
  {
    q: "What is the course fee and duration?",
    a: "The complete course fee is 10,000 PKR, and the training duration is 2 months. The paid course also includes recorded lectures and lifetime mentorship support.",
  },
  {
    q: "Are the classes live or recorded?",
    a: "The course includes interactive live online classes. Recorded lectures are also provided for revision and continued learning.",
  },
  {
    q: "Can I learn Amazon FBA Wholesale for free?",
    a: "Yes. Ammar E-Commerce provides free Amazon FBA Wholesale lectures on YouTube. You can also join our free WhatsApp learning community.",
  },
  {
    q: "What is the difference between free and paid training?",
    a: "The free training provides access to public YouTube lectures and our learning community. The paid course offers structured live classes, recorded lectures, client acquisition guidance, practical account case studies and lifetime mentorship.",
  },
  {
    q: "Do I need investment to become an Amazon Virtual Assistant?",
    a: "You do not need to purchase your own inventory to provide Amazon Virtual Assistant services. However, you may need access to a computer, internet connection and relevant tools. Earnings depend on your skills, experience and ability to acquire clients.",
  },
  {
    q: "Will I receive support after completing the course?",
    a: "Yes. Our paid course includes lifetime mentorship, student community access and continued guidance for Amazon-related challenges.",
  },
  {
    q: "How can I enroll in the next batch?",
    a: "Contact us through WhatsApp to receive information about the next available batch, class schedule and enrollment process.",
  },
];

export default function AmazonCourse({ setPage }) {
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="w-full min-w-0 max-w-5xl mx-auto px-2 pt-6 pb-6">
      <div className="w-full min-w-0 max-w-5xl mx-auto px-6">

        {/* Hero section */}

        <FadeIn direction="up" delay={0.1}>
          <section className="text-center max-w-3xl mx-auto mb-14">

            <span className="ae-chip mb-4">
              Master E-Commerce &amp; Virtual Assistant Skills
            </span>

            <h1 className="ae-display text-3xl md:text-5xl text-slate-900 mb-6 leading-tight">
              Amazon FBA Wholesale{" "}
              <span className="ae-text-orange">
                VA Course
              </span>
            </h1>

            <p className="ae-text-steel text-base md:text-lg leading-relaxed mb-8">
              Learn Amazon FBA Wholesale from A to Z. Build your own
              e-commerce business or develop the skills to provide
              professional virtual assistant services to global clients.
            </p>

            <div className="flex justify-center items-center gap-4 flex-wrap">

              <a
                href={LINKS.enrollment}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg inline-flex items-center justify-center gap-2 text-sm md:text-base cursor-pointer"
              >
                <MessageCircle size={20} />
                Join Paid Course
                <ArrowRight size={18} />
              </a>

              <button
                type="button"
                onClick={() => scrollToSection("course-curriculum")}
                className="ae-btn-outline font-bold px-8 py-3.5 rounded-full inline-flex items-center justify-center gap-2 text-sm md:text-base cursor-pointer"
              >
                <BookOpen size={18} />
                View Curriculum
              </button>

            </div>

            <button
              type="button"
              onClick={() => scrollToSection("free-learning")}
              className="mt-5 inline-flex items-center justify-center gap-2 text-sm font-semibold ae-text-orange hover:underline cursor-pointer"
            >
              <Play size={15} />
              Not ready to enroll? Start learning for free
              <ArrowRight size={14} />
            </button>

          </section>
        </FadeIn>

        {/* Course highlights */}

        <section className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">

          {COURSE_HIGHLIGHTS.map((item, index) => {
            const Icon = item.icon;

            return (
              <FadeIn
                key={item.title}
                direction="up"
                delay={0.1 * (index + 1)}
                className="h-full min-w-0"
              >
                <div className="ae-card p-6 rounded-2xl text-center h-full">

                  <Icon
                    className="ae-text-orange mx-auto mb-3"
                    size={32}
                  />

                  <h3 className="font-bold text-slate-900 mb-1 text-sm md:text-base">
                    {item.title}
                  </h3>

                  <p className="ae-text-steel text-xs leading-relaxed">
                    {item.description}
                  </p>

                </div>
              </FadeIn>
            );
          })}

        </section>

        {/* Free learning section */}

        <section
          id="free-learning"
          className="mb-16 scroll-mt-36"
        >

          <FadeIn direction="up" delay={0.1}>
            <div className="text-center max-w-2xl mx-auto mb-10">

              <span className="ae-chip mb-4">
                Free Learning
              </span>

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                Start Your Amazon Journey for Free
              </h2>

              <p className="ae-text-steel text-sm leading-relaxed">
                Not ready to invest in a paid course? Explore our
                free Amazon FBA Wholesale lectures and join our
                learning community to build your knowledge at
                your own pace.
              </p>

            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6">

            {/* YouTube learning card */}

            <FadeIn
              direction="right"
              delay={0.1}
              className="h-full min-w-0"
            >
              <article className="ae-card rounded-2xl p-8 h-full flex flex-col group">

                <div className="flex items-center justify-between gap-3 mb-5">

                  <div className="w-14 h-14 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                    <YouTubeIcon size={30} />
                  </div>

                  <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1.5 rounded-full">
                    Free Access
                  </span>

                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  Free Amazon FBA Wholesale Course
                </h3>

                <p className="ae-text-steel text-sm leading-relaxed mb-5">
                  Learn directly from Muhammad Ammar Hassan through
                  free educational videos and step-by-step Amazon
                  FBA Wholesale lectures on the official
                  Ammar E-Commerce YouTube channel.
                </p>

                <ul className="space-y-3 mb-6 text-sm text-slate-700">

                  {[
                    "Amazon FBA Wholesale fundamentals",
                    "Product hunting and analysis",
                    "Brand hunting and product sourcing",
                    "Practical Amazon selling tutorials",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2"
                    >
                      <CheckCircle2
                        size={17}
                        className="text-emerald-600 shrink-0 mt-0.5"
                      />

                      <span>{item}</span>
                    </li>
                  ))}

                </ul>

                <a
                  href={LINKS.sampleLecture}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/video relative block rounded-xl overflow-hidden mb-6 aspect-video bg-slate-900"
                  aria-label="Watch Amazon FBA Product Hunting Lecture 2"
                >

                  <img
                    src="https://i.ytimg.com/vi/eECSqHeHzzI/hqdefault.jpg"
                    alt="Amazon FBA Product Hunting Lecture by Ammar E-Commerce"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/video:scale-105"
                  />

                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">

                    <div className="w-16 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center shadow-xl transition-transform duration-300 group-hover/video:scale-110">
                      <Play size={25} fill="currentColor" />
                    </div>

                  </div>

                  <span className="absolute bottom-3 right-3 bg-black/80 text-white text-xs font-semibold px-2.5 py-1 rounded-md">
                    Watch Lecture
                  </span>

                </a>

                <div className="mt-auto space-y-3">

                  <a
                    href={LINKS.freeCourse}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-4 rounded-full inline-flex items-center justify-center gap-2 text-sm transition-colors"
                  >
                    <Play size={17} fill="currentColor" />
                    Watch Free Course
                    <ArrowRight size={16} />
                  </a>

                  <a
                    href={LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full border ae-border-line text-slate-700 hover:border-red-500 hover:text-red-600 rounded-full px-4 py-3 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    Visit YouTube Channel
                    <ExternalLink size={15} />
                  </a>

                </div>

              </article>
            </FadeIn>

            {/* WhatsApp learning community */}

            <FadeIn
              direction="left"
              delay={0.2}
              className="h-full min-w-0"
            >
              <article className="ae-card rounded-2xl p-8 h-full flex flex-col">

                <div className="flex items-center justify-between gap-3 mb-5">

                  <div className="w-14 h-14 rounded-xl bg-green-50 text-green-700 flex items-center justify-center shrink-0">
                    <MessageCircle size={30} />
                  </div>

                  <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1.5 rounded-full">
                    Free Community
                  </span>

                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  Join Our Free Learning Community
                </h3>

                <p className="ae-text-steel text-sm leading-relaxed mb-5">
                  Become part of the Ammar E-Commerce WhatsApp
                  community and connect with people who are learning
                  Amazon FBA Wholesale and building their e-commerce
                  skills.
                </p>

                <ul className="space-y-3 mb-6 text-sm text-slate-700">

                  {[
                    "Free Amazon learning guidance",
                    "E-commerce knowledge and updates",
                    "Product research and sourcing discussions",
                    "Beginner questions and community support",
                    "Training and educational announcements",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2"
                    >
                      <CheckCircle2
                        size={17}
                        className="text-emerald-600 shrink-0 mt-0.5"
                      />

                      <span>{item}</span>
                    </li>
                  ))}

                </ul>

                <div className="bg-green-50 border border-green-100 rounded-xl p-5 mb-6">

                  <div className="flex items-center gap-3 mb-3">

                    <div className="w-10 h-10 bg-white text-green-700 rounded-full flex items-center justify-center shrink-0">
                      <Users size={21} />
                    </div>

                    <div>
                      <h4 className="font-bold text-sm text-slate-900">
                        Ammar E-Commerce Community
                      </h4>

                      <p className="text-xs text-green-700 mt-1">
                        Open to beginners and aspiring sellers
                      </p>
                    </div>

                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    Learn together, ask questions and stay connected
                    with our e-commerce learning community.
                    No course payment is required to join.
                  </p>

                </div>

                <div className="mt-auto">

                  <a
                    href={LINKS.community}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3.5 px-4 rounded-full inline-flex items-center justify-center gap-2 text-sm transition-colors"
                  >
                    <MessageCircle size={18} />
                    Join Free WhatsApp Group
                    <ArrowRight size={16} />
                  </a>

                  <p className="text-center text-xs ae-text-steel mt-3">
                    Free to join - start learning today
                  </p>

                </div>

              </article>
            </FadeIn>

          </div>
        </section>

        {/* Course curriculum */}

        <section
          id="course-curriculum"
          className="scroll-mt-36"
        >
          <FadeIn direction="up" delay={0.1}>

            <div className="ae-card rounded-2xl p-8 md:p-12 mb-16">

              <div className="text-center max-w-2xl mx-auto mb-10">

                <span className="ae-chip mb-4">
                  Paid Course Curriculum
                </span>

                <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                  What You Will Learn in This Course
                </h2>

                <p className="ae-text-steel text-sm leading-relaxed">
                  A complete step-by-step roadmap designed for
                  beginners and aspiring Virtual Assistants who
                  want to develop practical Amazon FBA Wholesale
                  skills.
                </p>

              </div>

              <div className="grid md:grid-cols-2 gap-6">

                {COURSE_FEATURES.map((item, index) => (
                  <FadeIn
                    key={item}
                    direction="up"
                    delay={0.05 * (index + 1)}
                    className="h-full min-w-0"
                  >
                    <div className="flex items-start gap-3.5 ae-bg-paper-dim p-4 rounded-xl border ae-border-line h-full">

                      <CheckCircle2
                        className="text-emerald-600 shrink-0 mt-0.5"
                        size={22}
                      />

                      <span className="text-slate-800 font-semibold text-sm md:text-base">
                        {item}
                      </span>

                    </div>
                  </FadeIn>
                ))}

              </div>

            </div>

          </FadeIn>
        </section>

        {/* Course audience */}

        <section className="mb-16">

          <FadeIn direction="up" delay={0.1}>
            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                Who Is This Course For?
              </h2>

              <p className="ae-text-steel text-sm leading-relaxed">
                Whether you want to start your own Amazon business
                or build a career as a Virtual Assistant, this
                training is designed to help you get started.
              </p>

            </div>
          </FadeIn>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

            {COURSE_AUDIENCE.map((item, index) => {
              const Icon = item.icon;

              return (
                <FadeIn
                  key={item.title}
                  direction="up"
                  delay={0.1 * (index + 1)}
                  className="h-full"
                >
                  <article className="ae-card p-6 rounded-xl h-full">

                    <div className="w-12 h-12 rounded-xl bg-[var(--orange-light)] flex items-center justify-center mb-4">
                      <Icon size={25} className="ae-text-orange" />
                    </div>

                    <h3 className="font-bold text-slate-900 mb-2">
                      {item.title}
                    </h3>

                    <p className="text-sm ae-text-steel leading-relaxed">
                      {item.description}
                    </p>

                  </article>
                </FadeIn>
              );
            })}

          </div>
        </section>

        {/* Mentorship and course pricing */}

        <section
          id="course-enrollment"
          className="ae-card rounded-2xl p-8 md:p-10 mb-16 grid md:grid-cols-2 gap-8 items-center scroll-mt-36"
        >

          <FadeIn direction="right" delay={0.1}>

            <div>

              <span className="ae-chip mb-3">
                Exclusive Benefit
              </span>

              <h2 className="ae-display text-2xl text-slate-900 mt-3 mb-4">
                Lifetime Mentorship &amp; 24/7 Support
              </h2>

              <p className="ae-text-steel text-sm leading-relaxed mb-4">
                Learning does not end when the course finishes.
                You get continuous lifetime access to our student
                community and direct mentorship from experienced
                Amazon sellers to help solve real-world seller
                account challenges.
              </p>

              <ul className="space-y-3 text-sm font-medium text-slate-700">

                {[
                  "Client Acquisition & Outreach Templates",
                  "Real Account Case Studies & Problem Solving",
                  "Lifetime Student Community Access",
                  "Continued Amazon Learning Guidance",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2"
                  >
                    <CheckCircle2
                      size={17}
                      className="ae-text-orange shrink-0 mt-0.5"
                    />

                    <span>{item}</span>
                  </li>
                ))}

              </ul>

            </div>

          </FadeIn>

          {/* Course pricing box */}

          <FadeIn
            direction="left"
            delay={0.2}
            className="min-w-0"
          >

            <div className="ae-bg-navy rounded-2xl p-8 text-white text-center shadow-lg">

              <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-1.5 text-xs font-semibold mb-4">
                <GraduationCap size={16} />
                Complete Paid Training
              </div>

              <h3 className="text-lg font-semibold text-white/80 mb-3">
                Enrollment Details
              </h3>

              <div className="ae-display text-3xl md:text-4xl text-white mb-2">
                10,000{" "}
                <span className="text-lg text-white/80">
                  PKR
                </span>
              </div>

              <p className="text-white/75 text-sm mb-6">
                Complete Course Fee
              </p>

              <div className="border-y border-white/15 py-5 mb-6 space-y-4 text-left">

                <div className="flex items-center gap-3 text-sm">
                  <Clock
                    size={18}
                    className="text-orange-300 shrink-0"
                  />

                  <span>2 Months Training Duration</span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Video
                    size={18}
                    className="text-orange-300 shrink-0"
                  />

                  <span>Live Classes &amp; Recorded Lectures</span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Headphones
                    size={18}
                    className="text-orange-300 shrink-0"
                  />

                  <span>Lifetime Mentorship &amp; Support</span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Globe
                    size={18}
                    className="text-orange-300 shrink-0"
                  />

                  <span>Online Learning</span>
                </div>

              </div>

              <a
                href={LINKS.enrollment}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary font-bold w-full py-3.5 rounded-full transition-all duration-300 shadow-md inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <MessageCircle size={18} />
                Join Course Now
                <ArrowRight size={16} />
              </a>

              <p className="text-white/70 text-xs mt-4 leading-relaxed">
                Contact us for the next available batch and class
                timings.
              </p>

            </div>

          </FadeIn>
        </section>

        {/* Frequently asked questions */}

        <section className="mb-16">

          <FadeIn direction="up" delay={0.1}>

            <div className="text-center max-w-2xl mx-auto mb-10">

              <h2 className="ae-display text-2xl md:text-3xl text-slate-900 mb-3">
                Frequently Asked Questions
              </h2>

              <p className="ae-text-steel text-sm leading-relaxed">
                Everything you need to know before starting
                your Amazon FBA Wholesale training.
              </p>

            </div>

          </FadeIn>

          <div className="grid md:grid-cols-2 items-start gap-4">

            <div className="space-y-4 min-w-0">

              {COURSE_FAQS.slice(0, 4).map((faq, index) => (
                <FadeIn
                  key={faq.q}
                  direction="up"
                  delay={index * 0.05}
                >
                  <FAQItem q={faq.q} a={faq.a} />
                </FadeIn>
              ))}

            </div>

            <div className="space-y-4 min-w-0">

              {COURSE_FAQS.slice(4).map((faq, index) => (
                <FadeIn
                  key={faq.q}
                  direction="up"
                  delay={index * 0.05}
                >
                  <FAQItem q={faq.q} a={faq.a} />
                </FadeIn>
              ))}

            </div>

          </div>

        </section>

        {/* Bottom call to action */}

        <FadeIn direction="up" delay={0.1}>

          <section className="ae-bg-navy rounded-2xl p-8 md:p-12 text-center text-white shadow-xl">

            <h2 className="ae-display text-2xl md:text-4xl mb-4 text-white">
              Ready to Start Your E-Commerce Journey?
            </h2>

            <p className="text-white/80 max-w-2xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
              Reserve your seat for the upcoming live batch
              and take the first step towards developing
              professional e-commerce skills. Start with our
              free learning community or enroll in the complete
              Amazon FBA Wholesale VA Course.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">

              <a
                href={LINKS.enrollment}
                target="_blank"
                rel="noopener noreferrer"
                className="ae-btn-primary font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <MessageCircle size={18} />
                Enroll Now
                <ArrowRight size={18} />
              </a>

              <a
                href={LINKS.community}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/40 hover:bg-white hover:text-[var(--navy)] text-white font-bold px-8 py-3.5 rounded-full transition-all duration-300 inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <Users size={18} />
                Join Free Community
              </a>

            </div>

            <button
              type="button"
              onClick={() => setPage("contact")}
              className="mt-6 text-sm text-white/80 hover:text-white font-medium hover:underline cursor-pointer"
            >
              Have more questions? Contact our team
            </button>

          </section>

        </FadeIn>

      </div>
    </div>
  );
}
