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

import facultyPhoto from "@/assets/neura-faculty-marthandan.jpg.asset.json";
import inaugurationAddress from "@/assets/neura-inauguration-address.jpg.asset.json";
import inaugurationLamp from "@/assets/neura-inauguration-lamp.jpg.asset.json";
import hrVisit from "@/assets/neura-industry-hr-visit.jpg.asset.json";
import prototypingA from "@/assets/neura-iot-prototyping-a.jpg.asset.json";
import prototypingB from "@/assets/neura-iot-prototyping-b.jpg.asset.json";
import jetsonWorkshop from "@/assets/neura-jetson-workshop.jpg.asset.json";
import labTraining from "@/assets/neura-lab-training.jpg.asset.json";
import type { SitePageDefinition } from "@/lib/site-content";

export const platformInnovationImage = prototypingA.url;

export const platformLeadership = {
  photo: facultyPhoto.url,
  name: "Mr. T. Marthandan",
  role: "Faculty In-charge / Manager, AP/ECE",
  vision:
    "To improve employable skills in Artificial Intelligence and build deployable intelligent devices for global problems.",
  mission: [
    "Propagate AI knowledge across diverse domains.",
    "Develop intelligent devices that aid human lives.",
    "Resurrect hidden cultures in education to improve human mental stability.",
  ],
};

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
    description:
      "Centre of Excellence inaugurated on 17.02.2022 by Mr. Suresh Kumar G, Founder & CEO of Pepul; AI, ML and IoT product development internships.",
    image: inaugurationLamp.url,
    alt: "Mr. Suresh Kumar G lighting the lamp at the NeuraAI Centre of Excellence inauguration",
  },
  {
    year: "2023–24",
    description:
      "Industry-sponsored faculty development on AI and ML, a Generative AI workshop on AI agents, and a visit by 10+ industry HR leaders.",
    image: hrVisit.url,
    alt: "Industry HR leaders visiting the NeuraAI lab",
  },
  {
    year: "2024–25",
    description: "Value-added course on AI-IoT deployment with NVIDIA Jetson Nano boards; IoT sensor and device prototyping.",
    image: jetsonWorkshop.url,
    alt: "Students in a classroom session on NVIDIA Jetson Nano",
  },
  {
    year: "2025–26",
    description:
      "Low-cost Arduino UNO smart home and agricultural automation, “From Zero to IoT Hero” ESP8266 workshops and SpringFest rapid prototyping.",
    image: prototypingB.url,
    alt: "Students wiring a sensor circuit on a breadboard",
  },
];

export const platformProjects = [
  {
    image: labTraining.url,
    alt: "Students at workstations during an AI and ML training session in the NeuraAI lab",
    label: "AI & ML lab training",
    number: "01",
    className: "platform-gallery__item--feature",
  },
  {
    image: inaugurationAddress.url,
    alt: "Guests and faculty at the opening address of the NeuraAI Centre of Excellence",
    label: "Centre inauguration",
    number: "02",
    className: "platform-gallery__item--prototype",
  },
  {
    image: prototypingA.url,
    alt: "Students building an Arduino circuit with a display",
    label: "IoT prototyping",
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