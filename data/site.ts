export const site = {
  name: "Wajihah Zaidi",
  shortName: "Wajihah",
  initials: "WZ",
  role: "Computer Science Undergraduate",
  location: "Sungai Buloh, Selangor, Malaysia",
  locationShort: "Malaysia",
  email: "wajihahbzaidi@gmail.com",
  phone: "+60-1133003048",
  phoneHref: "tel:+601133003048",
  linkedin: {
    label: "linkedin.com/in/wajihah-zaidi",
    href: "https://www.linkedin.com/in/wajihah-zaidi",
  },
  github: {
    label: "github.com/wajie390",
    href: "https://github.com/wajie390",
  },
  resumePath: "/resume/Wajihah-Zaidi-Resume.pdf",
  resumeFileName: "Wajihah-Zaidi-Resume.pdf",
  headline: "Building ideas into digital experiences.",
  intro:
    "I'm a Computer Science graduate-to-be exploring the intersection of software development, mobile applications and intelligent technologies.",
  originalHeadline: "Building Software. Exploring AI. Solving Real Problems.",
  originalIntro:
    "I'm a Computer Science undergraduate with hands-on experience in software development, mobile application development and AI-powered computer vision solutions. I enjoy building practical applications, developing intelligent systems and turning ideas into functional products.",
  careerInterest:
    "Interested in software, mobile, Python and AI/ML roles",
  languages: ["Malay (Native)", "English (MUET Band 4.0)"],
} as const;

export const navItems = [
  { id: "about", label: "About", href: "/#about" },
  { id: "projects", label: "Work", href: "/#projects" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "education", label: "Education", href: "/#education" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export const sectionSpyIds = [
  "home",
  "about",
  "projects",
  "skills",
  "experience",
  "education",
  "contact",
] as const;
