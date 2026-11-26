import {
  Brain,
  Code2,
  Cpu,
  FlaskConical,
  GraduationCap,
  Layers,
  Lightbulb,
  Network,
  Rocket,
  Users,
} from "lucide-react";

import deviceProject from "@/assets/platform-device-project.jpg";
import prototypeProject from "@/assets/platform-prototype-project.jpg";
import robotProject from "@/assets/platform-robot-project.jpg";
import type { SitePageDefinition } from "@/lib/site-content";

export const platformInnovationImage = deviceProject;

export const platformPageIntro: SitePageDefinition = {
  eyebrow: "The NEURA Platform",
  title: "Intelligence in motion.",
  description:
    "We help students, educators and industry partners turn AI, ML and IoT ideas into intelligent solutions that work in the real world.",
  highlights: [],
  closingTitle: "The next intelligent idea could be yours.",
  closingDescription:
    "Move from curiosity to capability with NEURA courses, guided practice and progress you can see.",
};

export const platformHeroTitle = ["Intelligence", "in motion."] as const;

export const platformAboutCards = [
  { number: "01", title: "Learn", description: "AI, ML, IoT and emerging technologies.", icon: GraduationCap },
  { number: "02", title: "Build", description: "Working prototypes and academic projects.", icon: Layers },
  { number: "03", title: "Innovate", description: "Research with industry context.", icon: Lightbulb },
  { number: "04", title: "Deploy", description: "Solutions for real-world challenges.", icon: Rocket },
];

export const platformTechnologyCards = [
  { title: "Artificial Intelligence", description: "Systems that reason, assist and act.", icon: Cpu },
  { title: "Machine Learning", description: "Models that turn data into decisions.", icon: Brain },
  { title: "Generative AI", description: "Agents, interfaces and new creative workflows.", icon: Code2 },
  { title: "Intelligent Devices", description: "Edge intelligence built for the physical world.", icon: Network },
];

export const platformExcellenceCards = [
  { title: "Internships", description: "Industry-oriented AI, ML and IoT development.", icon: Users },
  { title: "Workshops", description: "Hands-on sessions in emerging technologies.", icon: Lightbulb },
  { title: "Faculty Development", description: "Technology training for educators and mentors.", icon: Layers },
  { title: "Product Labs", description: "From prototype to a deployable academic project.", icon: FlaskConical },
];

export const platformCollaborators = [
  { name: "Dr. A. Athif Shah", organization: "ABE Semiconductor Designs" },
  { name: "Mr. G. Suresh Kumar", organization: "Pepul" },
  { name: "Bipul Kumar Shahi", organization: "Trainer & Consultant" },
  { name: "Dr. S. V. Kogilavani", organization: "Kongu Engineering College" },
  { name: "Dr. R. Manjula Devi", organization: "KPR Institute" },
  { name: "Dr. G. Padmavathy", organization: "SRM Institute" },
];

export const platformActivities = [
  {
    year: "2022–23",
    description: "Centre inauguration, AI and ML internships, product development training.",
  },
  {
    year: "2023–24",
    description: "Faculty development, Data Science, NLP, IoT and Generative AI programmes.",
  },
  {
    year: "2024–25",
    description: "AI-IoT deployment on NVIDIA Jetson Nano and product development internships.",
  },
  {
    year: "2025–26",
    description: "Smart home, agricultural automation, Arduino and ESP8266 workshops.",
  },
];

export const platformProjects = [
  {
    image: deviceProject,
    alt: "A student-built intelligent device prototype on an electronics workbench",
    label: "Intelligent device",
    number: "01",
    className: "platform-gallery__item--feature",
  },
  {
    image: prototypeProject,
    alt: "A connected sensor and machine-learning prototype in a university lab",
    label: "Prototype",
    number: "02",
    className: "platform-gallery__item--prototype",
  },
  {
    image: robotProject,
    alt: "A white humanoid research robot in a robotics laboratory",
    label: "Field system",
    number: "03",
    className: "platform-gallery__item--robot",
  },
];

export const platformFooterLinks = [
  { label: "Platform", to: "/platform" },
  { label: "Solutions", to: "/solutions" },
  { label: "Programs", to: "/programs" },
  { label: "Innovation", to: "/innovation" },
  { label: "Projects", to: "/projects" },
  { label: "Research", to: "/research" },
  { label: "Resources", to: "/resources" },
  { label: "About", to: "/about" },
  { label: "Student Portal", to: "/courses" },
  { label: "Academic Hub", to: "/academic-hub" },
  { label: "Contact", to: "/contact" },
] as const;

export const platformInnovationLink = "/innovation" as const;
export const platformProjectsLink = "/projects" as const;
export const platformStudentLink = "/courses" as const;
export const platformContactLink = "/contact" as const;