interface Skills {
  name: string;
  icon: string;
  isBlack?: boolean;
}

const baseURL = `/svgs/skills/`;

// Ordered by professional focus; the existing badge layout stays unchanged.
export const skills: Skills[] = [
  { name: "TypeScript", icon: `${baseURL}ts.svg` },
  { name: "React Native", icon: `${baseURL}react.svg` },
  { name: "Expo", icon: `${baseURL}expo.svg`, isBlack: true },
  { name: "Vue", icon: `${baseURL}vue.svg` },
  { name: "Java", icon: `${baseURL}java.svg` },
  { name: "Spring Boot", icon: `${baseURL}springboot.svg` },
  { name: "React", icon: `${baseURL}react.svg` },
  { name: "Next.js", icon: `${baseURL}nextjs.svg`, isBlack: true },
  { name: "Tailwind CSS", icon: `${baseURL}tailwind.svg` },
  { name: "Django", icon: `${baseURL}django.svg` },
  { name: "JavaScript", icon: `${baseURL}js.svg` },
  { name: "Python", icon: `${baseURL}python.svg` },
  { name: "Node.js", icon: `${baseURL}nodejs.svg` },
  { name: "PostgreSQL", icon: `${baseURL}postgresql.svg` },
  { name: "Docker", icon: `${baseURL}docker.svg` },
  { name: "AWS", icon: `${baseURL}aws.svg`, isBlack: true },
  { name: "Git", icon: `${baseURL}git.svg` },
];
