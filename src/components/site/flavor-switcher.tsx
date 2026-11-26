import { useEffect, useState } from "react";

export const flavors = [
  { id: "neura", label: "NEURA (current)" },
  { id: "paloalto", label: "Palo Alto style" },
  { id: "salesforce", label: "Salesforce style" },
  { id: "bangalore", label: "Bangalore Tech style" },
] as const;

export type FlavorId = (typeof flavors)[number]["id"];
const KEY = "neura-flavor";
const EVENT = "neura-flavor-change";

const isFlavor = (v: string | null): v is FlavorId => !!v && flavors.some((f) => f.id === v);

/** Current design flavor; every caller stays in sync with the header dropdown. */
export function useFlavor(): [FlavorId, (f: FlavorId) => void] {
  const [flavor, setState] = useState<FlavorId>("neura");
  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (isFlavor(saved)) setState(saved);
    const onChange = (e: Event) => setState((e as CustomEvent<FlavorId>).detail);
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, []);
  const set = (f: FlavorId) => {
    localStorage.setItem(KEY, f);
    document.documentElement.dataset["flavor"] = f;
    window.dispatchEvent(new CustomEvent(EVENT, { detail: f }));
  };
  return [flavor, set];
}

export function FlavorSwitcher() {
  const [flavor, setFlavor] = useFlavor();
  useEffect(() => {
    document.documentElement.dataset["flavor"] = flavor;
  }, [flavor]);
  return (
    <label className="flavor-switcher">
      <span className="sr-only">Design style</span>
      <select value={flavor} onChange={(e) => isFlavor(e.target.value) && setFlavor(e.target.value)} aria-label="Design style">
        {flavors.map((f) => (
          <option key={f.id} value={f.id}>{f.label}</option>
        ))}
      </select>
    </label>
  );
}
