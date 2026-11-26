export type Activity = {
  type: string;
  title: string;
  people: string[];
  date: string;
  outcomes: string[];
};

export type ActivityYear = { year: string; activities: Activity[] };

const athif = "Dr. A. Athif Shah — CEO, ABE Semiconductor Designs, Chennai";
const marthandan = "Mr. T. Marthandan — Manager, NeuraAI Solutions Pvt. Ltd.";

export const activityYears: ActivityYear[] = [
  {
    year: "2022–23",
    activities: [
      {
        type: "Inauguration",
        title: "NeuraAI Centre of Excellence inauguration",
        people: ["Mr. G. Suresh Kumar — Founder & CEO, Pepul"],
        date: "17.02.2022",
        outcomes: [
          "Introduced the NeuraAI Start-up for AI Centre to students and faculty.",
          "Created awareness of emerging AI, ML and IoT technologies and industry expectations.",
          "Motivated students to take part in AI, IoT and innovation activities.",
          "Strengthened institute–industry collaboration with ABE Semiconductor Designs, Chennai.",
        ],
      },
      {
        type: "Internship",
        title: "Innovative Product Development Training in AI — final year ECE, IT, CSE",
        people: [athif, "Team NeuraAI"],
        date: "06.03.2023 – 21.03.2023",
        outcomes: [
          "Hands-on experience in AI & ML tools and practices.",
          "Understood real-world workflows used in AI, ML and IoT.",
          "Better problem-solving and teamwork through project-based learning.",
        ],
      },
      {
        type: "Internship",
        title: "Innovative Product Development Training in AI — third year CSE, IT",
        people: [athif, "Team NeuraAI"],
        date: "27.03.2023 – 06.04.2023",
        outcomes: [
          "Hands-on experience in AI & ML tools and practices.",
          "Worked on live datasets and industry-oriented mini-projects.",
          "Better problem-solving and teamwork through project-based learning.",
        ],
      },
      {
        type: "Summer internship",
        title: "Product Development in AI & IoT",
        people: [athif, "Team NeuraAI"],
        date: "May – June 2023",
        outcomes: [
          "Two-week summer internship for students from our college and other colleges.",
          "Foundational real-time knowledge of AI, ML and IoT.",
        ],
      },
    ],
  },
  {
    year: "2023–24",
    activities: [
      {
        type: "Industry visit",
        title: "HR leaders from 10+ leading companies visit NeuraAI",
        people: ["Industry HR leaders"],
        date: "26.08.2023",
        outcomes: ["Showcased student projects and the lab to industry recruiters."],
      },
      {
        type: "FDP",
        title: "Industry-sponsored Faculty Development Programme on AI and Machine Learning",
        people: [
          "Bipul Kumar Shahi — Trainer & Consultant (Data Science, ML, Neural Networks, NLP, IoT, RPA)",
          "Dr. S. V. Kogilavani — Associate Professor, AI, Kongu Engineering College, Erode",
          athif,
          "Dr. R. Manjula Devi — Professor, CSE, KPR Institute of Engineering and Technology, Coimbatore",
          "Dr. G. Padmapriya — Assistant Professor, Computing Technologies, SRM Institute of Science and Technology, Chennai",
        ],
        date: "08.01.2024 – 12.01.2024",
        outcomes: [
          "Hands-on exposure to deep learning frameworks like TensorFlow & Keras.",
          "Built and trained computer-vision models for real-world applications.",
          "Stronger understanding of neural networks and image processing workflows.",
        ],
      },
      {
        type: "Workshop",
        title: "One-day workshop on Generative AI",
        people: [athif],
        date: "22.03.2024",
        outcomes: [
          "Understood the capabilities and role of AI agents in modern software development.",
          "Learned how AI tools assist in coding, debugging and automation.",
        ],
      },
      {
        type: "Internship",
        title: "Product Development in IoT",
        people: [athif, marthandan],
        date: "May 2024",
        outcomes: ["Two-week summer internship in IoT for students from our college and other colleges."],
      },
    ],
  },
  {
    year: "2024–25",
    activities: [
      {
        type: "Internship",
        title: "Product Development in AI & IoT",
        people: [athif, marthandan],
        date: "June 2024",
        outcomes: [
          "Two-week summer internship for students from our college and other colleges.",
          "Foundational and practical knowledge of AI and IoT systems.",
          "Hands-on IoT device setup, sensor integration and communication protocols.",
          "Built AI-integrated IoT applications for real-world use cases.",
        ],
      },
      {
        type: "Value-added course",
        title: "AI-IoT Deployment on NVIDIA Jetson Nano Boards",
        people: [athif, "Team NeuraAI"],
        date: "23.12.2024 – 28.12.2024",
        outcomes: [
          "Encouraged innovation, creativity and rapid problem solving.",
          "Hands-on experience building AI-powered solutions.",
          "Teamwork, leadership and project presentation skills.",
          "Connected students with industry mentors and real challenges.",
        ],
      },
    ],
  },
  {
    year: "2025–26",
    activities: [
      {
        type: "Internship",
        title: "Product Development in IoT, AI & ML",
        people: [marthandan],
        date: "May – June 2025",
        outcomes: [
          "Two-week summer internship for students from our college and other colleges.",
          "Foundational real-time knowledge of AI, ML and IoT.",
        ],
      },
      {
        type: "Workshop",
        title: "Low-cost Arduino UNO architecture for Smart Home and Agricultural Automation (ECE)",
        people: [marthandan],
        date: "12.08.2025",
        outcomes: [
          "Turned social problems into IoT products.",
          "Created Level I solutions in smart home and agricultural automation.",
        ],
      },
      {
        type: "Workshop",
        title: "From Zero to IoT Hero: two-day prototyping with Arduino & ESP8266 (EEE)",
        people: [marthandan],
        date: "19.08.2025 – 20.08.2025",
        outcomes: ["Created Level II & III real-world applications with Arduino & ESP8266."],
      },
      {
        type: "Workshop",
        title: "IoT Product Development: rapid prototyping with Arduino UNO and ESP8266 — SpringFest",
        people: [marthandan],
        date: "09.10.2025",
        outcomes: ["Other college students created Level II & III real-world applications with Arduino & ESP8266."],
      },
    ],
  },
];
