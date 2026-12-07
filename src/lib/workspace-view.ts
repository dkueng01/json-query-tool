export const WORKSPACE_PANES = {
  input: "Input JSON",
  query: "Query (JS)",
  output: "Output",
};

export type WorkspacePane = keyof typeof WORKSPACE_PANES;
export type WorkspaceLayout = "columns" | "rows" | "output";
export type WorkspaceSizeGroup = "columns" | "rows" | "outputColumns" | "outputRows";
export type WorkspaceTrack = WorkspacePane | "editors";
type TrackSizes = Partial<Record<WorkspaceTrack, number>>;
export type WorkspaceSizes = Partial<Record<WorkspaceSizeGroup, TrackSizes>>;

export const DEFAULT_WORKSPACE_SIZES: Record<WorkspaceSizeGroup, TrackSizes> = {
  columns: { input: 1, query: 1, output: 1 },
  rows: { input: 1, query: 1, output: 1 },
  outputColumns: { editors: 2, output: 3 },
  outputRows: { input: 1, query: 1 },
};

export type WorkspaceView = {
  layout: WorkspaceLayout;
  panes: Record<WorkspacePane, boolean>;
  showIntro: boolean;
  sizes: WorkspaceSizes;
};

export const DEFAULT_WORKSPACE_VIEW: WorkspaceView = {
  layout: "columns",
  panes: { input: true, query: true, output: true },
  showIntro: true,
  sizes: {},
};

const STORAGE_KEY = "json-query-tool:view";

function parseWorkspaceSizes(saved: WorkspaceSizes | undefined): WorkspaceSizes {
  const sizes: WorkspaceSizes = {};

  for (const group of Object.keys(DEFAULT_WORKSPACE_SIZES) as WorkspaceSizeGroup[]) {
    for (const track of Object.keys(DEFAULT_WORKSPACE_SIZES[group]) as WorkspaceTrack[]) {
      const size = saved?.[group]?.[track];
      if (typeof size === "number" && size > 0 && size <= 5) {
        (sizes[group] ??= {})[track] = size;
      }
    }
  }

  return sizes;
}

export function loadWorkspaceView(): WorkspaceView {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as Partial<WorkspaceView> | null;
    const layout = saved?.layout;

    return {
      layout: layout === "rows" || layout === "output" ? layout : DEFAULT_WORKSPACE_VIEW.layout,
      panes: {
        input: saved?.panes?.input !== false,
        query: saved?.panes?.query !== false,
        output: saved?.panes?.output !== false,
      },
      showIntro: saved?.showIntro !== false,
      sizes: parseWorkspaceSizes(saved?.sizes),
    };
  } catch {
    return DEFAULT_WORKSPACE_VIEW;
  }
}

export function saveWorkspaceView(view: WorkspaceView) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(view));
  } catch {
    // The current view still works when browser storage is unavailable.
  }
}
