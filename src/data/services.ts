import {
  Bot,
  Calculator,
  ClipboardCheck,
  CloudCog,
  Code2,
  FileText,
  Gauge,
  Globe,
  Headset,
  Layers,
  LayoutTemplate,
  Rocket,
  Sparkles,
  UserPlus,
  Video,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type ServiceCategory = "Build" | "Support & Ops" | "Teams & Finance" | "Growth";

export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  category: ServiceCategory;
  icon: LucideIcon;
  deliverables: string[];
  tags: string[];
}

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Website Development",
    short: "Custom websites tailored to your business, built with modern, up-to-date technology.",
    description:
      "A custom website tailored to your business needs and industry, built with modern and up-to-date technologies. Build a professional online presence that earns trust from the first click.",
    category: "Build",
    icon: Globe,
    deliverables: ["Custom, responsive website design", "Fast, SEO-friendly builds", "CMS setup & easy content editing", "Launch, hosting handover & support"],
    tags: ["Next.js", "React", "WordPress", "E-commerce"],
  },
  {
    slug: "software-development",
    title: "Software Development",
    short: "From concept to deployment — robust applications tailored to your workflow.",
    description:
      "From concept to deployment, we design and build robust applications tailored to your workflow. Clean code, thorough testing, and long-term support included.",
    category: "Build",
    icon: Code2,
    deliverables: ["Product discovery & architecture", "Clean, tested, documented code", "Integrations & API development", "Long-term maintenance & support"],
    tags: ["Web apps", "APIs", "Internal tools"],
  },
  {
    slug: "web-application",
    title: "Web Application",
    short: "Intuitive applications users love and businesses rely on — designed for the future.",
    description:
      "Custom software solutions designed for the future. We combine technical expertise with creative thinking to build intuitive applications that users love and businesses rely on.",
    category: "Build",
    icon: Layers,
    deliverables: ["UX-first product design", "Scalable web architecture", "Auth, dashboards & reporting", "Performance optimisation"],
    tags: ["SaaS", "Dashboards", "Portals"],
  },
  {
    slug: "landing-pages",
    title: "Landing Pages",
    short: "High-converting, focused pages that capture leads and guide visitors to act.",
    description:
      "High-converting landing pages designed to capture leads and drive business growth. Create focused, responsive pages that guide visitors toward taking action.",
    category: "Build",
    icon: LayoutTemplate,
    deliverables: ["Conversion-focused copy structure", "Responsive, lightning-fast pages", "Forms, tracking & analytics hooks", "A/B-ready layouts"],
    tags: ["CRO", "Lead gen", "Campaigns"],
  },
  {
    slug: "ai-generated-sites-assistance",
    title: "AI Generated Sites Assistance",
    short: "Stuck with an AI-generated site? We improve, customise and develop it into a real solution.",
    description:
      "Stuck with your AI-generated site? Let us help you improve, customize, and develop it further. Turn your AI-generated website into a functional solution for your business.",
    category: "Build",
    icon: Sparkles,
    deliverables: ["Site audit & fix-up", "Design polish & custom features", "Performance & SEO cleanup", "Production-ready deployment"],
    tags: ["AI builds", "Redesigns", "Fix & extend"],
  },
  {
    slug: "ai-vibe-coded-for-founders",
    title: "AI Vibe Code for Founders",
    short: "Go from idea to working prototype fast — senior engineers guiding AI-assisted builds.",
    description:
      "Have an idea but no engineering team? We help founders ship AI-assisted products properly — architecture, code review and production hardening so your prototype becomes a business.",
    category: "Build",
    icon: Rocket,
    deliverables: ["MVP scoping & roadmap", "AI-assisted rapid prototyping", "Code review & hardening", "Launch-ready release"],
    tags: ["MVP", "Founders", "Prototypes"],
  },
  {
    slug: "toolbox-development",
    title: "Toolbox Development",
    short: "A curated collection of tools and AI workflows built around your specific problems.",
    description:
      "Creating a curated collection of software, tools, or resources designed to streamline workflows, enhance productivity, or solve specific technical problems using AI. Build practical tools around your business needs.",
    category: "Build",
    icon: Wrench,
    deliverables: ["Workflow & pain-point mapping", "Custom internal tools", "AI-powered automations", "Team training & docs"],
    tags: ["Internal tools", "AI workflows"],
  },
  {
    slug: "staff-augmentation",
    title: "Staff Augmentation",
    short: "Scale your team quickly with skilled professionals who integrate seamlessly.",
    description:
      "Scale your team quickly with skilled professionals that can integrate seamlessly with your existing team and workflow. Get the additional resources you need to keep projects moving.",
    category: "Teams & Finance",
    icon: UserPlus,
    deliverables: ["Vetted specialists on demand", "Seamless team integration", "Flexible engagement terms", "Direct day-to-day collaboration"],
    tags: ["Developers", "QA", "Designers"],
  },
  {
    slug: "virtual-assistant",
    title: "Virtual Assistant",
    short: "Professional remote support for admin work — so your team focuses on growth.",
    description:
      "Professional remote support to handle administrative tasks and boost your productivity. Delegate routine work and give your team more time to focus on business growth.",
    category: "Teams & Finance",
    icon: Headset,
    deliverables: ["Admin & back-office support", "Inbox & calendar management", "Research & data entry", "Reliable remote coverage"],
    tags: ["Admin", "Operations", "Remote"],
  },
  {
    slug: "accounting-team-as-a-service",
    title: "Accounting Team-as-a-Service",
    short: "A flexible accounting team working as an extension of your business.",
    description:
      "Build a flexible accounting team with skilled professionals who can work as an extension of your business. Get the accounting support you need without building an in-house team.",
    category: "Teams & Finance",
    icon: Calculator,
    deliverables: ["Dedicated accounting specialists", "Month-end close support", "Payables & receivables handling", "Clean, audit-ready records"],
    tags: ["Accounting", "Finance ops"],
  },
  {
    slug: "book-keeping",
    title: "Bookkeeping",
    short: "Accurate, organised, up-to-date financial records — handled for you.",
    description:
      "Reliable bookkeeping support to keep financial records accurate, organized, and up to date. Delegate recurring tasks and give your team more time to focus on business growth.",
    category: "Teams & Finance",
    icon: FileText,
    deliverables: ["Daily transaction recording", "Reconciliations", "Expense & invoice tracking", "Regular financial summaries"],
    tags: ["Bookkeeping", "Reconciliation"],
  },
  {
    slug: "content-production-team-as-a-service",
    title: "Content Production Team-as-a-Service",
    short: "End-to-end video editing and content production, ready for your platforms.",
    description:
      "End-to-end video editing and content production solutions that transform raw footage into polished, engaging content. Create consistent content ready for your digital platforms.",
    category: "Growth",
    icon: Video,
    deliverables: ["Video editing & post-production", "Short-form & long-form content", "Consistent brand styling", "Platform-ready exports"],
    tags: ["Video", "Content", "Social"],
  },
  {
    slug: "desktop-helpdesk-support",
    title: "Desktop / Helpdesk Support",
    short: "Reliable helpdesk support via phone, chat or email — smooth operations, satisfied users.",
    description:
      "Helpdesk support provides information and assistance, primarily for technical issues, to users via phone, chat, or email; ensuring smooth operations and user satisfaction. Get reliable support when you need it.",
    category: "Support & Ops",
    icon: Headset,
    deliverables: ["Phone, chat & email support", "Troubleshooting & ticket resolution", "User onboarding assistance", "SLA-driven responsiveness"],
    tags: ["Helpdesk", "IT support"],
  },
  {
    slug: "cloud-infrastructure-management-and-maintenance",
    title: "Cloud Infrastructure Management",
    short: "Scaling, security patching and cost audits — we handle the heavy lifting.",
    description:
      "We handle the heavy lifting — from automated scaling and security patching to cost-saving audits — so your team can focus on innovation rather than troubleshooting. Keep your cloud infrastructure reliable and efficient.",
    category: "Support & Ops",
    icon: CloudCog,
    deliverables: ["Automated scaling & monitoring", "Security patching", "Cost-saving audits", "Reliability & uptime care"],
    tags: ["Cloud", "DevOps", "Security"],
  },
  {
    slug: "automation",
    title: "Automation",
    short: "Smart workflows, zero friction — automate repetitive work and free your team.",
    description:
      "Smart Workflows. Zero Friction. We use various tools to automate tasks that are repetitive and let your team focus on high-value activities. Streamline your processes and reduce manual work.",
    category: "Support & Ops",
    icon: Workflow,
    deliverables: ["Process automation mapping", "Workflow & integration builds", "AI-assisted task automation", "Documentation & handover"],
    tags: ["Workflows", "Integrations", "AI"],
  },
  {
    slug: "quality-engineering",
    title: "Quality Engineering",
    short: "Manual and automated testing that catches defects before your users do.",
    description:
      "Manual and automated software testing to identify defects, improve reliability, and help your team deliver better software.",
    category: "Support & Ops",
    icon: ClipboardCheck,
    deliverables: ["Manual & automated testing", "Regression & release testing", "Defect reporting & tracking", "Quality gates for releases"],
    tags: ["QA", "Testing", "Reliability"],
  },
];

export const categories: Array<"All" | ServiceCategory> = [
  "All",
  "Build",
  "Support & Ops",
  "Teams & Finance",
  "Growth",
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export const engagementModels = [
  {
    icon: Gauge,
    title: "Project-based",
    text: "A defined scope, a clear deadline, a finished product. Ideal for websites, landing pages and launches.",
    points: ["Fixed scope & timeline", "Milestone deliverables", "Launch & handover"],
  },
  {
    icon: UserPlus,
    title: "Team-as-a-Service",
    text: "A dedicated team — accounting, content, support or engineering — working as an extension of yours.",
    points: ["Dedicated specialists", "Ongoing month-to-month", "Scales up or down"],
  },
  {
    icon: Bot,
    title: "AI-powered builds",
    text: "Vibe-coded prototypes and AI-generated sites, hardened by senior engineers into production systems.",
    points: ["Rapid MVP prototyping", "Code review & hardening", "Production-ready delivery"],
  },
];
