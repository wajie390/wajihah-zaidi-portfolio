export type ExperienceItem = {
  company: string;
  position: string;
  department?: string;
  duration: string;
  location?: string;
  description: string;
  highlights: string[];
  note?: string;
};

export const experience: ExperienceItem[] = [
  {
    company: "PetroHorizon Sdn Bhd",
    position: "AI & Business Innovation Intern",
    department: "Operations & Technology",
    duration: "October 2026 – December 2026",
    location: "Putra Heights, Selangor",
    description:
      "Contributed to HorizSafe, a collaborative proof-of-concept HSSE platform for PetroHorizon Sdn Bhd. The system explores workplace safety monitoring through computer vision and CCTV analytics, and it is not a finished production product.",
    highlights: [
      "Contributed to the development and improvement of the HSSE platform interface.",
      "Worked with Python-based computer vision and AI detection components.",
      "Implemented and integrated facial recognition functionality using OpenCV, YuNet and SFace.",
      "Contributed to live camera streaming and camera monitoring features.",
      "Worked on motion detection and AI-powered monitoring modules.",
      "Contributed to backend API and database integration using PostgreSQL and Neon.",
      "Used Git for version control and collaborative development.",
      "Conducted research on AI models, datasets, system architecture and implementation approaches.",
    ],
    note: "Proof of concept for PetroHorizon, still unfinished. Collaborative internship project: contributions were made as part of a team, not as the sole developer of the platform or backend architecture.",
  },
  {
    company: "Satok Bridge Digital",
    position: "Software Developer Intern",
    duration: "May 2024 – August 2024",
    location: "Kuching, Sarawak",
    description:
      "Participated in software development and technology projects involving animal detection, water-quality monitoring, IoT systems and application interface design.",
    highlights: [
      "GajahSafe: Contributed to an animal detection system using computer vision.",
      "DOF Water Quality Monitoring: Participated in water-quality monitoring and data-related development.",
      "OrderLu: Contributed to UI/UX design and application prototyping.",
      "AquaData: Participated in an IoT-based rural infrastructure monitoring project involving AWS and IoT technologies.",
    ],
  },
  {
    company: "Sarawak Digital Economy Corporation (SDEC)",
    position: "Intern, Research & Product Development",
    duration: "September 2023 – February 2024",
    location: "Kuching, Sarawak",
    description:
      "Participated in research and development activities involving artificial intelligence, computer vision, robotics and IoT technologies.",
    highlights: [
      "Developed a YOLOv8-based recyclable-material detection solution.",
      "Worked with Dobot Magician robotic arm integration for automated sorting.",
      "Worked with Sigfox and IoT platforms, including Datacake.io, TheThings.io and Thinger.io.",
      "Contributed to Smart City-related infographics, packaging design and other product-development activities.",
    ],
  },
];
