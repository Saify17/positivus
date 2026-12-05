import { useState } from "react";
import { LogoMark, HeroArt, CtaArt, ContactArt, ServiceIcon } from "./illustrations.jsx";

/* ------------------------------------------------------------------ */
/* Data — copy from the Positivus Figma design (Olga Averchenko)      */
/* ------------------------------------------------------------------ */

const NAV = [
  { label: "About us", href: "#team" },
  { label: "Services", href: "#services" },
  { label: "Use Cases", href: "#cases" },
  { label: "Pricing", href: "#contact" },
  { label: "Blog", href: "#testimonials" },
];

const LOGOS = [
  { name: "amazon", cls: "font-bold lowercase tracking-tight" },
  { name: "dribbble", cls: "font-bold lowercase" },
  { name: "HubSpot", cls: "font-bold" },
  { name: "Notion", cls: "font-bold font-serif" },
  { name: "NETFLIX", cls: "font-bold tracking-[0.18em]" },
  { name: "zoom", cls: "font-bold lowercase" },
];

const SERVICES = [
  { title: ["Search engine", "optimization"], icon: "seo", bg: "bg-mist", hl: "hl", linkDark: false },
  { title: ["Pay-per-click", "advertising"], icon: "ppc", bg: "bg-lime", hl: "hl-white", linkDark: false },
  { title: ["Social Media", "Marketing"], icon: "social", bg: "bg-ink", hl: "hl-white", linkDark: true },
  { title: ["Email", "Marketing"], icon: "email", bg: "bg-mist", hl: "hl", linkDark: false },
  { title: ["Content", "Creation"], icon: "content", bg: "bg-lime", hl: "hl-white", linkDark: false },
  { title: ["Analytics and", "Tracking"], icon: "analytics", bg: "bg-ink", hl: "hl-white", linkDark: true },
];

const CASES = [
  "For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.",
  "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.",
  "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.",
];

const STEPS = [
  {
    name: "Consultation",
    text: "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
  },
  {
    name: "Research and Strategy Development",
    text: "Based on the information gathered during the consultation, we will develop a comprehensive digital marketing strategy that outlines the tactics and channels we will use to achieve your goals.",
  },
  {
    name: "Implementation",
    text: "Once the strategy is developed, we will begin implementing the various tactics and channels outlined in the plan. This may include creating and managing social media accounts, running paid advertising campaigns, optimizing your website for search engines, and creating content.",
  },
  {
    name: "Monitoring and Optimization",
    text: "We will continuously monitor the performance of our digital marketing efforts and make adjustments as needed to ensure that we are achieving the best possible results.",
  },
  {
    name: "Reporting and Communication",
    text: "We will provide regular reports on the performance of our digital marketing efforts, including key metrics such as website traffic, conversions, and ROI. We will also analyze the data to identify areas for improvement and make recommendations for future strategies.",
  },
  {
    name: "Continual Improvement",
    text: "We will provide ongoing support and maintenance to ensure that your digital marketing efforts continue to perform well over time. This may include updating your website, creating new content, and adjusting your strategy as needed to stay ahead of the competition.",
  },
];

const TEAM = [
  { name: "John Smith", role: "CEO and Founder", initials: "JS", about: "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy" },
  { name: "Jane Doe", role: "Director of Operations", initials: "JD", about: "7+ years of experience in project management and team leadership. Strong organizational and communication skills" },
  { name: "Michael Brown", role: "Senior SEO Specialist", initials: "MB", about: "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization" },
  { name: "Emily Johnson", role: "PPC Manager", initials: "EJ", about: "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis" },
  { name: "Brian Williams", role: "Social Media Specialist", initials: "BW", about: "4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement" },
  { name: "Sarah Kim", role: "Content Creator", initials: "SK", about: "2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries" },
];

const TESTIMONIALS = [
  {
    quote:
      "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
    name: "John Smith",
    role: "Marketing Director at XYZ Corp",
  },
  {
    quote:
      "Positivus helped us climb to the first page of Google for our most important keywords, and our organic traffic has more than doubled. Their team is knowledgeable, responsive, and always willing to go the extra mile to make sure we succeed.",
    name: "Sarah Johnson",
    role: "CEO at BrightTech",
  },
  {
    quote:
      "Our social media following grew by 25% in three months, and online sales followed. Working with Positivus feels like having an in-house team — they care about our results as much as we do.",
    name: "Michael Lee",
    role: "Founder at GreenLeaf Retail",
  },
];

/* ------------------------------------------------------------------ */
/* Small shared bits                                                  */
/* ------------------------------------------------------------------ */

function SectionHeading({ title, children }) {
  return (
    <div className="mb-10 flex flex-col items-center gap-5 text-center lg:mb-20 lg:flex-row lg:items-center lg:gap-10 lg:text-left">
      <h2 className="shrink-0 text-4xl leading-[1.25] lg:text-[40px]">
        <span className="hl">{title}</span>
      </h2>
      <p className="max-w-[580px] text-base lg:text-lg">{children}</p>
    </div>
  );
}

function ArrowDisc({ light = false }) {
  return (
    <span
      className={`grid h-[33px] w-[33px] shrink-0 place-items-center rounded-full text-[23px] leading-none lg:h-[41px] lg:w-[41px] lg:text-[29px] ${
        light ? "bg-white text-ink" : "bg-ink text-lime"
      }`}
      aria-hidden="true"
    >
      ↗
    </span>
  );
}

function LearnMore({ light = false }) {
  return (
    <a href="#contact" className={`flex items-center gap-2 text-[15px] lg:gap-[15px] lg:text-xl ${light ? "text-white" : "text-black"}`}>
      <ArrowDisc light={light} />
      Learn more
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openStep, setOpenStep] = useState(0);
  const [tIndex, setTIndex] = useState(0);
  const [sent, setSent] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const t = TESTIMONIALS[tIndex];
  const tPrev = TESTIMONIALS[(tIndex + TESTIMONIALS.length - 1) % TESTIMONIALS.length];
  const tNext = TESTIMONIALS[(tIndex + 1) % TESTIMONIALS.length];

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="mx-auto w-[min(1240px,calc(100%-40px))] lg:w-[min(1240px,calc(100%-64px))]">
        {/* ---------- Header ---------- */}
        <header className="flex items-center justify-between gap-7 py-6 lg:pb-[70px] lg:pt-[60px]">
          <a href="#" className="flex shrink-0 items-center gap-2.5" aria-label="Positivus home">
            <LogoMark className="h-8 w-8 lg:h-9 lg:w-9" />
            <span className="text-[28px] font-medium leading-none lg:text-[32px]">Positivus</span>
          </a>
          <nav className="hidden items-center gap-10 text-xl lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} className="whitespace-nowrap hover:underline hover:underline-offset-[5px]">
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-[14px] border border-ink px-[33px] py-[18px] transition hover:bg-ink hover:text-white"
            >
              Request a quote
            </a>
          </nav>
          <button
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-lg border border-ink lg:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className="block h-[2px] w-6 bg-ink" />
            <span className="block h-[2px] w-6 bg-ink" />
            <span className="block h-[2px] w-6 bg-ink" />
          </button>
        </header>
        {menuOpen && (
          <nav className="mb-6 flex flex-col gap-4 rounded-[20px] border border-ink bg-mist p-6 text-lg lg:hidden" aria-label="Mobile">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} onClick={() => setMenuOpen(false)}>
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="rounded-[14px] border border-ink px-5 py-3 text-center"
            >
              Request a quote
            </a>
          </nav>
        )}

        {/* ---------- Hero ---------- */}
        <section className="grid gap-4 [grid-template-areas:'title'_'art'_'text'_'cta'] lg:min-h-[515px] lg:grid-cols-[1fr_600px] lg:items-center lg:gap-x-[65px] lg:gap-y-0 lg:[grid-template-areas:'title_art'_'text_art'_'cta_art']">
          <h1 className="max-w-[555px] text-[43px] font-medium leading-[1.2] tracking-[-1px] [grid-area:title] lg:text-[60px] lg:tracking-[-1.8px]">
            Navigating the digital landscape for success
          </h1>
          <div className="mx-auto w-full max-w-[500px] [grid-area:art] lg:mx-0 lg:max-w-none">
            <HeroArt className="h-auto w-full" />
          </div>
          <p className="my-4 max-w-[498px] text-lg [grid-area:text] lg:my-0 lg:mb-[34px] lg:mt-[34px] lg:text-xl">
            Our digital marketing agency helps businesses grow and succeed online through a range of
            services including SEO, PPC, social media marketing, and content creation.
          </p>
          <div className="[grid-area:cta]">
            <a
              href="#contact"
              className="inline-flex min-h-[68px] w-full items-center justify-center rounded-[14px] bg-ink px-[35px] py-[17px] text-center text-xl text-white transition hover:-translate-y-0.5 hover:bg-[#353743] lg:w-auto lg:min-w-[264px]"
            >
              Book a consultation
            </a>
          </div>
        </section>

        {/* ---------- Client logos ---------- */}
        <div className="mt-11 flex flex-wrap items-center justify-center gap-x-[30px] gap-y-4 grayscale lg:mt-[54px] lg:flex-nowrap lg:justify-between lg:gap-10">
          {LOGOS.map((l) => (
            <span key={l.name} className={`text-[22px] text-black/60 lg:text-[26px] ${l.cls}`}>
              {l.name}
            </span>
          ))}
        </div>

        {/* ---------- Services ---------- */}
        <section id="services" className="pt-[85px] lg:pt-[140px]">
          <SectionHeading title="Services">
            At our digital marketing agency, we offer a range of services to help businesses grow and
            succeed online. These services include:
          </SectionHeading>
          <div className="grid gap-[30px] lg:grid-cols-2 lg:gap-10">
            {SERVICES.map((s) => (
              <article
                key={s.title.join(" ")}
                className={`flex min-h-[265px] items-center justify-between gap-6 rounded-[45px] border border-ink p-7 shadow-[0_5px_0_#191A23] lg:min-h-[310px] lg:gap-[25px] lg:p-12 ${s.bg}`}
              >
                <div className="flex min-w-0 flex-col justify-between self-stretch">
                  <h3 className="text-[22px] leading-[1.25] lg:text-[30px]">
                    {s.title.map((line) => (
                      <span key={line} className={`block w-fit ${s.hl}`}>
                        {line}
                      </span>
                    ))}
                  </h3>
                  <LearnMore light={s.linkDark} />
                </div>
                <ServiceIcon kind={s.icon} light={s.linkDark} className="h-[125px] w-[43%] shrink-0 lg:h-[170px] lg:w-[210px]" />
              </article>
            ))}
          </div>

          {/* CTA panel */}
          <div className="relative mt-[70px] flex items-center justify-between overflow-visible rounded-[45px] bg-mist p-9 lg:mt-[100px] lg:min-h-[347px] lg:p-[55px_60px]">
            <div className="relative z-[1] max-w-[500px]">
              <h3 className="text-[30px]">Let&rsquo;s make things happen</h3>
              <p className="my-6 max-w-[500px] text-lg lg:my-6">
                Contact us today to learn more about how our digital marketing services can help your
                business grow and succeed online.
              </p>
              <a
                href="#contact"
                className="inline-flex min-h-[68px] items-center justify-center rounded-[14px] bg-ink px-[35px] py-[17px] text-xl text-white transition hover:-translate-y-0.5 hover:bg-[#353743]"
              >
                Get your free proposal
              </a>
            </div>
            <CtaArt className="absolute right-[75px] top-1/2 hidden w-[460px] -translate-y-1/2 lg:block" />
          </div>
        </section>

        {/* ---------- Case Studies ---------- */}
        <section id="cases" className="pt-[85px] lg:pt-[140px]">
          <SectionHeading title="Case Studies">
            Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies
          </SectionHeading>
          <div className="grid gap-0 rounded-[45px] bg-ink p-10 text-white lg:grid-cols-3 lg:p-[70px_60px]">
            {CASES.map((c, i) => (
              <div
                key={i}
                className={`py-[30px] first:pt-0 last:pb-0 lg:border-r lg:border-white lg:px-[53px] lg:py-0 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0 ${
                  i < CASES.length - 1 ? "border-b border-white lg:border-b-0" : ""
                }`}
              >
                <p className="text-lg leading-[1.3]">{c}</p>
                <a href="#contact" className="mt-[25px] inline-flex items-center gap-[15px] text-xl text-lime hover:underline">
                  Learn more <span className="font-sans text-[29px] leading-none" aria-hidden="true">↗</span>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Working Process ---------- */}
        <section id="process" className="pt-[85px] lg:pt-[140px]">
          <SectionHeading title="Our Working Process">
            Step-by-Step Guide to Achieving Your Business Goals
          </SectionHeading>
          <div className="grid gap-[30px]">
            {STEPS.map((s, i) => {
              const open = openStep === i;
              return (
                <div
                  key={s.name}
                  className={`rounded-[35px] border border-ink p-7 shadow-[0_5px_0_#191A23] lg:rounded-[45px] lg:px-[60px] lg:py-[38px] ${
                    open ? "bg-lime" : "bg-mist"
                  }`}
                >
                  <button
                    className="flex w-full cursor-pointer items-center gap-3 text-left lg:gap-[25px]"
                    onClick={() => setOpenStep(open ? -1 : i)}
                    aria-expanded={open}
                  >
                    <span className="text-[31px] font-medium leading-none lg:text-[60px]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-lg font-medium leading-[1.3] lg:text-[30px]">{s.name}</span>
                    <span className="relative h-[42px] w-[42px] shrink-0 rounded-full border border-ink bg-mist lg:h-[58px] lg:w-[58px]" aria-hidden="true">
                      <span className="absolute left-1/2 top-1/2 h-[5px] w-[18px] -translate-x-1/2 -translate-y-1/2 bg-ink" />
                      {!open && (
                        <span className="absolute left-1/2 top-1/2 h-[18px] w-[5px] -translate-x-1/2 -translate-y-1/2 bg-ink" />
                      )}
                    </span>
                  </button>
                  {open && (
                    <p className="mt-[30px] border-t border-ink pt-[30px] text-lg leading-[1.35]">{s.text}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ---------- Team ---------- */}
        <section id="team" className="pt-[85px] lg:pt-[140px]">
          <SectionHeading title="Team">
            Meet the skilled and experienced team behind our successful digital marketing strategies
          </SectionHeading>
          <div className="grid gap-[30px] md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {TEAM.map((m) => (
              <article
                key={m.name}
                className="min-h-[290px] rounded-[45px] border border-ink bg-white p-7 shadow-[0_5px_0_#191A23] lg:min-h-[330px] lg:p-[40px_35px]"
              >
                <div className="relative flex min-h-[125px] items-end gap-[15px] border-b border-black pb-7">
                  <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-lime text-2xl font-medium text-ink ring-1 ring-ink lg:h-[102px] lg:w-[102px] lg:basis-[102px] lg:text-[28px]">
                    {m.initials}
                  </span>
                  <div className="max-w-[175px] pb-0">
                    <h3 className="text-xl font-medium leading-[1.2]">{m.name}</h3>
                    <p className="mt-0.5 text-[17px] leading-[1.25]">{m.role}</p>
                  </div>
                  <span
                    className="absolute right-0 top-0 grid h-[34px] w-[34px] place-items-center rounded-full bg-ink text-[13px] font-bold text-lime"
                    aria-label="LinkedIn profile"
                  >
                    in
                  </span>
                </div>
                <p className="mt-[27px] text-lg leading-[1.3]">{m.about}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 flex justify-end">
            <a
              href="#contact"
              className="inline-flex min-h-[68px] w-full items-center justify-center rounded-[14px] bg-ink px-[35px] py-[17px] text-xl text-white transition hover:-translate-y-0.5 hover:bg-[#353743] lg:w-auto lg:min-w-[269px]"
            >
              See all team
            </a>
          </div>
        </section>

        {/* ---------- Testimonials ---------- */}
        <section id="testimonials" className="pt-[85px] lg:pt-[140px]">
          <SectionHeading title="Testimonials">
            Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital
            Marketing Services
          </SectionHeading>
          <div className="overflow-hidden rounded-[45px] bg-ink py-[50px] text-white lg:pb-[65px] lg:pt-[84px]">
            <div className="grid items-start justify-center gap-[50px] px-7 lg:grid-cols-[0.6fr_minmax(520px,606px)_0.6fr] lg:px-0">
              <blockquote className="hidden max-h-[266px] overflow-hidden rounded-[45px] border border-lime p-[46px_50px] text-lg leading-[1.35] opacity-60 lg:block">
                <p>&ldquo;{tPrev.quote}&rdquo;</p>
                <footer className="pt-[33px] text-lg leading-[1.3]">
                  <strong className="block text-xl font-medium text-lime">{tPrev.name}</strong>
                  {tPrev.role}
                </footer>
              </blockquote>
              <blockquote className="relative rounded-[45px] border border-lime p-7 lg:min-h-[266px] lg:p-[46px_50px]">
                <p className="text-lg leading-[1.35]">&ldquo;{t.quote}&rdquo;</p>
                <footer className="pt-[33px] pl-0 text-lg leading-[1.3] lg:pl-[25px]">
                  <strong className="block text-xl font-medium text-lime">{t.name}</strong>
                  {t.role}
                </footer>
                <span className="absolute -bottom-[14px] left-[63px] hidden h-[27px] w-[27px] rotate-45 border-b border-r border-lime bg-ink lg:block" aria-hidden="true" />
              </blockquote>
              <blockquote className="hidden max-h-[266px] overflow-hidden rounded-[45px] border border-lime p-[46px_50px] text-lg leading-[1.35] opacity-60 lg:block">
                <p>&ldquo;{tNext.quote}&rdquo;</p>
                <footer className="pt-[33px] text-lg leading-[1.3]">
                  <strong className="block text-xl font-medium text-lime">{tNext.name}</strong>
                  {tNext.role}
                </footer>
              </blockquote>
            </div>
            <div className="mx-auto mt-[60px] flex w-[min(560px,calc(100%-100px))] items-center justify-between lg:mt-[115px]">
              <button
                onClick={() => setTIndex((tIndex + TESTIMONIALS.length - 1) % TESTIMONIALS.length)}
                className="text-[32px] leading-none text-white/50 hover:text-white"
                aria-label="Previous testimonial"
              >
                ←
              </button>
              <span className="text-[27px] tracking-[14px] text-lime" aria-label={`Testimonial ${tIndex + 1} of ${TESTIMONIALS.length}`}>
                {TESTIMONIALS.map((_, i) => (
                  <span key={i} className={i === tIndex ? "text-lime" : "text-white"}>
                    ★
                  </span>
                ))}
              </span>
              <button
                onClick={() => setTIndex((tIndex + 1) % TESTIMONIALS.length)}
                className="text-[32px] leading-none text-white hover:text-lime"
                aria-label="Next testimonial"
              >
                →
              </button>
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="pt-[85px] lg:pt-[140px]">
          <SectionHeading title="Contact Us">
            Connect with Us: Let&rsquo;s Discuss Your Digital Marketing Needs
          </SectionHeading>
          <div className="relative overflow-hidden rounded-[45px] bg-mist p-7 lg:min-h-[773px] lg:p-[60px_100px]">
            {sent ? (
              <div className="relative z-[2] flex min-h-[300px] w-full max-w-[556px] flex-col items-start justify-center">
                <h3 className="text-[30px]">Thank you!</h3>
                <p className="mt-4 text-lg">
                  Your message has been sent. Our team will get back to you within one business day.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-8 inline-flex min-h-[68px] items-center justify-center rounded-[14px] bg-ink px-[35px] py-[17px] text-xl text-white"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                className="relative z-[2] flex w-full max-w-[556px] flex-col"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <fieldset className="mb-10 flex gap-5 border-0 p-0 lg:gap-[35px]">
                  <label className="flex cursor-pointer items-center gap-[13px] text-lg">
                    <input type="radio" name="reason" defaultChecked className="h-7 w-7 appearance-none rounded-full border border-ink bg-white accent-[#B9FF66] checked:bg-[radial-gradient(circle,#B9FF66_0_8px,#fff_9px)]" />
                    Say Hi
                  </label>
                  <label className="flex cursor-pointer items-center gap-[13px] text-lg">
                    <input type="radio" name="reason" className="h-7 w-7 appearance-none rounded-full border border-ink bg-white accent-[#B9FF66] checked:bg-[radial-gradient(circle,#B9FF66_0_8px,#fff_9px)]" />
                    Get a Quote
                  </label>
                </fieldset>
                <label htmlFor="c-name" className="mb-[5px] text-base">
                  Name
                </label>
                <input id="c-name" required placeholder="Name" className="mb-[25px] h-[59px] w-full rounded-[14px] border border-ink bg-white px-[30px] py-[18px] text-lg outline-offset-[3px]" />
                <label htmlFor="c-email" className="mb-[5px] text-base">
                  Email*
                </label>
                <input id="c-email" type="email" required placeholder="Email" className="mb-[25px] h-[59px] w-full rounded-[14px] border border-ink bg-white px-[30px] py-[18px] text-lg outline-offset-[3px]" />
                <label htmlFor="c-msg" className="mb-[5px] text-base">
                  Message*
                </label>
                <textarea id="c-msg" required placeholder="Message" className="mb-10 h-[190px] w-full resize-y rounded-[14px] border border-ink bg-white px-[30px] py-[18px] text-lg outline-offset-[3px]" />
                <button type="submit" className="inline-flex min-h-[68px] w-full items-center justify-center rounded-[14px] bg-ink px-[35px] py-[17px] text-xl text-white transition hover:-translate-y-0.5 hover:bg-[#353743]">
                  Send Message
                </button>
              </form>
            )}
            <ContactArt className="absolute -right-[100px] top-1/2 hidden h-[650px] w-[500px] -translate-y-1/2 lg:block" />
          </div>
        </section>
      </div>

      {/* ---------- Footer ---------- */}
      <footer className="mt-20 bg-ink text-white lg:mt-[140px]">
        <div className="mx-auto w-[min(1240px,calc(100%-40px))] rounded-t-[35px] px-0 py-[45px] lg:w-[min(1240px,calc(100%-64px))] lg:rounded-t-[45px] lg:px-[60px] lg:pb-[50px] lg:pt-[55px]">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <a href="#" className="flex items-center gap-2.5" aria-label="Positivus home">
              <LogoMark className="h-8 w-8 text-white" />
              <span className="text-[28px] font-medium leading-none">Positivus</span>
            </a>
            <nav className="flex flex-wrap justify-center gap-5 text-lg lg:gap-10" aria-label="Footer">
              {NAV.map((n) => (
                <a key={n.label} href={n.href} className="underline underline-offset-[3px] hover:text-lime">
                  {n.label}
                </a>
              ))}
            </nav>
            <div className="flex gap-5">
              {["in", "f", "x"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={`Social link ${s}`}
                  className="grid h-[30px] w-[30px] place-items-center rounded-full bg-white text-[13px] font-bold text-ink hover:bg-lime"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-[65px] flex flex-col items-stretch gap-[30px] lg:flex-row lg:items-center lg:justify-between lg:gap-[70px]">
            <address className="text-center not-italic leading-[1.35] lg:text-left">
              <h3 className="mb-7 text-xl">
                <span className="rounded-[6px] bg-lime px-[7px] py-0 text-black">Contact us:</span>
              </h3>
              <p>Email: <a href="mailto:info@positivus.com" className="hover:underline">info@positivus.com</a></p>
              <p className="mt-5">Phone: <a href="tel:5555678901" className="hover:underline">555-567-8901</a></p>
              <p className="mt-5 max-w-[335px] mx-auto lg:mx-0">Address: 1234 Main St<br />Moonstone City, Stardust State 12345</p>
            </address>
            <form
              className="flex w-full flex-col gap-5 rounded-[14px] bg-ink-soft p-[30px_20px] lg:w-auto lg:min-w-[635px] lg:flex-row lg:items-center lg:gap-5 lg:p-[58px_40px]"
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
            >
              {subscribed ? (
                <p className="text-lg text-lime">Thank you for subscribing!</p>
              ) : (
                <>
                  <label htmlFor="sub-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="sub-email"
                    type="email"
                    required
                    placeholder="Email"
                    className="w-full min-w-0 flex-1 rounded-[14px] border border-white bg-transparent px-[25px] py-5 text-lg text-white placeholder:text-white"
                  />
                  <button type="submit" className="whitespace-nowrap rounded-[14px] bg-lime px-[26px] py-5 text-xl text-black transition hover:bg-lime-soft">
                    Subscribe to news
                  </button>
                </>
              )}
            </form>
          </div>

          <div className="mt-[50px] flex flex-col gap-[15px] border-t border-white pt-[50px] text-center text-lg lg:flex-row lg:gap-10 lg:text-left">
            <span>© 2023 Positivus. All Rights Reserved.</span>
            <a href="#" className="underline underline-offset-[3px]">
              Privacy Policy
            </a>
          </div>
          <p className="mt-6 text-center text-sm text-white/50 lg:text-left">
            Design: Positivus by Olga Averchenko (CC BY 4.0), rebuilt in React as a portfolio demo.
          </p>
        </div>
      </footer>
    </div>
  );
}
