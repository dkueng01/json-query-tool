import { useState, useEffect } from "react";
import { useDebounce } from "use-debounce";
import { executeQuery, QueryResult } from "@/lib/query-engine";

export function useQueryProcessor(initialJson: string, initialQuery: string) {
  const [input, setInput] = useState(initialJson);
  const [query, setQuery] = useState(initialQuery);

  // Debounce Input & Query um UI-Freezes bei großen JSONs zu verhindern
  // 500ms warten, bevor die Berechnung startet
  const [debouncedInput] = useDebounce(input, 500);
  const [debouncedQuery] = useDebounce(query, 500);

  const [result, setResult] = useState<QueryResult>({
    success: true,
    data: "",
    error: null,
    executionTime: 0,
  });

  useEffect(() => {
    const res = executeQuery(debouncedInput, debouncedQuery);
    setResult(res);
  }, [debouncedInput, debouncedQuery]);

  return {
    input,
    setInput,
    query,
    setQuery,
    result,
  };
}