import { Chapter } from "@/types/tutorial";

export const CSS_CHAPTERS: Chapter[] = [
  {
    id: "css-intro",
    slug: "css-intro",
    title: "CSS Introduction & Syntax",
    section: "CSS Tutorial",
    summary: "CSS is the language we use to style an HTML document. CSS describes how HTML elements should be displayed.",
    content: [
      {
        heading: "What is CSS?",
        description: [
          "CSS stands for Cascading Style Sheets.",
          "CSS describes how HTML elements are to be displayed on screen, paper, or in other media.",
          "CSS saves a lot of work! It can control the layout of multiple web pages all at once."
        ],
        example: {
          title: "Simple CSS Rule",
          code: `body {\n  background-color: #f0f0f0;\n  font-family: Arial, sans-serif;\n}\n\nh1 {\n  color: #04AA6D;\n  text-align: center;\n}`,
          output: "Styled page with centered green heading and light background."
        },
        exercise: {
          question: "Which CSS property is used to change the background color of an element?",
          codeSnippet: "body {\n  ___-color: lightblue;\n}",
          correctAnswer: "background",
          hint: "The word starts with back."
        }
      }
    ]
  },
  {
    id: "css-box-model",
    slug: "css-box-model",
    title: "CSS Box Model",
    section: "CSS Tutorial",
    summary: "All HTML elements can be considered as boxes. In CSS, the term 'box model' is used when talking about design and layout.",
    content: [
      {
        heading: "The Box Model Parts",
        description: [
          "Content - The content of the box, where text and images appear.",
          "Padding - Clears an area around the content. The padding is transparent.",
          "Border - A border that goes around the padding and content.",
          "Margin - Clears an area outside the border. The margin is transparent."
        ],
        example: {
          title: "Box Model Styling",
          code: `div.card {\n  width: 300px;\n  padding: 20px;\n  border: 2px solid #04AA6D;\n  margin: 25px auto;\n}`,
          output: "Card rendered with 20px inner padding, green border, and 25px outer margin."
        },
        exercise: {
          question: "Set the top and bottom padding to 10px, and left and right padding to 20px.",
          codeSnippet: "div {\n  padding: 10px ___;\n}",
          correctAnswer: "20px",
          hint: "Provide the second value for horizontal padding."
        }
      }
    ]
  },
  {
    id: "css-flexbox",
    slug: "css-flexbox",
    title: "CSS Flexbox Layout",
    section: "CSS Tutorial",
    summary: "Flexbox layout module makes it easier to design flexible responsive layout structure without using float or positioning.",
    content: [
      {
        heading: "Flexbox Fundamentals",
        description: [
          "Set display: flex on the container element to enable flex context for all its direct children.",
          "Use justify-content to align items along the main axis (center, space-between, space-around).",
          "Use align-items to align items along the cross axis."
        ],
        example: {
          title: "Centering with Flexbox",
          code: `.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 200px;\n  background-color: #1d2a35;\n  color: white;\n}`,
          output: "Items perfectly centered both horizontally and vertically!"
        },
        exercise: {
          question: "Which value of display activates flexbox on a container?",
          codeSnippet: ".navbar {\n  display: ___;\n}",
          correctAnswer: "flex",
          hint: "The 4-letter layout value."
        }
      }
    ]
  }
];
