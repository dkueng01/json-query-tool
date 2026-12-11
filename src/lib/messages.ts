import type { Locale } from "@/lib/i18n";

const de = {
  description: "Filtere und transformiere JSON mit JavaScript oder Lodash.",
  executionTime: "Ausführungszeit",
  allPanesHidden: "Alle Codefenster sind ausgeblendet.",
  dataHint: "JSON-Eingabe in der Abfrage",
  snippets: "Codebeispiele",
  panes: {
    input: "JSON-Eingabe",
    query: "Abfrage (JS)",
    output: "Ausgabe",
  },
  snippetNames: {
    ids: "IDs extrahieren",
    active: "Aktive Einträge filtern",
    find: "Eintrag mit ID 1 finden",
    sort: "Nach Datum sortieren",
    group: "Nach Kategorie gruppieren (Lodash)",
    flatten: "Array abflachen",
  },
};

export const toolMessages: Record<Locale, typeof de> = {
  de,
  en: {
    description: "Filter and transform JSON with JavaScript or Lodash.",
    executionTime: "Execution time",
    allPanesHidden: "All code panes are hidden.",
    dataHint: "JSON input in the query",
    snippets: "Snippets",
    panes: {
      input: "JSON input",
      query: "Query (JS)",
      output: "Output",
    },
    snippetNames: {
      ids: "Extract IDs",
      active: "Filter active items",
      find: "Find the item with ID 1",
      sort: "Sort by date",
      group: "Group by category (Lodash)",
      flatten: "Flatten array",
    },
  },
  es: {
    description: "Filtra y transforma JSON con JavaScript o Lodash.",
    executionTime: "Tiempo de ejecución",
    allPanesHidden: "Todos los paneles de código están ocultos.",
    dataHint: "Entrada JSON en la consulta",
    snippets: "Fragmentos de código",
    panes: {
      input: "Entrada JSON",
      query: "Consulta (JS)",
      output: "Salida",
    },
    snippetNames: {
      ids: "Extraer IDs",
      active: "Filtrar elementos activos",
      find: "Buscar el elemento con ID 1",
      sort: "Ordenar por fecha",
      group: "Agrupar por categoría (Lodash)",
      flatten: "Aplanar el array",
    },
  },
};
