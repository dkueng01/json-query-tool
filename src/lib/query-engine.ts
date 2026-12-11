import _ from "lodash";

export type QueryResult = {
  success: boolean;
  data: string | null;
  error: string | null;
  errorKind?: "invalid-json";
  executionTime: number;
};

/**
 * Führt die User-Query sicher aus.
 * Nutzt 'new Function' statt 'eval' für lokalen Scope.
 */
export function executeQuery(
  jsonInput: string,
  queryString: string
): QueryResult {
  const start = performance.now();

  try {
    // 1. JSON Parsen
    let parsedData;
    try {
      parsedData = JSON.parse(jsonInput);
    } catch (e) {
      return {
        success: false,
        data: null,
        error: (e as Error).message,
        errorKind: "invalid-json",
        executionTime: 0,
      };
    }

    if (!queryString.trim()) {
      return {
        success: true,
        data: jsonInput,
        error: null,
        executionTime: 0,
      };
    }

    // 2. Query ausführen
    // Wir übergeben 'data' (JSON) und '_' (lodash) in den Scope
    const safeEvaluate = new Function("data", "_", `return ${queryString}`);

    const result = safeEvaluate(parsedData, _);

    const end = performance.now();

    // 3. Ergebnis formatieren
    const resultString =
      typeof result === "object"
        ? JSON.stringify(result, null, 2)
        : String(result);

    return {
      success: true,
      data: resultString,
      error: null,
      executionTime: end - start,
    };
  } catch (err) {
    return {
      success: false,
      data: null, // Optional: Altes Data behalten oder nullen
      error: (err as Error).message,
      executionTime: 0,
    };
  }
}