/*
  Admin dashboard access: what each user may open and change.

  Owners (the ADMIN_EMAILS setting) can do everything, including the
  Security and Users pages. Team users are added by an owner on the Users
  page and get a level for each area: none, view (open and download) or
  edit (also change things, e.g. an order's status). Shared by the server
  checks and the Users page, so it holds no secrets.
*/

export const AREAS = [
  { key: "overview", label: "Overview", covers: "The dashboard's front page: sales, orders and entries at a glance.", editable: false },
  { key: "orders", label: "Orders, payments and customers", covers: "Orders (and changing their status), payments, refunds checks and the customer list.", editable: true },
  { key: "entries", label: "Form entries", covers: "Contact messages, waitlist, stand applications (and marking them handled).", editable: true },
  { key: "audience", label: "Newsletter and emails", covers: "Newsletter lists and the log of emails sent.", editable: false },
  { key: "stock", label: "Stock", covers: "Shop stock levels (and changing them).", editable: true },
  { key: "watch", label: "Activity and system", covers: "The activity log and system health.", editable: false },
] as const;

export type Area = (typeof AREAS)[number]["key"];
export type Level = "none" | "view" | "edit";
export type Access = Record<Area, Level>;

export const AREA_KEYS = AREAS.map((a) => a.key) as Area[];
export const LEVELS: Level[] = ["none", "view", "edit"];
export const LEVEL_LABEL: Record<Level, string> = { none: "No access", view: "View", edit: "View and edit" };

const all = (level: Level): Access => Object.fromEntries(AREAS.map((a) => [a.key, a.editable || level !== "edit" ? level : "view"])) as Access;

/** Ready-made sets an owner can start from when adding someone. */
export const PRESETS: { key: string; label: string; about: string; access: Access }[] = [
  { key: "manager", label: "Manager", about: "Everything except Security and Users", access: all("edit") },
  { key: "shop", label: "Shop", about: "Orders, payments, customers and stock", access: { ...all("none"), overview: "view", orders: "edit", stock: "edit" } },
  { key: "comms", label: "Comms", about: "Form entries, newsletter and emails", access: { ...all("none"), overview: "view", entries: "edit", audience: "view" } },
  { key: "viewer", label: "Viewer", about: "Can look at everything, change nothing", access: all("view") },
];

export const FULL_ACCESS: Access = all("edit");

/** a level from a form or the database, made safe (unknown → none; edit only where an area has changes) */
export function cleanAccess(raw: Partial<Record<string, unknown>> | undefined): Access {
  return Object.fromEntries(
    AREAS.map((a) => {
      const v = raw?.[a.key];
      const level: Level = v === "view" || v === "edit" ? v : "none";
      return [a.key, level === "edit" && !a.editable ? "view" : level];
    }),
  ) as Access;
}

export const canView = (access: Access, area: Area) => access[area] === "view" || access[area] === "edit";
export const canEdit = (access: Access, area: Area) => access[area] === "edit";

/** which preset an access set matches, or "Custom" */
export function presetLabel(access: Access): string {
  return PRESETS.find((p) => AREA_KEYS.every((k) => p.access[k] === access[k]))?.label ?? "Custom";
}

/** the area each dashboard page belongs to (by its path after the admin address) */
export function areaForPath(rel: string): Area | "owner" | null {
  if (rel === "/" || rel === "") return "overview";
  if (/^\/(orders|payments|customers)(\/|$)/.test(rel)) return "orders";
  if (/^\/entries(\/|$)/.test(rel)) return "entries";
  if (/^\/(newsletter|emails)(\/|$)/.test(rel)) return "audience";
  if (/^\/stock(\/|$)/.test(rel)) return "stock";
  if (/^\/(activity|system)(\/|$)/.test(rel)) return "watch";
  if (/^\/(security|users)(\/|$)/.test(rel)) return "owner";
  return null;
}
