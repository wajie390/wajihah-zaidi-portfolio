export type ProjectLink = {
  label: string;
  href: string | null;
};

export type FeaturedProject = {
  slug: string;
  name: string;
  category: string;
  year: string;
  subtitle?: string;
  shortDescription: string;
  technologies: string[];
  github: ProjectLink;
  demo: ProjectLink;
  overview: string;
  problem: string;
  objectives: string[];
  features: string[];
  process: string[];
  contributions: string[];
  collaborationNote?: string;
  evaluationNote?: string;
  /** Add `src` (for example "/images/nutriscan-dashboard.png") once a real screenshot is available. */
  screenshots: { label: string; src?: string }[];
};

export type OtherProject = {
  slug: string;
  name: string;
  shortDescription: string;
  technologies: string[];
  details: string[];
  screenshot?: string;
};

const pendingGithub: ProjectLink = {
  label: "GitHub repository not yet added",
  href: null,
};

const pendingDemo: ProjectLink = {
  label: "Live demo not yet added",
  href: null,
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "horizsafe",
    name: "HorizSafe",
    category: "Internship / AI and Computer Vision",
    year: "2026",
    subtitle:
      "AI-Powered Video Analytics for Health, Safety, Security & Environment.",
    shortDescription:
      "A collaborative proof-of-concept HSSE platform developed for PetroHorizon Sdn Bhd. It explores workplace safety monitoring through CCTV video analytics and is not a finished production system.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Neon PostgreSQL",
      "OpenCV",
      "YOLO",
      "YuNet",
      "SFace",
    ],
    github: pendingGithub,
    demo: pendingDemo,
    overview:
      "HorizSafe is a collaborative proof-of-concept HSSE platform developed for PetroHorizon Sdn Bhd during an internship. It explores workplace safety monitoring through CCTV video analytics, computer vision modules and role-based interfaces. The system is still in development and is not a finished production product.",
    problem:
      "Workplace safety monitoring often depends on manual observation. The platform explores how CCTV analytics can support HSSE teams with detection, recognition and live camera monitoring.",
    objectives: [
      "Support workplace safety monitoring through CCTV video analytics.",
      "Provide interfaces for different system users, including administrators, HSSE personnel, supervisors and site workers.",
      "Integrate computer vision modules for recognition, detection and camera monitoring.",
      "Connect monitoring features with backend APIs and a PostgreSQL database.",
    ],
    features: [
      "Facial Recognition.",
      "PPE Detection.",
      "Inappropriate Behaviour Detection.",
      "People on Board (POB).",
      "Motion Detection.",
      "Live Camera Monitoring.",
    ],
    process: [
      "Worked as part of a team on the HSSE platform during the PetroHorizon internship.",
      "Contributed to role-based web interfaces and dashboards.",
      "Worked with Python-based computer vision components, including YOLO detection modules.",
      "Integrated facial recognition using YuNet for face detection and SFace for face recognition.",
      "Contributed to live camera streaming, camera monitoring and motion-related monitoring logic.",
      "Used PostgreSQL through Neon and Git as part of the development workflow.",
    ],
    contributions: [
      "Contributed to user interface design and implementation.",
      "Worked on facial recognition using YuNet and SFace.",
      "Contributed to live camera streaming and monitoring functionality.",
      "Worked on motion detection.",
      "Contributed to API, database and module integration.",
    ],
    collaborationNote:
      "Proof of concept for PetroHorizon Sdn Bhd. This collaborative internship project is not finished. The platform and backend architecture were developed with a team. The contribution notes describe individual contributions only.",
    screenshots: [
      { label: "Platform dashboard placeholder" },
      { label: "Camera monitoring placeholder" },
      { label: "Recognition module placeholder" },
    ],
  },
  {
    slug: "nutriscan",
    name: "NutriScan",
    category: "Final Year Project / Mobile Application",
    year: "Final Year Project",
    shortDescription:
      "A mobile nutrition and food-tracking application designed to help users identify food, understand nutritional information and track meals.",
    technologies: [
      "SwiftUI",
      "SwiftData",
      "Python",
      "YOLO11-Seg",
      "Nutrition API",
    ],
    github: pendingGithub,
    demo: pendingDemo,
    overview:
      "NutriScan is an iOS nutrition and food-tracking application. It uses computer vision to recognise and segment food items from a meal image, then connects those results with nutritional information so users can review meals and track intake.",
    problem:
      "Manually logging meals can be time-consuming, and it is not always easy to identify food items or estimate nutritional content from a plate. The project explores a mobile workflow that starts from a meal image and continues into nutrition details and meal history.",
    objectives: [
      "Recognise and segment multiple food items from a meal image.",
      "Present food-specific nutritional information such as calories and protein.",
      "Support meal history and tracking on a mobile device.",
      "Use body metrics and fitness goals to support daily calorie and macronutrient targets.",
    ],
    features: [
      "Food recognition and image segmentation.",
      "Nutrition information integration.",
      "Meal history and tracking.",
      "Body metrics and fitness-related calculations.",
      "Mobile interface development with SwiftUI.",
    ],
    process: [
      "Developed a YOLO11-Seg-based food recognition model in Python.",
      "Evaluated the model using precision, recall, F1-score and mean Average Precision (mAP).",
      "Integrated recognition results with nutritional information from a food database or API.",
      "Built the iOS interface in SwiftUI and stored local application data with SwiftData.",
      "Implemented body metrics setup, fitness goal selection, food scanning, meal preview, dashboard and meal history.",
    ],
    contributions: [
      "Developed the YOLO11-Seg food recognition and segmentation workflow.",
      "Integrated nutritional information with recognised food items.",
      "Built personalised nutrition features using body metrics and fitness goals, including bulking, cutting and maintenance.",
      "Developed the SwiftUI interface and SwiftData local storage.",
    ],
    evaluationNote:
      "Reported model evaluation figures: F1-score 48.52% and mAP@50 44.61%. These values describe performance during project evaluation. They are not production-level accuracy figures.",
    screenshots: [
      { label: "App dashboard placeholder" },
      { label: "Food scan result placeholder" },
      { label: "Meal history placeholder" },
    ],
  },
  {
    slug: "waste-sorting-dobot",
    name: "Automated Waste Sorting using Dobot Magician",
    category: "Internship / Robotics and Computer Vision",
    year: "2023–2024",
    shortDescription:
      "A recyclable-material detection and automated sorting project involving computer vision and robotic arm integration.",
    technologies: ["Python", "YOLOv8", "Dobot Magician"],
    github: pendingGithub,
    demo: pendingDemo,
    overview:
      "This internship project at SDEC combined a YOLOv8 recyclable-material detector with a Dobot Magician robotic arm to demonstrate automated sorting into designated bins.",
    problem:
      "Sorting recyclable materials by hand is repetitive. The project explored whether object detection could identify material types and pass those results to a robotic arm for a simple sorting demonstration.",
    objectives: [
      "Detect recyclable materials such as plastic, aluminium and paper.",
      "Connect computer vision outputs with robotic arm movement.",
      "Demonstrate an automated sorting workflow.",
    ],
    features: [
      "Recyclable-material detection.",
      "Computer vision integration.",
      "Robotic arm coordination.",
      "Automated sorting workflow.",
    ],
    process: [
      "Developed a Python-based computer vision prototype using YOLOv8.",
      "Trained or applied detection for recyclable materials including plastic, aluminium and paper.",
      "Integrated object-detection outputs with a Dobot Magician robotic arm.",
      "Demonstrated sorting of detected materials into designated bins.",
    ],
    contributions: [
      "Developed the YOLOv8-based recyclable-material detection solution.",
      "Worked with Dobot Magician robotic arm integration for automated sorting.",
    ],
    screenshots: [
      { label: "Detection output placeholder" },
      { label: "Robotic sorting setup placeholder" },
    ],
  },
  {
    slug: "waste-classification-cnn",
    name: "Waste Classification using CNN",
    category: "Machine Learning",
    year: "Academic project",
    shortDescription:
      "A machine learning project involving the development and training of a CNN model to classify waste images into different categories.",
    technologies: ["Python", "CNN", "Deep Learning"],
    github: pendingGithub,
    demo: pendingDemo,
    overview:
      "This academic machine learning project focused on preparing waste images and training a convolutional neural network to classify them into different categories. It is a separate project from the Dobot Magician sorting work.",
    problem:
      "Waste images vary in lighting, background and object appearance. The project explored a CNN-based approach to categorise those images after dataset preparation and preprocessing.",
    objectives: [
      "Prepare and preprocess a waste image dataset.",
      "Develop and train a CNN classification model.",
      "Classify waste images into different categories.",
    ],
    features: [
      "Image dataset preparation.",
      "Image preprocessing.",
      "CNN model development and training.",
      "Waste image classification.",
    ],
    process: [
      "Prepared a waste image dataset for classification.",
      "Performed image preprocessing and data augmentation.",
      "Developed and trained a CNN model in Python.",
      "Explored model optimisation to improve classification performance.",
    ],
    contributions: [
      "Developed and trained a CNN-based image-classification model in Python.",
      "Performed dataset preprocessing and augmentation.",
      "Explored model optimisation during training.",
    ],
    screenshots: [
      { label: "Dataset sample placeholder" },
      { label: "Classification result placeholder" },
    ],
  },
];

export const otherProjects: OtherProject[] = [
  {
    slug: "gajahsafe",
    name: "GajahSafe",
    shortDescription: "Animal detection system using Python and computer vision.",
    technologies: ["Python", "Computer Vision"],
    details: [
      "Contributed to GajahSafe during the Satok Bridge Digital internship.",
      "The system focused on elephant detection, with other animals also considered.",
    ],
  },
  {
    slug: "dof-water-quality",
    name: "DOF Water Quality Monitoring",
    shortDescription:
      "Water-quality monitoring project involving IoT and data monitoring.",
    technologies: ["IoT", "Data Monitoring"],
    details: [
      "Participated in a water-quality monitoring system for the Department of Fisheries (DOF).",
      "Work involved water-quality monitoring and data-related development.",
    ],
  },
  {
    slug: "medaid",
    name: "MedAid",
    shortDescription:
      "Symptom checker and clinic booking application using Node.js and MySQL.",
    technologies: ["Node.js", "MySQL"],
    details: [
      "Contributed to a healthcare assistant application with interactive symptom assessment and clinic appointment booking.",
      "Worked with Node.js backend components and a MySQL database for application logic, patient-related records and appointment information.",
    ],
  },
  {
    slug: "careaid",
    name: "CareAid",
    shortDescription:
      "Web-based clinic management application using PHP and Oracle Database.",
    technologies: ["PHP", "Oracle Database"],
    details: [
      "Developed a web-based clinic management application using PHP, HTML and CSS.",
      "Designed relational database structures and implemented database operations using Oracle Database.",
    ],
  },
  {
    slug: "trifty",
    name: "Trifty",
    shortDescription: "Thrift-store e-commerce website.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    details: [
      "Developed a thrift-store e-commerce website using HTML, CSS, JavaScript, PHP and MySQL.",
      "Included user authentication and dynamic product catalogues.",
    ],
  },
  {
    slug: "contact-management",
    name: "Personal Contact Management System",
    shortDescription: "Java and Android contact management application.",
    technologies: ["Java", "Android", "SQLite"],
    details: [
      "Developed a Java-based Android application for personal contact management.",
      "Implemented CRUD operations with SQLite local storage.",
    ],
  },
  {
    slug: "orderlu",
    name: "OrderLu",
    shortDescription: "UI/UX design and application prototyping.",
    technologies: ["UI/UX", "Prototyping"],
    details: [
      "Contributed to UI/UX design and application prototyping for the OrderLu web application during the Satok Bridge Digital internship.",
    ],
  },
  {
    slug: "aquadata",
    name: "AquaData",
    shortDescription:
      "IoT-based rural infrastructure monitoring using AWS and IoT technologies.",
    technologies: ["AWS", "IoT"],
    details: [
      "Participated in an IoT-based rural infrastructure monitoring project.",
      "Work included AWS cloud services, IoT data pipelines, field visits and infrastructure maintenance activities in rural Samarahan.",
    ],
  },
];

export function getFeaturedProject(slug: string) {
  return featuredProjects.find((project) => project.slug === slug);
}

export function getOtherProject(slug: string) {
  return otherProjects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs() {
  return [
    ...featuredProjects.map((project) => project.slug),
    ...otherProjects.map((project) => project.slug),
  ];
}

export function getAdjacentProjects(slug: string) {
  const featuredIndex = featuredProjects.findIndex((project) => project.slug === slug);
  if (featuredIndex >= 0) {
    return {
      previous: featuredProjects[featuredIndex - 1] ?? null,
      next: featuredProjects[featuredIndex + 1] ?? null,
    };
  }

  const otherIndex = otherProjects.findIndex((project) => project.slug === slug);
  if (otherIndex >= 0) {
    return {
      previous: otherProjects[otherIndex - 1] ?? null,
      next: otherProjects[otherIndex + 1] ?? null,
    };
  }

  return { previous: null, next: null };
}
