import { LevelData } from "./webDevLevels";

export const JAVA_LEVELS: Record<number, LevelData> = {
  15: {
    id: 15,
    language: "java",
    theme: "Strong Foundations & Syntax Basics",
    subtitle: "Level 1",
    title: "Intro to Java",
    description: "Learn about the JVM, bytecode, and basic Java syntax.",
    slides: [
      {
        title: "The JVM & Bytecode",
        content: "Java is 'Write Once, Run Anywhere.' Code is compiled into Bytecode, which runs on the Java Virtual Machine (JVM).",
        image: "/level1/what_is_code.png"
      },
      {
        title: "Strictly Typed",
        content: "Java is strictly typed. Every variable must have a declared type, and case sensitivity is crucial (e.g., String vs string).",
        image: "/level1/variables.png"
      },
      {
        title: "The Main Method",
        content: "Every Java application must have a 'main' method: public static void main(String[] args). This is where the quest begins!",
        image: "/level1/functions.png"
      }
    ],
    activities: [
      {
        id: "l15a1",
        type: "hangman",
        title: "Code Hangman",
        hint: "Java code is compiled into this intermediate format, which the JVM then executes.",
        answer: "BYTECODE",
        xp: 20
      },
      {
        id: "l15a2",
        type: "fixBug",
        title: "Fix The Bug",
        scenario: "The classic 'Hello World' is failing to compile because of a strictly-typed typo.",
        buggyCode: 'public static void main(string[] args) { ... }',
        fix: "String",
        xp: 20
      },
      {
        id: "l15a3",
        type: "mcq",
        title: "Multiple Choice",
        question: "In Java, which keyword is used to declare a variable whose value cannot be changed once initialized?",
        options: ["A) const", "B) static", "C) final", "D) immutable"],
        correctOption: "C) final",
        xp: 20
      },
      {
        id: "l15a4",
        type: "fillBlank",
        title: "Fill in the Blank",
        question: "Complete the standard command to print output to the console.",
        code: 'System.out._______("Welcome to Java!");',
        answer: "println",
        xp: 20
      },
      {
        id: "l15a5",
        type: "special",
        title: "Order the Blocks",
        question: "Arrange the lines to create a valid, runnable Java program.",
        order: [
          "public class Main {",
          "    public static void main(String[] args) {",
          "        System.out.println(\"Quest Started!\");",
          "    }",
          "}"
        ],
        xp: 20
      }
    ]
  },
  16: {
    id: 16,
    language: "java",
    theme: "The Blueprints of OOP",
    subtitle: "Level 2",
    title: "Classes & Objects",
    description: "Master the foundations of Object-Oriented Programming in Java.",
    slides: [
      {
        title: "Classes vs Objects",
        content: "A Class is a blueprint (like a 'Player' template). An Object is an instance created from that blueprint (like 'Player1').",
        image: "/level4/classes.png"
      },
      {
        title: "Encapsulation",
        content: "Encapsulation means hiding data by making fields private and providing public getters and setters.",
        image: "/level4/encapsulation.png"
      },
      {
        title: "Constructors",
        content: "A Constructor is a special method that initializes a new object. It has the same name as the class.",
        image: "/level4/constructor.png"
      }
    ],
    activities: [
      {
        id: "l16a1",
        type: "hangman",
        title: "Code Hangman",
        hint: "A special method inside a class that is automatically called when a new object is created.",
        answer: "CONSTRUCTOR",
        xp: 20
      },
      {
        id: "l16a2",
        type: "fixBug",
        title: "Fix The Bug",
        scenario: "Shadowing issue! The parameter health is hiding the class attribute.",
        buggyCode: 'public void setHealth(int health) { health = health; }',
        fix: "this.health = health",
        xp: 20
      },
      {
        id: "l16a3",
        type: "mcq",
        title: "Multiple Choice",
        question: "What is the best practice for protecting an object's internal data (Encapsulation)?",
        options: [
          "A) Make fields public",
          "B) Make fields private and provide getters/setters",
          "C) Make everything static"
        ],
        correctOption: "B) Make fields private and provide getters/setters",
        xp: 20
      },
      {
        id: "l16a4",
        type: "fillBlank",
        title: "Fill in the Blank",
        question: "Use the correct keyword to instantiate a new object from the Player class.",
        code: 'Player p1 = ______ Player("Hooman");',
        answer: "new",
        xp: 20
      },
      {
        id: "l16a5",
        type: "special",
        title: "Matching",
        question: "Match the Java access modifier to its visibility scope.",
        pairs: [
          { key: "public", value: "Visible to all classes" },
          { key: "private", value: "Visible ONLY in its own class" },
          { key: "protected", value: "Visible to same package and subclasses" }
        ],
        xp: 20
      }
    ]
  },
  17: {
    id: 17,
    language: "java",
    theme: "Sharing Behavior",
    subtitle: "Level 3",
    title: "Inheritance",
    description: "Learn how to reuse code and create hierarchies using Inheritance.",
    slides: [
      {
        title: "The 'is-a' Relationship",
        content: "Inheritance allows a subclass to inherit attributes and methods from a superclass (e.g., a Dog is-an Animal).",
        image: "/level4/inheritance.png"
      },
      {
        title: "The 'extends' Keyword",
        content: "Use 'extends' to inherit. The subclass gets everything public or protected from the parent.",
        image: "/level1/logic.png"
      },
      {
        title: "The 'super' Keyword",
        content: "Use 'super' to call a parent class constructor or method from within the subclass.",
        image: "/level1/functions.png"
      }
    ],
    activities: [
      {
        id: "l17a1",
        type: "hangman",
        title: "Code Hangman",
        hint: "The keyword used in a class declaration to inherit from a parent class.",
        answer: "EXTENDS",
        xp: 20
      },
      {
        id: "l17a2",
        type: "fixBug",
        title: "Fix The Bug",
        scenario: "The Warrior class is calling the parent constructor incorrectly.",
        buggyCode: 'public Warrior() { Character(100); }',
        fix: "super(100)",
        xp: 20
      },
      {
        id: "l17a3",
        type: "special",
        title: "True or False",
        question: "In Java, a single class can inherit from multiple parent classes (e.g., class Hero extends Human, MagicUser).",
        options: ["True", "False"],
        correctOption: "False",
        xp: 20
      },
      {
        id: "l17a4",
        type: "fillBlank",
        title: "Fill in the Blank",
        question: "Use the _____ keyword to explicitly call the parent's version of a method.",
        code: '_____.attack();',
        answer: "super",
        xp: 20
      },
      {
        id: "l17a5",
        type: "special",
        title: "Output Simulator",
        question: "What does this code print? (Dog inherits from Animal. Animal.speak() prints '...', Dog.speak() prints 'Woof').",
        code: 'Animal pet = new Dog();\npet.speak();',
        options: ["A) ...", "B) Woof", "C) Error"],
        correctOption: "B) Woof",
        xp: 20
      }
    ]
  },
  18: {
    id: 18,
    language: "java",
    theme: "Flexible, Decoupled Systems",
    subtitle: "Level 4",
    title: "Polymorphism & Interfaces",
    description: "Learn to write flexible code using Interfaces and Polymorphism.",
    slides: [
      {
        title: "Polymorphism",
        content: "Many forms! It allows you to treat objects of different types as objects of their common superclass or interface.",
        image: "/level1/logic.png"
      },
      {
        title: "Interfaces",
        content: "An Interface is a contract. It defines WHAT a class must do, but not HOW (e.g., 'Runnable', 'Flyable').",
        image: "/level4/interfaces.png"
      },
      {
        title: "Abstract Classes",
        content: "Abstract classes can't be instantiated. They are meant to be subclassed and can contain abstract methods (no body).",
        image: "/level4/abstract.png"
      }
    ],
    activities: [
      {
        id: "l18a1",
        type: "hangman",
        title: "Code Hangman",
        hint: "A core OOP pillar meaning 'many forms.'",
        answer: "POLYMORPHISM",
        xp: 20
      },
      {
        id: "l18a2",
        type: "fixBug",
        title: "Fix The Bug",
        scenario: "Mage wants to sign a contract to use the MagicUser interface.",
        buggyCode: 'public class Mage extends MagicUser { ... }',
        fix: "implements",
        xp: 20
      },
      {
        id: "l18a3",
        type: "mcq",
        title: "Multiple Choice",
        question: "Which annotation should you use when replacing a parent class's method with your own?",
        options: ["A) @Replace", "B) @Override", "C) @Super", "D) @Overload"],
        correctOption: "B) @Override",
        xp: 20
      },
      {
        id: "l18a4",
        type: "fillBlank",
        title: "Fill in the Blank",
        question: "Keyword for a method or class that has no implementation body.",
        code: 'public ________ void castSpell();',
        answer: "abstract",
        xp: 20
      },
      {
        id: "l18a5",
        type: "special",
        title: "Matching",
        question: "Distinguish between Overloading and Overriding.",
        pairs: [
          { key: "Overloading", value: "Same name, different parameters" },
          { key: "Overriding", value: "Same name & params, in a subclass" }
        ],
        xp: 20
      }
    ]
  },
  19: {
    id: 19,
    language: "java",
    theme: "Managing Runtime Errors",
    subtitle: "Level 5",
    title: "Exception Handling",
    description: "Handle errors gracefully using try-catch blocks and exceptions.",
    slides: [
      {
        title: "Try-Catch Blocks",
        content: "Wrap risky code in a 'try' block and handle errors in a 'catch' block to prevent crashes.",
        image: "/level1/logic.png"
      },
      {
        title: "The Finally Block",
        content: "The 'finally' block always runs, making it perfect for cleanup tasks like closing files or connections.",
        image: "/level1/functions.png"
      },
      {
        title: "Throwing Exceptions",
        content: "You can manually trigger an error using the 'throw' keyword if certain conditions (like invalid inputs) aren't met.",
        image: "/level1/variables.png"
      }
    ],
    activities: [
      {
        id: "l19a1",
        type: "hangman",
        title: "Code Hangman",
        hint: "The block of code that always executes after try-catch, used for cleanup.",
        answer: "FINALLY",
        xp: 20
      },
      {
        id: "l19a2",
        type: "fixBug",
        title: "Fix The Bug",
        scenario: "Python syntax in Java! Catching an error incorrectly.",
        buggyCode: 'try { int x = 10/0; } except (Exception e) { ... }',
        fix: "catch",
        xp: 20
      },
      {
        id: "l19a3",
        type: "mcq",
        title: "Multiple Choice",
        question: "Which exception is thrown if you call a method on a null object?",
        options: ["A) IllegalArgument", "B) IndexOutOfBounds", "C) NullPointerException"],
        correctOption: "C) NullPointerException",
        xp: 20
      },
      {
        id: "l19a4",
        type: "fillBlank",
        title: "Fill in the Blank",
        question: "Complete the code to manually trigger an error.",
        code: 'if (level < 1) { _____ new IllegalArgumentException(); }',
        answer: "throw",
        xp: 20
      },
      {
        id: "l19a5",
        type: "special",
        title: "Order the Blocks",
        question: "Structure a robust error-handling block.",
        order: [
          "try {",
          "    readFile(\"save.dat\");",
          "}",
          "catch (IOException e) {",
          "    System.out.println(\"File not found!\");",
          "}"
        ],
        xp: 20
      }
    ]
  }
};
