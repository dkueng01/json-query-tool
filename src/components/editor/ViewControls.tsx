import { ChevronDown, Columns3, PanelRight, Rows3, SlidersHorizontal } from "lucide-react";
import { useEffect, useRef, type Ref } from "react";
import {
  WORKSPACE_PANES,
  type WorkspaceLayout,
  type WorkspacePane,
  type WorkspaceView,
} from "@/lib/workspace-view";

const layouts = [
  { value: "columns", label: "Nebeneinander", icon: Columns3 },
  { value: "rows", label: "Untereinander", icon: Rows3 },
  { value: "output", label: "Output im Fokus", icon: PanelRight },
] as const;

const paneIds = Object.keys(WORKSPACE_PANES) as WorkspacePane[];

type ViewControlsProps = {
  view: WorkspaceView;
  onLayoutChange: (layout: WorkspaceLayout) => void;
  onPaneChange: (pane: WorkspacePane, visible: boolean) => void;
  onIntroChange: (visible: boolean) => void;
  triggerRef: Ref<HTMLElement>;
};

export function ViewControls({ view, onLayoutChange, onPaneChange, onIntroChange, triggerRef }: ViewControlsProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      const details = detailsRef.current;
      if (details?.open && event.target instanceof Node && !details.contains(event.target)) {
        details.open = false;
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  return (
    <details
      ref={detailsRef}
      className="group relative z-20"
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.preventDefault();
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary
        ref={triggerRef}
        className="flex h-8 cursor-pointer list-none items-center gap-1.5 rounded-md border bg-background px-2.5 text-xs font-medium shadow-xs hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 group-open:bg-accent [&::-webkit-details-marker]:hidden"
      >
        <SlidersHorizontal aria-hidden="true" className="size-3.5" />
        Ansicht
        <ChevronDown aria-hidden="true" className="size-3 opacity-60 group-open:rotate-180" />
      </summary>

      <div className="absolute right-0 top-full mt-2 max-h-[min(28rem,65dvh)] w-56 max-w-[calc(100vw-2rem)] space-y-2 overflow-y-auto rounded-lg border bg-popover p-2 text-popover-foreground shadow-lg">
        <fieldset>
          <legend className="px-2 pb-1 text-xs font-medium text-muted-foreground">Layout</legend>
          {layouts.map(({ value, label, icon: Icon }) => (
            <label key={value} className="flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent has-checked:bg-accent">
              <input
                type="radio"
                name="workspace-layout"
                checked={view.layout === value}
                onChange={() => onLayoutChange(value)}
                className="size-3.5 accent-current"
              />
              <Icon aria-hidden="true" className="size-4 text-muted-foreground" />
              {label}
            </label>
          ))}
        </fieldset>

        <fieldset className="border-t pt-2">
          <legend className="sr-only">Sichtbarkeit</legend>
          {paneIds.map((pane) => (
            <label key={pane} className="flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent">
              <input
                type="checkbox"
                checked={view.panes[pane]}
                onChange={(event) => onPaneChange(pane, event.currentTarget.checked)}
                className="size-3.5 accent-current"
              />
              {WORKSPACE_PANES[pane]}
            </label>
          ))}
          <label className="flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent">
            <input
              type="checkbox"
              checked={view.showIntro}
              onChange={(event) => onIntroChange(event.currentTarget.checked)}
              className="size-3.5 accent-current"
            />
            Titel und Beschreibung
          </label>
        </fieldset>
      </div>
    </details>
  );
}
