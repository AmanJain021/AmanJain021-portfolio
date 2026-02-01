// src/data/projectDetails.ts
export const projectDetails = {
  moodlogger: {
    title: "MoodLogger",
    overview:
      "MoodLogger is a system designed to track and analyze user moods over time to identify emotional patterns and trends.",
    problem:
      "Understanding emotional patterns is difficult without structured data. This project aims to convert subjective moods into analyzable data.",
    approach: [
      "Collected and structured mood-related data",
      "Performed exploratory data analysis to identify trends",
      "Visualized emotional patterns over time",
    ],
    tools: ["Python", "Pandas", "Matplotlib"],
    results:
      "The analysis revealed recurring emotional trends and highlighted how mood changes over time.",
  },

  "weather-dashboard": {
    title: "Weather Visualization Dashboard",
    overview:
      "An interactive dashboard to analyze historical weather data and uncover trends.",
    problem:
      "Raw weather datasets are large and difficult to interpret without visual analysis.",
    approach: [
      "Cleaned and preprocessed weather datasets",
      "Performed exploratory data analysis",
      "Built visualizations to identify trends and anomalies",
    ],
    tools: ["Python", "EDA", "Visualization"],
    results:
      "Clear seasonal trends and temperature variations were identified across years.",
  },

  "library-management": {
    title: "Library Management System",
    overview:
      "A database-driven application to manage books, users, and lending operations.",
    problem:
      "Manual record-keeping is inefficient and error-prone for library operations.",
    approach: [
      "Designed relational database schema",
      "Implemented CRUD operations",
      "Ensured data consistency and integrity",
    ],
    tools: ["SQL", "DBMS", "Backend"],
    results:
      "Improved efficiency and accuracy of library record management.",
  },
};
