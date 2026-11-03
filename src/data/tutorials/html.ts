import { Chapter } from "@/types/tutorial";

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
  }
];
