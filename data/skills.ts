export interface Skills {
  programming: {
    proficient: string[];
    familiar: string[];
  };
  libraries: {
    proficient: string[];
    familiar: string[];
  };
  frameworks: string[];
  tools: string[];
  achievements: string[];
  teaching: Teaching[];
  coursework: {
    computerScience: string[];
    artificialIntelligence: string[];
    outOfDiscipline: string[];
  };
}

export interface Teaching {
  role: string;
  course: string;
  period: string;
  bullets: string[];
  logo: string;
}

export const skills: Skills = {
  programming: {
    proficient: ["C", "C++", "Python", "MySQL", "Dart"],
    familiar: ["Java", "JavaScript", "Scala"],
  },
  libraries: {
    proficient: [
      "Numpy",
      "Pandas",
      "Keras",
      "PyTorch",
      "TensorFlow",
      "PySpark",
      "Scikit-Learn",
      "NLTK",
    ],
    familiar: ["Spark", "Speech Recognition", "OpenCV"],
  },
  frameworks: ["Flask", "Django", "Flutter"],
  tools: [
    "Jupyter Notebook",
    "Apache Zeppelin",
    "Git, GitLab",
    "Eclipse",
    "Netbeans",
    "Tableau",
  ],
  achievements: [
    "Secured Department Change to 'Computer Science & Engineering' with Institute Rank 12 among 1465 students (Top 1%) in first year",
    "Recipient of Sunil Kanti Dant Memorial Award for excellence in 'English for Communication'",
    "Achieved Global Rank 12 in CodeChef Starters Challenge Sept 2021",
    "Achieved Rank 148/20,785 in Sept Long Challenge 2021 (Username: abohra)",
    "Silver Medalist in Facebook Hack Coding Challenge 2021",
  ],
  teaching: [
    {
      role: "Teaching Assistant",
      course: "Machine Learning, CS60050",
      period: "Jan 2023 - Apr 2023",
      logo: "/images/teaching/iit_kgp.png",
      bullets: [
        "Facilitated discussions and provided clarifications on complex machine learning concepts to students",
        "Designed ML assignments and provided constructive feedback on problem-solving, algorithm selection, and code optimization",
      ],
    },
    {
      role: "Teaching Assistant",
      course: "Compilers Lab, CS31003",
      period: "Aug 2022 - Nov 2022",
      logo: "/images/teaching/iit_kgp.png",
      bullets: [
        "Coordinated lab sessions for a class of 120 students, overseeing the setup, assessment, and resolution of queries related to assignments",
        "Set practice problems and conducted viva exams",
      ],
    },
    {
      role: "Student Mentor",
      course: "Student Welfare Group, IIT KGP",
      period: "Jul 2020 - Jun 2022",
      logo: "/images/teaching/swg.png",
      bullets: [
        "Mentor for 5 junior batch students, offering guidance on academic and personal matters as their first point of contact",
        "Helped mentees adjust to campus life and navigate academics as they settled into the institute",
      ],
    },
    {
      role: "Head of Analytics",
      course: "Business Club, IIT KGP",
      period: "Jul 2020 - Jun 2021",
      logo: "/images/teaching/bclub.jpg",
      bullets: [
        "Spearheaded development of a data-driven feedback system to improve the learning experience and educational value of knowledge sessions",
        "Published a module explaining Deep Learning in depth for the KGP community, achieving 2.4x campus outreach",
      ],
    },
    {
      role: "Subhead",
      course: "Business Club, IIT KGP",
      period: "Jul 2019 - Jun 2020",
      logo: "/images/teaching/bclub.jpg",
      bullets: [
        "Organized the 1st International Edition of Indian Case Challenge, one of Asia's largest case study competitions, with 1,700+ participants",
        "Speaker at biweekly knowledge sessions on machine learning algorithms such as Regression, Clustering, etc.",
      ],
    },
  ],
  coursework: {
    computerScience: [
      "Algorithms & Data Structures",
      "Software Engineering",
      "Discrete Structures",
      "Formal Language & Automata Theory",
      "Computer Architecture & Organization",
      "Compilers",
      "Operating Systems",
      "Computer Networks",
      "Database Management Systems",
      "Principles of Programming Languages",
      "Theory of Computation",
    ],
    artificialIntelligence: [
      "Probability & Statistics",
      "Introduction to Artificial Intelligence",
      "AI: Foundations & Applications",
      "AI for Economics",
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing",
      "Image Processing",
      "Generative & Graphical Models for ML",
      "Big Data Processing",
      "Dependable and Secure AI-ML",
    ],
    outOfDiscipline: [
      "Transforming self to nurture leadership traits",
      "Positive Psychology",
      "Marketing and Market Research",
      "Technology for special needs education",
      "German",
    ],
  },
};
