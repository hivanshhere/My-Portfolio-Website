import { siteConfig } from "@/config/site";

export type Project = {
  id: "freshmart" | "campusbot" | "rapidrack" | "firewall";
  number: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  technologies: string[];
  features: string[];
  architecture: string[];
  technicalConcepts: string[];
  githubUrl: string;
  liveUrl?: string;
  image: string;
  category: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "freshmart",
    number: "01",
    title: "FreshMart",
    subtitle: "Online Grocery Ordering System",
    description:
      "A full-stack grocery platform for local stores, customers, product catalogs, carts, addresses, delivery logic, and store-specific ordering.",
    longDescription:
      "FreshMart is designed to help local grocery stores digitize their business with customer accounts, owner workflows, product management, image uploads, carts, addresses, and order handling.",
    problem: "Local grocery stores need a practical way to move products, customer ordering, and delivery boundaries online without losing store-specific control.",
    solution:
      "The app combines an Express and MongoDB backend with customer and store-owner flows for registration, store creation, product uploads, inventory management, carts, address management, orders, reviews, and complaints.",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB", "REST APIs", "Multer"],
    features: [
      "Customer registration and login",
      "Role-based customer and store owner functionality",
      "Store creation and store-specific ordering",
      "Product image uploads with Multer",
      "Shopping cart and address management",
      "Delivery logic with store radius filtering",
      "Reviews, complaints, and inventory management"
    ],
    architecture: ["Express REST API", "MongoDB data models", "Multer upload pipeline", "Role-based application flows"],
    technicalConcepts: ["Full-stack architecture", "Product management", "Cart state", "Store management", "Delivery logic"],
    githubUrl: "https://github.com/hivanshhere/Freshmart_Grocery",
    liveUrl: siteConfig.repoLiveUrls.freshmart || undefined,
    image: "/images/freshmart.svg",
    category: "Flagship full-stack project",
    featured: true
  },
  {
    id: "campusbot",
    number: "02",
    title: "CampusBot",
    subtitle: "Smart AI Chatbot",
    description:
      "A student-focused AI assistant with a React/Vite frontend, Flask backend, Gemini API integration, markdown, themes, and persistent chat state.",
    longDescription:
      "CampusBot helps university students with academics, programming, projects, resumes, placements, and general learning through a polished ChatGPT-style interface.",
    problem: "Students often need contextual help across academics, coding, projects, resumes, and placements in one approachable assistant.",
    solution:
      "The project uses a React and Vite frontend with a Flask backend that integrates Google's Gemini API, custom system prompting, markdown rendering, syntax highlighting, theme support, and session-based chat history.",
    technologies: ["React", "Vite", "Axios", "Flask", "Python", "Gemini API", "Lucide React", "Gunicorn"],
    features: [
      "Gemini API integration",
      "Custom system prompting",
      "ChatGPT-style interface",
      "Dark and light theme",
      "Persistent chat state",
      "Markdown and code syntax highlighting",
      "Copy response, loading, and error states"
    ],
    architecture: ["React/Vite frontend", "Flask API backend", "Gemini API service layer", "Session-based chat history"],
    technicalConcepts: ["Prompt engineering", "Persistent state", "Markdown rendering", "Frontend/backend API contract"],
    githubUrl: "https://github.com/hivanshhere/AI_Chatbot",
    liveUrl: siteConfig.repoLiveUrls.campusbot || undefined,
    image: "/images/campusbot.svg",
    category: "AI full-stack project"
  },
  {
    id: "rapidrack",
    number: "03",
    title: "RapidRack",
    subtitle: "Warehouse Management System",
    description:
      "A Java warehouse management system using Java Swing, MySQL, JDBC, graph paths, Dijkstra, A*, QuickSort, queues, and stacks.",
    longDescription:
      "RapidRack simulates warehouse storage, retrieval, inventory organization, and efficient navigation with a GUI-based Java application.",
    problem: "Warehouse workflows need organized product handling and efficient routing across storage locations.",
    solution:
      "RapidRack models the warehouse as a graph, supports GUI-based inventory and order workflows, and applies shortest-path and sorting concepts to simulate practical warehouse navigation.",
    technologies: ["Java", "Java Swing", "MySQL", "JDBC", "Dijkstra", "A*", "QuickSort"],
    features: [
      "Product and inventory management",
      "Warehouse graph representation",
      "Shortest-path calculation",
      "Product search",
      "Low-stock handling",
      "Order management",
      "GUI-based interaction"
    ],
    architecture: ["Java Swing interface", "MySQL persistence", "JDBC database access", "Graph-based warehouse model"],
    technicalConcepts: ["Dijkstra's Algorithm", "A* Algorithm", "QuickSort", "Queues", "Stacks"],
    githubUrl: "https://github.com/hivanshhere/warehouse_management_system",
    liveUrl: siteConfig.repoLiveUrls.rapidrack || undefined,
    image: "/images/rapidrack.svg",
    category: "DSA and software project"
  },
  {
    id: "firewall",
    number: "04",
    title: "Firewall Simulator",
    subtitle: "Packet Filtering Tool",
    description:
      "A Python and Tkinter GUI tool for testing firewall rules, simulating packet filtering, and monitoring allowed or blocked traffic.",
    longDescription:
      "Firewall Simulator provides a graphical way to define filtering rules, run packet simulations, and inspect traffic logs for allowed and blocked packets.",
    problem: "Network filtering concepts are easier to reason about when rules, packets, and traffic decisions can be seen interactively.",
    solution:
      "The simulator uses Python and Tkinter to model rule-based packet filtering, display allowed and blocked traffic, and log simulated network events.",
    technologies: ["Python", "Tkinter"],
    features: ["Firewall rules", "Packet filtering", "Allowed traffic", "Blocked traffic", "Packet simulation", "Logging", "GUI"],
    architecture: ["Tkinter desktop interface", "Rule evaluation flow", "Traffic logging view"],
    technicalConcepts: ["Rule-based packet filtering", "Allowed and blocked traffic", "Packet simulation", "GUI event handling"],
    githubUrl: "https://github.com/hivanshhere/firewall_simulator",
    liveUrl: siteConfig.repoLiveUrls.firewall || undefined,
    image: "/images/firewall.svg",
    category: "Cybersecurity project"
  }
];
