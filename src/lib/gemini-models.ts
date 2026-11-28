export type GeminiCatalogModel = { name?: string; supportedGenerationMethods?: string[] };

/** Only use text-generation models actually advertised by the account's catalog. */
export function selectGeminiModels(models: GeminiCatalogModel[]): string[] {
  return [...new Set(models.flatMap((model) => {
    const name = model.name;
    if (!name || !/^models\/gemini-[a-z0-9.-]+$/.test(name)) return [];
    if (!model.supportedGenerationMethods?.includes("generateContent")) return [];
    if (/image|audio|tts|robotics|embedding/.test(name)) return [];
    return [name.slice("models/".length)];
  }))].sort((a, b) => {
    // Prefer the requested family only when Google actually advertises it.
    const priority = (name: string) => /^gemini-3\.5-flash(?:-|$)/.test(name) ? -1 : (name.includes("flash") ? 0 : 2) + (/preview|experimental|exp-/.test(name) ? 1 : 0);
    return priority(a) - priority(b) || b.localeCompare(a, undefined, { numeric: true });
  });
}