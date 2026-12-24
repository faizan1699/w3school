import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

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
  },
  createChapter({
    id: "css-animations",
    title: "CSS Transitions & Animations",
    section: "CSS Tutorial",
    summary:
      "Add purposeful motion with hover transitions, transforms, and keyframe animations while respecting reduced-motion preferences.",
    sections: [
      {
        heading: "Smooth Hover Transitions",
        description: [
          "The transition property animates changes to another CSS property over a duration.",
          "Transition transform instead of width or height when possible because transforms are cheaper to animate.",
          "Keep durations short for interface feedback, usually between 150ms and 300ms."
        ],
        code: `.card {\n  padding: 24px;\n  border-radius: 16px;\n  background: white;\n  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12);\n  transition: transform 180ms ease, box-shadow 180ms ease;\n}\n\n.card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 16px 32px rgba(15, 23, 42, 0.18);\n}`,
        output: "The card lifts slightly and deepens its shadow on hover.",
        notes: [
          "Hover effects should enhance an interface, not be the only way to access information.",
          "Use ease-out for elements entering the screen and ease-in for elements leaving."
        ],
        exercise: {
          question: "Which property animates a change from one CSS state to another over time?",
          codeSnippet: ".button {\n  ___: background-color 200ms ease;\n}",
          correctAnswer: "transition",
          hint: "It starts with trans."
        }
      },
      {
        heading: "Keyframes and Reduced Motion",
        description: [
          "The @keyframes rule defines the stages of an animation, and animation applies it to an element.",
          "Name keyframes with a descriptive name so the intent is clear in larger stylesheets.",
          "Respect the prefers-reduced-motion media query by removing non-essential movement."
        ],
        code: `@keyframes fade-up {\n  from {\n    opacity: 0;\n    transform: translateY(12px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n\n.notice {\n  animation: fade-up 300ms ease-out both;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .notice {\n    animation: none;\n  }\n}`,
        output: "The notice fades and slides into place unless reduced motion is enabled.",
        notes: [
          "Use animation-fill-mode: both when the final state must remain after the animation ends.",
          "Avoid infinite animations near body text because they can distract readers."
        ]
      }
    ]
  }),
  createChapter({
    id: "css-positioning",
    title: "CSS Positioning & Layers",
    section: "CSS Tutorial",
    summary: "Control element placement and stacking with static, relative, absolute, fixed, and sticky positioning.",
    sections: [
      {
        heading: "Positioning elements and managing z-index",
        description: [
          "position: relative keeps an element in normal flow and lets its offsets shift visually; it also creates a containing block for absolute children.",
          "position: absolute removes an element from flow and places it relative to the nearest positioned ancestor.",
          "position: fixed stays attached to the viewport, while sticky behaves relative until a scroll threshold is reached."
        ],
        code: `.card {\n  position: relative;\n  padding: 1rem;\n}\n\n.badge {\n  position: absolute;\n  top: 0.5rem;\n  right: 0.5rem;\n  z-index: 2;\n}\n\n.toolbar {\n  position: sticky;\n  top: 0;\n}`,
        output: "The badge sits at the top-right corner of its card and the toolbar sticks to the top while scrolling.",
        notes: [
          "z-index only applies to positioned elements or elements in a stacking context.",
          "Keep sticky elements from being blocked by an ancestor with overflow: hidden."
        ],
        exercise: {
          question: "Which position value removes an element from normal flow relative to its positioned ancestor?",
          codeSnippet: ".badge {\n  position: ___;\n  top: 0;\n}",
          correctAnswer: "absolute",
          hint: "It is not fixed to the viewport."
        }
      }
    ]
  }),
  createChapter({
  "id": "css-grid",
  "title": "CSS Grid Layout",
  "section": "CSS Tutorial",
  "summary": "Build two-dimensional page layouts with CSS Grid tracks, gaps, and responsive areas.",
  "sections": [
    {
      "heading": "Defining rows and columns",
      "description": [
        "Set display: grid on a container, then define columns with grid-template-columns and rows with grid-template-rows.",
        "repeat(auto-fit, minmax(180px, 1fr)) creates as many equal columns as fit while each stays at least 180px wide.",
        "Place an item across tracks with grid-column or grid-row, or use named grid-template-areas for page layouts."
      ],
      "code": ".gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 1rem;\n}\n\n.gallery .featured {\n  grid-column: span 2;\n}",
      "output": "Cards arrange in responsive columns; the featured card spans two columns when space allows.",
      "notes": [
        "Use gap instead of margins on grid children to keep spacing consistent between tracks.",
        "Grid handles page-level two-dimensional layout, while Flexbox is ideal for aligning items within one row or column."
      ],
      "exercise": {
        "question": "Which CSS property defines the columns of a grid container?",
        "codeSnippet": ".layout { display: grid; ___: 1fr 2fr; }",
        "correctAnswer": "grid-template-columns",
        "hint": "The property combines grid, template, and columns."
      }
    }
  ]
}),
  createChapter({
  "id": "css-custom-properties",
  "title": "CSS Custom Properties & Theming",
  "section": "CSS Tutorial",
  "summary": "Share colors, spacing, and themes with CSS variables that cascade through your components.",
  "sections": [
    {
      "heading": "Variables that participate in the cascade",
      "description": [
        "Custom properties begin with two dashes and are read with var(), so one token can drive many declarations.",
        "Custom properties inherit, which makes it easy to override a theme on a container or a data-theme attribute.",
        "Provide a fallback such as var(--brand, #04aa6d) when a component may render without the variable defined."
      ],
      "code": ":root {\n  --brand: #04aa6d;\n  --surface: #ffffff;\n  --text: #0f172a;\n  --radius: 0.75rem;\n}\n\n.card {\n  background: var(--surface);\n  color: var(--text);\n  border: 1px solid color-mix(in srgb, var(--brand) 25%, white);\n  border-radius: var(--radius);\n  padding: 1rem;\n}\n\n[data-theme=\"dark\"] {\n  --surface: #0f172a;\n  --text: #e2e8f0;\n}",
      "output": "Cards share one set of tokens; switching data-theme to dark updates surface and text colors without duplicating rules.",
      "notes": [
        "Scope variables to a component when only that component should inherit the override.",
        "Use custom properties for design tokens, not for every one-off value; too many global variables become hard to audit."
      ],
      "exercise": {
        "question": "Which CSS function reads a custom property inside a declaration?",
        "codeSnippet": ".card { color: ___(--text); }",
        "correctAnswer": "var",
        "hint": "It wraps the custom property name."
      }
    }
  ]
}),
  createChapter(  {
    "id": "css-responsive-design",
    "title": "CSS Responsive Design & Media Queries",
    "section": "CSS Tutorial",
    "summary": "Build layouts that adapt across screen sizes with fluid sizing, media queries, and responsive images.",
    "sections": [
      {
        "heading": "Media queries and breakpoints",
        "description": [
          "A media query applies rules only when conditions match, such as min-width: 48rem or prefers-color-scheme: dark.",
          "Start with mobile-first base styles and add min-width queries as space becomes available; breakpoints should follow content needs rather than specific devices.",
          "Use clamp() and relative units for type and spacing so values scale smoothly between bounds."
        ],
        "code": ".cards {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: 1fr;\n}\n\nh1 {\n  font-size: clamp(1.75rem, 1.2rem + 2vw, 3rem);\n}\n\n@media (min-width: 48rem) {\n  .cards {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n\n@media (min-width: 64rem) {\n  .cards {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}",
        "output": "Cards stack on small screens, become two columns at 48rem, and three columns at 64rem while the heading scales fluidly.",
        "notes": [
          "Write media queries near the component or section they modify so responsive overrides are easy to find.",
          "Prefer modern range syntax such as (width <= 30rem) when all target browsers support it."
        ],
        "exercise": {
          "question": "Which media query feature matches when the viewport is at least 48rem wide?",
          "codeSnippet": "@media (___: 48rem) { ... }",
          "correctAnswer": "min-width",
          "hint": "It sets a lower bound on the viewport width."
        }
      },
      {
        "heading": "Responsive media and user preferences",
        "description": [
          "Set max-width: 100% and height: auto on images so they shrink inside fluid containers without distortion.",
          "Use srcset and sizes on images or <picture> for art direction so the browser downloads an appropriate asset.",
          "Respect user preferences with prefers-reduced-motion and prefers-color-scheme, and keep tap targets comfortably large."
        ],
        "code": "img {\n  max-width: 100%;\n  height: auto;\n  border-radius: 0.75rem;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *,\n  *::before,\n  *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n    scroll-behavior: auto !important;\n  }\n}\n\n.button {\n  min-height: 44px;\n  padding: 0.75rem 1.25rem;\n}",
        "output": "Large images shrink within their container, motion is minimized when requested, and touch targets stay at least 44 pixels tall.",
        "notes": [
          "Intrinsic dimensions or aspect-ratio help reserve space for images and prevent layout shift while they load.",
          "Avoid disabling zoom; accessible responsive design should still allow users to magnify text."
        ],
        "exercise": {
          "question": "Which media feature asks whether the user prefers less animation?",
          "codeSnippet": "@media (___: reduce) { ... }",
          "correctAnswer": "prefers-reduced-motion",
          "hint": "Its name combines prefers with reduced motion."
        }
      }
    ]
  })
];
