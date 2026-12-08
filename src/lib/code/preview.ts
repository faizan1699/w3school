const CSS_PREVIEW_TEMPLATE = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>__CODE__</style>
  </head>
  <body>
    <h1>CSS Preview</h1>
    <p>Edit the CSS to see how styles affect this sample content.</p>
    <div class="preview-card">
      <h2>Sample card</h2>
      <p>Use CSS to change colors, spacing, borders, and layout.</p>
      <a href="#">Sample link</a>
    </div>
    <button type="button">Sample button</button>
  </body>
</html>`;

export function buildPreviewDocument(language: string, code: string): string {
  if (language === "css") {
    return CSS_PREVIEW_TEMPLATE.replace(
      "__CODE__",
      code.replace(/<\/style/gi, "<\\/style"),
    );
  }
  return code;
}
