import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

export const HTML_CHAPTERS: Chapter[] = [
  {
    id: "html-intro",
    slug: "html-intro",
    title: "HTML Introduction",
    section: "HTML Tutorial",
    summary: "HTML is the standard markup language for Web pages. With HTML you can create your own Website.",
    content: [
      {
        heading: "What is HTML?",
        description: [
          "HTML stands for Hyper Text Markup Language.",
          "HTML is the standard markup language for creating Web pages.",
          "HTML describes the structure of a Web page using markup tags.",
          "HTML elements are the building blocks of HTML pages."
        ],
        example: {
          title: "A Simple HTML Document",
          code: `<!DOCTYPE html>\n<html>\n<head>\n  <title>Page Title</title>\n</head>\n<body>\n  <h1>My First Heading</h1>\n  <p>My first paragraph in HTML.</p>\n</body>\n</html>`,
          output: "My First Heading\nMy first paragraph in HTML."
        },
        exercise: {
          question: "What declaration defines this document to be HTML5?",
          codeSnippet: "<!___ html>",
          correctAnswer: "DOCTYPE",
          hint: "DOCTYPE declaration"
        }
      }
    ]
  },
  {
    id: "html-elements",
    slug: "html-elements",
    title: "HTML Elements & Attributes",
    section: "HTML Tutorial",
    summary: "An HTML element is defined by a start tag, some content, and an end tag.",
    content: [
      {
        heading: "Headings, Paragraphs, and Attributes",
        description: [
          "HTML headings are defined with the <h1> to <h6> tags. <h1> defines the most important heading.",
          "HTML paragraphs are defined with the <p> tag.",
          "All HTML elements can have attributes that provide additional information about elements (like href, src, alt, class, id)."
        ],
        example: {
          title: "Links and Images in HTML",
          code: `<a href="https://www.w3schools.com">Visit W3Schools</a>\n<img src="logo.png" alt="W3Schools Logo" width="104" height="142">`,
          output: "Visit W3Schools [Image: W3Schools Logo]"
        },
        exercise: {
          question: "Which attribute specifies the destination URL of a link in an <a> tag?",
          codeSnippet: "<a ___=\"https://example.com\">Click here</a>",
          correctAnswer: "href",
          hint: "Hypertext reference"
        }
      }
    ]
  },
  {
    id: "html-forms",
    slug: "html-forms",
    title: "HTML Forms & Input Types",
    section: "HTML Tutorial",
    summary: "An HTML form is used to collect user input, which is most often sent to a server for processing.",
    content: [
      {
        heading: "Form Elements & Controls",
        description: [
          "The HTML <form> element defines a form that is used to collect user input.",
          "The <input> element is the most important form element with types like text, password, submit, checkbox, radio, email, and number."
        ],
        example: {
          title: "Login Form Example",
          code: `<form action="/submit" method="POST">\n  <label for="username">Username:</label>\n  <input type="text" id="username" name="username" placeholder="Enter username"><br><br>\n  <label for="pwd">Password:</label>\n  <input type="password" id="pwd" name="pwd"><br><br>\n  <input type="submit" value="Log In">\n</form>`,
          output: "Form rendered with Username, Password inputs and Submit button."
        },
        exercise: {
          question: "Specify the input type for entering passwords so characters are masked.",
          codeSnippet: "<input type=\"___\">",
          correctAnswer: "password",
          hint: "The type is password."
        }
      }
    ]
  },
  createChapter({
    id: "html-semantic-accessibility",
    title: "HTML Semantic Elements & Accessibility",
    section: "HTML Tutorial",
    summary:
      "Use meaningful HTML landmarks and accessible form patterns so every visitor can navigate and understand your page.",
    sections: [
      {
        heading: "Landmarks and Page Structure",
        description: [
          "Semantic elements such as header, nav, main, section, article, and footer describe the purpose of each region.",
          "Screen readers can jump between landmarks, which makes long pages easier to navigate.",
          "Use one main element per page and give each section a heading so the document outline stays clear."
        ],
        code: `<header>\n  <h1>Learning Hub</h1>\n  <nav aria-label="Main navigation">\n    <a href="/courses">Courses</a>\n  </nav>\n</header>\n<main>\n  <article>\n    <h2>HTML accessibility</h2>\n    <p>Semantic HTML makes pages easier to understand.</p>\n  </article>\n</main>\n<footer>Built for learners.</footer>`,
        output: "A page with a header, navigation, main article, and footer landmarks.",
        notes: [
          "Do not use a div when a semantic element already describes the content.",
          "Headings should follow a logical order instead of being chosen only for their size."
        ],
        exercise: {
          question: "Which element should wrap the unique main content of a page?",
          codeSnippet: "<___>\n  <h1>Lesson content</h1>\n</___>",
          correctAnswer: "main",
          hint: "The landmark is named main."
        }
      },
      {
        heading: "Accessible Forms and Images",
        description: [
          "Every form control needs a visible label connected with the for and id attributes.",
          "Images that communicate information need descriptive alt text; decorative images use an empty alt attribute.",
          "Use fieldset and legend to group related radio buttons or checkboxes."
        ],
        code: `<form>\n  <label for="email">Email address</label>\n  <input id="email" name="email" type="email" required>\n  <button type="submit">Subscribe</button>\n</form>\n<img src="chart.png" alt="Monthly lesson completions increased from 40 to 75.">`,
        output: "A labeled email field, a submit button, and an image with useful alt text.",
        notes: [
          "Placeholder text is not a replacement for a label because it disappears after typing.",
          "Add aria-describedby when an input needs extra instructions or error text."
        ]
      }
    ]
  }),
  createChapter({
    id: "html-tables-media",
    title: "HTML Tables & Media",
    section: "HTML Tutorial",
    summary: "Present structured data with accessible tables and embed images, audio, and video responsibly.",
    sections: [
      {
        heading: "Building data tables and embedding media",
        description: [
          "Use table, caption, thead, tbody, tr, th, and td to describe rows, headers, and data cells clearly.",
          "Images need a meaningful alt attribute unless they are purely decorative. Add width and height to reduce layout shifts.",
          "The video and audio elements support multiple sources plus fallback text for unsupported browsers."
        ],
        code: `<table>\n  <caption>Weekly study hours</caption>\n  <thead>\n    <tr><th scope="col">Day</th><th scope="col">Hours</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Monday</td><td>2</td></tr>\n  </tbody>\n</table>\n<img src="/diagram.png" alt="Lesson progress diagram" width="640" height="360">`,
        output: "An accessible two-column table with a caption and a labelled image.",
        notes: [
          "Do not use tables for page layout; use CSS Grid or Flexbox instead.",
          "Give media controls with the controls attribute so keyboard and screen-reader users can operate them."
        ],
        exercise: {
          question: "Which HTML element defines a header cell in a table?",
          codeSnippet: "<tr>___ scope=\"col\">Day</th></tr>",
          correctAnswer: "th",
          hint: "It stands for table header."
        }
      }
    ]
  }),
  createChapter({
  "id": "html-canvas-svg",
  "title": "HTML Canvas & SVG Graphics",
  "section": "HTML Tutorial",
  "summary": "Draw scalable vector graphics with SVG and dynamic bitmap graphics with HTML canvas.",
  "sections": [
    {
      "heading": "Vector graphics versus bitmap drawing",
      "description": [
        "SVG describes shapes as elements in the DOM, so they stay sharp at any zoom level and can be styled or accessed like other HTML.",
        "The canvas element exposes a bitmap surface through a JavaScript drawing context such as getContext(\"2d\").",
        "Redraw canvas content when its size changes, and add role or aria-label text when a graphic carries meaning."
      ],
      "code": "<svg width=\"120\" height=\"80\" role=\"img\" aria-label=\"Green badge\">\n  <rect width=\"120\" height=\"80\" rx=\"16\" fill=\"#04AA6D\" />\n  <text x=\"60\" y=\"47\" text-anchor=\"middle\" fill=\"white\" font-size=\"20\">SVG</text>\n</svg>\n\n<canvas id=\"chart\" width=\"120\" height=\"80\"></canvas>\n<script>\n  const ctx = document.getElementById(\"chart\").getContext(\"2d\");\n  ctx.fillStyle = \"#0f172a\";\n  ctx.fillRect(10, 10, 100, 60);\n</script>",
      "output": "An SVG badge and a dark rectangle drawn on the canvas appear side by side.",
      "notes": [
        "Prefer SVG for icons, logos, and diagrams that need crisp scaling or individual element styling.",
        "Prefer canvas for many animated or pixel-based objects where drawing everything in JavaScript is practical."
      ],
      "exercise": {
        "question": "Which HTML element provides a bitmap drawing surface controlled by JavaScript?",
        "codeSnippet": "<___ id=\"chart\" width=\"300\" height=\"150\"></___>",
        "correctAnswer": "canvas",
        "hint": "Its 2D context is created with getContext(\"2d\")."
      }
    }
  ]
}),
  createChapter({
  "id": "html-web-components",
  "title": "HTML Web Components",
  "section": "HTML Tutorial",
  "summary": "Create reusable custom elements with the Web Components browser APIs.",
  "sections": [
    {
      "heading": "Custom elements with lifecycle hooks",
      "description": [
        "A web component is a custom element class that extends HTMLElement and is registered with customElements.define.",
        "Custom element names must contain a hyphen, which prevents collisions with built-in HTML tags.",
        "Lifecycle callbacks such as connectedCallback run when the element is inserted, and Shadow DOM can encapsulate styles and markup."
      ],
      "code": "<lesson-badge language=\"JavaScript\" lessons=\"9\"></lesson-badge>\n\n<script>\n  class LessonBadge extends HTMLElement {\n    connectedCallback() {\n      const language = this.getAttribute(\"language\") ?? \"Course\";\n      const lessons = this.getAttribute(\"lessons\") ?? \"0\";\n      this.innerHTML = \"<strong>\" + language + \"</strong> - \" + lessons + \" lessons\";\n    }\n  }\n\n  customElements.define(\"lesson-badge\", LessonBadge);\n</script>",
      "output": "A custom lesson-badge element renders bold language text followed by the lesson count.",
      "notes": [
        "Use attributes for simple configuration and properties for richer JavaScript values.",
        "Shadow DOM is optional; use it when encapsulation is worth the extra styling and composition work."
      ],
      "exercise": {
        "question": "Which browser API registers a custom element class under a tag name?",
        "codeSnippet": "___ ( \"lesson-badge\", LessonBadge );",
        "correctAnswer": "customElements.define",
        "hint": "It is a method on the customElements registry."
      }
    }
  ]
}),
  createChapter({
    id: "html-seo-structured-data",
    title: "HTML SEO & Structured Data",
    section: "HTML Tutorial",
    summary: "Help search engines and social previews understand your pages with metadata, Open Graph tags, and JSON-LD structured data.",
    sections: [
      {
        heading: "Essential page metadata",
        description: [
          "Every page should have a unique title and a concise meta description that accurately summarize its content.",
          "A canonical link tells search engines which URL is preferred when the same content is reachable through several addresses."
        ],
        code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>JavaScript Arrays Tutorial | W3Schools</title>
  <meta name="description" content="Learn JavaScript arrays with interactive examples, exercises, and quizzes.">
  <link rel="canonical" href="https://example.com/tutorials/javascript/js-arrays">
</head>
<body>
  <h1>JavaScript Arrays</h1>
</body>
</html>`,
        output: "Search results can show a descriptive title and snippet, and crawlers know which page URL should be treated as canonical.",
        notes: [
          "Keep titles readable and specific; avoid repeating the same title and description across many pages.",
          "Use the same meta description for humans and search engines rather than keyword lists."
        ],
        exercise: {
          question: "Which meta tag provides the short summary shown in search results?",
          codeSnippet: "<meta name=\"___\" content=\"Learn JavaScript arrays.\">",
          correctAnswer: "description",
          hint: "It describes the page in one or two sentences."
        }
      },
      {
        heading: "Social sharing with Open Graph",
        description: [
          "Open Graph metadata controls how links look when shared on social platforms and chat apps.",
          "Provide an absolute image URL, a clear title, and a description so previews are useful even when the page is shared without context."
        ],
        code: `<meta property="og:type" content="article">
<meta property="og:title" content="JavaScript Arrays Tutorial">
<meta property="og:description" content="Interactive lessons, examples, and quizzes for JavaScript arrays.">
<meta property="og:url" content="https://example.com/tutorials/javascript/js-arrays">
<meta property="og:image" content="https://example.com/images/js-arrays-preview.png">
<meta name="twitter:card" content="summary_large_image">`,
        output: "Shared links display a rich preview with the article title, description, and a large image.",
        notes: [
          "Open Graph tags use the property attribute, while many Twitter tags use name.",
          "Test previews after changing tags because platforms cache old metadata for a while."
        ],
        exercise: {
          question: "Which HTML attribute names an Open Graph metadata tag?",
          codeSnippet: "<meta ___=\"og:title\" content=\"Lesson title\">",
          correctAnswer: "property",
          hint: "Open Graph tags do not use the name attribute."
        }
      },
      {
        heading: "Structured data with JSON-LD",
        description: [
          "JSON-LD describes entities such as courses, articles, and events in a format search engines can parse.",
          "Add a script element with type application/ld+json inside the head or body. Keep its data consistent with the visible page content."
        ],
        code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "JavaScript Arrays",
  "description": "Learn JavaScript array methods with interactive examples.",
  "provider": {
    "@type": "Organization",
    "name": "W3Schools Clone"
  },
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
}
</script>`,
        output: "Search engines can recognize the page as a free course and may display richer course information in search results.",
        notes: [
          "Structured data must describe content that is actually visible on the page; misleading markup can trigger manual penalties.",
          "Validate JSON-LD with a structured data testing tool before deploying it to production."
        ],
        exercise: {
          question: "Which JSON-LD property identifies the schema vocabulary?",
          codeSnippet: "{ '___': 'https://schema.org', '@type': 'Course' }",
          correctAnswer: "@context",
          hint: "It starts with an at sign."
        }
      }
    ]
  }),
  createChapter({
    id: "html-forms-validation",
    title: "HTML Form Validation",
    section: "HTML Tutorial",
    summary: "Guide users with built-in HTML validation attributes, constraint checks, and accessible error messages before submitting forms.",
    sections: [
      {
        heading: "Built-in constraints with required and type",
        description: [
          "The required attribute prevents an empty submission, while type=\"email\", type=\"url\", and type=\"number\" enable format and range checks without extra JavaScript.",
          "minlength and maxlength limit text length, and min, max, and step constrain numeric or date values to valid increments.",
          "The browser blocks submission and focuses the first invalid control, but these checks are a convenience for users rather than a security boundary."
        ],
        code: `<form action="/register" method="post">
  <label for="email">Email address</label>
  <input id="email" name="email" type="email" required>

  <label for="age">Age</label>
  <input id="age" name="age" type="number" min="13" max="120" step="1" required>

  <button type="submit">Create account</button>
</form>`,
        output: "Submitting an empty email or an age below 13 keeps the form open and displays the browser's validation message near the invalid field.",
        notes: [
          "Always validate the same rules on the server because users can bypass client-side validation.",
          "Use inputmode when you want a mobile keyboard hint without changing the validation type."
        ],
        exercise: {
          question: "Which attribute prevents a form control from being submitted empty?",
          codeSnippet: "<input name=\"email\" type=\"email\" ___>",
          correctAnswer: "required",
          hint: "It is a boolean attribute with no value."
        }
      },
      {
        heading: "Pattern matching and custom messages",
        description: [
          "The pattern attribute accepts a JavaScript regular expression and works well with title to explain the expected format to users.",
          "The Constraint Validation API exposes checkValidity(), validity, and setCustomValidity() so scripts can inspect failures or replace generic messages.",
          "Clear any custom validity message when the value becomes valid; otherwise a previously set error keeps the form invalid."
        ],
        code: `<label for="username">Username</label>
<input
  id="username"
  name="username"
  required
  minlength="3"
  pattern="[a-zA-Z0-9_]+"
  title="Use 3 or more letters, numbers, or underscores"
>

<script>
  const input = document.getElementById("username");
  input.addEventListener("input", () => {
    input.setCustomValidity(
      input.validity.patternMismatch
        ? "Only letters, numbers, and underscores are allowed."
        : ""
    );
  });
</script>`,
        output: "Entering spaces or punctuation marks triggers the custom message, and the form cannot submit until the username matches the pattern.",
        notes: [
          "Anchor patterns when needed with ^ and $, and test them with realistic edge cases.",
          "Do not rely on title alone for instructions; keep a visible hint near the field as well."
        ],
        exercise: {
          question: "Which attribute supplies a regular expression for an input's value?",
          codeSnippet: "<input name=\"code\" ___=\"[A-Z]{2}-[0-9]+\">",
          correctAnswer: "pattern",
          hint: "It describes the required shape of the text."
        }
      },
      {
        heading: "Accessible errors and server-side confirmation",
        description: [
          "Connect hints and error text to the input with aria-describedby, and announce dynamic updates in a container with aria-live=\"polite\".",
          "Keep labels visible and avoid communicating errors only through color; include clear text and focus the first invalid field after submission.",
          "When replacing native validation with a custom interface, add novalidate to the form and repeat all constraints on the server."
        ],
        code: `<form action="/subscribe" method="post">
  <label for="newsletter-email">Email address</label>
  <input
    id="newsletter-email"
    name="email"
    type="email"
    required
    aria-describedby="email-help email-error"
  >
  <p id="email-help">We send one short lesson digest each week.</p>
  <p id="email-error" aria-live="polite"></p>
  <button type="submit">Subscribe</button>
</form>`,
        output: "Assistive technology reads the label, hint, and any announced error together, while the browser still checks the email format on submit.",
        notes: [
          "Server-side validation should return field-specific errors and preserve the user's valid input.",
          "Use autocomplete values such as email and name to help users fill forms accurately."
        ],
        exercise: {
          question: "Which attribute links an input to its hint and error message elements?",
          codeSnippet: "<input id=\"email\" aria-___=\"email-help email-error\">",
          correctAnswer: "describedby",
          hint: "It is the aria attribute for descriptive help text."
        }
      }
    ]
  }),
  createChapter({
    id: "html-dialog-popover",
    title: "HTML Dialog & Popover API",
    section: "HTML Tutorial",
    summary: "Create accessible modal dialogs and lightweight popovers with built-in HTML elements, attributes, and focus behavior.",
    sections: [
      {
        heading: "Native modal dialogs",
        description: [
          "<dialog> is a built-in element for modal or non-modal panels. Calling showModal places it in the top layer, makes the rest of the page inert, and closes it on Escape by default.",
          "A form with method=\"dialog\" inside the dialog closes it when submitted and stores the submit button's value in the dialog's returnValue."
        ],
        code: `<dialog id="lesson-dialog" aria-labelledby="lesson-dialog-title">
  <h2 id="lesson-dialog-title">Start quiz?</h2>
  <p>Your current answers will be saved as a draft.</p>
  <form method="dialog">
    <button value="cancel">Cancel</button>
    <button value="confirm">Start quiz</button>
  </form>
</dialog>

<button id="open-dialog" type="button">Open dialog</button>

<script>
  const dialog = document.getElementById("lesson-dialog");
  document.getElementById("open-dialog").addEventListener("click", () => {
    dialog.showModal();
  });
  dialog.addEventListener("close", () => {
    document.getElementById("open-dialog").textContent =
      "Last choice: " + dialog.returnValue;
  });
</script>`,
        output: "Choosing Start quiz closes the dialog and changes the button label to Last choice: confirm.",
        notes: [
          "Use show for non-modal dialogs that leave the page interactive; most confirmation flows should use showModal.",
          "Keep a visible close button and label the dialog with aria-labelledby for assistive technology."
        ],
        exercise: {
          question: "Which method opens a dialog as a modal in the top layer?",
          codeSnippet: "dialog.___();",
          correctAnswer: "showModal",
          hint: "It combines show with the word for a modal."
        }
      },
      {
        heading: "Popover API for lightweight panels",
        description: [
          "The popover attribute turns an element into a popover that can be shown without JavaScript. A button uses popovertarget to reference the popover's id.",
          "Popovers are non-modal and light-dismissed by clicking outside or pressing Escape. popovertargetaction can explicitly show or hide a target."
        ],
        code: `<button popovertarget="lesson-menu" type="button">Lesson menu</button>

<div id="lesson-menu" popover>
  <h2>Quick links</h2>
  <ul>
    <li><a href="#overview">Overview</a></li>
    <li><a href="#examples">Examples</a></li>
    <li><a href="#exercise">Exercise</a></li>
  </ul>
  <button popovertarget="lesson-menu" popovertargetaction="hide">
    Close
  </button>
</div>`,
        output: "Clicking Lesson menu opens the popover; clicking outside, pressing Escape, or choosing Close hides it.",
        notes: [
          "Popover content is removed from normal layout and placed in the top layer, so give it explicit positioning or margins if needed.",
          "Use a popover for menus, hints, and pickers that should not block the whole page; use dialog for modal tasks that require a decision."
        ],
        exercise: {
          question: "Which attribute on a button references the popover it should toggle?",
          codeSnippet: "<button ___=\"lesson-menu\">Lesson menu</button>",
          correctAnswer: "popovertarget",
          hint: "It combines popover with the word for a target."
        }
      },
      {
        heading: "Styling states and accessibility",
        description: [
          "Style the open state with the :popover-open pseudo-class and the modal backdrop with dialog::backdrop. Use :modal to target only dialogs opened with showModal.",
          "Dialog and popover elements manage visibility, but you still provide clear labels, keyboard-reachable buttons, and enough contrast. Avoid placing interactive content behind an open modal."
        ],
        code: `<style>
  dialog {
    max-width: 28rem;
    border: 0;
    border-radius: 1rem;
    padding: 1.5rem;
  }

  dialog::backdrop {
    background: rgb(15 23 42 / 0.55);
    backdrop-filter: blur(2px);
  }

  [popover] {
    margin: 0.5rem;
    padding: 1rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.75rem;
  }

  [popover]:popover-open {
    display: grid;
    gap: 0.5rem;
  }
</style>`,
        output: "The modal dialog appears centered over a dimmed backdrop, and the open popover is laid out as a grid in the top layer.",
        notes: [
          "Do not hide popovers with custom display: none rules that override the browser's closed state; style the built-in open and closed states instead.",
          "Browsers without Popover API support ignore the attribute, so include fallback messaging or feature detection when older browsers matter."
        ],
        exercise: {
          question: "Which pseudo-class styles only dialogs opened with showModal?",
          codeSnippet: "dialog:___::backdrop { background: rgb(15 23 42 / 0.55); }",
          correctAnswer: "modal",
          hint: "It is the pseudo-class for modal dialog state."
        }
      }
    ]
  })
];
