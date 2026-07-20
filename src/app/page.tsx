"use client";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  Mail,
  MapPin,
  MousePointerClick,
  Rocket,
  Server,
  ShoppingCart,
} from "lucide-react";
import {
  FaWhatsapp,
  FaXTwitter,
  FaLinkedinIn,
  FaGithub,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa6";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { MobileNav } from "@/components/mobile-nav";
import { MotionSection } from "@/components/motion-section";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { StaggerGroup, StaggerItem } from "@/components/motion-primitives";

const developer = {
  name: "Fidelis",
  title: "modern Web Developer",
  email: "mbamfidelisobioma1@gmail.com",
  whatsapp: "https://wa.me/2348132034923",
  github: "https://github.com/fidelisobioma",
  linkedin:
    "https://www.linkedin.com/in/fidexcode?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  x: "https://x.com/fidexcode",
  facebook:
    "https://web.facebook.com/people/fidexcode/61590706220139/?_rdc=1&_rdr#",
  instagram:
    "https://www.instagram.com/fidexcode?igsh=MzhmeXU1bDB0bWlq&utm_source=qr",
  tiktok: "https://tiktok.com/@fidexcode",
  youtube: "https://youtube.com/@fidexcode-j8e",
};
const navItems = ["Home", "Projects", "Services", "About", "Contact"];

const projects = [
  {
    name: "Ucomp",
    result: "Automated print & document workflows for cybercafés",
    description:
      "A full-stack document management and print system for cybercafés customers upload files, select paper size, and print directly, while a tiered plan system (FREE/PREMIUM/MAX) and admin tools keep operations running without manual file handling.",
    tags: ["Next.js", "PostgreSQL", "Prisma", "NextAuth v5"],
    image: "/projects/ucomp.png",
    href: "https://ucomp.vercel.app/",
  },
  {
    name: "Invest",
    result: "End-to-end crypto investment platform with real-time data",
    description:
      "A crypto investment platform with an investor dashboard, admin controls, live market data, and a double-entry ledger system to keep ROI and payouts accurate with a dedicated Express.js backend handling transactions and business logic.",
    tags: ["Next.js", "Express.js", "Prisma", "PostgreSQL"],
    image: "/projects/invest.png",
    href: "https://invest-tawny-nu.vercel.app/",
  },
  {
    name: "Akiko",
    result: "A fast, distraction-free publishing platform for writers",
    description:
      "A blogging platform built around a clean writing and reading experience, a rich text editor for authors, organized content discovery for readers, and a lightweight backend so posts publish quickly without friction.",
    tags: ["Next.js", "TypeScript", "Prisma", "TipTap"],
    image: "/projects/akiko.png",
    href: "https://akikiouwa.vercel.app/",
  },

  // {
  //   name: "Gadgetstore",
  //   result: "A spec-sheet-inspired storefront for tech shoppers",
  //   description:
  //     "An e-commerce store for gadgets with a minimal, spec-sheet-driven design language clear product data, fast browsing, and a dedicated Express.js backend managing catalog, orders, and inventory separately from the storefront.",
  //   tags: ["Next.js", "Express.js", "Tailwind CSS", "PostgreSQL"],
  //   image: "/projects/gadgetstore.jpg",
  // },
];

const services = [
  {
    title: "Landing Page Development",
    icon: MousePointerClick,
    description:
      "High-converting pages built around your offer, audience, and lead capture goals.",
  },
  {
    title: "Web Application Development",
    icon: Code2,
    description:
      "Custom dashboards, portals, and internal tools designed for performance and everyday usability.",
  },
  {
    title: "Startup MVP Development",
    icon: Rocket,
    description:
      "Lean product builds that help founders validate, demo, and ship without wasting months.",
  },
  {
    title: "E-commerce Website Development",
    icon: ShoppingCart,
    description:
      "Fast storefront and operations experiences that make buying easier and management calmer.",
  },
  //   {
  //     title: "Business Website Development",
  //     icon: Globe2,
  //     description:
  //       "Trust-building websites with strong SEO foundations, clear services, and simple content management paths.",
  //   },
];

const techGroups = [
  {
    title: "Frontend",
    icon: Code2,
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  },
  {
    title: "Backend",
    icon: Server,
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    icon: Database,
    items: ["PostgreSQL", "Prisma"],
  },
  {
    title: "Tools & Deployment",
    icon: BriefcaseBusiness,
    items: ["Git", "GitHub", "Vercel"],
  },
];

import { motion } from "framer-motion";

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <Badge className="mb-4">{eyebrow}</Badge>
      <h2 className="font-bold text-foreground text-3xl sm:text-4xl tracking-tight">
        {title}
      </h2>
      <p className="mt-4 text-muted-foreground text-base leading-7">
        {description}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="bg-background min-h-screen overflow-hidden text-foreground">
      <header className="top-0 z-50 fixed inset-x-0 bg-background/84 backdrop-blur-xl border-b">
        <nav className="flex justify-between items-center h-16 section-shell">
          <a href="#home" className="flex items-center gap-2 font-bold">
            <Image
              src="/profile.jpeg"
              alt="Logo"
              width={32}
              height={32}
              className="rounded-full"
            />
            <span>FidexCode</span>
          </a>
          <div className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item}
                className="font-medium text-muted-foreground hover:text-foreground text-sm transition"
                href={`#${item.toLowerCase()}`}
              >
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className={cn(
                buttonVariants({ size: "sm" }),
                "hidden shadow-sm sm:inline-flex",
              )}
            >
              Hire Me
            </a>
            <MobileNav navItems={navItems} />
          </div>
        </nav>
      </header>

      <section id="home" className="relative pt-28 sm:pt-32">
        <div className="-z-10 absolute inset-0 grid-bg opacity-50" />
        <div className="top-16 left-1/2 -z-10 absolute bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.24),transparent_58%)] blur-3xl rounded-full w-[760px] h-96 -translate-x-1/2" />
        <div className="items-center gap-12 grid lg:grid-cols-[1.08fr_0.92fr] pb-16 lg:pb-24 section-shell">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Badge className="gap-2 bg-primary/10 mb-5 border-primary/20 text-primary">
                <span className="bg-primary rounded-full w-2 h-2" />
                Available for freelance projects and remote roles
              </Badge>
              <h1 className="max-w-4xl font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight">
                I build fast, scalable, and modern web applications for startups
                and businesses
              </h1>
            </motion.div>

            <motion.p
              className="mt-6 max-w-2xl text-muted-foreground text-lg leading-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              I help founders, business owners, and teams turn ideas into
              reliable web products that load quickly, explain value clearly,
              and convert visitors into customers.
            </motion.p>

            <motion.div
              className="flex sm:flex-row flex-col gap-3 mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <a href="#contact" className={cn(buttonVariants({ size: "lg" }))}>
                Hire Me
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#projects"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                )}
              >
                View My Work
              </a>
            </motion.div>
          </div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="-z-10 absolute -inset-4 bg-gradient-to-br from-primary/24 via-accent/16 to-cyan-400/20 blur-2xl rounded-[2rem]" />
            <div className="relative bg-card shadow-soft p-2 border rounded-2xl overflow-hidden">
              <Image
                src="/workspace.jpeg"
                alt="Developer workspace with laptop and production tools"
                width={720}
                height={560}
                priority
                className="rounded-xl w-full object-cover aspect-[4/3]"
              />
              <div className="bottom-5 absolute inset-x-5 bg-background/88 shadow-soft backdrop-blur-md p-4 border rounded-xl">
                <div className="flex justify-between items-center gap-4">
                  <div>
                    <p className="font-semibold text-sm">Current focus</p>
                    <p className="mt-1 text-muted-foreground text-xs">
                      Modern builds, MVPs, and conversion websites
                    </p>
                  </div>
                  <span className="bg-primary px-3 py-1 rounded-full font-bold text-primary-foreground text-xs">
                    FidexCode
                  </span>
                </div>
              </div>
              <div className="top-5 right-5 absolute bg-background/88 shadow-sm backdrop-blur-md px-3 py-2 border rounded-full font-semibold text-primary text-xs">
                5+ years shipping
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <MotionSection id="projects" className="py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Business focused case studies, not throwaway demos"
            description="Each build is structured around a clear business problem, a measurable outcome, and a production ready user experience."
          />

          <StaggerGroup className="gap-5 grid md:grid-cols-2">
            {projects.map((project) => (
              <StaggerItem key={project.name} className="grid">
                <Card className="group hover:shadow-soft overflow-hidden transition hover:-translate-y-1">
                  <div className="relative border-b aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`${project.name} project preview`}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/8 to-transparent" />
                  </div>
                  <CardContent>
                    <Badge className="bg-primary/10 mb-4 border-primary/20 text-primary">
                      {project.result}
                    </Badge>
                    <h3 className="font-bold text-xl">{project.name}</h3>
                    <p className="mt-3 text-muted-foreground leading-7">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-5">
                      {project.tags.map((tag) => (
                        <Badge key={tag} className="bg-background">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <a
                      href={project.href}
                      className="inline-flex items-center gap-2 mt-6 font-semibold text-primary text-sm"
                    >
                      View Case Study <ExternalLink className="w-4 h-4" />
                    </a>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </MotionSection>

      <MotionSection id="services" className="bg-card/70 py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Productized Services"
            title="Clear offers for the outcomes clients actually need"
            description="Choose a focused engagement, get a practical roadmap, and move from idea to polished launch with fewer handoffs."
          />

          <StaggerGroup className="gap-5 grid md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <StaggerItem key={service.title} className="grid">
                <Card className="group hover:shadow-soft overflow-hidden transition hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex justify-center items-center bg-primary/10 mb-5 rounded-md w-11 h-11 text-primary">
                      <service.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-xl">{service.title}</h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-7">
                      {service.description}
                    </p>
                    <a
                      href="#contact"
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "mt-6 w-full",
                      )}
                    >
                      Request This Service
                    </a>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </MotionSection>

      <MotionSection className="py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Tech Stack"
            title="Modern tools for reliable, maintainable products"
            description="A focused stack that helps teams move quickly while keeping the codebase clear enough to scale."
          />

          <StaggerGroup className="gap-5 grid md:grid-cols-2 lg:grid-cols-4">
            {techGroups.map((group) => (
              <StaggerItem key={group.title} className="grid">
                <Card className="hover:shadow-soft transition hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex justify-center items-center bg-accent/10 mb-4 rounded-md w-10 h-10 text-accent">
                      <group.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-lg">{group.title}</h3>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <Badge
                          key={item}
                          className="bg-background hover:border-primary hover:text-primary transition"
                        >
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </MotionSection>

      <MotionSection id="about" className="bg-card/70 py-20">
        <div className="items-center gap-10 grid md:grid-cols-2 section-shell">
          <div className="order-2 md:order-1">
            <Badge className="mb-4">About Me</Badge>
            <h2 className="font-bold text-3xl sm:text-4xl tracking-tight">
              A developer who thinks in business outcomes
            </h2>
            <p className="mt-5 text-muted-foreground leading-8">
              I’m {developer.name}, a {developer.title} specializing in modern
              web applications, startup MVPs, and conversion-focused websites. I
              combine product thinking, clean engineering, and practical SEO so
              every build is useful on launch day.
            </p>
            <div className="gap-3 grid mt-6">
              {[
                "Frontend: Next.js, React, TypeScript, Tailwind CSS",
                "Backend: Node.js, Express.js, REST APIs",
                "Tools: Git, GitHub, Vercel, Prisma",
              ].map((skill) => (
                <div key={skill} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="font-medium text-sm">{skill}</span>
                </div>
              ))}
            </div>
            <a href="#contact" className={cn(buttonVariants(), "mt-8")}>
              Start a Project
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative bg-background shadow-soft border rounded-lg overflow-hidden">
              <div className="relative w-full aspect-[4/3]">
                <iframe
                  src="https://www.youtube.com/embed/IkQnfu0qJhk?si=UsAZTcODpjEBdTqO?modestbranding=0&rel=0&iv_load_policy=3&showinfo=0&controls=1"
                  title="About me"
                  className="absolute inset-0 w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection id="contact" className="py-20">
        <div className="gap-10 grid lg:grid-cols-[0.9fr_1.1fr] min-w-0 section-shell">
          <div>
            <Badge className="mb-4">Contact</Badge>
            <h2 className="font-bold text-3xl sm:text-4xl tracking-tight">
              Let’s build something great together
            </h2>
            <p className="mt-5 text-muted-foreground leading-8">
              Share the project, role, or business goal. I’ll respond with clear
              next steps, timeline options, and the fastest path to launch.
            </p>
            <div className="bg-card shadow-soft mt-8 p-5 border rounded-2xl">
              <p className="font-semibold text-primary text-sm">
                Best for project inquiries, collaborations, and remote roles.
              </p>
              <p className="mt-3 text-muted-foreground text-sm leading-6">
                Send a short message with your goal, timeline, and budget range.
                I’ll reply with a clear next step.
              </p>
            </div>
          </div>

          <div className="relative min-w-0">
            <div className="-z-10 absolute -inset-4 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent blur-2xl rounded-[2rem]" />
            <div className="gap-3 grid sm:grid-cols-2 bg-card shadow-soft p-3 sm:p-4 border rounded-2xl min-w-0">
              {[
                {
                  icon: Mail,
                  label: developer.email,
                  href: `mailto:${developer.email}`,
                  sub: "Email me directly",
                  className: "sm:col-span-2",
                },
                {
                  icon: FaWhatsapp,
                  label: "WhatsApp",
                  href: developer.whatsapp,
                  sub: "Chat instantly",
                },
                {
                  icon: FaXTwitter,
                  label: "X / Twitter",
                  href: developer.x,
                  sub: "Follow my updates",
                },
                {
                  icon: FaLinkedinIn,
                  label: "LinkedIn",
                  href: developer.linkedin,
                  sub: "Connect professionally",
                },
                {
                  icon: FaGithub,
                  label: "GitHub",
                  href: developer.github,
                  sub: "See my code",
                },
                {
                  icon: MapPin,
                  label: "Available remotely worldwide",
                  href: "#contact",
                  sub: "Open contact channel",
                  className: "sm:col-span-2",
                },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "group flex items-center gap-3 bg-background hover:bg-secondary p-3 sm:p-4 border hover:border-primary/50 rounded-xl min-w-0 transition hover:-translate-y-0.5",
                    link.className,
                  )}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  <span className="flex justify-center items-center bg-primary/10 group-hover:bg-primary rounded-lg w-11 h-11 text-primary group-hover:text-primary-foreground transition shrink-0">
                    <link.icon className="w-5 h-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold break-words leading-snug">
                      {link.label}
                    </span>
                    <span className="block mt-1 text-muted-foreground text-xs">
                      {link.sub}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </MotionSection>

      <section className="py-10">
        <div className="bg-foreground shadow-soft px-6 py-12 rounded-lg text-background text-center section-shell">
          <h2 className="font-bold text-3xl tracking-tight">
            Have a project in mind?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-background/76">
            Let’s turn your idea into a real product with a clear scope,
            polished interface, and reliable technical foundation.
          </p>
          <a
            href="#contact"
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "mt-8 bg-background text-foreground hover:bg-background/90",
            )}
          >
            Contact Me
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      <footer className="py-10 border-t">
        <div className="gap-8 grid md:grid-cols-[1.2fr_0.8fr_0.8fr_1fr] section-shell">
          <div>
            <h2 className="font-bold text-lg">FidexCode</h2>
            <p className="mt-3 max-w-sm text-muted-foreground text-sm leading-6">
              Building modern web applications for startups and businesses.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-sm">Quick Links</h3>
            <div className="gap-2 grid mt-3">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-muted-foreground hover:text-foreground text-sm"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-sm">Social</h3>
            <div className="flex flex-wrap gap-2 mt-3">
              {[
                {
                  icon: FaFacebookF,
                  href: developer.facebook,
                  label: "Facebook",
                },
                { icon: FaXTwitter, href: developer.x, label: "X" },
                {
                  icon: FaInstagram,
                  href: developer.instagram,
                  label: "Instagram",
                },
                { icon: FaTiktok, href: developer.tiktok, label: "TikTok" },
                { icon: FaYoutube, href: developer.youtube, label: "YouTube" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex justify-center items-center bg-card hover:bg-secondary border rounded-md w-10 h-10 transition"
                  target={
                    social.href?.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    social.href?.startsWith("http") ? "noreferrer" : undefined
                  }
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 bg-card px-3 py-2 border rounded-full font-medium text-sm">
              <span className="bg-emerald-500 rounded-full w-2.5 h-2.5" />
              Available for freelance projects and remote opportunities
            </div>
            <p className="mt-4 text-muted-foreground text-sm">
              © {new Date().getFullYear()} fidexCode. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
