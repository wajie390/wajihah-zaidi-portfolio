export type SkillCategory = {
  title: string;
  description: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Languages used across academic, internship and personal projects.",
    skills: [
      "Python",
      "Swift",
      "Java",
      "PHP",
      "C++",
      "JavaScript",
      "SQL",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "AI, Machine Learning and Computer Vision",
    description: "Detection, segmentation, recognition and dataset preparation.",
    skills: [
      "YOLOv8",
      "YOLO11-Seg",
      "CNN",
      "OpenCV",
      "YuNet",
      "SFace",
      "Object Detection",
      "Image Segmentation",
      "Image Classification",
      "Facial Recognition",
      "Dataset Preprocessing",
      "Data Augmentation",
    ],
  },
  {
    title: "Mobile and Web Development",
    description: "Application interfaces, local data and backend services.",
    skills: ["SwiftUI", "SwiftData", "Android Studio", "Node.js", "FastAPI"],
  },
  {
    title: "Database and Cloud",
    description: "Relational, document and hosted database work.",
    skills: [
      "PostgreSQL",
      "Neon PostgreSQL",
      "MySQL",
      "Oracle",
      "SQLite",
      "MongoDB",
      "AWS",
    ],
  },
  {
    title: "Tools",
    description: "Version control and development environments.",
    skills: ["Git", "GitHub", "Xcode", "Cursor", "Visual Studio Code"],
  },
  {
    title: "IoT Platforms",
    description: "Platforms used during research and internship work.",
    skills: ["Sigfox", "Datacake.io", "TheThings.io", "Thinger.io"],
  },
];
