"use client";

import React from "react";
import Editor, { EditorProps } from "@monaco-editor/react";
import { cn } from "@/lib/utils";

interface CodeEditorProps {
  value: string;
  onChange?: (value: string | undefined) => void;
  language?: "json" | "javascript";
  readOnly?: boolean;
  label: string;
  error?: string | null;
  className?: string;
  metaInfo?: React.ReactNode;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  onChange,
  language = "json",
  readOnly = false,
  label,
  error,
  className,
  metaInfo,
}) => {
  return (
    <div className={cn("flex flex-col h-full border rounded-md overflow-hidden bg-background shadow-sm", className)}>
      {/* Header Bar */}
      <div className="flex items-center justify-between px-3 py-2 bg-muted/50 border-b">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          {label}
        </span>
        {metaInfo && <div className="text-xs text-muted-foreground">{metaInfo}</div>}
      </div>

      {/* Editor Area */}
      <div className="flex-1 relative min-h-0">
        <Editor
          height="100%"
          defaultLanguage={language}
          value={value}
          onChange={onChange}
          theme="vs-dark" // Oder dynamisch basierend auf shadcn theme
          options={{
            readOnly,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            fontSize: 13,
            lineNumbers: "on",
            automaticLayout: true,
            wordWrap: "on"
          }}
        />

        {/* Error Overlay (optional, unten schwebend) */}
        {error && (
          <div className="absolute bottom-2 left-2 right-2 bg-destructive/10 border border-destructive/50 text-destructive text-xs p-2 rounded backdrop-blur-sm z-10">
            Error: {error}
          </div>
        )}
      </div>
    </div>
  );
};