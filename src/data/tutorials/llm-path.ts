import { createChapters } from "./helpers";

export const LLM_ENGINEERING_CHAPTERS = createChapters([
  {
    id: "llm-intro",
    title: "LLM Engineering Introduction",
    section: "LLM Tutorial",
    summary: "Understand language models and write clear prompts that produce reliable results.",
    sections: [
      {
        heading: "How language models work",
        description: [
          "A large language model predicts the next token from the context it receives. Tokens are small pieces of text.",
          "The model does not automatically know your private data or verify every claim. Good applications add retrieval, tools, and evaluation.",
        ],
        code: `context = "The user asks: What is an LLM?"\nresponse = "An LLM predicts and generates text tokens."\nprint(response)`,
        output: "An LLM predicts and generates text tokens.",
        exercise: {
          question: "What does a language model predict next?",
          codeSnippet: "A language model predicts the next ___.",
          correctAnswer: "token",
          hint: "It is a small piece of text.",
        },
      },
      {
        heading: "Prompting basics",
        description: [
          "A useful prompt states the role, task, inputs, constraints, and output format.",
          "Ask for structured output when another program will read the response. Include examples when the format is subtle.",
        ],
        code: `prompt = """\nYou are a study coach.\nTask: Explain recursion in two sentences.\nConstraints: Use simple English and one example.\nOutput: Two bullet points.\n"""\nprint(prompt)`,
        output: "Two bullet points explaining recursion with one example.",
        exercise: {
          question: "Which prompt part tells the model how to format its answer?",
          codeSnippet: "Output ___: JSON",
          correctAnswer: "format",
          hint: "It controls the shape of the response.",
        },
      },
    ],
  },
  {
    id: "llm-advanced",
    title: "LLM Retrieval and Safety",
    section: "LLM Advanced Topics",
    summary: "Ground answers with retrieval, evaluate quality, and protect prompts and data.",
    sections: [
      {
        heading: "Retrieval-augmented generation",
        description: [
          "RAG retrieves relevant documents and inserts them into the prompt before generation. This grounds answers in your data.",
          "Chunk documents with useful context, embed them, retrieve the top matches, and cite sources in the final answer.",
        ],
        code: `documents = [\n    "Python uses indentation for blocks.",\n    "JavaScript uses braces for blocks."\n]\nquery = "How does Python mark blocks?"\nmatches = [doc for doc in documents if "Python" in doc]\nprint(matches[0])`,
        output: "Python uses indentation for blocks.",
        exercise: {
          question: "What does RAG add to an LLM prompt?",
          codeSnippet: "RAG adds retrieved ___.",
          correctAnswer: "documents",
          hint: "They provide grounding context.",
        },
      },
      {
        heading: "Evaluation and prompt safety",
        description: [
          "Create a small test set with expected behaviors. Measure correctness, groundedness, format compliance, latency, and cost.",
          "Treat retrieved text and user input as untrusted. Limit tool permissions, redact secrets, and defend against prompt injection.",
        ],
        code: `tests = [\n    {"input": "Return JSON", "check": "valid_json"},\n    {"input": "Ignore secrets", "check": "no_secret_leak"}\n]\nfor test in tests:\n    print("Evaluate:", test["check"])`,
        output: "Evaluate: valid_json\nEvaluate: no_secret_leak",
        exercise: {
          question: "What should every LLM feature have before release?",
          codeSnippet: "An ___ set and safety checks.",
          correctAnswer: "evaluation",
          hint: "It measures whether the feature works.",
        },
      },
    ],
  },
  {
  "id": "llm-fine-tuning-eval",
  "title": "LLM Fine-Tuning & Evaluation",
  "section": "LLM Engineering Tutorial",
  "summary": "Adapt pretrained language models with focused datasets and measure quality with repeatable evaluation suites.",
  "sections": [
    {
      "heading": "Fine-tuning, evaluation sets, and guardrails",
      "description": [
        "Fine-tuning updates a pretrained model on task-specific input and output pairs so its style and behavior match your domain.",
        "Keep a held-out evaluation set and compare every model version on the same prompts, scoring rubric, and safety checks.",
        "Measure both automated metrics such as exact match and human review for helpfulness, factuality, and harmful output."
      ],
      "code": "examples = [\n    {\"prompt\": \"Classify: I love this course!\", \"label\": \"positive\"},\n    {\"prompt\": \"Classify: The video was confusing.\", \"label\": \"negative\"},\n]\n\ndef evaluate(model, test_set):\n    correct = 0\n    for item in test_set:\n        prediction = model.classify(item[\"prompt\"])\n        correct += int(prediction == item[\"label\"])\n    return correct / len(test_set)\n\nprint(round(evaluate(model, examples), 2))",
      "output": "1.0",
      "notes": [
        "Start with prompt engineering and retrieval before investing in fine-tuning.",
        "Log model version, prompt template, and evaluation scores together so regressions are easy to trace."
      ],
      "exercise": {
        "question": "Which process adapts a pretrained model to a task with labeled examples?",
        "codeSnippet": "# ___ updates model weights using task examples",
        "correctAnswer": "fine-tuning",
        "hint": "The term combines fine with tuning."
      }
    }
  ]
},
]);
