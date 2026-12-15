export interface Project {
  name: string;
  status: "Live" | "Source Available" | "Under Development";
  image: string;
  description: string;
  link?: string;
  techStack: string[];
  techDetails?: string;
  category: "professional" | "web" | "python";
  featured?: boolean;
  highlights?: string[];
  isSpecWork?: boolean;
}

const baseURL = `/project-thumbnails/`;

export const projects: Project[] = [
  {
    name: "Silver Home Health Services",
    status: "Live",
    image: `${baseURL}SHHS.png`,
    description:
      "Built the complete online presence for Silver Home Health Services — a non-medical, private-pay home care business — including a responsive website with contact forms, service information, and client outreach features.",
    link: "https://silverhhs.com",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn",
      "Resend",
      "Cloudflare Turnstile",
      "Vercel",
    ],
    techDetails:
      "Designed and developed a full-stack Next.js application for Silver Home Health Services — a non-medical, private-pay home care business — focusing on performance, security, and conversion. Built a responsive UI with Shadcn and Tailwind CSS, implemented secure contact workflows using Resend and Cloudflare Turnstile, and deployed via Vercel. Achieved a 96 performance score and perfect 100s in Accessibility, Best Practices, and SEO on Google PageSpeed Insights.",
    category: "professional",
    featured: true,
    highlights: ["96 Performance", "100 Accessibility", "100 SEO", "100 Best Practices"],
  },
  {
    name: "Resume Builder",
    status: "Source Available",
    image: `${baseURL}Resume Builder.jpg`,
    description:
      "Full-stack Django application integrating the Gemini API to generate job-specific résumés and cover letters, with Docker and AWS deployment tooling.",
    link: "https://github.com/stevensousa1776/ResumeBuilder",
    techStack: [
      "Django",
      "Docker",
      "Supabase",
      "Bootstrap",
      "Google Gemini API",
      "AWS EC2",
      "AWS ECR",
    ],
    techDetails:
      "Resume Builder is a full-stack web application that integrates with the Google Gemini API to generate tailored resumes and cover letters based on user-selected job descriptions and role-specific profiles. Built with Django and containerized via Docker, deployed on AWS EC2 with ECR. Supabase handles database management, and Bootstrap provides a modern, responsive frontend.",
    featured: true,
    category: "web",
  },
  {
    name: "Football",
    status: "Live",
    image: `${baseURL}Football.jpg`,
    description:
      "Full-stack football dashboard integrating ESPN data across seven leagues, with schedules, standings, and account-based team preferences.",
    link: "https://football.stevensousa.com",
    techStack: ["Next.js", "Shadcn", "Tailwind CSS", "ESPN API", "Supabase", "Vercel"],
    techDetails:
      "Football is a full-stack Next.js application that interacts with the ESPN API to retrieve and process football data across seven major leagues. Supabase stores supplementary data for fast querying, and Tailwind CSS provides a dynamic, responsive interface. Users can create accounts and save favorite teams for a personalized experience.",
    featured: true,
    category: "web",
  },
  {
    name: "Acme Landscaping",
    isSpecWork: true,
    status: "Live",
    image: `${baseURL}Acme Landscaping.png`,
    description:
      "Spec work — designed and built a modern marketing website for a landscaping company, featuring service pages, a project gallery, and a contact form for lead generation.",
    link: "https://acmeland.stevensousa.com",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn",
      "Resend",
      "Vercel",
    ],
    techDetails:
      "Spec work built to demonstrate what a high-quality web presence could look like for a local landscaping business. Designed a conversion-focused marketing site with service detail pages, a project gallery, and a contact form powered by Resend. Deployed on Vercel with a focus on performance and SEO.",
    featured: false,
    category: "professional",
  },
  {
    name: "Acme Cleaning",
    isSpecWork: true,
    status: "Live",
    image: `${baseURL}Acme Cleaning.png`,
    description: "Spec work — designed and built a modern marketing website for a residential cleaning company, featuring service pages, pricing, and a contact form for lead generation.",
    link: "https://acmecleaning.stevensousa.com",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn",
      "Resend",
      "Vercel",
    ],
    techDetails:
      "Spec work built to demonstrate what a high-quality web presence could look like for a local cleaning business. Designed a conversion-focused marketing site with service detail pages, pricing information, and a contact form powered by Resend. Deployed on Vercel with a focus on performance and SEO.",
    featured: false,
    category: "professional",
  },
  {
    name: "Holy Bible",
    status: "Under Development",
    image: `${baseURL}Holy Bible.jpg`,
    description:
      "Grow yourself spiritually and get closer to God by reading the Scriptures, studying customized study plans and devotionals.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    techDetails:
      "Personal scripture-reading application in development with Next.js, TypeScript, and Tailwind CSS. Study plans, devotionals, and cloud deployment remain project goals rather than shipped capabilities.",
    category: "web",
  },
  {
    name: "Population Analysis",
    status: "Source Available",
    image: `${baseURL}AI.jpg`,
    description:
      "Explore and analyze population data from the World Bank using machine learning algorithms, providing insights into global trends and statistics.",
    link: "https://github.com/stevensousa1776/Artificial-Intelligence/tree/main/Population_History_App",
    techStack: ["Python", "Pandas", "Matplotlib", "Seaborn", "Flask", "Bootstrap"],
    techDetails:
      "Population Analysis is a data visualization web application that applies machine learning algorithms — Linear Regression, ARIMA, and K-Means Clustering — to World Bank population data. Built with Python and Flask, using Pandas for data manipulation and Matplotlib/Seaborn for visualization. Users can upload their own datasets to generate custom insights and charts.",
    category: "python",
  },
  {
    name: "Meteorite Landings",
    status: "Source Available",
    image: `${baseURL}Meteorite Landings.jpg`,
    description:
      "Explore meteorite landing data straight from NASA, providing insights into landings and characteristics across over 10,000 recorded events.",
    link: "https://github.com/stevensousa1776/COMP390/tree/main/Assignment%201.2",
    techStack: ["Python", "NASA API"],
    techDetails:
      "Meteorite Landings is a terminal application that allows users to explore meteorite landing data provided by NASA. It processes a raw dataset of over 10,000 meteorite landings worldwide, letting users view classification, fall status, and coordinates for each event. Built as an educational tool for those interested in space science.",
    category: "python",
  },
  {
    name: "Enigma Machine",
    status: "Source Available",
    image: `${baseURL}Enigma Machine.jpg`,
    description:
      "Experience the mystery of the Enigma Machine. Encrypt and decrypt messages just like the cipher device used during World War II.",
    link: "https://github.com/stevensousa1776/CSC105/tree/main/Moodle_Assignments/Capstone%20Project",
    techStack: ["Python"],
    techDetails:
      "Enigma Machine is a Python GUI application that simulates the historical cipher device used during World War II. Users can input messages, select rotor configurations, and see encrypted or decrypted output in real-time. Serves as both an educational tool and a tribute to early cryptographic ingenuity.",
    category: "python",
  },
];
