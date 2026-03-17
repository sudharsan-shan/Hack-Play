import { LevelData } from "./webDevLevels";

export const PYTHON_LEVELS: Record<number, LevelData> = {
  10: {
    id: 10,
    language: "python",
    theme: "Clean Code & Indentation",
    subtitle: "Level 1",
    title: "Python Syntax Basics",
    description: "Master the foundations of Python syntax and the importance of indentation.",
    slides: [
      {
        title: "Hello Python!",
        content: "Python is a high-level, interpreted language known for its readability. It's used in everything from web dev to AI.",
        image: "/level1/what_is_code.png"
      },
      {
        title: "The Power of Whitespace",
        content: "Unlike other languages that use curly braces {}, Python uses indentation (whitespace) to define code blocks.",
        image: "/level1/logic.png"
      },
      {
        title: "PEP 8",
        content: "PEP 8 is the official style guide for Python code. It helps keep code consistent and readable for everyone.",
        image: "/level2/html_css_js.png"
      }
    ],
    activities: [
      {
        id: "l10a1",
        type: "hangman",
        title: "Code Hangman",
        hint: "Python uses this instead of curly braces {} to group blocks of code together.",
        answer: "INDENTATION",
        xp: 20
      },
      {
        id: "l10a2",
        type: "fixBug",
        title: "Fix The Bug",
        scenario: "You're trying to display a welcome message, but Python 3 is throwing a SyntaxError.",
        buggyCode: 'print "Welcome to Code Quest!"',
        fix: 'print("Welcome to Code Quest!")',
        xp: 20
      },
      {
        id: "l10a3",
        type: "mcq",
        title: "Multiple Choice",
        question: "Which of the following is a valid, PEP-8 compliant variable name in Python?",
        options: ["A) 1st_player", "B) player-name", "C) player_name", "D) PlayerName"],
        correctOption: "C) player_name",
        xp: 20
      },
      {
        id: "l10a4",
        type: "fillBlank",
        title: "Fill in the Blank",
        question: "Complete the code to ask the user for their character's name.",
        code: 'name = _____("Enter your character name: ")',
        answer: "input",
        xp: 20
      },
      {
        id: "l10a5",
        type: "special",
        title: "Matching",
        question: "Match the Python value to its correct data type.",
        pairs: [
          { key: '"100"', value: "str (String)" },
          { key: "100", value: "int (Integer)" },
          { key: "100.0", value: "float (Float)" }
        ],
        xp: 20
      }
    ]
  },
  11: {
    id: 11,
    language: "python",
    theme: "Managing Data Collections",
    subtitle: "Level 2",
    title: "Lists & Dictionaries",
    description: "Learn how to store and manage groups of data efficiently in Python.",
    slides: [
      {
        title: "Python Lists",
        content: "Lists are ordered, mutable collections of items. They are one of the most used data structures in Python.",
        image: "/level1/variables.png"
      },
      {
        title: "Dictionaries",
        content: "Dictionaries store data in key-value pairs (like a real dictionary). They are fast and flexible.",
        image: "/level1/logic.png"
      },
      {
        title: "Tuples",
        content: "Tuples are like lists, but they are immutable—meaning they cannot be changed after creation.",
        image: "/level2/box_model.png"
      }
    ],
    activities: [
      {
        id: "l11a1",
        type: "hangman",
        title: "Code Hangman",
        hint: "A built-in data structure in Python that is like a list, but immutable.",
        answer: "TUPLE",
        xp: 20
      },
      {
        id: "l11a2",
        type: "fixBug",
        title: "Fix The Bug",
        scenario: "You want to print the last item in your inventory, but you get an IndexError.",
        buggyCode: 'inventory = ["Sword", "Shield", "Potion"]; print(inventory[3])',
        fix: "inventory[2]",
        xp: 20
      },
      {
        id: "l11a3",
        type: "mcq",
        title: "Multiple Choice",
        question: 'How do you add a new key-value pair ("health": 100) to an existing dictionary called player?',
        options: [
          'A) player.add("health", 100)',
          'B) player["health"] = 100',
          'C) player.push({"health": 100})'
        ],
        correctOption: 'B) player["health"] = 100',
        xp: 20
      },
      {
        id: "l11a4",
        type: "fillBlank",
        title: "Fill in the Blank",
        question: "You found a new item! Complete the method to add it to the end of your list.",
        code: 'inventory.______("Magic Key")',
        answer: "append",
        xp: 20
      },
      {
        id: "l11a5",
        type: "special",
        title: "Output Simulator",
        question: "What will this code print to the console?",
        code: 'stats = {"strength": 10, "agility": 8}\nprint("strength" in stats)',
        options: ["A) 10", "B) True", "C) False", "D) Error"],
        correctOption: "B) True",
        xp: 20
      }
    ]
  },
  12: {
    id: 12,
    language: "python",
    theme: "Reusable Logic",
    subtitle: "Level 3",
    title: "Functions & Scope",
    description: "Write clean, reusable code with Python functions and understand scope.",
    slides: [
      {
        title: "Defining Functions",
        content: "Functions are blocks of code that only run when called. Use the 'def' keyword to define one.",
        image: "/level1/functions.png"
      },
      {
        title: "Parameters and Returns",
        content: "Functions can take data (parameters) and send data back (return).",
        image: "/level1/logic.png"
      },
      {
        title: "Variable Scope",
        content: "Variables defined inside a function are 'local' to that function and cannot be accessed outside.",
        image: "/level1/variables.png"
      }
    ],
    activities: [
      {
        id: "l12a1",
        type: "hangman",
        title: "Code Hangman",
        hint: "The keyword used inside a function to send a result back to whoever called it.",
        answer: "RETURN",
        xp: 20
      },
      {
        id: "l12a2",
        type: "fixBug",
        title: "Fix The Bug",
        scenario: "Your function definition is missing a critical piece of syntax.",
        buggyCode: 'def heal_player(current_hp, heal_amount)\n    current_hp += heal_amount',
        fix: ":",
        xp: 20
      },
      {
        id: "l12a3",
        type: "mcq",
        title: "Multiple Choice",
        question: "If you create a variable inside a function, can you use it outside of that function?",
        options: [
          "A) Yes, variables are always global.",
          "B) No, the variable has local scope."
        ],
        correctOption: "B) No, the variable has local scope.",
        xp: 20
      },
      {
        id: "l12a4",
        type: "fillBlank",
        title: "Fill in the Blank",
        question: "Define the function signature for calculating damage.",
        code: '___ calculate_damage(base, multiplier):',
        answer: "def",
        xp: 20
      },
      {
        id: "l12a5",
        type: "special",
        title: "Order the Blocks",
        question: "Arrange the lines so the function is defined, called, and printed.",
        order: [
          "def get_level(xp):",
          "    return xp // 100",
          "my_level = get_level(250)",
          "print(my_level)"
        ],
        xp: 20
      }
    ]
  },
  13: {
    id: 13,
    language: "python",
    theme: "Saving the Game State",
    subtitle: "Level 4",
    title: "File Handling",
    description: "Learn how to read and write data to files in Python.",
    slides: [
      {
        title: "Reading Files",
        content: "Use open('file.txt', 'r') to read data. The 'with' statement is best as it closes the file automatically.",
        image: "/level1/logic.png"
      },
      {
        title: "Writing and Appending",
        content: "'w' overwrites the file, while 'a' appends new data to the end.",
        image: "/level1/functions.png"
      },
      {
        title: "Tabular Data",
        content: "Python has built-in modules like 'csv' to work with spreadsheets and structured data.",
        image: "/level1/variables.png"
      }
    ],
    activities: [
      {
        id: "l13a1",
        type: "hangman",
        title: "Code Hangman",
        hint: 'The file mode "a" stands for this, meaning it will add new data to the end.',
        answer: "APPEND",
        xp: 20
      },
      {
        id: "l13a2",
        type: "fixBug",
        title: "Fix The Bug",
        scenario: "You are trying to save the high score, but you get a not writable error.",
        buggyCode: 'file = open("save.txt", "r"); file.write("Score: 500")',
        fix: '"w"',
        xp: 20
      },
      {
        id: "l13a3",
        type: "special",
        title: "True or False",
        question: 'When you open a file using the "with open" statement, you do not need to manually call f.close().',
        options: ["True", "False"],
        correctOption: "True",
        xp: 20
      },
      {
        id: "l13a4",
        type: "fillBlank",
        title: "Fill in the Blank",
        question: "Complete the line to read all the text from the file.",
        code: 'with open("lore.txt", "r") as f: text = f.____()',
        answer: "read",
        xp: 20
      },
      {
        id: "l13a5",
        type: "mcq",
        title: "Multiple Choice",
        question: "Which built-in library is best for reading and writing tabular data in Python?",
        options: ["A) math", "B) random", "C) csv", "D) sys"],
        correctOption: "C) csv",
        xp: 20
      }
    ]
  },
  14: {
    id: 14,
    language: "python",
    theme: "Expanding Your Arsenal",
    subtitle: "Level 5",
    title: "Modules & APIs",
    description: "Use external libraries and interact with web APIs.",
    slides: [
      {
        title: "Standard Library",
        content: "Python comes with 'batteries included'—modules like math, datetime, and random are ready to use.",
        image: "/level1/functions.png"
      },
      {
        title: "pip and Packages",
        content: "Use 'pip' to install over 300,000 external packages from the Python Package Index (PyPI).",
        image: "/level1/logic.png"
      },
      {
        title: "Working with APIs",
        content: "Connect your Python apps to the world by making HTTP requests to external APIs.",
        image: "/level2/html_css_js.png"
      }
    ],
    activities: [
      {
        id: "l14a1",
        type: "hangman",
        title: "Code Hangman",
        hint: "The keyword used to bring external libraries or modules into your script.",
        answer: "IMPORT",
        xp: 20
      },
      {
        id: "l14a2",
        type: "fixBug",
        title: "Fix The Bug",
        scenario: "You imported math, but your attempt to use Pi is throwing an error.",
        buggyCode: 'import math; print(Math.pi)',
        fix: "math.pi",
        xp: 20
      },
      {
        id: "l14a3",
        type: "mcq",
        title: "Multiple Choice",
        question: "What is the command-line tool used to install external Python packages?",
        options: ["A) npm", "B) pip", "C) get", "D) install"],
        correctOption: "B) pip",
        xp: 20
      },
      {
        id: "l14a4",
        type: "fillBlank",
        title: "Fill in the Blank",
        question: "Complete the code to make an HTTP GET request.",
        code: 'response = requests.____("https://api.github.com")',
        answer: "get",
        xp: 20
      },
      {
        id: "l14a5",
        type: "special",
        title: "Matching",
        question: "Match the common API response code to its meaning.",
        pairs: [
          { key: "200", value: "OK / Success" },
          { key: "404", value: "Not Found" },
          { key: "500", value: "Internal Server Error" }
        ],
        xp: 20
      }
    ]
  }
};
