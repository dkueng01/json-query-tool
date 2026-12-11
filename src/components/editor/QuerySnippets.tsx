import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const snippets = [
  { id: "ids", apply: (query: string) => `${query}.map(x => x.id)` },
  { id: "active", apply: (query: string) => `${query}.filter(x => x.isActive)` },
  { id: "find", apply: (query: string) => `${query}.find(x => x.id === 1)` },
  { id: "sort", apply: (query: string) => `${query}.sort((a,b) => new Date(b.date) - new Date(a.date))` },
  { id: "group", apply: (query: string) => `_.groupBy(${query}, 'category')` },
  { id: "flatten", apply: (query: string) => `${query}.flat()` },
] as const;

export function QuerySnippets({ onApply }: { onApply: (apply: (query: string) => string) => void }) {
  const { messages } = useLanguage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="xs"
          className="cursor-pointer data-[state=open]:bg-accent"
        >
          {messages.snippets}
          <ChevronDown aria-hidden="true" className="opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {snippets.map(({ id, apply }) => (
          <DropdownMenuItem key={id} onSelect={() => onApply(apply)}>{messages.snippetNames[id]}</DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
