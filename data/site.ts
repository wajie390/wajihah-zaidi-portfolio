export const site = {
  name: "Wajihah Zaidi",
  shortName: "Wajihah",
  initials: "WZ",
  role: "Computer Science Undergraduate",
  location: "Sungai Buloh, Selangor, Malaysia",
  locationShort: "Malaysia",
  timeZone: "Asia/Kuala_Lumpur",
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
  headline: "I BUILD THINGS THAT THINK, MOVE & WORK.",
  intro:
    "I'm Wajihah, a Computer Science graduate-to-be interested in building practical software, intelligent applications and computer vision solutions.",
  careerInterest:
    "Interested in software, mobile, Python and AI/ML roles",
  languages: ["Malay (Native)", "English (MUET Band 4.0)"],
} as const;

/** Public URL of this deployment. Set NEXT_PUBLIC_SITE_URL when a custom domain is attached. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://wajihah-zaidi-portfolio.vercel.app");

export const navItems = [
  { id: "projects", label: "Work", href: "/#projects" },
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "education", label: "Education", href: "/#education" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export const sectionSpyIds = [
  "home",
  "projects",
  "about",
  "skills",
  "experience",
  "education",
  "contact",
] as const;
