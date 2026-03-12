import { useState, type ComponentType } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Database,
  Code2,
  Wrench,
  ExternalLink,
  TestTube2,
  Brain,
  MonitorSmartphone,
} from "lucide-react";

type LinkItem = {
  label: string;
  value: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
};

type ActionItem = {
  label: string;
  value: string;
  action: () => void;
  icon: ComponentType<{ className?: string }>;
};

const techGroups = [
  {
    title: "Languages",
    icon: Code2,
    items: ["Java", "Python", "JavaScript", "PHP", "C++", "C", "SQL", "PL/SQL"],
  },
  {
    title: "Web & Mobile",
    icon: MonitorSmartphone,
    items: ["HTML", "CSS", "Flutter", "MVC"],
  },
  {
    title: "Testing & QA",
    icon: TestTube2,
    items: ["JUnit", "Mockito", "Cucumber", "Selenium", "QA", "CI/CD"],
  },
  {
    title: "Data & Tools",
    icon: Database,
    items: ["PostgreSQL", "Oracle", "MongoDB", "Git", "Docker", "Azure", "Jira"],
  },
];

const featuredProjects = [
  {
    title: "Building Management Application",
    subtitle: "Full-Stack Developer · Team of 3 · 4 months",
    description:
      "Academic full-stack application for managing areas and doors in a building environment. I developed most of the Java backend logic, implemented frontend-backend API communication, and contributed significantly to the Flutter frontend.",
    icon: Building2,
    chips: ["Java", "Flutter", "API Integration", "Full-Stack"],
    links: [
      { label: "Backend", href: "https://github.com/NIU1709497/DS_building_operator_backend" },
      { label: "Frontend", href: "https://github.com/NIU1709497/DS_building_operator_frontend" },
      { label: "Prototype", href: "https://www.figma.com/proto/WqeR0aBfvHKhRv1Nq9s41E/DS_practica" },
    ],
  },
  {
    title: "Online Rummikub Game",
    subtitle: "Backend Developer · Team of 2 · 3 months",
    description:
      "Online game project focused on Java backend logic and software reliability. I implemented the core game logic and built an automated test suite with 91 test cases using JUnit and Mockito.",
    icon: TestTube2,
    chips: ["Java", "Backend", "JUnit", "Mockito"],
    links: [{ label: "Repository", href: "https://github.com/aliciaaaaa15/TQS_rummi" }],
  },
  {
    title: "Image Recognition Project",
    subtitle: "Python · Computer Vision",
    description:
      "Python-based project focused on clothing recognition from images. The system identifies garment type, detects the main color, and returns similar clothing items using image-analysis logic.",
    icon: Brain,
    chips: ["Python", "Computer Vision", "Image Processing"],
    links: [{ label: "Repository", href: "https://github.com/aliciaaaaa15/IA_image_recognition" }],
  },
  {
    title: "Online Shop Web Application",
    subtitle: "Full-Stack Developer · Team of 2 · 4 months",
    description:
      "Dynamic web application following MVC architecture, with backend development in PHP, frontend implementation with HTML/CSS/JavaScript, and PostgreSQL database persistence.",
    icon: MonitorSmartphone,
    chips: ["PHP", "JavaScript", "MVC", "PostgreSQL"],
    links: [{ label: "Repository", href: "https://github.com/aliciaaaaa15/TDIW_web_online_shop" }],
  },
];

const otherProjects = [
  {
    title: "Map Navigation Project",
    description: "C++ project inspired by map navigation systems, focused on routing logic and problem solving.",
    href: "https://github.com/NIU1709497/LP_map_navigation",
  },
  {
    title: "E-commerce Testing Automation",
    description: "19 automated end-to-end scenarios using Cucumber and Selenium for an e-commerce platform.",
    href: "https://github.com/NIU1709497/TQS_automated_testing",
  },
];

const currentFocus = [
  "Currently learning Docker, Azure, Jira, and Big Data concepts.",
  "Working on a team project with AI integration for shared-fridge management.",
  "Responsible for testing, QA, and CI-related tasks in that project.",
  "Open to Software Engineering internships for the 2026–2027 academic year.",
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: "easeOut" as const },
};

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-teal-600">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">{title}</h2>
      {description ? <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">{description}</p> : null}
    </div>
  );
}

function GradientBlob({ className }: { className: string }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl ${className}`}
      animate={{
        x: [0, 18, -8, 0],
        y: [0, -12, 10, 0],
        scale: [1, 1.04, 0.98, 1],
      }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function copyTextFallback(text: string) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  textArea.style.pointerEvents = "none";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  document.body.removeChild(textArea);
  return copied;
}

export default function AliciaPortfolio() {
  const [emailStatus, setEmailStatus] = useState<"idle" | "success" | "error">("idle");

  const handleCopyEmail = async () => {
    const email = "aliciamedinasillero@gmail.com";

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        setEmailStatus("success");
      } else {
        const copied = copyTextFallback(email);
        setEmailStatus(copied ? "success" : "error");
      }
    } catch {
      const copied = copyTextFallback(email);
      setEmailStatus(copied ? "success" : "error");
    }

    window.setTimeout(() => setEmailStatus("idle"), 2200);
  };

  const contactItems: (LinkItem | ActionItem)[] = [
    {
      icon: Mail,
      label: "Email",
      value: "aliciamedinasillero@gmail.com",
      action: handleCopyEmail,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/alicia-medina-sillero",
      href: "https://linkedin.com/in/alicia-medina-sillero",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/aliciaaaaa15",
      href: "https://github.com/aliciaaaaa15",
    },
    {
      icon: Wrench,
      label: "Academic GitHub",
      value: "github.com/NIU1709497",
      href: "https://github.com/NIU1709497",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#f9fffe_0%,#fff8fb_32%,#ffffff_58%,#f7fbff_100%)] text-slate-800">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: emailStatus === "idle" ? 0 : 1, y: emailStatus === "idle" ? -10 : 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="pointer-events-none fixed left-1/2 top-5 z-50 -translate-x-1/2"
      >
        <div
          className={`rounded-full bg-white/95 px-4 py-2.5 text-sm font-medium shadow-lg backdrop-blur ${
            emailStatus === "success"
              ? "border border-rose-200 text-slate-700"
              : "border border-amber-200 text-amber-700"
          }`}
        >
          {emailStatus === "success" ? "Email copied to clipboard ✨" : "Could not copy automatically — copy it manually"}
        </div>
      </motion.div>

      <GradientBlob className="-left-24 top-[34rem] h-72 w-72 bg-teal-200/30" />
      <GradientBlob className="right-[-4rem] top-[58rem] h-80 w-80 bg-rose-200/38" />
      <GradientBlob className="left-[12%] top-[96rem] h-64 w-64 bg-rose-100/34" />
      <GradientBlob className="right-[10%] top-[122rem] h-72 w-72 bg-teal-100/24" />
      <GradientBlob className="left-[-3rem] bottom-[22rem] h-72 w-72 bg-rose-200/36" />
      <GradientBlob className="right-[-2rem] bottom-[8rem] h-80 w-80 bg-rose-100/34" />
      <GradientBlob className="left-[8%] top-[70rem] h-56 w-56 bg-rose-200/28" />
      <GradientBlob className="right-[18%] top-[86rem] h-60 w-60 bg-rose-100/26" />
      <GradientBlob className="left-[20%] bottom-[34rem] h-64 w-64 bg-rose-200/28" />

      <div className="relative z-10 overflow-hidden">
        <GradientBlob className="-left-16 top-8 h-64 w-64 bg-teal-200/52" />
        <GradientBlob className="right-0 top-12 h-72 w-72 bg-rose-200/62" />
        <GradientBlob className="left-1/3 top-36 h-52 w-52 bg-amber-100/54" />
        <GradientBlob className="left-[44%] top-16 h-44 w-44 bg-rose-100/40" />

        <section className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-16 pt-8 md:px-10 md:pb-20 md:pt-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-14">
          <motion.div {...fadeUp}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur">
              <Sparkles className="h-4 w-4 text-teal-600" />
              Open to Software Engineering Internships 2026–2027
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight text-slate-900 md:text-6xl lg:text-7xl">
              Alicia <span className="bg-[linear-gradient(135deg,#0f766e_0%,#ec4899_85%)] bg-clip-text text-transparent">Medina</span> Sillero
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
              Computer Engineering student focused on <span className="font-semibold text-slate-900">backend development</span>,
              <span className="font-semibold text-slate-900"> software engineering</span>, and thoughtful digital products — with a
              strong interest in building reliable, well-structured solutions.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {["Backend Development", "Software Engineering", "Full-Stack Projects", "Java", "Python"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-teal-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-300/60 transition hover:-translate-y-0.5 hover:bg-teal-700"
              >
                View projects <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/CV_AliciaMedinaSillero.pdf"
                download
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-700"
              >
                Download CV <Download className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-4 py-2.5 shadow-sm transition hover:border-teal-300 hover:text-teal-700"
              >
                <Mail className="h-4 w-4" />
                Copy email
              </button>
              <a
                href="https://github.com/aliciaaaaa15"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-4 py-2.5 shadow-sm transition hover:border-teal-300 hover:text-teal-700"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/alicia-medina-sillero"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-4 py-2.5 shadow-sm transition hover:border-rose-300 hover:text-rose-600"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-100 bg-amber-50/80 px-4 py-2.5 shadow-sm">
                <MapPin className="h-4 w-4 text-amber-500" />
                Barcelona, Spain
              </span>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/75 p-4 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.12),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.14),transparent_35%)]" />
              <div className="relative rounded-[1.5rem] bg-[linear-gradient(145deg,#d8f8f4_0%,#fef5fa_38%,#fff9e8_100%)] p-5 md:p-7">
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-teal-700">Profile Snapshot</p>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">
                      A quick visual summary of what I’m learning, building, and looking for right now.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-rose-100">
                    <GraduationCap className="h-6 w-6 text-rose-500" />
                  </div>
                </div>

                <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
                  <div className="space-y-4">
                    <div className="relative mx-auto aspect-[0.88] w-full max-w-[320px] overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.1)]">
                      <img
                        src="/profile-photo.jpg"
                        alt="Alicia Medina Sillero"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="rounded-[1.5rem] border border-white/80 bg-white/85 p-4 shadow-sm">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-500">Right now</p>
                      <p className="mt-2 text-sm leading-6 text-slate-700">
                        Focused on learning, building stronger engineering habits, and preparing for internship opportunities.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-[1.5rem] border border-white/80 bg-white/88 p-4 shadow-sm">
                      <p className="text-sm font-semibold text-slate-900">Currently learning</p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">Docker, Azure, Jira, and Big Data concepts.</p>
                    </div>
                    <div className="rounded-[1.5rem] border border-white/80 bg-white/88 p-4 shadow-sm">
                      <p className="text-sm font-semibold text-slate-900">Current academic project</p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        AI-integrated app for shared-fridge management, focused on testing, QA, and CI tasks.
                      </p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <a
                        href="https://github.com/aliciaaaaa15"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-teal-300 hover:text-teal-700"
                      >
                        <Github className="h-4 w-4" /> GitHub
                      </a>
                      <a
                        href="https://linkedin.com/in/alicia-medina-sillero"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-rose-300 hover:text-rose-600"
                      >
                        <Linkedin className="h-4 w-4" /> LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </div>

      <main className="relative z-10">
        <section className="mx-auto max-w-7xl px-6 py-16 md:px-10" id="about">
          <motion.div {...fadeUp}>
            <SectionTitle
              eyebrow="About"
              title="A curious builder with a backend mindset"
              description="I enjoy understanding how systems work internally, exploring new technologies, and approaching learning as an ongoing challenge. My projects combine backend logic, software quality, full-stack development, and problem solving."
            />
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div
              {...fadeUp}
              className="flex min-h-[260px] items-center rounded-[2rem] border border-slate-200/80 bg-[linear-gradient(135deg,rgba(255,255,255,0.94),rgba(255,247,250,0.92),rgba(255,251,235,0.9))] p-7 shadow-[0_10px_40px_rgba(15,23,42,0.05)] backdrop-blur"
            >
              <div>
                <p className="text-lg leading-8 text-slate-600">
                  I am a third-year Computer Engineering student with strong interest in <span className="font-semibold text-slate-900">backend development</span> and <span className="font-semibold text-slate-900">software engineering</span>, while remaining open to other areas of technology and interdisciplinary learning.
                </p>
                <p className="mt-5 text-lg leading-8 text-slate-600">
                  I like creating software that feels structured, reliable, and thoughtful — and I enjoy approaching learning as a challenge that helps me grow both technically and personally.
                </p>
              </div>
            </motion.div>

            <motion.div
              {...fadeUp}
              className="rounded-[2rem] border border-teal-100 bg-[linear-gradient(135deg,rgba(240,253,250,0.95),rgba(255,245,249,0.95),rgba(255,251,235,0.92))] p-7 shadow-[0_10px_40px_rgba(20,184,166,0.08)]"
            >
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-teal-700">Current focus</p>
              <div className="space-y-4">
                {currentFocus.map((item) => (
                  <div key={item} className="flex gap-3">
                    <div className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-rose-400" />
                    <p className="text-sm leading-6 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 md:px-10" id="tech-stack">
          <motion.div {...fadeUp}>
            <SectionTitle
              eyebrow="Tech Stack"
              title="Technologies I work with"
              description="A mix of programming fundamentals, backend development, full-stack projects, software testing, and development practices."
            />
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {techGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
                  className="group rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-[0_10px_40px_rgba(15,23,42,0.05)] transition hover:-translate-y-1.5 hover:shadow-[0_20px_55px_rgba(45,212,191,0.16)]"
                >
                  <div className="mb-5 inline-flex rounded-2xl bg-[linear-gradient(135deg,rgba(204,251,241,1),rgba(254,205,211,0.8))] p-3">
                    <Icon className="h-5 w-5 text-slate-800" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{group.title}</h3>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 transition group-hover:border-teal-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 md:px-10" id="projects">
          <motion.div {...fadeUp}>
            <SectionTitle
              eyebrow="Projects"
              title="Featured work"
              description="A selection of academic projects that reflect my interests in backend systems, software engineering, full-stack development, and problem solving."
            />
          </motion.div>

          <div className="grid gap-7 lg:grid-cols-2">
            {featuredProjects.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
                  className="group relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/90 p-7 shadow-[0_12px_40px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(244,114,182,0.12)]"
                >
                  <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-[2rem] bg-[linear-gradient(135deg,rgba(204,251,241,0.7),rgba(254,215,170,0.5))]" />
                  <div className="relative">
                    <div className="mb-5 inline-flex rounded-2xl bg-slate-900 p-3 text-white shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-teal-700">Featured project</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">{project.title}</h3>
                    <p className="mt-2 text-sm font-medium text-rose-500">{project.subtitle}</p>
                    <p className="mt-5 text-base leading-7 text-slate-600">{project.description}</p>
                    <div className="mt-6 flex flex-wrap gap-2.5">
                      {project.chips.map((chip) => (
                        <span key={chip} className="rounded-full bg-teal-50 px-3.5 py-2 text-sm font-medium text-teal-800">
                          {chip}
                        </span>
                      ))}
                    </div>
                    <div className="mt-7 flex flex-wrap gap-3">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:text-teal-700"
                        >
                          {link.label}
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <motion.div {...fadeUp}>
            <SectionTitle
              eyebrow="More"
              title="Other projects"
              description="Additional work that reflects my background in algorithms, testing, and structured programming."
            />
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2">
            {otherProjects.map((project, index) => (
              <motion.a
                key={project.title}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
                className="group rounded-[1.75rem] border border-slate-200/80 bg-white/90 p-6 shadow-[0_10px_35px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:border-teal-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{project.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{project.description}</p>
                  </div>
                  <ExternalLink className="mt-1 h-5 w-5 flex-none text-slate-400 transition group-hover:text-teal-600" />
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 md:px-10" id="contact">
          <motion.div {...fadeUp}>
            <div className="overflow-hidden rounded-[2.25rem] border border-slate-200/80 bg-[linear-gradient(135deg,rgba(240,253,250,0.95),rgba(255,245,249,0.92),rgba(255,251,235,0.92))] p-8 shadow-[0_20px_65px_rgba(15,23,42,0.08)] md:p-10">
              <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-teal-700">Contact</p>
                  <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">Let’s connect</h2>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                    I’m currently looking for internship opportunities where I can keep learning, contribute to collaborative software projects, and grow as an engineer.
                  </p>
                </div>

                <div className="grid gap-4">
                  {contactItems.map((item) => {
                    const Icon = item.icon;

                    if ("action" in item) {
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={item.action}
                          className="group flex items-center gap-4 rounded-2xl border border-white/80 bg-white/80 px-5 py-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-teal-200"
                        >
                          <div className="rounded-xl bg-slate-900 p-2.5 text-white transition group-hover:bg-teal-600">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
                            <p className="mt-1 text-sm font-medium text-slate-800">{item.value}</p>
                          </div>
                        </button>
                      );
                    }

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-4 rounded-2xl border border-white/80 bg-white/80 px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-200"
                      >
                        <div className="rounded-xl bg-slate-900 p-2.5 text-white transition group-hover:bg-teal-600">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
                          <p className="mt-1 text-sm font-medium text-slate-800">{item.value}</p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
