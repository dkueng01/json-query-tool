## Architecture
```text
src/
├── app/
│   └── page.tsx           # Main Entry Point (State Container)
├── components/
│   ├── ui/                # Shadcn Components (Button, Badge, etc.)
│   ├── editor/            # Editor-spezifische Components
│   │   ├── CodeEditor.tsx # Wrapper um Monaco
│   │   └── Toolbar.tsx    # Badges & Actions
│   └── layout/
│       └── ResizableGrid.tsx # Layout Container
├── lib/
│   ├── query-engine.ts    # Die Logik (JSON parsen & Query ausführen)
│   └── utils.ts           # Helper (shadcn default)
├── types/
│   └── index.ts           # Globale Typen
└── hooks/
    └── use-query-processor.ts # Custom Hook für die Business Logic
```