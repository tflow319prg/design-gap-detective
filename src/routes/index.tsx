import { createFileRoute } from "@tanstack/react-router";
import { Award } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import lustraImg from "@/assets/lustra-store.jpg.asset.json";
import armImg from "@/assets/robotic-arm.jpg.asset.json";
import shooterImg from "@/assets/space-shooter.jpg.asset.json";
import { SunsetSky } from "@/components/portfolio/SunsetSky";

const TITLE = "Junaid Ashraf — Full stack developer & web designer";
const DESCRIPTION =
  "Portfolio of Junaid Ashraf: MERN full stack projects, WordPress web design, Python games and robotics builds.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const LINKEDIN = "https://www.linkedin.com/in/junaid-ashraf-1478573b2";
const GITHUB = "https://github.com/JCProgrammer-svg";

const NAV = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "work", label: "What I do" },
  { id: "experience", label: "Experience" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
] as const;

const SKILLS = [
  ["Wp", "WordPress"],
  ["<>", "HTML"],
  ["Py", "Python"],
  ["C+", "C++"],
  ["Pg", "Pygame"],
  ["Ro", "Robotics"],
  ["Re", "React"],
  ["No", "Node.js"],
  ["Mo", "MongoDB"],
  ["Ex", "Express"],
] as const;

const btnPrimary =
  "group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-glow";
const btnOutline =
  "inline-flex min-h-12 items-center rounded-full border border-primary px-6 text-base font-medium text-primary transition-colors duration-200 hover:bg-primary hover:text-primary-foreground";
const wrap = "mx-auto w-full max-w-[1232px] px-5 md:px-10";
const meta = "font-mono text-[13px] text-muted-foreground";

function Arrow() {
  return (
    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
      →
    </span>
  );
}

function SectionHeading({ index, children }: { index: string; children: ReactNode }) {
  return (
    <div className="mb-8">
      <div className="font-mono text-[13px] font-medium tracking-[.14em] text-primary">{index}</div>
      <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">{children}</h2>
    </div>
  );
}

function Index() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const update = () => {
      // Sunset progress: 0 at the top, 1 after 380px of scroll.
      const p = Math.max(0, Math.min(1, window.scrollY / 380));
      root.style.setProperty("--p", p.toFixed(3));

      // Highlight the section the reader is in.
      let current: string | null = null;
      for (const item of NAV) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 160) current = item.id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && window.scrollY > 0) current = "contact";
      setActive(current);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={rootRef} id="top" className="pf bg-background text-foreground">
      <header className="relative z-10 border-b border-border bg-background md:sticky md:top-0 md:bg-background/60 md:backdrop-blur-md">
        <div className={`${wrap} flex min-h-20 flex-wrap items-center justify-between gap-x-4 py-3 md:py-0`}>
          <a
            href="#top"
            aria-label="JA, Junaid Ashraf, back to top"
            className="text-[28px] font-bold leading-none text-primary"
          >
            JA
          </a>
          <nav
            aria-label="Main"
            className="order-3 flex w-full gap-6 overflow-x-auto [scrollbar-width:none] md:order-none md:w-auto md:gap-9 md:overflow-visible"
          >
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-active={active === item.id}
                aria-current={active === item.id ? "location" : undefined}
                className="relative flex min-h-11 flex-none items-center whitespace-nowrap text-[15px] text-muted-foreground transition-colors after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100 data-[active=true]:text-foreground data-[active=true]:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            className={`${btnOutline} min-h-11 px-5 text-sm`}
          >
            LinkedIn
          </a>
        </div>
      </header>

      <section className="sky" aria-label="Introduction">
        <SunsetSky />
        <div className={`${wrap} hero`}>
          <div className="max-w-[620px]">
            <div className="in flex items-start gap-3 font-mono text-[13px] font-medium tracking-[.06em] text-primary">
              <span className="pulse-dot mt-1 size-[9px] flex-none rounded-full bg-primary" />
              JUNAID ASHRAF · AVAILABLE FOR OPPORTUNITIES
            </div>
            <h1 className="in d1 my-5 text-[40px] font-bold leading-[1.08] tracking-[-.025em] md:text-6xl">
              Building digital experiences that <span className="text-primary">make an impact.</span>
              <span className="caret" aria-hidden="true" />
            </h1>
            <p className="in d2 mb-8 max-w-[460px] text-lg text-foreground/85">
              MERN full stack developer and WordPress web designer, working with Robotics, C++, HTML
              and Python.
            </p>
            <div className="in d3 flex flex-wrap items-center gap-4">
              <a className={btnPrimary} href="#projects">
                See my projects <Arrow />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center rounded-full border border-foreground/40 px-6 text-base font-medium transition-colors hover:border-primary hover:text-primary"
              >
                Get in touch
              </a>
            </div>
            <div
              className="hint in d4 mt-10 font-mono text-[13px] tracking-[.14em] text-foreground/75"
              aria-hidden="true"
            >
              ↓ SCROLL TO SET THE SUN
            </div>
          </div>
        </div>
      </section>

      <div className="cover">
        <main className={`${wrap} flex flex-col gap-24 pb-20 md:gap-28`}>
          <section id="about" className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
            <div className="surface in d1 flex flex-col gap-5 p-7 md:p-8">
              <SectionHeading index="01 — ABOUT">About me</SectionHeading>
              <p className="-mt-3 text-[17px] leading-[1.7] text-foreground/80">
                Hi, I’m Junaid, a Computer Science undergraduate at Mohammad Ali Jinnah University.
                I’ve been curious about computers since childhood, and I learn by exploring and
                experimenting. I aim to be a generalist who connects ideas across fields, for
                example by bringing mathematical thinking into programming.
              </p>
              <div className="mt-auto pt-2 font-mono text-sm text-primary">
                {"</>"} Always learning. Open to collaborating.
              </div>
            </div>
            <div className="surface in d2 p-7 md:p-8">
              <h3 className="mb-5 text-xl font-semibold">Skills</h3>
              <ul className="grid grid-cols-2 gap-3">
                {SKILLS.map(([mark, name]) => (
                  <li
                    key={name}
                    className="flex items-center gap-2.5 rounded-full bg-chip p-2.5 text-[15px]"
                  >
                    <span
                      aria-hidden="true"
                      className="flex size-7 flex-none items-center justify-center rounded-lg border border-line font-mono text-[11px] font-medium text-primary"
                    >
                      {mark}
                    </span>
                    <span className="min-w-0 truncate">{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="projects" className="reveal">
            <SectionHeading index="02 — PROJECTS">Projects</SectionHeading>
            <div className="flex flex-col gap-6">
              <article className="surface grid overflow-hidden lg:grid-cols-[1.2fr_1fr]">
                <div className="flex items-center bg-background">
                  <img
                    src={shooterImg.url}
                    alt="Space Shooter gameplay: a purple ship and a teal ship firing across a dividing line"
                    width={800}
                    height={464}
                    loading="lazy"
                    className="block aspect-[800/464] h-auto w-full"
                  />
                </div>
                <div className="flex flex-col gap-4 p-7 md:p-8">
                  <h3 className="text-2xl font-semibold">Space Shooter</h3>
                  <p className="text-base text-foreground/80">
                    A two-player space duel on one keyboard, built with Python and Pygame. Each
                    pilot holds one half of the screen and tries to drain the other’s health bar.
                  </p>
                  <ul className="list-disc space-y-1 pl-5 text-[15px] text-muted-foreground">
                    <li>Three firing directions, each with its own 400 ms cooldown</li>
                    <li>Custom hit detection for the polygon ships</li>
                    <li>Health bars and a winner screen</li>
                  </ul>
                  <span className={meta}>P1: WASD + F R C · P2: arrows + J I M</span>
                  <a
                    className={`${btnPrimary} mt-auto self-start`}
                    href={`${GITHUB}/Space-Shooter`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View code on GitHub <Arrow />
                  </a>
                </div>
              </article>

              <article className="surface grid overflow-hidden lg:grid-cols-[1fr_340px]">
                <div className="flex flex-col justify-center gap-4 p-7 md:p-8">
                  <h3 className="text-2xl font-semibold">Robotic arm</h3>
                  <p className="text-base text-foreground/80">
                    A hand-built robotic arm with a rotating base, jointed segments and a gripper,
                    driven by servo motors and wired to a small control board.
                  </p>
                  <span className={meta}>Robotics · Servo motors · Electronics</span>
                </div>
                <img
                  src={armImg.url}
                  alt="The robotic arm on a workbench: a black jointed arm on a round base with a wooden gripper at the top, servo motors and wires visible"
                  width={601}
                  height={730}
                  loading="lazy"
                  className="order-first block aspect-[601/730] h-auto w-full object-cover lg:order-none"
                />
              </article>

              <article className="surface overflow-hidden">
                <img
                  src={lustraImg.url}
                  alt="The LUSTRA store home page running in a browser: a green and white clothing shop with the headline Elevate Your Everyday Style and two models on stools"
                  width={1280}
                  height={560}
                  loading="lazy"
                  className="block aspect-[1280/560] h-auto w-full object-cover"
                />
                <div className="grid gap-x-12 gap-y-4 p-7 md:p-8 lg:grid-cols-[1.2fr_1fr]">
                  <div className="flex flex-col gap-4">
                    <h3 className="text-2xl font-semibold">LUSTRA online store</h3>
                    <p className="text-base text-foreground/80">
                      A full-stack clothing store built with the MERN stack. Shoppers can browse by
                      category, pick a size, save favourites, fill a cart and place an order. It was
                      created as a team project, together with other course members, during the Full
                      Stack Web Development course at Mohammad Ali Jinnah University.
                    </p>
                  </div>
                  <div className="flex flex-col gap-4">
                    <ul className="list-disc space-y-1 pl-5 text-[15px] text-muted-foreground">
                      <li>Sign-up and login with hashed passwords and JWT tokens</li>
                      <li>Shop, categories, product pages, wishlist and cart</li>
                      <li>Checkout with order history and status tracking</li>
                    </ul>
                    <span className={meta}>MongoDB · Express · React · Node.js · Tailwind</span>
                    <a
                      className={`${btnPrimary} self-start`}
                      href={`${GITHUB}/Online-store-using-MERN-stack`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View code on GitHub <Arrow />
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <section id="work" className="reveal">
            <SectionHeading index="03 — SERVICES">What I do</SectionHeading>
            <div className="grid gap-5 md:grid-cols-3">
              <div className="surface flex flex-col overflow-hidden">
                <div className="h-[150px] overflow-hidden bg-card-deep">
                  <svg
                    aria-hidden="true"
                    width="100%"
                    height="150"
                    viewBox="0 0 360 150"
                    preserveAspectRatio="xMidYMid slice"
                    fill="none"
                  >
                    <circle cx="150" cy="230" r="200" className="fill-card" />
                    <path d="M0 100C60 20 190-5 290 150" className="stroke-primary" strokeWidth="3" />
                    <path d="M0 108C60 34 180 12 270 150" className="stroke-foreground/30" />
                  </svg>
                </div>
                <div className="flex flex-col gap-2.5 p-6">
                  <h3 className="text-xl font-semibold">Full stack development</h3>
                  <p className="text-base text-muted-foreground md:min-h-[72px]">
                    Complete web apps with a database, an API and a React interface.
                  </p>
                  <span className={meta}>MongoDB · Express · React · Node.js</span>
                </div>
              </div>
              <div className="surface flex flex-col overflow-hidden">
                <div className="h-[150px] overflow-hidden bg-card-deep">
                  <svg
                    aria-hidden="true"
                    width="100%"
                    height="150"
                    viewBox="0 0 360 150"
                    preserveAspectRatio="xMidYMid slice"
                    fill="none"
                  >
                    <path d="M180 62l80 38-80 38-80-38z" className="fill-chip stroke-line" />
                    <path
                      d="M180 38l70 33-70 33-70-33z"
                      className="fill-primary stroke-primary"
                      fillOpacity=".3"
                    />
                    <path d="M180 14l60 29-60 29-60-29z" className="fill-primary" fillOpacity=".75" />
                  </svg>
                </div>
                <div className="flex flex-col gap-2.5 p-6">
                  <h3 className="text-xl font-semibold">Web design</h3>
                  <p className="text-base text-muted-foreground md:min-h-[72px]">
                    Visually appealing, user-friendly websites built with WordPress.
                  </p>
                  <span className={meta}>WordPress · HTML</span>
                </div>
              </div>
              <div className="surface flex flex-col overflow-hidden">
                <div className="h-[150px] overflow-hidden bg-card-deep">
                  <svg
                    aria-hidden="true"
                    width="100%"
                    height="150"
                    viewBox="0 0 360 150"
                    preserveAspectRatio="xMidYMid slice"
                    fill="none"
                    className="stroke-primary"
                  >
                    <path d="M0 120C90 120 120 40 200 70S300 40 360 10" />
                    <path d="M0 130C90 130 120 60 200 86S300 60 360 32" opacity=".7" />
                    <path d="M0 140C90 140 120 82 200 102S300 82 360 56" opacity=".45" />
                    <path d="M0 100C90 90 140 130 220 110S300 70 360 80" opacity=".3" />
                  </svg>
                </div>
                <div className="flex flex-col gap-2.5 p-6">
                  <h3 className="text-xl font-semibold">Code and robotics</h3>
                  <p className="text-base text-muted-foreground md:min-h-[72px]">
                    C++ and Python programming, Pygame games and robotics.
                  </p>
                  <span className={meta}>C++ · Python · Pygame · Robotics</span>
                </div>
              </div>
            </div>
          </section>

          <section id="experience" className="reveal">
            <SectionHeading index="04 — BACKGROUND">Experience &amp; education</SectionHeading>
            <ol className="surface divide-y divide-border">
              <li className="grid gap-x-8 gap-y-2 p-7 md:grid-cols-[200px_minmax(0,1fr)] md:p-8">
                <div>
                  <div className="font-mono text-sm text-primary">Sep 2025 – Jul 2026</div>
                  <div className="mt-1 font-mono text-[13px] text-muted-foreground">Experience</div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Web Designer, Orovations</h3>
                  <p className="mt-2 max-w-[720px] text-base text-muted-foreground">
                    Designed visually appealing, user-friendly WordPress websites for this
                    London-based company, nearly 500 in total.
                  </p>
                </div>
              </li>
              <li className="grid gap-x-8 gap-y-2 p-7 md:grid-cols-[200px_minmax(0,1fr)] md:p-8">
                <div>
                  <div className="font-mono text-sm text-primary">2024 · Undergraduate</div>
                  <div className="mt-1 font-mono text-[13px] text-muted-foreground">Education</div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Mohammad Ali Jinnah University</h3>
                  <p className="mt-2 text-base text-muted-foreground">
                    Bachelor of Engineering, Computer Science
                  </p>
                  <p className="mt-3 flex items-center gap-3 text-[15px]">
                    <span className="pulse-dot size-2.5 flex-none rounded-full bg-primary" />
                    Currently studying
                  </p>
                </div>
              </li>
            </ol>
          </section>

          <section id="certificates" className="reveal">
            <SectionHeading index="05 — LEARNING">Certificates</SectionHeading>
            <ul className="surface divide-y divide-border">
              <CertificateRow
                title="Full Stack Web Development"
                issuer="Center for Skills & Professional Development, Mohammad Ali Jinnah University · September 2026"
              >
                The LUSTRA online store was created as a team project during this course.{" "}
                <a href="#projects" className="text-primary underline-offset-4 hover:underline">
                  See the project →
                </a>
              </CertificateRow>
              <CertificateRow
                title="Industrial Networking Essentials - HL"
                issuer="NanoTechX, through Cisco Networking Academy"
              >
                Foundations of industrial networking: IT/OT integration, network segmentation,
                Ethernet, IP addressing and industrial protocols, with hands-on practice in Cisco
                Packet Tracer.
              </CertificateRow>
              <CertificateRow
                title="Getting Started with Cisco Packet Tracer"
                issuer="Networking simulation course"
              />
            </ul>
          </section>

          <section
            id="contact"
            className="surface reveal flex flex-wrap items-center justify-between gap-8 p-8 md:p-12"
          >
            <div className="min-w-0 flex-[1_1_320px]">
              <div className="font-mono text-[13px] font-medium tracking-[.14em] text-primary">
                06 — GET IN TOUCH
              </div>
              <h2 className="my-3 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                Let’s build something great <span className="text-primary">together.</span>
              </h2>
              <p className="max-w-[520px] text-base text-muted-foreground">
                Feel free to reach out for collaborations, opportunities or just a friendly chat.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a className={btnPrimary} href={LINKEDIN} target="_blank" rel="noreferrer">
                Message me on LinkedIn <Arrow />
              </a>
              <a className={btnOutline} href={GITHUB} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </section>
        </main>

        <footer className="border-t border-border">
          <div
            className={`${wrap} flex flex-col gap-5 py-7 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between`}
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl font-bold leading-none text-primary">JA</span>© 2026 Junaid
              Ashraf. All rights reserved.
            </div>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1">
              {NAV.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="inline-flex min-h-11 items-center transition-colors hover:text-primary"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#top"
                className="inline-flex min-h-11 items-center text-foreground transition-colors hover:text-primary"
              >
                Back to top ↑
              </a>
            </nav>
          </div>
        </footer>
      </div>
    </div>
  );
}

function CertificateRow({
  title,
  issuer,
  children,
}: {
  title: string;
  issuer: string;
  children?: ReactNode;
}) {
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 p-7 md:p-8">
      <span className="flex size-11 flex-none items-center justify-center rounded-xl border border-line text-primary">
        <Award aria-hidden="true" className="size-5" />
      </span>
      <div className="min-w-0">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-1 text-[15px] text-muted-foreground">{issuer}</p>
        {children ? (
          <p className="mt-3 max-w-[760px] text-[15px] text-foreground/80">{children}</p>
        ) : null}
      </div>
    </li>
  );
}
