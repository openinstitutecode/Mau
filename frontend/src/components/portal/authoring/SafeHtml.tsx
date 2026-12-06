import { createElement, Fragment, type ReactNode } from "react";
import { parseDocument } from "htmlparser2";

type HtmlNode = ReturnType<typeof parseDocument>["children"][number];

const allowedTags = new Set([
  "a", "abbr", "b", "blockquote", "br", "caption", "code", "del", "dfn", "div", "em", "figcaption", "figure", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "i", "img", "li", "mark", "ol", "p", "pre", "s", "span", "strong", "sub", "sup", "table", "tbody", "td", "tfoot", "th", "thead", "tr", "u", "ul",
  "math", "mfrac", "mi", "mn", "mo", "mover", "mrow", "msqrt", "msub", "msubsup", "msup", "mtext", "munder", "munderover",
]);

function safeHref(value: string): string | undefined {
  const href = value.trim();
  if (!href || /[\u0000-\u0020\u007f]/.test(href)) return undefined;
  if (/^(?:https?:|mailto:)/i.test(href) || /^(?:\/[^/\\]|#)/.test(href)) return href;
  return undefined;
}

function renderNode(node: HtmlNode, key: number): ReactNode {
  if (node.type === "text") return node.data;
  if (node.type !== "tag") return null;
  if (!allowedTags.has(node.name)) return null;

  const props: Record<string, unknown> = { key };
  if (node.name === "a") {
    const href = safeHref(node.attribs.href ?? "");
    if (href) props.href = href;
  }
  if (node.name === "img") {
    const src = safeHref(node.attribs.src ?? "");
    if (!src || /^mailto:/i.test(src) || src.startsWith("#")) return null;
    props.src = src;
    props.alt = node.attribs.alt ?? "";
    for (const dimension of ["width", "height"] as const) {
      const value = Number(node.attribs[dimension]);
      if (Number.isInteger(value) && value >= 1 && value <= 4096) props[dimension] = value;
    }
  }
  if (["a", "abbr", "dfn"].includes(node.name) && node.attribs.title) props.title = node.attribs.title;
  if (node.name === "span" && /^[a-z0-9-]{1,35}$/i.test(node.attribs.lang ?? "")) props.lang = node.attribs.lang;
  if (["td", "th"].includes(node.name)) {
    const alignment = /^\s*text-align:\s*(left|right|center)\s*;?\s*$/i.exec(node.attribs.style ?? "")?.[1]?.toLowerCase();
    if (alignment) props.style = { textAlign: alignment };
  }
  if (node.name === "math" && node.attribs.display === "block") props.display = "block";
  if (node.name === "th" && ["row", "col", "rowgroup", "colgroup"].includes(node.attribs.scope)) {
    props.scope = node.attribs.scope;
  }
  for (const attribute of ["colspan", "rowspan"] as const) {
    const value = Number(node.attribs[attribute]);
    if (Number.isInteger(value) && value >= 1 && value <= 100) props[attribute === "colspan" ? "colSpan" : "rowSpan"] = value;
  }
  return createElement(node.name, props, ...node.children.map(renderNode));
}

export function SafeHtml({ html }: { html: string }) {
  return <Fragment>{parseDocument(html).children.map(renderNode)}</Fragment>;
}
