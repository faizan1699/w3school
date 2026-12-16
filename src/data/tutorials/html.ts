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
  })
];
