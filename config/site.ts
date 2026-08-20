export const siteConfig = {
  name: "Vansh Mittal",
  title: "Vansh Mittal | Full Stack Developer",
  description:
    "Portfolio of Vansh Mittal, a B.Tech Computer Science Engineering student building full-stack web applications, AI-powered tools, and practical software systems.",
  url: "https://github.com/hivanshhere",
  github: "https://github.com/hivanshhere",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "mittalvansh2693@gmail.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "7080243355",
  resume: "/resume/Vansh-Mittal-Resume.pdf",
  repoLiveUrls: {
    freshmart: "",
    campusbot: "",
    rapidrack: "",
    firewall: ""
  }
} as const;

export type SocialKey = "github" | "linkedin" | "email" | "phone";
