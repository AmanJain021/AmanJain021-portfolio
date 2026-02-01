// src/data/projects.ts
export type Project = {
  title: string;
  description: string;
  tags: string[];
  slug: string;
};

export const projects: Project[] = [
  {
    title: "MoodLogger",
    description:
      "A mood tracking and analysis system designed to explore emotional patterns using user-generated data.",
    tags: ["Data Analysis", "Visualization", "Python"],
    slug: "moodlogger",
  },
  {
    title: "Weather Visualization Dashboard",
    description:
      "Interactive dashboard for analyzing weather trends and patterns using historical data.",
    tags: ["Data Visualization", "EDA", "Dashboard"],
    slug: "weather-dashboard",
  },
  {
    title: "Library Management System",
    description:
      "A database-driven system for managing books, users, and transactions.",
    tags: ["SQL", "DBMS", "Backend"],
    slug: "library-management",
  },
];
