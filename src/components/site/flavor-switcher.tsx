import { useEffect, useState } from "react";

export const flavors = [
  { id: "neura", label: "NEURA (current)" },
  { id: "paloalto", label: "Palo Alto style" },
  { id: "salesforce", label: "Salesforce style" },
  { id: "bangalore", label: "Bangalore Tech style" },
] as const;

const KEY = "neura-flavor";

export function FlavorSwitcher() {
  const [flavor, setFlavor] = useState("neura");
  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved && flavors.some((f) => f.id === saved)) setFlavor(saved);
  }, []);
  useEffect(() => {
    document.documentElement.dataset["flavor"] = flavor;
    localStorage.setItem(KEY, flavor);
  }, [flavor]);
  return (
    <label className="flavor-switcher">
      <span className="sr-only">Design style</span>
      <select value={flavor} onChange={(e) => setFlavor(e.target.value)} aria-label="Design style">
        {flavors.map((f) => (
          <option key={f.id} value={f.id}>{f.label}</option>
        ))}
      </select>
    </label>
  );
}
