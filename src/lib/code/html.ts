import type { CodeDiagnosticDto } from "@/dto/code.dto";
import { makeDiagnostic } from "./utils";

const VOID_TAGS = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
]);

export function checkHtmlTags(source: string): CodeDiagnosticDto[] {
  const diagnostics: CodeDiagnosticDto[] = [];
  const stack: Array<{ tag: string; index: number }> = [];
  const tagPattern = /<!--[\s\S]*?-->|<\s*\/?\s*([a-zA-Z][\w:-]*)([^<>]*?)\/?>/g;
  let match: RegExpExecArray | null;

  while ((match = tagPattern.exec(source)) !== null) {
    if (match[0].startsWith("<!--")) continue;

    const tag = match[1].toLowerCase();
    const raw = match[0];
    const isClosing = /^<\s*\//.test(raw);
    const isSelfClosing = /\/\s*>$/.test(raw);

    if (VOID_TAGS.has(tag) || isSelfClosing) continue;

    if (isClosing) {
      const open = stack.pop();
      if (!open) {
        diagnostics.push(
          makeDiagnostic(
            "error",
            `Closing tag </${tag}> has no matching opening tag.`,
            source,
            match.index,
            `Add <${tag}> before this closing tag or remove </${tag}>.`,
          ),
        );
      } else if (open.tag !== tag) {
        diagnostics.push(
          makeDiagnostic(
            "error",
            `Mismatched HTML tag: expected </${open.tag}> but found </${tag}>.`,
            source,
            match.index,
            "Close HTML tags in the same order you open them.",
          ),
        );
      }
    } else {
      stack.push({ tag, index: match.index });
    }
  }

  for (const open of stack.slice(-5)) {
    diagnostics.push(
      makeDiagnostic(
        "warning",
        `Opening tag <${open.tag}> is not closed.`,
        source,
        open.index,
        `Add </${open.tag}> when this element ends.`,
      ),
    );
  }

  return diagnostics;
}
