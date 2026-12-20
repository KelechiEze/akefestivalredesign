/*
  Turns a drawn SVG (React elements made of plain SVG tags and simple,
  hook-free components) into an SVG string, without react-dom/server
  (which Next.js doesn't allow in the app). Used to make PNG product
  pictures for emails.
*/
import { Fragment, isValidElement, type ReactNode } from "react";

// React camelCase props that SVG keeps camelCase; every other camelCase prop becomes kebab-case
const KEEP = new Set(["viewBox", "preserveAspectRatio", "gradientTransform", "gradientUnits", "patternUnits", "patternContentUnits", "clipPathUnits", "maskUnits", "maskContentUnits", "stdDeviation", "textLength", "lengthAdjust", "spreadMethod", "markerWidth", "markerHeight", "refX", "refY", "startOffset", "baseFrequency", "numOctaves"]);

const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const kebab = (k: string) => k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

function attrs(props: Record<string, unknown>): string {
  let out = "";
  for (const [k, v] of Object.entries(props)) {
    if (k === "children" || k === "key" || k === "ref" || v == null || v === false || typeof v === "function") continue;
    const name = k === "className" ? "class" : k === "htmlFor" ? "for" : k.startsWith("aria") || k.startsWith("data") ? kebab(k) : KEEP.has(k) ? k : kebab(k);
    const value =
      k === "style" && typeof v === "object"
        ? Object.entries(v as Record<string, unknown>)
            .map(([sk, sv]) => `${kebab(sk)}:${sv}`)
            .join(";")
        : String(v);
    out += ` ${name}="${esc(value)}"`;
  }
  return out;
}

export function svgString(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return esc(String(node));
  if (Array.isArray(node)) return node.map(svgString).join("");
  if (!isValidElement(node)) return "";
  const { type } = node;
  const props = node.props as Record<string, unknown> & { children?: ReactNode };
  if (type === Fragment) return svgString(props.children);
  if (typeof type === "function") return svgString((type as (p: unknown) => ReactNode)(props));
  if (typeof type !== "string") return "";
  const inner = svgString(props.children);
  return inner ? `<${type}${attrs(props)}>${inner}</${type}>` : `<${type}${attrs(props)}/>`;
}
