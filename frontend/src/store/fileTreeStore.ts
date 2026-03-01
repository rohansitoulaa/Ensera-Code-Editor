import { create } from "zustand";

export type FileNode = {
  id: string;
  name: string;
  type: "file" | "folder";
  content?: string;
  children?: FileNode[];
  isEditing?: boolean;
};

/* ========== Helpers ========== */

const sortNodes = (nodes: FileNode[]): FileNode[] =>
  [...nodes].sort((a, b) =>
    a.type === b.type
      ? a.name.localeCompare(b.name)
      : a.type === "folder"
        ? -1
        : 1,
  );

const clearEditingRec = (nodes: FileNode[]): FileNode[] =>
  nodes.map((n) => ({
    ...n,
    isEditing: false,
    children: n.children ? clearEditingRec(n.children) : undefined,
  }));

export const findNode = (nodes: FileNode[], id: string): FileNode | null => {
  for (const n of nodes) {
    if (n.id === id) return n;
    if (n.children) {
      const found = findNode(n.children, id);
      if (found) return found;
    }
  }
  return null;
};

export const findParentId = (
  nodes: FileNode[],
  targetId: string,
  parentId: string = "",
): string => {
  for (const n of nodes) {
    if (n.id === targetId) return parentId;
    if (n.children) {
      const found = findParentId(n.children, targetId, n.id);
      if (found) return found;
    }
  }
  return "";
};

const removeNodeRec = (nodes: FileNode[], id: string): FileNode[] =>
  nodes
    .filter((n) => n.id !== id)
    .map((n) => ({
      ...n,
      children: n.children ? removeNodeRec(n.children, id) : undefined,
    }));

const addToParent = (
  nodes: FileNode[],
  parentId: string,
  newNode: FileNode,
): FileNode[] =>
  nodes.map((node) => {
    if (node.id === parentId && node.type === "folder") {
      return {
        ...node,
        children: sortNodes([...(node.children || []), newNode]),
      };
    }
    if (node.children) {
      return {
        ...node,
        children: addToParent(node.children, parentId, newNode),
      };
    }
    return node;
  });

const renameRec = (nodes: FileNode[], id: string, name: string): FileNode[] =>
  nodes.map((node) => {
    if (node.id === id) return { ...node, name, isEditing: false };
    if (node.children) {
      return { ...node, children: renameRec(node.children, id, name) };
    }
    return node;
  });

const updateContentRec = (
  nodes: FileNode[],
  id: string,
  content: string,
): FileNode[] =>
  nodes.map((node) => {
    if (node.id === id) return { ...node, content };
    if (node.children) {
      return {
        ...node,
        children: updateContentRec(node.children, id, content),
      };
    }
    return node;
  });

/* ========== Initial Tree ========== */

const initialTree: FileNode[] = [
  {
    id: "root",
    name: "My Project",
    type: "folder",
    children: [
      {
        id: "src",
        name: "src",
        type: "folder",
        children: [
          {
            id: "src-main",
            name: "main.ts",
            type: "file",
            content: [
              'import { createApp } from "./App";',
              'import "./styles/global.css";',
              "",
              "const app = createApp({",
              '  root: document.getElementById("app")!,',
              '  debug: process.env.NODE_ENV === "development",',
              "});",
              "",
              "app.mount();",
              "",
              'console.log("🚀 Application started successfully!");',
              "",
              "// Handle hot module replacement",
              "if (import.meta.hot) {",
              "  import.meta.hot.accept();",
              "}",
            ].join("\n"),
          },
          {
            id: "src-app",
            name: "App.tsx",
            type: "file",
            content: [
              'import React, { useState } from "react";',
              'import { Button } from "./components/Button";',
              'import { Header } from "./components/Header";',
              "",
              "interface AppProps {",
              "  title?: string;",
              "}",
              "",
              'export function App({ title = "My App" }: AppProps) {',
              "  const [count, setCount] = useState(0);",
              "",
              "  return (",
              '    <div className="app-container">',
              "      <Header title={title} />",
              "      <main>",
              "        <h2>Welcome to {title}</h2>",
              "        <p>Count: {count}</p>",
              "        <Button onClick={() => setCount((c) => c + 1)}>",
              "          Increment",
              "        </Button>",
              "      </main>",
              "    </div>",
              "  );",
              "}",
            ].join("\n"),
          },
          {
            id: "src-components",
            name: "components",
            type: "folder",
            children: [
              {
                id: "src-button",
                name: "Button.tsx",
                type: "file",
                content: [
                  'import React from "react";',
                  "",
                  "interface ButtonProps {",
                  "  children: React.ReactNode;",
                  "  onClick?: () => void;",
                  '  variant?: "primary" | "secondary" | "danger";',
                  "}",
                  "",
                  "export function Button({",
                  "  children,",
                  "  onClick,",
                  '  variant = "primary",',
                  "}: ButtonProps) {",
                  "  const styles = {",
                  '    primary: "bg-blue-600 text-white hover:bg-blue-700",',
                  '    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",',
                  '    danger: "bg-red-600 text-white hover:bg-red-700",',
                  "  };",
                  "",
                  "  return (",
                  "    <button",
                  "      className={`px-4 py-2 rounded-lg ${styles[variant]}`}",
                  "      onClick={onClick}",
                  "    >",
                  "      {children}",
                  "    </button>",
                  "  );",
                  "}",
                ].join("\n"),
              },
              {
                id: "src-header",
                name: "Header.tsx",
                type: "file",
                content: [
                  'import React from "react";',
                  "",
                  "interface HeaderProps {",
                  "  title: string;",
                  "  subtitle?: string;",
                  "}",
                  "",
                  "export function Header({ title, subtitle }: HeaderProps) {",
                  "  return (",
                  '    <header className="border-b border-gray-200 pb-4 mb-6">',
                  '      <h1 className="text-3xl font-bold">{title}</h1>',
                  '      {subtitle && <p className="text-gray-500 mt-1">{subtitle}</p>}',
                  "    </header>",
                  "  );",
                  "}",
                ].join("\n"),
              },
            ],
          },
        ],
      },
      {
        id: "styles-folder",
        name: "styles",
        type: "folder",
        children: [
          {
            id: "global-css",
            name: "global.css",
            type: "file",
            content: [
              "* {",
              "  margin: 0;",
              "  padding: 0;",
              "  box-sizing: border-box;",
              "}",
              "",
              "body {",
              "  font-family: -apple-system, BlinkMacSystemFont,",
              '    "Segoe UI", Roboto, sans-serif;',
              "  line-height: 1.6;",
              "  color: #333;",
              "}",
              "",
              ".app-container {",
              "  max-width: 1200px;",
              "  margin: 0 auto;",
              "  padding: 2rem;",
              "}",
            ].join("\n"),
          },
        ],
      },
      {
        id: "pkg-json",
        name: "package.json",
        type: "file",
        content: JSON.stringify(
          {
            name: "my-project",
            version: "1.0.0",
            private: true,
            scripts: {
              dev: "vite",
              build: "vite build",
              preview: "vite preview",
            },
            dependencies: {
              react: "^18.2.0",
              "react-dom": "^18.2.0",
            },
            devDependencies: {
              typescript: "^5.0.0",
              vite: "^5.0.0",
            },
          },
          null,
          2,
        ),
      },
      {
        id: "tsconfig-json",
        name: "tsconfig.json",
        type: "file",
        content: JSON.stringify(
          {
            compilerOptions: {
              target: "ES2020",
              module: "ESNext",
              jsx: "react-jsx",
              strict: true,
              esModuleInterop: true,
              skipLibCheck: true,
              outDir: "./dist",
            },
            include: ["src"],
          },
          null,
          2,
        ),
      },
      {
        id: "readme",
        name: "README.md",
        type: "file",
        content: [
          "# My Project",
          "",
          "A modern web application built with React and TypeScript.",
          "",
          "## Getting Started",
          "",
          "```bash",
          "npm install",
          "npm run dev",
          "```",
          "",
          "## Features",
          "",
          "- ⚡ Vite for fast development",
          "- 🔷 TypeScript for type safety",
          "- ⚛️ React for UI components",
          "- 🎨 Tailwind CSS for styling",
          "",
          "## Project Structure",
          "",
          "```",
          "src/",
          "  ├── components/",
          "  │   ├── Button.tsx",
          "  │   └── Header.tsx",
          "  ├── main.ts",
          "  └── App.tsx",
          "styles/",
          "  └── global.css",
          "```",
          "",
          "## License",
          "",
          "MIT",
        ].join("\n"),
      },
    ],
  },
];

/* ========== Store ========== */

type TreeState = {
  tree: FileNode[];
  selectedFolderId: string | null;
  setSelectedFolder: (id: string | null) => void;
  clearEditing: () => void;
  addNode: (parentId: string, node: FileNode) => boolean;
  removeNode: (id: string) => void;
  renameNode: (id: string, name: string) => boolean;
  updateFileContent: (id: string, content: string) => void;
};

export const useFileTreeStore = create<TreeState>((set, get) => ({
  tree: initialTree,
  selectedFolderId: "root",

  setSelectedFolder: (id) => {
    if (get().selectedFolderId === id) return;
    set({ selectedFolderId: id });
  },

  clearEditing: () => set((s) => ({ tree: clearEditingRec(s.tree) })),

  addNode: (parentId, node) => {
    set((s) => ({ tree: addToParent(s.tree, parentId, node) }));
    return true;
  },

  removeNode: (id) => {
    if (id === "root") return;
    set((s) => ({ tree: removeNodeRec(s.tree, id) }));
  },

  renameNode: (id, name) => {
    if (!name.trim()) return false;
    set((s) => ({ tree: renameRec(s.tree, id, name) }));
    return true;
  },

  updateFileContent: (id, content) => {
    set((s) => ({ tree: updateContentRec(s.tree, id, content) }));
  },
}));
