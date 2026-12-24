export const site = {
  name: "Wajihah Zaidi",
  shortName: "Wajihah",
  initials: "WZ",
  role: "Computer Science Undergraduate",
  location: "Sungai Buloh, Selangor, Malaysia",
  email: "wajihahbzaidi@gmail.com",
  phone: "+60-1133003048",
  phoneHref: "tel:+601133003048",
  linkedin: {
    label: "linkedin.com/in/wajihah-zaidi",
    href: "https://www.linkedin.com/in/wajihah-zaidi",
  },
  github: {
    label: "GitHub profile not yet added",
    href: null as string | null,
  },
  resumePath: "/resume/Wajihah-Zaidi-Resume.pdf",
  resumeFileName: "Wajihah-Zaidi-Resume.pdf",
  headline: "Building Software. Exploring AI. Solving Real Problems.",
  intro:
    "I'm a Computer Science undergraduate with hands-on experience in software development, mobile application development and AI-powered computer vision solutions. I enjoy building practical applications, developing intelligent systems and turning ideas into functional products.",
  careerInterest:
    "Interested in software, mobile, Python and AI/ML roles",
  languages: ["Malay (Native)", "English (MUET Band 4.0)"],
} as const;

export const navItems = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "education", label: "Education", href: "/#education" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;
