export type EducationItem = {
  institution: string;
  campus?: string;
  credential: string;
  duration: string;
  cgpa: string;
};

export const education: EducationItem[] = [
  {
    institution: "Universiti Teknologi MARA (UiTM)",
    campus: "Shah Alam, Selangor",
    credential: "Bachelor of Computer Science (Hons.)",
    duration: "October 2024 – Present",
    cgpa: "3.47",
  },
  {
    institution: "Universiti Teknologi MARA (UiTM)",
    campus: "Samarahan 2, Sarawak",
    credential: "Diploma in Computer Science",
    duration: "October 2021 – March 2024",
    cgpa: "3.72",
  },
];
