"use client";

import React from "react";
import { useQueryProcessor } from "@/hooks/use-query-processor";
import { CodeEditor } from "@/components/editor/CodeEditor";
import { Toolbar } from "@/components/editor/Toolbar";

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
  const { input, setInput, query, setQuery, result } = useQueryProcessor(
    DEMO_DATA,
    "data.filter(u => u.isActive)"
  );

  const handleAppendQuery = (snippet: string) => {
    // Intelligenteres Anhängen
    if (query === "data") {
      setQuery("data" + snippet);
    } else {
      setQuery((prev) => prev + snippet);
    }
  };

  return (
    <main className="h-screen w-full flex flex-col bg-background text-foreground p-4 overflow-hidden">

      {/* Header Section */}
      <header className="flex flex-col gap-4 mb-4 shrink-0">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">JSON Query Tool</h1>
            <p className="text-muted-foreground text-sm">
              Filtere und transformiere dein JSON mit JavaScript oder Lodash.
            </p>
          </div>
          {/* Status Indikator */}
          <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
            {result.executionTime > 0 && <span>Exec: {result.executionTime.toFixed(2)}ms</span>}
            <span className={result.success ? "text-green-500" : "text-red-500"}>
              {result.success ? "Valid" : "Error"}
            </span>
          </div>
        </div>

        {/* Toolbar with Badges */}
        <Toolbar onAppendQuery={handleAppendQuery} />
      </header>

      {/* Main Grid Layout - Responsive: Mobile Stack, Desktop 3-Columns */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4 min-h-0">

        {/* COLUMN 1: INPUT */}
        <CodeEditor
          label="Input JSON"
          value={input}
          onChange={(val) => setInput(val || "")}
          language="json"
          metaInfo={<span>{((input.length / 1024).toFixed(2))} KB</span>}
        />

        {/* COLUMN 2: QUERY */}
        <CodeEditor
          label="Query (JS)"
          value={query}
          onChange={(val) => setQuery(val || "")}
          language="javascript"
          className="border-blue-500/20 shadow-blue-500/5" // Leichter Highlight für die Mitte
          metaInfo={<span className="text-blue-400 font-mono">variable: data</span>}
        />

        {/* COLUMN 3: OUTPUT */}
        <CodeEditor
          label="Output"
          value={result.data || ""}
          readOnly={true}
          language="json"
          error={result.error}
          className={result.error ? "border-red-500/50" : ""}
        />

      </div>
    </main>
  );
}