export type ActivityType = 'hangman' | 'fixBug' | 'mcq' | 'fillBlank' | 'special';

export interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  question?: string;
  code?: string;
  hint?: string;
  answer?: string;
  scenario?: string;
  buggyCode?: string;
  fix?: string;
  options?: string[];
  correctOption?: string;
  pairs?: { key: string, value: string }[];
  order?: string[];
  xp: number;
}

export interface SlideData {
  title: string;
  content: string;
  image: string;
}

export interface LevelData {
  id: number;
  language: string;
  theme: string;
  title: string;
  subtitle: string;
  description: string;
  slides: SlideData[];
  activities: Activity[];
}

export const WEB_DEV_LEVELS: Record<number, LevelData> = {
  5: {
    id: 5,
    language: "webdev",
    theme: "Building the Skeleton",
    subtitle: "Level 5",
    title: "HTML Basics",
    description: "Learn how to structure your web pages with HTML elements.",
    slides: [
      {
        title: "What is HTML?",
        content: "HTML (HyperText Markup Language) is the standard markup language for documents designed to be displayed in a web browser. It provides the structure of the page.",
        image: "/level1/what_is_code.png"
      },
      {
        title: "Tags and Elements",
        content: "HTML uses 'tags' like <h1>, <p>, and <div> to mark up different types of content. Most tags come in pairs: an opening tag and a closing tag.",
        image: "/level1/functions.png"
      },
      {
        title: "The HTML Skeleton",
        content: "Every HTML page follows a basic structure: <!DOCTYPE html>, <html>, <head> (for metadata), and <body> (for visible content).",
        image: "/level2/html_css_js.png"
      }
    ],
    activities: [
      {
        id: "l5a1",
        type: "hangman",
        title: "Code Hangman",
        hint: "The 'H' and 'T' in HTML stand for this word, which means text containing links to other texts.",
        answer: "HYPERTEXT",
        xp: 20
      },
      {
        id: "l5a2",
        type: "fixBug",
        title: "Fix The Bug",
        scenario: "The image isn't loading on the page! Find the attribute error.",
        buggyCode: '<img href="hero.png" alt="Player Avatar">',
        fix: "src",
        xp: 20
      },
      {
        id: "l5a3",
        type: "mcq",
        title: "Multiple Choice",
        question: "You want to create a numbered leaderboard. Which HTML tag should you wrap your list items (<li>) in?",
        options: ["A) <ul>", "B) <nl>", "C) <ol>", "D) <list>"],
        correctOption: "C) <ol>",
        xp: 20
      },
      {
        id: "l5a4",
        type: "fillBlank",
        title: "Fill in the Blank",
        question: "Complete the code to make the text 'Start Quest' a clickable link to /dashboard.",
        code: '<a _____="/dashboard">Start Quest</a>',
        answer: "href",
        xp: 20
      },
      {
        id: "l5a5",
        type: "special",
        title: "Order the Blocks",
        question: "Arrange these fundamental HTML tags in the correct structural order from top to bottom.",
        order: ["1. <!DOCTYPE html>", "2. <html>", "3. <head>", "4. <body>"],
        xp: 20
      }
    ]
  },
  6: {
    id: 6,
    language: "webdev",
    theme: "Painting the Canvas",
    subtitle: "Level 6",
    title: "CSS Styling",
    description: "Style your web pages with colors, fonts, and layouts using CSS.",
    slides: [
      {
        title: "What is CSS?",
        content: "CSS (Cascading Style Sheets) describes how HTML elements are to be displayed on screen. It handles the 'look and feel' of your website.",
        image: "/level2/css_selectors.png"
      },
      {
        title: "Selectors and Properties",
        content: "CSS uses selectors to target HTML elements and properties like 'color' or 'font-size' to change their appearance.",
        image: "/level2/box_model.png"
      },
      {
        title: "The Box Model",
        content: "Every element is a box. The Box Model consists of: Content, Padding (inside), Border, and Margin (outside).",
        image: "/level2/layout.png"
      }
    ],
    activities: [
      {
        id: "l6a1",
        type: "hangman",
        title: "Code Hangman",
        hint: "The CSS property used to change the color behind an element's text.",
        answer: "BACKGROUND",
        xp: 20
      },
      {
        id: "l6a2",
        type: "fixBug",
        title: "Fix The Bug",
        scenario: "You added <div class=\"boss-health\">, but your CSS isn't targeting it!",
        buggyCode: 'boss-health { background-color: red; }',
        fix: ".boss-health",
        xp: 20
      },
      {
        id: "l6a3",
        type: "mcq",
        title: "Multiple Choice",
        question: "Which CSS property is used to create space outside an element's border, pushing other elements away?",
        options: ["A) padding", "B) margin", "C) spacing", "D) border-width"],
        correctOption: "B) margin",
        xp: 20
      },
      {
        id: "l6a4",
        type: "fillBlank",
        title: "Fill in the Blank",
        question: "You want to use a flexible layout. Complete the property name.",
        code: ".container { display: _____; justify-content: center; }",
        answer: "flex",
        xp: 20
      },
      {
        id: "l6a5",
        type: "special",
        title: "Matching",
        question: "Match the CSS selector symbol to what it targets in the HTML.",
        pairs: [
          { key: ". (Dot)", value: "Targets a class" },
          { key: "# (Hash)", value: "Targets an id" },
          { key: "* (Asterisk)", value: "Targets all elements" }
        ],
        xp: 20
      }
    ]
  },
  7: {
    id: 7,
    language: "webdev",
    theme: "Adding the Brains",
    subtitle: "Level 7",
    title: "JavaScript Fundamentals",
    description: "Make your web pages interactive with JavaScript logic.",
    slides: [
      {
        title: "What is JavaScript?",
        content: "JavaScript is the programming language of the web. It allows you to create dynamic content, control multimedia, and more.",
        image: "/level1/functions.png"
      },
      {
        title: "Variables: let vs const",
        content: "Use 'let' for variables that can change and 'const' for variables that stay the same.",
        image: "/level1/variables.png"
      },
      {
        title: "Arrays and Functions",
        content: "Arrays store lists of data. Functions are reusable blocks of code that perform specific tasks.",
        image: "/level1/logic.png"
      }
    ],
    activities: [
      {
        id: "l7a1",
        type: "hangman",
        title: "Code Hangman",
        hint: "A fundamental data type in JavaScript that can only hold one of two values: true or false.",
        answer: "BOOLEAN",
        xp: 20
      },
      {
        id: "l7a2",
        type: "fixBug",
        title: "Fix The Bug",
        scenario: "Your player's score needs to increase, but the console is throwing a TypeError: Assignment to constant variable.",
        buggyCode: 'const score = 10; score = score + 5;',
        fix: "let score = 10",
        xp: 20
      },
      {
        id: "l7a3",
        type: "mcq",
        title: "Multiple Choice",
        question: "You have an array of inventory items: let bag = [\"Sword\", \"Shield\", \"Potion\"]. How do you access \"Sword\"?",
        options: ["A) bag[1]", "B) bag[0]", "C) bag.first()", "D) bag[\"Sword\"]"],
        correctOption: "B) bag[0]",
        xp: 20
      },
      {
        id: "l7a4",
        type: "fillBlank",
        title: "Fill in the Blank",
        question: "Complete the function so it outputs a value back to where it was called.",
        code: "function calculateDamage(attack, defense) { ______ attack - defense; }",
        answer: "return",
        xp: 20
      },
      {
        id: "l7a5",
        type: "special",
        title: "Output Simulator",
        question: "What will the following code print to the console?",
        code: "let level = 5; console.log(\"Level \" + level + 1);",
        options: ["A) Level 6", "B) Level 51", "C) Error"],
        correctOption: "B) Level 51",
        xp: 20
      }
    ]
  },
  8: {
    id: 8,
    language: "webdev",
    theme: "Controlling the Webpage",
    subtitle: "Level 8",
    title: "DOM Manipulation",
    description: "Learn how JavaScript interacts with the HTML Document Object Model.",
    slides: [
      {
        title: "What is the DOM?",
        content: "The DOM (Document Object Model) is a tree-like representation of your web page that JavaScript can modify.",
        image: "/level2/html_css_js.png"
      },
      {
        title: "Selecting Elements",
        content: "Use methods like getElementById() or querySelector() to find elements on the page.",
        image: "/level2/css_selectors.png"
      },
      {
        title: "Event Listeners",
        content: "Event listeners allow your code to respond to user actions like clicks, keyboard presses, or form submissions.",
        image: "/level1/functions.png"
      }
    ],
    activities: [
      {
        id: "l8a1",
        type: "hangman",
        title: "Code Hangman",
        hint: "The global JavaScript object that represents your entire HTML webpage.",
        answer: "DOCUMENT",
        xp: 20
      },
      {
        id: "l8a2",
        type: "fixBug",
        title: "Fix The Bug",
        scenario: "You want the attackEnemy function to run when the button is clicked, but it's running immediately on page load!",
        buggyCode: 'attackBtn.addEventListener("click", attackEnemy());',
        fix: "attackEnemy",
        xp: 20
      },
      {
        id: "l8a3",
        type: "mcq",
        title: "Multiple Choice",
        question: "Which method is best for selecting the first element on the page that has the class .player-card?",
        options: ["A) getElementById()", "B) querySelectorAll()", "C) querySelector()"],
        correctOption: "C) querySelector()",
        xp: 20
      },
      {
        id: "l8a4",
        type: "fillBlank",
        title: "Fill in the Blank",
        question: "Change the text inside the <h1 id=\"title\"> element to \"Victory!\".",
        code: "document.getElementById(\"title\").___________ = \"Victory!\";",
        answer: "textContent",
        xp: 20
      },
      {
        id: "l8a5",
        type: "special",
        title: "Order the Blocks",
        question: "Put these steps in the correct order to create a new <div> and make it appear on the webpage.",
        order: [
          "let newDiv = document.createElement(\"div\");",
          "newDiv.textContent = \"I am new here!\";",
          "document.body.appendChild(newDiv);"
        ],
        xp: 20
      }
    ]
  },
  9: {
    id: 9,
    language: "webdev",
    theme: "Adapting to Any Screen",
    subtitle: "Level 9",
    title: "Responsive Web Design",
    description: "Build layouts that work beautifully on phones, tablets, and desktops.",
    slides: [
      {
        title: "What is Responsive Design?",
        content: "Responsive Web Design is about using HTML and CSS to automatically resize, hide, shrink, or enlarge a website to make it look good on all devices.",
        image: "/level2/layout.png"
      },
      {
        title: "Media Queries",
        content: "Media queries allow you to apply different styles based on the device's characteristics, like screen width.",
        image: "/level2/css_selectors.png"
      },
      {
        title: "Flexible Layouts",
        content: "Use tools like Flexbox and CSS Grid along with relative units (%, rem, vh) instead of fixed widths (px).",
        image: "/level2/box_model.png"
      }
    ],
    activities: [
      {
        id: "l5a1",
        type: "hangman",
        title: "Code Hangman",
        hint: "The user's visible area of a web page, which varies depending on the device (mobile, tablet, desktop).",
        answer: "VIEWPORT",
        xp: 20
      },
      {
        id: "l5a2",
        type: "fixBug",
        title: "Fix The Bug",
        scenario: "Your media query is breaking the rest of your CSS file because of a syntax error.",
        buggyCode: '@media screen and (max-width: 768px) { .sidebar { display: none; }',
        fix: "}",
        xp: 20
      },
      {
        id: "l5a3",
        type: "mcq",
        title: "Multiple Choice",
        question: "Which CSS unit of measurement is relative to the root <html> element's font size, making it great for responsive typography?",
        options: ["A) px", "B) vh", "C) rem", "D) pt"],
        correctOption: "C) rem",
        xp: 20
      },
      {
        id: "l5a4",
        type: "fillBlank",
        title: "Fill in the Blank",
        question: "You have a flex container with 5 items. Complete the code so the items drop to a new line if the screen is too narrow.",
        code: ".inventory-grid { display: flex; flex-_____: wrap; }",
        answer: "wrap",
        xp: 20
      },
      {
        id: "l5a5",
        type: "special",
        title: "True or False",
        question: "\"Mobile-first design\" means you should write your CSS targeting large desktop screens first, and then use media queries to scale it down for phones.",
        options: ["True", "False"],
        correctOption: "False",
        xp: 20
      }
    ]
  }
};
