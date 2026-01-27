import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Wand2 } from "lucide-react";

export type HelperBadge = {
  label: string;
  snippet: string;
};

interface ToolbarProps {
  onAppendQuery: (snippet: string) => void;
}

const BADGES: HelperBadge[] = [
  { label: ".map(id)", snippet: ".map(x => x.id)" },
  { label: "Filter Active", snippet: ".filter(x => x.isActive)" },
  { label: "Find by ID", snippet: ".find(x => x.id === 1)" },
  { label: "Sort Date", snippet: ".sort((a,b) => new Date(b.date) - new Date(a.date))" },
  { label: "GroupBy (Lodash)", snippet: "_.groupBy(data, 'category')" },
  { label: "Flatten", snippet: ".flat()" },
];

export const Toolbar: React.FC<ToolbarProps> = ({ onAppendQuery }) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <div className="flex items-center text-xs text-muted-foreground mr-2">
        <Wand2 className="w-3 h-3 mr-1" />
        Helpers:
      </div>
      {BADGES.map((b) => (
        <Badge
          key={b.label}
          variant="secondary"
          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors whitespace-nowrap"
          onClick={() => onAppendQuery(b.snippet)}
        >
          {b.label}
        </Badge>
      ))}
    </div>
  );
};