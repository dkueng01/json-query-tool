import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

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
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="xs"
          aria-label="Snippets für die Query"
          className="cursor-pointer data-[state=open]:bg-accent"
        >
          Snippets
          <ChevronDown aria-hidden="true" className="opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {snippets.map(({ label, apply }) => (
          <DropdownMenuItem key={label} onSelect={() => onApply(apply)}>{label}</DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
