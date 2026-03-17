/**
 * Module and Level Configuration
 * Contains all module metadata, level descriptions, and structure
 */

export type Module = {
  id: string;
  title: string;
  description: string;
  image: string;
  levels: number[];
};

export type LevelDescription = {
  level: number;
  title: string;
  description: string;
};

export const modules: Module[] = [
  {
    id: "intro-programming",
    title: "Intro to Programming",
    description: "Foundations of coding, variables, loops, logic, and computational thinking.",
    image: "/modules/intro.png",
    levels: [1, 2, 3, 4],
  },
  {
    id: "web-development",
    title: "Web Development",
    description: "Building websites with HTML, CSS, JavaScript, and responsive design.",
    image: "/modules/web.png",
    levels: [5, 6, 7, 8, 9],
  },
  {
    id: "python-mastery",
    title: "Python Mastery",
    description: "Learn Python from scratch: data types, functions, modules, and scripting.",
    image: "/modules/python.png",
    levels: [10, 11, 12, 13, 14],
  },
  {
    id: "java-oop",
    title: "Java & OOP",
    description: "Object-oriented programming concepts using Java: classes, inheritance, polymorphism.",
    image: "/modules/java.png",
    levels: [15, 16, 17, 18, 19],
  },
  {
    id: "system-c-cpp",
    title: "C & C++ Programming",
    description: "Low-level system programming, memory management, pointers, and performance.",
    image: "/modules/cpp.png",
    levels: [20, 21, 22, 23, 24],
  },
  {
    id: "dsa-algorithms",
    title: "Data Structures & Algorithms",
    description: "Mastering arrays, trees, graphs, sorting, and problem-solving techniques.",
    image: "/modules/dsa.png",
    levels: [25, 26, 27, 28, 29],
  },
];

export const levelDescriptions: Record<number, LevelDescription> = {
  // Module 1: Intro to Programming
  1: {
    level: 1,
    title: "What is Programming?",
    description: "Understand the basics of how computers execute instructions.",
  },
  2: {
    level: 2,
    title: "Variables & Data Types",
    description: "Learn how to store and manipulate basic data values.",
  },
  3: {
    level: 3,
    title: "Control Flow & Logic",
    description: "If/else statements and making decisions in code.",
  },
  4: {
    level: 4,
    title: "Loops & Iteration",
    description: "Automate repetitive tasks using for and while loops.",
  },
  // Module 2: Web Development
  5: {
    level: 5,
    title: "HTML Basics",
    description: "Structure web pages with standard HTML tags.",
  },
  6: {
    level: 6,
    title: "CSS Styling",
    description: "Make websites look beautiful with colors, fonts, and layouts.",
  },
  7: {
    level: 7,
    title: "JavaScript Fundamentals",
    description: "Add interactivity to your static webpages.",
  },
  8: {
    level: 8,
    title: "DOM Manipulation",
    description: "Dynamically changing HTML elements using JavaScript.",
  },
  9: {
    level: 9,
    title: "Responsive Web Design",
    description: "Creating sites that work on both mobile and desktop.",
  },
  // Module 3: Python Mastery
  10: {
    level: 10,
    title: "Python Syntax Basics",
    description: "Writing your first Python script and understanding indentation.",
  },
  11: {
    level: 11,
    title: "Lists & Dictionaries",
    description: "Working with Python's versatile data collections.",
  },
  12: {
    level: 12,
    title: "Functions & Scope",
    description: "Writing reusable blocks of code and variable scope.",
  },
  13: {
    level: 13,
    title: "File Handling",
    description: "Reading from and writing to text and CSV files.",
  },
  14: {
    level: 14,
    title: "Modules & APIs",
    description: "Importing libraries and making HTTP requests.",
  },
  // Module 4: Java & OOP
  15: {
    level: 15,
    title: "Intro to Java",
    description: "Compilation, the JVM, and standard Java syntax.",
  },
  16: {
    level: 16,
    title: "Classes & Objects",
    description: "The foundations of object-oriented design.",
  },
  17: {
    level: 17,
    title: "Inheritance",
    description: "Creating class hierarchies to share behavior.",
  },
  18: {
    level: 18,
    title: "Polymorphism & Interfaces",
    description: "Writing flexible, decoupled OOP systems.",
  },
  19: {
    level: 19,
    title: "Exception Handling",
    description: "Catching and managing runtime errors gracefully.",
  },
  // Module 5: C & C++ Programming
  20: {
    level: 20,
    title: "C Essentials",
    description: "Basic syntax, types, and the compilation model.",
  },
  21: {
    level: 21,
    title: "Pointers & Memory",
    description: "Direct RAM access, allocation, and understanding pointers.",
  },
  22: {
    level: 22,
    title: "Arrays & Strings in C",
    description: "Managing contiguous memory blocks.",
  },
  23: {
    level: 23,
    title: "C++ Additions",
    description: "Moving from procedural C to object-oriented C++.",
  },
  24: {
    level: 24,
    title: "STL (Standard Template Library)",
    description: "Using vectors, maps, and built-in C++ algorithms.",
  },
  // Module 6: Data Structures & Algorithms
  25: {
    level: 25,
    title: "Big O Notation",
    description: "Analyzing algorithm time and space complexity.",
  },
  26: {
    level: 26,
    title: "Stacks & Queues",
    description: "LIFO and FIFO data management structures.",
  },
  27: {
    level: 27,
    title: "Linked Lists",
    description: "Dynamic memory structures beyond arrays.",
  },
  28: {
    level: 28,
    title: "Trees & Graphs",
    description: "Hierarchical data modeling and traversing networks.",
  },
  29: {
    level: 29,
    title: "Sorting & Searching",
    description: "Quick sort, merge sort, and binary search techniques.",
  },
};

/**
 * Get the module that contains a specific level
 */
export function getModuleForLevel(level: number): Module | undefined {
  return modules.find((module) => module.levels.includes(level));
}

/**
 * Get all levels for a module
 */
export function getLevelsForModule(moduleId: string): number[] {
  const module = modules.find((m) => m.id === moduleId);
  return module?.levels || [];
}

/**
 * Get level description
 */
export function getLevelDescription(level: number): LevelDescription | undefined {
  return levelDescriptions[level];
}

