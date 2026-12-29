export type Item = { id: string; label: string; done: boolean; note?: string };
export type Visit = { site: string; items: Item[]; synced: boolean };

export const TEMPLATE: Omit<Item, "done">[] = [
  { id: "power", label: "Power and UPS checked" },
  { id: "wan", label: "WAN link up, speed test recorded" },
  { id: "wifi", label: "Wi-Fi coverage tested in all rooms" },
  { id: "fw", label: "Router firmware up to date" },
  { id: "photo", label: "Rack photo taken" },
];

export const newVisit = (site: string): Visit => ({ site, synced: false, items: TEMPLATE.map(t => ({ ...t, done: false })) });
export const toggle = (v: Visit, id: string): Visit =>
  ({ ...v, synced: false, items: v.items.map(i => (i.id === id ? { ...i, done: !i.done } : i)) });
export const progress = (v: Visit) => Math.round((100 * v.items.filter(i => i.done).length) / v.items.length);
