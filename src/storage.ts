import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Visit } from "./checklist";

export interface Storage { load(): Promise<Visit | null>; save(v: Visit): Promise<void> }

// Offline first: every change is saved on the device; sync happens when the network is back.
export const storage: Storage = {
  async load() { const s = await AsyncStorage.getItem("visit"); return s ? JSON.parse(s) : null; },
  async save(v) { await AsyncStorage.setItem("visit", JSON.stringify(v)); },
};

export async function syncVisit(v: Visit, url: string, fetchFn: typeof fetch = fetch): Promise<Visit> {
  const r = await fetchFn(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
  if (!r.ok) throw new Error(`sync failed (${r.status})`);
  return { ...v, synced: true };
}
