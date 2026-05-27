export interface ReportedError {
  message: string;
  source: "web" | "bridge" | "native";
  at: string;
}

export function reportError(error: unknown): ReportedError {
  const message = error instanceof Error ? error.message : "Unknown error";
  const source = error instanceof Error && error.name === "BridgeError" ? "bridge" : "web";
  const report = {
    message,
    source,
    at: new Date().toISOString(),
  } satisfies ReportedError;

  console.error("[starter:error]", report, error);
  return report;
}

