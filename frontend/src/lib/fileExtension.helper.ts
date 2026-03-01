export type FileKind =
  | "typescript"
  | "tsx"
  | "javascript"
  | "json"
  | "html"
  | "css"
  | "markdown"
  | "image"
  | "text";

const extensionMap: Record<string, FileKind> = {
  ts: "typescript",
  tsx: "tsx",
  js: "javascript",
  jsx: "javascript",
  json: "json",
  html: "html",
  css: "css",
  md: "markdown",
  png: "image",
  jpg: "image",
  jpeg: "image",
  gif: "image",
  svg: "image",
};

export function getFileExtension(filename: string): string {
  const parts = filename.split(".");
  return parts.length > 1 ? parts.pop()!.toLowerCase() : "";
}

export function getFileKind(filename: string): FileKind {
  const ext = getFileExtension(filename);
  return extensionMap[ext] || "text";
}

export function isTextFile(filename: string): boolean {
  return getFileKind(filename) === "text";
}
