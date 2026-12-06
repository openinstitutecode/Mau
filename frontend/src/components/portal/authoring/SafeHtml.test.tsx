import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { SafeHtml } from "./SafeHtml";

describe("SafeHtml", () => {
  it("preserves supported formatting and accessible table headers", () => {
    const result = renderToStaticMarkup(<SafeHtml html={'<h2>Lesson</h2><table><tr><th scope="col">Name</th><td colspan="2"><strong>Ada</strong></td></tr></table>'} />);
    expect(result).toContain('<h2>Lesson</h2>');
    expect(result).toContain('<th scope="col">Name</th>');
    expect(result).toContain('<td colSpan="2"><strong>Ada</strong></td>');
  });

  it("preserves mathematical notation", () => {
    const result = renderToStaticMarkup(<SafeHtml html={'<math display="block"><mfrac><mi>a</mi><mi>b</mi></mfrac></math>'} />);
    expect(result).toContain('<math display="block"><mfrac><mi>a</mi><mi>b</mi></mfrac></math>');
  });

  it("preserves safe images and table alignment", () => {
    const result = renderToStaticMarkup(<SafeHtml html={'<img src="/lesson.png" alt="Diagram" width="320"><table><tr><td style="text-align: right">3</td></tr></table>'} />);
    expect(result).toContain('<img src="/lesson.png" alt="Diagram" width="320"/>');
    expect(result).toContain('<td style="text-align:right">3</td>');
  });

  it("does not render executable elements, event handlers, or unsafe links", () => {
    const result = renderToStaticMarkup(<SafeHtml html={'<script>alert(1)</script><img src=x onerror=alert(1)><p onclick="alert(1)">Safe <a href="javascript:alert(1)">link</a><a href="https://example.com">good</a></p>'} />);
    expect(result).toBe('<p>Safe <a>link</a><a href="https://example.com">good</a></p>');
  });
});
