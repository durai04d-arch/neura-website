import {
  Award, BarChart3, Box, Brain, BrainCircuit, Building2, CircuitBoard, ClipboardCheck, Cloud,
  Code2, Cpu, Database, Eye, Factory, FileText, FlaskConical, GraduationCap, Handshake, Layers,
  Lightbulb, Network, Radio, Rocket, Router, Search, Server, Settings,
  ShieldCheck, Sparkles, Terminal, Trophy, UserRound, Users, Wrench, type LucideIcon,
} from "lucide-react";

import courseAi from "@/assets/course-ai.jpg";
import courseCloud from "@/assets/course-cloud.jpg";
import courseData from "@/assets/course-data.jpg";
import courseIot from "@/assets/course-iot.jpg";
import courseWeb from "@/assets/course-web.jpg";
import domainCampus from "@/assets/domain-campus.jpg";
import domainIndustry from "@/assets/domain-industry.jpg";
import domainLab from "@/assets/domain-lab.jpg";
import domainSustainability from "@/assets/domain-sustainability.jpg";
import deviceProject from "@/assets/platform-device-project.jpg";
import prototypeProject from "@/assets/platform-prototype-project.jpg";
import accessibleProject from "@/assets/project-accessible.jpg";
import researchHero from "@/assets/research-hero.jpg";
import prototypingA from "@/assets/neura-iot-prototyping-a.jpg.asset.json";
import prototypingB from "@/assets/neura-iot-prototyping-b.jpg.asset.json";
import labTraining from "@/assets/neura-lab-training.jpg.asset.json";
import { platformCollaborators } from "@/lib/platform-content";
import { courseCatalogue } from "@/lib/site-content";

export type ShowcasePath =
  | "/platform" | "/solutions" | "/programs" | "/innovation" | "/research"
  | "/projects" | "/courses" | "/contact" | "/about";
export type ShowcaseAction = { label: string; to: ShowcasePath };
export type ShowcaseTone = "dark" | "raised" | "light";
/** Heading split into a plain part and an accented part. */
export type ShowcaseTitle = readonly [plain: string, accent: string];

type SectionBase = { tone: ShowcaseTone; kicker: string; title: ShowcaseTitle; summary?: string };
export type ShowcaseCard = { icon: LucideIcon; title: string; description: string; tags?: string[]; points?: string[] };
export type ShowcaseMedia = {
  image: string; alt: string; title: string; description?: string;
  badge?: string; meta?: string[]; tags?: string[];
};

export type ShowcaseSection =
  | (SectionBase & { kind: "cards"; columns: 3 | 4; items: ShowcaseCard[] })
  | (SectionBase & { kind: "steps"; items: { icon: LucideIcon; title: string; description: string }[] })
  | (SectionBase & { kind: "media"; columns: 3 | 4 | 5; to: ShowcasePath; link?: ShowcaseAction; items: ShowcaseMedia[] })
  | (SectionBase & { kind: "stats"; items: { icon: LucideIcon; value: string; label: string }[] })
  | (SectionBase & { kind: "chips"; items: { icon: LucideIcon; label: string }[] })
  | (SectionBase & { kind: "tutor"; points: string[] })
  | (SectionBase & { kind: "analytics" })
  | (SectionBase & { kind: "architecture"; tiers: { label: string; items: string[] }[] });

export type ShowcaseVisual =
  | { kind: "orbit"; center: string; nodes: { label: string; icon: LucideIcon }[] }
  | { kind: "stack"; layers: { label: string; icon: LucideIcon }[] }
  | { kind: "image"; image: string };

export type ShowcasePageDefinition = {
  hero: {
    kicker: string; title: ShowcaseTitle; description: string; bullets?: string[];
    actions: readonly [ShowcaseAction, ShowcaseAction]; visual: ShowcaseVisual;
  };
  sections: ShowcaseSection[];
  closing: { kicker: string; title: string; description: string; actions: readonly [ShowcaseAction, ShowcaseAction] };
};

const courseImages = [courseAi, courseIot, courseCloud, courseWeb, courseData];
/** Assessment questions per lesson in every NEURA course. */
const QUESTIONS_PER_LESSON = 2.5;
const totalLessons = courseCatalogue.reduce((sum, course) => sum + course.lessons, 0);

const courseMedia: ShowcaseMedia[] = courseCatalogue.map((course, index) => ({
  image: courseImages[index] ?? courseAi,
  alt: `${course.title} course artwork`,
  title: course.title,
  badge: course.difficulty,
  description: course.category,
  meta: [course.duration, `${course.lessons} lessons`, `${course.lessons * QUESTIONS_PER_LESSON} questions`],
}));

const projectMedia: ShowcaseMedia[] = [
  {
    image: deviceProject, alt: "A student-built intelligent device prototype on an electronics workbench",
    title: "Intelligent Device Prototype", tags: ["IoT", "Sensors"],
    description: "A connected device that senses its surroundings and responds on its own.",
  },
  {
    image: accessibleProject, alt: "A laptop showing an accessible AI assistant interface",
    title: "Accessible AI Interface", tags: ["Human-centred AI", "Language"],
    description: "An assistant designed so more people can use intelligent tools comfortably.",
  },
  {
    image: prototypeProject, alt: "A sensor and machine-learning prototype in a university lab",
    title: "Edge Intelligence Prototype", tags: ["Edge AI", "Jetson Nano"],
    description: "Machine-learning models running directly on a small device, without the cloud.",
  },
];

export const showcasePages = {
  platform: {
    hero: {
      kicker: "The NEURA Platform",
      title: ["Learning that turns knowledge into", "real-world capability."],
      description:
        "One place to study, practise, ask questions and see your progress — built for students, educators and administrators.",
      bullets: ["Structured courses with video lessons", "An AI Tutor that answers as you learn", "Progress you can see at a glance"],
      actions: [{ label: "Explore courses", to: "/courses" }, { label: "Talk to us", to: "/contact" }],
      visual: {
        kind: "orbit", center: "NEURA",
        nodes: [
          { label: "AI Tutor", icon: Sparkles }, { label: "Learn", icon: GraduationCap },
          { label: "Practice", icon: Wrench }, { label: "Assess", icon: ClipboardCheck }, { label: "Certify", icon: Award },
        ],
      },
    },
    sections: [
      {
        kind: "cards", tone: "dark", columns: 4, kicker: "01 / The NEURA ecosystem", title: ["Everything a learner needs,", "connected."],
        summary: "Courses, guidance, assessment and insight work together instead of living in separate tools.",
        items: [
          { icon: GraduationCap, title: "Structured courses", description: "Step-by-step lessons across AI, IoT, cloud, web and data." },
          { icon: Sparkles, title: "AI Tutor", description: "Clear explanations and hints whenever a concept feels unclear." },
          { icon: ClipboardCheck, title: "Assessments", description: "Short quizzes that confirm understanding after each lesson." },
          { icon: BarChart3, title: "Progress tracking", description: "See what is complete, what is next and how far you have come." },
        ],
      },
      {
        kind: "steps", tone: "light", kicker: "02 / Learning journey", title: ["Five steps from", "first lesson to finish."],
        items: [
          { icon: UserRound, title: "Enrol", description: "Create an account and pick a course." },
          { icon: GraduationCap, title: "Learn", description: "Follow guided video lessons." },
          { icon: Wrench, title: "Practise", description: "Apply ideas in hands-on tasks." },
          { icon: ClipboardCheck, title: "Assess", description: "Check understanding with quizzes." },
          { icon: Award, title: "Certify", description: "Complete the course and show it." },
        ],
      },
      {
        kind: "media", tone: "dark", columns: 5, to: "/courses", kicker: "03 / Course catalogue", title: ["Choose a direction.", "Build a skill."],
        link: { label: "View all courses", to: "/courses" }, items: courseMedia,
      },
      {
        kind: "tutor", tone: "raised", kicker: "04 / AI Tutor", title: ["A patient guide,", "always beside you."],
        summary: "Ask a question in your own words and get an explanation that fits the lesson you are on.",
        points: ["Explains concepts step by step", "Suggests what to revise next", "One ongoing conversation that remembers your course"],
      },
      {
        kind: "analytics", tone: "light", kicker: "05 / Learning analytics", title: ["Progress you can", "actually see."],
        summary: "Learners and educators get a clear picture of lessons completed, quiz results and time spent.",
      },
      {
        kind: "architecture", tone: "dark", kicker: "06 / Ecosystem architecture", title: ["Simple on the surface.", "Solid underneath."],
        tiers: [
          { label: "People", items: ["Students", "Educators", "Administrators"] },
          { label: "NEURA Platform", items: ["Courses", "AI Tutor", "Assessments", "Analytics"] },
          { label: "Foundation", items: ["Secure accounts", "Saved progress", "Video lessons"] },
        ],
      },
      {
        kind: "cards", tone: "raised", columns: 3, kicker: "07 / Built for everyone", title: ["One platform,", "three points of view."],
        items: [
          { icon: UserRound, title: "Students", description: "Learn at your own pace with guidance on hand.", points: ["Guided lessons", "AI Tutor support", "Visible progress"] },
          { icon: Users, title: "Educators", description: "Support learners with a clear view of how they are doing.", points: ["Course overview", "Learner progress", "Assessment results"] },
          { icon: Settings, title: "Administrators", description: "Keep courses, people and access organised.", points: ["Manage courses", "Manage learners", "Platform insight"] },
        ],
      },
    ],
    closing: {
      kicker: "Start now", title: "Your next skill starts here.",
      description: "Pick a course, learn with guidance and watch your progress grow.",
      actions: [{ label: "Open Student Portal", to: "/courses" }, { label: "Contact us", to: "/contact" }],
    },
  },

  innovation: {
    hero: {
      kicker: "Innovation at NEURA",
      title: ["Where research becomes", "useful technology."],
      description: "We bring AI, connected devices and curious people together to turn promising ideas into things that work.",
      actions: [{ label: "See projects", to: "/projects" }, { label: "Collaborate with us", to: "/contact" }],
      visual: {
        kind: "orbit", center: "Innovation Lab",
        nodes: [
          { label: "Data", icon: Database }, { label: "AI", icon: Brain }, { label: "Edge", icon: Cpu },
          { label: "IoT", icon: Radio }, { label: "Research", icon: FlaskConical },
        ],
      },
    },
    sections: [
      {
        kind: "cards", tone: "dark", columns: 4, kicker: "01 / Interdisciplinary by design", title: ["Ideas grow where", "disciplines meet."],
        summary: "Our lab pairs software, hardware and human insight so no idea stays on paper.",
        items: [
          { icon: CircuitBoard, title: "AI + IoT Lab", description: "Devices, sensors and models built and tested side by side." },
          { icon: Users, title: "Human-centred AI", description: "Technology shaped around the people who will use it." },
          { icon: FlaskConical, title: "Experimentation", description: "Quick trials that show what works before scaling up." },
          { icon: Handshake, title: "Collaboration", description: "Students, faculty and industry working on shared problems." },
        ],
      },
      {
        kind: "steps", tone: "light", kicker: "02 / How we innovate", title: ["From a question", "to a working answer."],
        items: [
          { icon: Search, title: "Explore", description: "Find a real problem worth solving." },
          { icon: FlaskConical, title: "Experiment", description: "Build small, test fast, learn early." },
          { icon: ShieldCheck, title: "Validate", description: "Prove it works with real data and users." },
          { icon: Rocket, title: "Deploy", description: "Put the solution into people's hands." },
        ],
      },
      {
        kind: "media", tone: "dark", columns: 3, to: "/projects", kicker: "03 / Featured work", title: ["Real projects.", "Tangible impact."],
        link: { label: "View all projects", to: "/projects" }, items: projectMedia,
      },
      {
        kind: "media", tone: "light", columns: 3, to: "/programs", kicker: "04 / Inside the lab", title: ["Students at work,", "hands on hardware."],
        items: [
          { image: labTraining.url, alt: "Students at workstations during an AI and ML training session", title: "AI & ML lab training", description: "Guided sessions at the Centre of Excellence workstations." },
          { image: prototypingA.url, alt: "Students building an Arduino circuit with a display", title: "Arduino prototyping", description: "Low-cost smart home and automation builds on Arduino UNO." },
          { image: prototypingB.url, alt: "Students wiring a sensor circuit on a breadboard", title: "IoT sensor workshops", description: "“From Zero to IoT Hero” sessions with ESP8266 boards and sensors." },
        ],
      },
    ],
    closing: {
      kicker: "Work with us", title: "Build the next useful thing with us.",
      description: "Bring a problem, an idea or a partnership — we will help shape it into something real.",
      actions: [{ label: "Start a conversation", to: "/contact" }, { label: "See our research", to: "/research" }],
    },
  },

  solutions: {
    hero: {
      kicker: "NEURA Solutions",
      title: ["From a difficult problem to", "an intelligent device."],
      description: "We design, prototype and deploy AI and IoT solutions for campuses, researchers and industry partners.",
      actions: [{ label: "Discuss your problem", to: "/contact" }, { label: "See projects", to: "/projects" }],
      visual: {
        kind: "orbit", center: "NEURA Solutions",
        nodes: [
          { label: "AI", icon: Brain }, { label: "IoT", icon: Radio }, { label: "Deployment", icon: Rocket },
          { label: "Edge", icon: Cpu }, { label: "Research", icon: FlaskConical }, { label: "Prototype", icon: Box },
        ],
      },
    },
    sections: [
      {
        kind: "cards", tone: "dark", columns: 3, kicker: "01 / Solution areas", title: ["Three ways we", "make things intelligent."],
        items: [
          { icon: BrainCircuit, title: "AI Solutions", description: "Models and assistants that understand data, images and language.", tags: ["Machine Learning", "Computer Vision", "Generative AI"] },
          { icon: Router, title: "IoT Solutions", description: "Connected sensors and devices that monitor and automate.", tags: ["Smart Home", "Automation", "Sensors"] },
          { icon: Cpu, title: "Edge & Embedded", description: "Intelligence that runs on the device itself, fast and offline.", tags: ["Jetson Nano", "ESP32", "Arduino"] },
        ],
      },
      {
        kind: "media", tone: "light", columns: 4, to: "/projects", kicker: "02 / Domains", title: ["Applied technology", "across key domains."],
        items: [
          { image: domainCampus, alt: "A modern university campus at golden hour", title: "Smart Campus", description: "Automation and insight for classrooms and labs." },
          { image: domainLab, alt: "A robotics research laboratory", title: "Research & Prototyping", description: "From concept to a tested working model." },
          { image: domainIndustry, alt: "An industrial plant at sunset", title: "Industry Collaboration", description: "Practical builds shaped with industry partners." },
          { image: domainSustainability, alt: "Solar panels and wind turbines in a green field", title: "Sustainability & Society", description: "Agriculture, energy and community applications." },
        ],
      },
      {
        kind: "chips", tone: "dark", kicker: "03 / Technology stack", title: ["The tools", "we build with."],
        items: [
          { icon: Terminal, label: "Python" }, { icon: CircuitBoard, label: "Arduino" }, { icon: Server, label: "Raspberry Pi" },
          { icon: Radio, label: "ESP32" }, { icon: Cpu, label: "NVIDIA Jetson" }, { icon: Network, label: "Edge Computing" },
        ],
      },
      {
        kind: "steps", tone: "light", kicker: "04 / Solution process", title: ["A clear path", "from brief to build."],
        items: [
          { icon: Search, title: "Discover", description: "Understand the problem and its context." },
          { icon: Lightbulb, title: "Design", description: "Shape an approach that fits." },
          { icon: Box, title: "Prototype", description: "Build a first working version." },
          { icon: ShieldCheck, title: "Test", description: "Check it in real conditions." },
          { icon: Rocket, title: "Deploy", description: "Hand over and support it." },
        ],
      },
    ],
    closing: {
      kicker: "Let's talk", title: "Have a problem to solve?",
      description: "Tell us what you are facing and we will explore how AI and IoT can help.",
      actions: [{ label: "Contact us", to: "/contact" }, { label: "Explore innovation", to: "/innovation" }],
    },
  },

  programs: {
    hero: {
      kicker: "NEURA Programs",
      title: ["Programs that turn curiosity", "into capability."],
      description: "Courses, workshops and internships in AI, IoT, cloud, web and data — from the first concept to a finished project.",
      actions: [{ label: "Browse courses", to: "/courses" }, { label: "Ask about programs", to: "/contact" }],
      visual: {
        kind: "stack",
        layers: [
          { label: "Industry Readiness", icon: Trophy }, { label: "Development", icon: Code2 },
          { label: "Practice", icon: Wrench }, { label: "Learning", icon: GraduationCap },
        ],
      },
    },
    sections: [
      {
        kind: "cards", tone: "dark", columns: 4, kicker: "01 / Program categories", title: ["Four ways", "to grow."],
        items: [
          { icon: Brain, title: "AI & ML", description: "Foundations through applied machine learning." },
          { icon: Lightbulb, title: "Workshops", description: "Hands-on sessions in emerging technologies." },
          { icon: Building2, title: "Internships", description: "Industry-oriented product development." },
          { icon: FlaskConical, title: "Faculty & Research", description: "Training and research support for educators." },
        ],
      },
      {
        kind: "media", tone: "light", columns: 5, to: "/courses", kicker: "02 / Featured courses", title: ["Start with", "a strong foundation."],
        link: { label: "View all courses", to: "/courses" }, items: courseMedia,
      },
      {
        kind: "steps", tone: "dark", kicker: "03 / Learning pathway", title: ["A pathway", "you can follow."],
        items: [
          { icon: GraduationCap, title: "Learn", description: "Understand the core ideas." },
          { icon: Wrench, title: "Practise", description: "Work through guided exercises." },
          { icon: Layers, title: "Build", description: "Create a real project." },
          { icon: Building2, title: "Experience", description: "Join workshops and internships." },
          { icon: Trophy, title: "Achieve", description: "Finish with proof of skill." },
        ],
      },
      {
        kind: "stats", tone: "raised", kicker: "04 / At a glance", title: ["Creating", "future-ready talent."],
        items: [
          { icon: Layers, value: String(courseCatalogue.length), label: "Core programs" },
          { icon: FileText, value: String(totalLessons), label: "Lessons" },
          { icon: ClipboardCheck, value: String(totalLessons * QUESTIONS_PER_LESSON), label: "Assessment questions" },
          { icon: Users, value: "2", label: "Learner roles" },
        ],
      },
    ],
    closing: {
      kicker: "Begin", title: "Start your learning journey today.",
      description: "Choose a course and take the first lesson — your progress is saved as you go.",
      actions: [{ label: "Open Student Portal", to: "/courses" }, { label: "Contact us", to: "/contact" }],
    },
  },

  research: {
    hero: {
      kicker: "Research at NEURA",
      title: ["Questions first.", "Intelligent systems next."],
      description: "We study how AI and connected devices can solve real problems, then build and test what we learn.",
      actions: [{ label: "See research projects", to: "/projects" }, { label: "Share an idea", to: "/contact" }],
      visual: { kind: "image", image: researchHero },
    },
    sections: [
      {
        kind: "cards", tone: "dark", columns: 4, kicker: "01 / Research areas", title: ["Where we", "focus our curiosity."],
        items: [
          { icon: BrainCircuit, title: "Applied AI", description: "Models tuned for practical, everyday problems.", tags: ["ML", "Data Science"] },
          { icon: Sparkles, title: "Generative Systems", description: "Assistants and agents that create and reason.", tags: ["LLMs", "Agents"] },
          { icon: Eye, title: "Vision and Language", description: "Systems that see, read and understand.", tags: ["Vision", "NLP"] },
          { icon: Cpu, title: "Devices and Edge", description: "Intelligence running on small hardware.", tags: ["IoT", "Edge AI"] },
        ],
      },
      {
        kind: "media", tone: "light", columns: 3, to: "/projects", kicker: "02 / Featured research", title: ["Projects that", "test our ideas."],
        link: { label: "View all projects", to: "/projects" },
        items: [
          projectMedia[0]!,
          {
            image: accessibleProject, alt: "A laptop showing a domain-aware AI assistant interface",
            title: "Domain-Aware AI Assistant", tags: ["Generative AI", "NLP"],
            description: "An assistant that answers within a subject area with reliable context.",
          },
          projectMedia[2]!,
        ],
      },
      {
        kind: "steps", tone: "dark", kicker: "03 / Research process", title: ["How a question", "becomes a result."],
        items: [
          { icon: Search, title: "Explore", description: "Frame the question clearly." },
          { icon: FlaskConical, title: "Experiment", description: "Design and run trials." },
          { icon: ShieldCheck, title: "Validate", description: "Check results hold up." },
          { icon: Rocket, title: "Apply", description: "Turn findings into use." },
        ],
      },
      {
        kind: "stats", tone: "raised", kicker: "04 / Impact", title: ["Measurable", "research impact."],
        items: [
          { icon: Layers, value: "12+", label: "Projects" },
          { icon: Lightbulb, value: "5", label: "Focus areas" },
          { icon: Users, value: "8+", label: "Team members" },
          { icon: Cloud, value: "3+", label: "Deployments" },
        ],
      },
      {
        kind: "cards", tone: "light", columns: 3, kicker: "05 / Publications & partners", title: ["Research is", "a shared effort."],
        items: [
          { icon: FileText, title: "Publications", description: "Papers and project reports from student and faculty work.", points: ["Project reports", "Conference papers", "Technical notes"] },
          { icon: GraduationCap, title: "Academic partners", description: "Institutions whose faculty guide and review our work.", points: platformCollaborators.slice(3).map((person) => person.organization) },
          { icon: Factory, title: "Industry partners", description: "Organisations that bring real-world expectations.", points: platformCollaborators.slice(0, 2).map((person) => person.organization) },
        ],
      },
    ],
    closing: {
      kicker: "Collaborate", title: "Have a research idea?",
      description: "We welcome questions, proposals and partners who want to explore them with us.",
      actions: [{ label: "Get in touch", to: "/contact" }, { label: "Explore innovation", to: "/innovation" }],
    },
  },
} satisfies Record<string, ShowcasePageDefinition>;

export const tutorPreviewMessages = [
  { from: "learner", text: "What is the difference between AI and machine learning?" },
  { from: "tutor", text: "AI is the broad goal of making machines act intelligently. Machine learning is one way to get there — the system learns patterns from data instead of following fixed rules." },
  { from: "learner", text: "Can you give me a quick example?" },
  { from: "tutor", text: "A spam filter: it studies thousands of emails and learns which ones look like spam." },
] as const;

/** Illustrative figures for the dashboard preview; not live learner data. */
export const analyticsPreview = {
  tiles: [
    { label: "Courses enrolled", value: "3" },
    { label: "Lessons completed", value: "14" },
    { label: "Average quiz score", value: "86%" },
    { label: "Hours learned", value: "22" },
  ],
  week: [
    { day: "Mon", value: 45 }, { day: "Tue", value: 70 }, { day: "Wed", value: 55 }, { day: "Thu", value: 90 },
    { day: "Fri", value: 65 }, { day: "Sat", value: 35 }, { day: "Sun", value: 50 },
  ],
  courses: [
    { title: "Artificial Intelligence Fundamentals", progress: 75 },
    { title: "IoT Essentials", progress: 50 },
    { title: "Python for Data Science", progress: 25 },
  ],
} as const;
