import {
  BookOpen,
  Brain,
  BriefcaseBusiness,
  Building2,
  Code2,
  Cpu,
  FlaskConical,
  GraduationCap,
  Layers,
  Lightbulb,
  Network,
  Rocket,
  ShieldCheck,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

export type SitePageDefinition = {
  eyebrow: string;
  title: string;
  description: string;
  highlights: { title: string; description: string; icon: LucideIcon }[];
  closingTitle: string;
  closingDescription: string;
};

export const sitePages = {
  about: {
    eyebrow: "About NEURA",
    title: "A place for ideas to become useful skills.",
    description:
      "NEURA brings learners, educators, institutions and industry together around practical learning in AI, machine learning and connected technologies.",
    highlights: [
      { title: "Learn with purpose", description: "Build strong foundations through clear, structured learning paths.", icon: GraduationCap },
      { title: "Make it practical", description: "Connect concepts to projects, experiments and real-world problem solving.", icon: Code2 },
      { title: "Grow together", description: "Create space for students, educators and industry to learn from one another.", icon: Users },
    ],
    closingTitle: "Curiosity is a strong place to start.",
    closingDescription: "Explore learning paths designed to move from first principles to practical capability.",
  },
  platform: {
    eyebrow: "The NEURA platform",
    title: "Everything you need to turn curiosity into capability.",
    description:
      "A connected learning journey brings structured courses, guided practice, progress and achievement into one place.",
    highlights: [
      { title: "Learn with structure", description: "Follow clear lessons that build understanding step by step.", icon: BookOpen },
      { title: "Get unstuck", description: "Use guided explanations and examples to keep moving through difficult ideas.", icon: Brain },
      { title: "Build by doing", description: "Apply new skills in practical exercises and project work.", icon: Code2 },
    ],
    closingTitle: "Discover. Learn. Practice. Achieve.",
    closingDescription: "Move through a learning experience built around progress you can see and skills you can use.",
  },
  solutions: {
    eyebrow: "Solutions",
    title: "Learning that meets people where they are.",
    description:
      "NEURA is designed to support learners and the people who help them learn, from the first question to a working project.",
    highlights: [
      { title: "For students", description: "Build confidence with guided lessons, practice and clear next steps.", icon: GraduationCap },
      { title: "For educators", description: "Bring structured learning and practical work into one connected experience.", icon: Users },
      { title: "For institutions and industry", description: "Create shared pathways that connect learning with emerging technology.", icon: Building2 },
    ],
    closingTitle: "One ecosystem, many ways to take part.",
    closingDescription: "Explore programs and learning experiences shaped around your goals.",
  },
  programs: {
    eyebrow: "Programs",
    title: "Build a foundation. Then make something real.",
    description:
      "Explore practical learning in AI, IoT, cloud computing, web development and data science, with room to progress from fundamentals to applied work.",
    highlights: [
      { title: "Artificial intelligence", description: "Understand core AI concepts and where intelligent systems can be applied.", icon: Brain },
      { title: "Connected technology", description: "Explore IoT, edge systems and the relationship between devices and data.", icon: Network },
      { title: "Software and data", description: "Develop practical skills in Python, web development and cloud computing.", icon: Code2 },
    ],
    closingTitle: "Start with a subject that sparks your interest.",
    closingDescription: "Browse the current learning catalogue and find a place to begin.",
  },
  innovation: {
    eyebrow: "Innovation",
    title: "Explore what becomes possible when disciplines connect.",
    description:
      "NEURA creates room to investigate emerging technologies, test ideas and learn through thoughtful experimentation.",
    highlights: [
      { title: "Artificial intelligence", description: "Study intelligent systems, machine learning and responsible applications.", icon: Cpu },
      { title: "Edge and IoT", description: "Explore how connected devices sense, communicate and act in the world.", icon: Network },
      { title: "Applied discovery", description: "Turn questions into prototypes, observations and new directions for learning.", icon: FlaskConical },
    ],
    closingTitle: "Innovation starts with a better question.",
    closingDescription: "Bring an idea, explore a technology and discover where practical work can take it.",
  },
  projects: {
    eyebrow: "Projects",
    title: "Learning becomes memorable when you build.",
    description:
      "Projects give learners a way to bring concepts together, make decisions and see their ideas take shape through practice.",
    highlights: [
      { title: "Start with a challenge", description: "Frame a clear problem and decide what a useful outcome should do.", icon: Target },
      { title: "Bring skills together", description: "Connect code, data, devices and design in a focused piece of work.", icon: Layers },
      { title: "Share what you learn", description: "Document decisions, results and the next questions worth exploring.", icon: Rocket },
    ],
    closingTitle: "From first prototype to confident practice.",
    closingDescription: "Find learning pathways that make room for experimentation and project work.",
  },
  research: {
    eyebrow: "Research",
    title: "Stay curious about the technologies shaping tomorrow.",
    description:
      "Research and inquiry help learners look beyond how a technology works to ask where it matters, what it changes and what should come next.",
    highlights: [
      { title: "Ask useful questions", description: "Begin with a clear problem and a thoughtful point of view.", icon: Lightbulb },
      { title: "Explore emerging fields", description: "Investigate AI, connected systems, data and the edge of computing.", icon: FlaskConical },
      { title: "Learn through evidence", description: "Use experiments, reflection and documentation to build understanding.", icon: ShieldCheck },
    ],
    closingTitle: "Make space for exploration.",
    closingDescription: "Connect research questions with learning and practical experimentation.",
  },
  resources: {
    eyebrow: "Resources",
    title: "A clearer path through complex ideas.",
    description:
      "Learning resources can make technical subjects easier to approach, revisit and apply at the moment they are needed.",
    highlights: [
      { title: "Learning guides", description: "Use concise explanations to revisit important concepts and terminology.", icon: BookOpen },
      { title: "Practice prompts", description: "Turn reading into small exercises that reinforce understanding.", icon: Code2 },
      { title: "Knowledge notes", description: "Keep useful ideas and verified explanations easy to find again.", icon: Brain },
    ],
    closingTitle: "Find a starting point that works for you.",
    closingDescription: "Explore programs and build your own route through the topics that matter to you.",
  },
  academicHub: {
    eyebrow: "Academic Hub",
    title: "A shared space for teaching, learning and collaboration.",
    description:
      "The Academic Hub connects structured learning with practical exploration for educators, students and academic partners.",
    highlights: [
      { title: "For educators", description: "Support learning with clear pathways, practice and visible progress.", icon: GraduationCap },
      { title: "For learners", description: "Move from concepts to projects with guided steps along the way.", icon: Users },
      { title: "For partners", description: "Explore collaboration around emerging technologies and applied learning.", icon: BriefcaseBusiness },
    ],
    closingTitle: "Bring learning and practice closer together.",
    closingDescription: "Explore the programs and platform experiences available through NEURA.",
  },
  contact: {
    eyebrow: "Contact NEURA",
    title: "Let’s start with what you want to explore.",
    description:
      "Whether you are a learner, educator, institution or industry partner, a good conversation starts with the outcome you want to create.",
    highlights: [
      { title: "Learning programs", description: "Explore course areas and the skills you want to develop.", icon: BookOpen },
      { title: "Academic collaboration", description: "Consider how structured learning and projects can support your community.", icon: GraduationCap },
      { title: "Industry projects", description: "Connect emerging technology with practical challenges and exploration.", icon: BriefcaseBusiness },
    ],
    closingTitle: "Explore NEURA while we prepare the next step.",
    closingDescription: "Browse the learning catalogue to see the subjects currently represented in the platform.",
  },
} satisfies Record<string, SitePageDefinition>;

export type SitePageKey = keyof typeof sitePages;

export const courseCatalogue = [
  { title: "Artificial Intelligence Fundamentals", difficulty: "Beginner", duration: "20 hours", lessons: 8, category: "Artificial intelligence" },
  { title: "IoT Essentials", difficulty: "Beginner", duration: "20 hours", lessons: 8, category: "Connected technology" },
  { title: "Cloud Computing with AWS", difficulty: "Intermediate", duration: "20 hours", lessons: 8, category: "Cloud computing" },
  { title: "Full-Stack Web Development", difficulty: "Intermediate", duration: "25 hours", lessons: 10, category: "Software development" },
  { title: "Python for Data Science", difficulty: "Beginner", duration: "20 hours", lessons: 8, category: "Data science" },
] as const;