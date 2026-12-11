"use client";

import { useEffect, useRef, useState } from "react";
import { useQueryProcessor } from "@/hooks/use-query-processor";
import { CodeEditor } from "@/components/editor/CodeEditor";
import { QuerySnippets } from "@/components/editor/QuerySnippets";
import { ResizableGrid } from "@/components/editor/ResizableGrid";
import { ViewControls } from "@/components/editor/ViewControls";
import { useLanguage } from "@/components/LanguageProvider";
import { JsonToolsMenu } from "@/components/JsonToolsMenu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  DEFAULT_WORKSPACE_VIEW,
  loadWorkspaceView,
  saveWorkspaceView,
  type WorkspacePane,
  type WorkspaceView,
} from "@/lib/workspace-view";

const DEMO_DATA = JSON.stringify(
  [
    { id: 1, name: "Alice", role: "admin", isActive: true },
    { id: 2, name: "Bob", role: "user", isActive: false },
    { id: 3, name: "Charlie", role: "user", isActive: true },
  ],
  null,
  2
);

export default function JsonQueryPage() {
  const { common, messages } = useLanguage();
  const { input, setInput, query, setQuery, result } = useQueryProcessor(
    DEMO_DATA,
    "data.filter(u => u.isActive)"
  );
  const [view, setView] = useState(DEFAULT_WORKSPACE_VIEW);
  const viewTrigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setView(loadWorkspaceView());
  }, []);

  function updateView(nextView: WorkspaceView) {
    setView(nextView);
    saveWorkspaceView(nextView);
  }

  function setPaneVisibility(pane: WorkspacePane, visible: boolean) {
    updateView({ ...view, panes: { ...view.panes, [pane]: visible } });
  }

  function hidePane(pane: WorkspacePane) {
    viewTrigger.current?.focus();
    setPaneVisibility(pane, false);
  }

  const hasVisiblePanes = Object.values(view.panes).some(Boolean);

  return (
    <main aria-label={common.workspace} className="flex h-dvh w-full flex-col gap-3 bg-background p-3 text-foreground md:p-4">
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div hidden={!view.showIntro}>
          <h1 className="text-lg font-semibold tracking-tight">JSON Query Tool</h1>
          <p className="text-xs text-muted-foreground">{messages.description}</p>
        </div>

        <div className="ml-auto flex flex-wrap items-center justify-end gap-2 sm:gap-3">
          <div role="status" className="flex items-center gap-2 text-xs font-medium">
            <span className={cn("flex items-center gap-1.5", result.success ? "text-emerald-700 dark:text-emerald-400" : "text-destructive")}>
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              {result.success ? common.valid : common.error}
            </span>
            {result.executionTime > 0 && (
              <span title={messages.executionTime} className="font-mono text-muted-foreground">
                {result.executionTime.toFixed(2)} ms
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ViewControls
              view={view}
              onLayoutChange={(layout) => updateView({ ...view, layout, sizes: {} })}
              onPaneChange={setPaneVisibility}
              onIntroChange={(showIntro) => updateView({ ...view, showIntro })}
              triggerRef={viewTrigger}
            />
            <JsonToolsMenu currentTool="query" />
          </div>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        {!hasVisiblePanes && (
          <div className="grid flex-1 place-content-center justify-items-center gap-3 rounded-md border border-dashed p-6 text-center">
            <p className="text-sm text-muted-foreground">{messages.allPanesHidden}</p>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                viewTrigger.current?.focus();
                updateView({ ...view, panes: DEFAULT_WORKSPACE_VIEW.panes });
              }}
            >
              {common.showAllPanes}
            </Button>
          </div>
        )}

        <ResizableGrid
          view={view}
          onSizesChange={(sizes) => updateView({ ...view, sizes })}
          content={{
            input: (
              <CodeEditor
                label={messages.panes.input}
                value={input}
                onChange={(value) => setInput(value ?? "")}
                onHide={() => hidePane("input")}
                metaInfo={<span>{(input.length / 1024).toFixed(2)} KB</span>}
              />
            ),
            query: (
              <CodeEditor
                label={messages.panes.query}
                value={query}
                onChange={(value) => setQuery(value ?? "")}
                onHide={() => hidePane("query")}
                language="javascript"
                className="border-blue-500/20"
                metaInfo={<code title={messages.dataHint} className="text-blue-700 dark:text-blue-300">data</code>}
                actions={<QuerySnippets onApply={(apply) => setQuery((current) => apply(current.trim() || "data"))} />}
              />
            ),
            output: (
              <CodeEditor
                label={messages.panes.output}
                value={result.data ?? ""}
                onHide={() => hidePane("output")}
                readOnly
                error={result.error ? `${result.errorKind === "invalid-json" ? common.invalidJson : common.error}: ${result.error}` : null}
                className={result.error ? "border-destructive/50" : undefined}
              />
            ),
          }}
        />
      </div>
    </main>
  );
}
