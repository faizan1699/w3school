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
  }),
  createChapter({
    id: "css-container-queries",
    title: "CSS Container Queries",
    section: "CSS Tutorial",
    summary: "Build reusable components that respond to their own container size with container-type, container-name, and @container rules.",
    sections: [
      {
        heading: "Why container queries?",
        description: [
          "Media queries respond to the viewport, but a card in a narrow sidebar may need a different layout even on a wide desktop screen.",
          "Container queries let a component respond to the inline size of its nearest query container. Set container-type on the wrapper, then write an @container rule for its children."
        ],
        code: `.card-list {
  container-type: inline-size;
  container-name: cards;
  display: grid;
  gap: 1rem;
}

.card {
  display: grid;
  gap: 0.75rem;
  padding: 1rem;
  background: white;
  border-radius: 1rem;
}

@container cards (min-width: 32rem) {
  .card {
    grid-template-columns: 8rem 1fr;
    align-items: center;
  }
}`,
        output: "Cards stack vertically while the list is narrow. When the list container is at least 32rem wide, each card switches to a two-column layout.",
        notes: [
          "Apply container-type to the wrapper whose size should drive the breakpoint, not automatically to every component.",
          "Inline-size containment is usually the safest starting point because it enables width queries without changing block sizing."
        ],
        exercise: {
          question: "Which CSS property turns an element into a size query container?",
          codeSnippet: ".card-list { ___: inline-size; }",
          correctAnswer: "container-type",
          hint: "It defines the type of containment used for queries."
        }
      },
      {
        heading: "Naming and scoping containers",
        description: [
          "A named container prevents a nested component from accidentally matching an outer container.",
          "Use container-name when several containers could be ancestors of the same element, then reference that name after @container."
        ],
        code: `.layout {
  display: grid;
  grid-template-columns: 16rem 1fr;
  gap: 1.5rem;
}

.sidebar {
  container-type: inline-size;
  container-name: sidebar;
}

.sidebar .badge {
  display: block;
  padding: 0.5rem;
}

@container sidebar (min-width: 14rem) {
  .sidebar .badge {
    display: flex;
    justify-content: space-between;
  }
}`,
        output: "Badges in the sidebar stack while the sidebar is narrow, then align label and value horizontally once the sidebar container reaches 14rem.",
        notes: [
          "The optional container-name lets you target a specific ancestor instead of the nearest query container.",
          "Keep container names descriptive and local to the component so future layout changes are easier to reason about."
        ],
        exercise: {
          question: "Which at-rule applies styles when a named container meets a width condition?",
          codeSnippet: "@___ sidebar (min-width: 14rem) { ... }",
          correctAnswer: "container",
          hint: "It is the container query counterpart to @media."
        }
      },
      {
        heading: "Responsive component patterns",
        description: [
          "Container queries work well with fluid typography and intrinsic layout so a component adapts smoothly between breakpoints.",
          "Use clamp for spacing and minmax in grids, then add a container query only when the layout needs a structural change."
        ],
        code: `.profile-grid {
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  gap: clamp(0.75rem, 2cqi, 1.5rem);
}

.profile-summary {
  padding: clamp(1rem, 3cqi, 2rem);
}

@container (min-width: 45rem) {
  .profile-summary {
    display: grid;
    grid-template-columns: 6rem 1fr auto;
    align-items: center;
  }
}`,
        output: "The profile grid automatically fits as many columns as the container allows, while the summary becomes a three-column row only in a wide container.",
        notes: [
          "Use cqi units for spacing tied to container width and clamp to keep values within readable limits.",
          "Always test components in narrow and wide containers; a component that only looks right at full viewport width is not truly reusable."
        ],
        exercise: {
          question: "Which unit represents one percent of a query container's inline size?",
          codeSnippet: "gap: clamp(0.75rem, 2___, 1.5rem);",
          correctAnswer: "cqi",
          hint: "The i stands for inline size."
        }
      }
    ]
  }),
  createChapter({
    id: "css-selectors-specificity",
    title: "CSS Selectors & Specificity",
    section: "CSS Tutorial",
    summary: "Combine selectors precisely, predict cascade winners with specificity, and keep styles maintainable with cascade layers.",
    sections: [
      {
        heading: "Selector types and combinators",
        description: [
          "Type selectors target elements, class selectors target reusable groups, and attribute or pseudo-class selectors match state such as disabled or hover.",
          "Combinators describe relationships: a space selects descendants, > selects direct children, + selects the next sibling, and ~ selects later siblings.",
          "Pseudo-elements such as ::first-letter and ::before style a generated part of an element rather than the whole element."
        ],
        code: `<article class="card">
  <h2 class="card__title">CSS Selectors</h2>
  <p>Learn <a href="/css">CSS</a> step by step.</p>
</article>

<style>
  .card > .card__title { color: #0f766e; }
  .card p { line-height: 1.6; }
  .card a:hover,
  .card a:focus-visible { text-decoration: underline; }
  .card p::first-letter { font-weight: 700; }
</style>`,
        output: "The card title is teal, the paragraph has comfortable line height, links underline on hover or keyboard focus, and the first letter is bold.",
        notes: [
          "Prefer classes over long descendant chains because short selectors are cheaper to match and less fragile when markup changes.",
          "Test keyboard focus styles alongside hover styles so interactive elements remain usable without a mouse."
        ],
        exercise: {
          question: "Which combinator selects only direct children of an element?",
          codeSnippet: ".card ___ .card__title { color: #0f766e; }",
          correctAnswer: ">",
          hint: "It is the child combinator character."
        }
      },
      {
        heading: "How the cascade calculates specificity",
        description: [
          "Specificity is compared as a three-part score for IDs, classes or attributes or pseudo-classes, and elements or pseudo-elements; inline styles sit above all selector scores.",
          "When two selectors have the same specificity, the later rule in source order wins unless an earlier declaration uses !important.",
          ":where() always contributes zero specificity, which makes it useful for resets and defaults that components can easily override."
        ],
        code: `/* (0,1,1): one class, one element */
.card p { color: #334155; }

/* (0,1,1): same score, later source order wins */
.card > p { color: #1d4ed8; }

/* (1,0,1): one ID beats any number of classes */
#featured p { color: #b91c1c; }

/* (0,0,1): :where() adds zero specificity */
:where(#featured) p { color: #0f766e; }`,
        output: "The paragraph inside #featured renders dark red because the ID selector outranks the class and :where() rules.",
        notes: [
          "Avoid !important for ordinary styling; it breaks the normal cascade and forces future overrides to escalate specificity.",
          "Use browser devtools to inspect which rule wins and why rather than guessing from file order."
        ],
        exercise: {
          question: "Which pseudo-class function wraps selectors so they add zero specificity?",
          codeSnippet: "___ (#featured) p { color: #0f766e; }",
          correctAnswer: ":where",
          hint: "It is the zero-specificity counterpart to :is()."
        }
      },
      {
        heading: "Keeping selectors maintainable",
        description: [
          "Cascade layers declared with @layer set the priority order between groups of styles, regardless of how specific selectors are inside each layer.",
          "A common layer order is reset, components, and utilities; unlayered styles outrank layered styles, so place third-party overrides intentionally.",
          "Keep component selectors flat and predictable, and use :where() in resets so component classes do not need !important to override defaults."
        ],
        code: `@layer reset, components, utilities;

@layer reset {
  :where(button, input, select) { font: inherit; }
}

@layer components {
  .button {
    padding: 0.5rem 1rem;
    border: 1px solid #0f766e;
    background: #ffffff;
  }
}

@layer utilities {
  .button--primary { background: #0f766e; color: #ffffff; }
}`,
        output: "The utility layer wins over the component layer when both target the button, even though each rule has the same selector specificity.",
        notes: [
          "Declare the layer order once at the top of the stylesheet so later layer blocks cannot accidentally change priority.",
          "Use devtools to confirm the winning layer when debugging overrides across component and utility styles."
        ],
        exercise: {
          question: "Which at-rule declares the priority order of cascade layers?",
          codeSnippet: "___ reset, components, utilities;",
          correctAnswer: "@layer",
          hint: "It is the cascade layer rule."
        }
      }
    ]
  }),
  createChapter({
    id: "css-scroll-snap-overflow",
    title: "CSS Scroll Snap & Overflow",
    section: "CSS Tutorial",
    summary: "Control scrolling regions with overflow, snap carousel items into place, and keep scrollable panels readable and accessible.",
    sections: [
      {
        heading: "Scroll containers and overflow",
        description: [
          "overflow controls what happens when content exceeds a box. overflow-x: auto adds horizontal scrolling only when needed, while overflow: hidden clips content and can make it unreachable.",
          "overscroll-behavior: contain prevents scroll chaining to the page when an inner panel reaches its edge. scrollbar-gutter: stable reserves space so layout does not shift when a scrollbar appears."
        ],
        code: `.code-diff {
  max-width: 32rem;
  max-height: 12rem;
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
  padding: 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
}`,
        output: "Long code lines scroll inside the box without moving the page, and the scrollbar gutter prevents surrounding content from shifting.",
        notes: [
          "Avoid overflow: hidden on focusable or scrollable content; users may be unable to reach clipped items.",
          "Test scrollable regions with a keyboard and touch input, not only a mouse wheel or trackpad."
        ],
        exercise: {
          question: "Which overflow value shows scrollbars only when the content needs them?",
          codeSnippet: ".panel { overflow-y: ___; }",
          correctAnswer: "auto",
          hint: "It lets the browser decide whether a scrollbar is needed."
        }
      },
      {
        heading: "Snapping cards to scroll positions",
        description: [
          "scroll-snap-type: x mandatory on the scroll container and scroll-snap-align: center on each item make a horizontal carousel settle on card boundaries.",
          "Use scroll-padding on the container to keep snapped items clear of edges, scroll-margin on items for extra offset, and scroll-snap-stop: always to prevent fast swipes from skipping several cards."
        ],
        code: `.lesson-strip {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(16rem, 80%);
  gap: 1rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 1rem;
  padding: 1rem;
}

.lesson-card {
  scroll-snap-align: center;
  scroll-snap-stop: always;
}

.lesson-card:focus-visible {
  outline: 2px solid #0f766e;
  outline-offset: 2px;
}`,
        output: "Swiping or scrolling horizontally locks each lesson card near the center of the strip instead of stopping between cards.",
        notes: [
          "proximity is gentler than mandatory; use mandatory for carousels with clear item boundaries and proximity for long reading panels.",
          "Keep the scroll container keyboard-focusable and preserve a visible focus outline on cards."
        ],
        exercise: {
          question: "Which property on each card defines its snap position within the scroll container?",
          codeSnippet: ".lesson-card { scroll-___: center; }",
          correctAnswer: "snap-align",
          hint: "It combines snap with a word meaning alignment."
        }
      },
      {
        heading: "Vertical reading panels and accessibility",
        description: [
          "Vertical snap points work well for full-screen slide decks or step-by-step panels, while scroll-behavior: smooth animates programmatic jumps. Respect prefers-reduced-motion by disabling smooth scrolling.",
          "Snap positions should never hide important text or prevent normal reading. Keep sections shorter than the viewport or use proximity, and make previous and next controls available."
        ],
        code: `.steps {
  height: 100dvh;
  overflow-y: auto;
  scroll-snap-type: y mandatory;
  scroll-behavior: smooth;
}

.step {
  min-height: 100dvh;
  scroll-snap-align: start;
  display: grid;
  place-content: center;
  padding: 2rem;
}

@media (prefers-reduced-motion: reduce) {
  .steps { scroll-behavior: auto; }
}`,
        output: "Each step fills the viewport and snaps to the top as the learner scrolls; reduced-motion users jump instantly instead of animating.",
        notes: [
          "Use 100dvh rather than 100vh on mobile browsers whose address bar changes the visible viewport height.",
          "Avoid mandatory snapping on long articles where key paragraphs could be skipped; reserve it for designed panels or slides."
        ],
        exercise: {
          question: "Which media query should disable smooth scrolling for users who prefer less motion?",
          codeSnippet: "@media (prefers-reduced-___) { .steps { scroll-behavior: auto; } }",
          correctAnswer: "motion",
          hint: "It is the user preference for reduced animation."
        }
      }
    ]
  })
];
