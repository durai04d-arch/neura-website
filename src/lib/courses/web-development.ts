import { q, type Course } from "./types";

export const webDevelopment: Course = {
  id: "web-development",
  title: "Full-Stack Web Development",
  category: "Software development",
  difficulty: "Intermediate",
  duration: "25 hours",
  description: "Build for the web end to end: pages, styling, interactive behaviour, version control, React, servers and APIs.",
  lessons: [
    {
      title: "How the internet works", videoId: "7_LPdttKXPc", minutes: 5,
      summary: "What happens between typing an address and seeing a page.",
      points: ["A browser sends a request and a server sends back a response.", "DNS turns a domain name into an IP address.", "HTTP is the protocol browsers and servers use to talk."],
      quiz: [
        q("What does DNS do?", ["Styles web pages", "Translates domain names into IP addresses", "Stores passwords", "Compresses images"], 1),
        q("Which protocol do browsers use to request web pages?", ["FTP", "SMTP", "HTTP", "MQTT"], 2),
      ],
    },
    {
      title: "HTML: structuring a page", videoId: "XiQ9rjaa2Ow", minutes: 37,
      summary: "Using elements and attributes to describe the content of a web page.",
      points: ["HTML describes the structure and meaning of content.", "Elements are written with tags such as <h1>, <p> and <a>.", "Semantic elements make pages easier to read for people and machines."],
      quiz: [
        q("Which element creates a link?", ["<a>", "<p>", "<img>", "<div>"], 0),
        q("What is HTML responsible for?", ["Page colours and fonts", "Database queries", "Server security", "The structure and meaning of content"], 3),
      ],
    },
    {
      title: "CSS: styling a page", videoId: "r1xBCi5SOjw", minutes: 24,
      summary: "Selecting elements and controlling their colour, spacing and typography.",
      points: ["CSS rules pair a selector with declarations.", "The box model is made of content, padding, border and margin.", "Classes let you reuse the same style on many elements."],
      quiz: [
        q("Which part of the box model sits between the content and the border?", ["Margin", "Padding", "Outline", "Shadow"], 1),
        q("How do you select elements with class “card” in CSS?", ["#card", "card()", ".card", "<card>"], 2),
      ],
    },
    {
      title: "Flexbox and responsive layout", videoId: "lyvbZJ12DmE", minutes: 8,
      summary: "Arranging content so it adapts from phone to desktop.",
      points: ["display: flex lays out children in a row or column.", "justify-content and align-items control alignment.", "Media queries change styles at different screen widths."],
      quiz: [
        q("Which declaration turns an element into a flex container?", ["display: flex", "position: flex", "flex: on", "layout: row"], 0),
        q("What are media queries used for?", ["Playing video", "Loading fonts", "Sending forms", "Applying styles at certain screen sizes"], 3),
      ],
    },
    {
      title: "JavaScript fundamentals", videoId: "TioxU0wdMQg", minutes: 14,
      summary: "Variables, functions and control flow in the language of the browser.",
      points: ["let and const declare variables; const cannot be reassigned.", "Functions group reusable steps and can return a value.", "Conditions and loops control which code runs and how often."],
      quiz: [
        q("Which keyword declares a variable that cannot be reassigned?", ["let", "const", "var", "static"], 1),
        q("What is a function?", ["A type of HTML tag", "A CSS selector", "A reusable block of code", "A database table"], 2),
      ],
    },
    {
      title: "Working with the DOM", videoId: "y17RuWkWdn8", minutes: 19,
      summary: "Reading and changing the page from JavaScript in response to user actions.",
      points: ["The DOM is the browser's tree representation of the page.", "querySelector finds elements using CSS selectors.", "addEventListener runs code when an event such as a click happens."],
      quiz: [
        q("Which method runs code when a button is clicked?", ["addEventListener", "querySelector", "appendChild", "getAttribute"], 0),
        q("What is the DOM?", ["A CSS framework", "A server database", "A JavaScript compiler", "A tree representation of the page"], 3),
      ],
    },
    {
      title: "Git and GitHub", videoId: "y-an0v208A0", minutes: 8,
      summary: "Tracking changes to code and collaborating through a shared repository.",
      points: ["Git records snapshots of your project called commits.", "Branches let you work on a change without affecting the main code.", "GitHub hosts repositories so teams can share and review work."],
      quiz: [
        q("What is a commit?", ["A copy of the repository on GitHub", "A saved snapshot of changes", "A type of branch", "A code editor"], 1),
        q("Why use a branch?", ["To delete history", "To speed up the internet", "To work on changes separately from the main code", "To rename files"], 2),
      ],
    },
    {
      title: "React basics", videoId: "s2skans2dP4", minutes: 10,
      summary: "Building interfaces from components that update when their data changes.",
      points: ["A component is a reusable piece of interface written as a function.", "Props pass data into a component.", "State is data a component remembers; changing it re-renders the interface."],
      quiz: [
        q("What happens when a component's state changes?", ["The component re-renders", "The browser closes", "The server restarts", "The props are deleted"], 0),
        q("What are props used for?", ["Styling with CSS", "Storing files", "Connecting to Wi-Fi", "Passing data into a component"], 3),
      ],
    },
    {
      title: "Node.js and Express", videoId: "SccSCuHhOw0", minutes: 36,
      summary: "Running JavaScript on a server and responding to requests with routes.",
      points: ["Node.js runs JavaScript outside the browser.", "Express maps URLs and methods to handler functions called routes.", "Middleware runs before a route to add shared behaviour."],
      quiz: [
        q("What does Node.js allow you to do?", ["Style pages", "Run JavaScript on a server", "Design logos", "Edit images"], 1),
        q("In Express, what is a route?", ["A CSS rule", "A database backup", "A handler for a URL and HTTP method", "A browser extension"], 2),
      ],
    },
    {
      title: "REST APIs", videoId: "-mN3VyJuCjM", minutes: 5,
      summary: "How the front end and back end exchange data through resources and HTTP methods.",
      points: ["A REST API exposes resources at URLs.", "GET reads, POST creates, PUT or PATCH updates and DELETE removes.", "Status codes such as 200, 404 and 500 report the result."],
      quiz: [
        q("Which HTTP method is used to create a new resource?", ["POST", "GET", "DELETE", "HEAD"], 0),
        q("What does status code 404 mean?", ["Success", "Server crashed", "Unauthorised", "Not found"], 3),
      ],
    },
  ],
  capstone: {
    title: "Build a task board web page",
    brief: "Build a single web page where a visitor can add tasks, mark them done and remove them.",
    language: "html",
    requirements: [
      "Uses semantic HTML with a heading, a form and a list.",
      "Lets the visitor add a task through the form; empty tasks are rejected.",
      "Each task can be marked as done and can be deleted.",
      "Shows a live count of tasks left to do.",
      "Has its own CSS and adapts to a narrow phone screen.",
    ],
    starterCode: "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>My task board</title>\n  <style>\n    body { font-family: system-ui, sans-serif; margin: 2rem; }\n  </style>\n</head>\n<body>\n  <h1>My task board</h1>\n  <!-- Add your form and task list here -->\n  <script>\n    // Add your JavaScript here\n  </script>\n</body>\n</html>\n",
  },
};
