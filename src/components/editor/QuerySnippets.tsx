import { ChevronDown } from "lucide-react";

const snippets = [
  { label: "IDs extrahieren", apply: (query: string) => `${query}.map(x => x.id)` },
  { label: "Aktive Einträge filtern", apply: (query: string) => `${query}.filter(x => x.isActive)` },
  { label: "Eintrag mit ID 1 finden", apply: (query: string) => `${query}.find(x => x.id === 1)` },
  { label: "Nach Datum sortieren", apply: (query: string) => `${query}.sort((a,b) => new Date(b.date) - new Date(a.date))` },
  { label: "Nach Kategorie gruppieren (Lodash)", apply: (query: string) => `_.groupBy(${query}, 'category')` },
  { label: "Array abflachen", apply: (query: string) => `${query}.flat()` },
];

export function QuerySnippets({ onApply }: { onApply: (apply: (query: string) => string) => void }) {
  return (
    <label className="relative inline-flex">
      <select
        aria-label="Query-Snippet einfügen"
        className="h-6 w-[4.75rem] cursor-pointer appearance-none rounded border bg-background pl-1.5 pr-4 text-xs text-foreground hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
        value=""
        onChange={(event) => {
          const snippet = snippets.find(({ label }) => label === event.currentTarget.value);
          if (snippet) onApply(snippet.apply);
        }}
      >
        <option value="" disabled>Snippets</option>
        {snippets.map(({ label }) => (
          <option key={label} value={label}>{label}</option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-1 top-1/2 size-3 -translate-y-1/2 text-muted-foreground" />
    </label>
  );
}
