import Editor from "@monaco-editor/react";
import { useEditorStore, findNode } from "../../store/editor.store";
import { getLanguage } from "../../lib/languageMap";

/* ========== Welcome Screen ========== */

function WelcomeScreen() {
  return (
    <div className="flex items-center justify-center h-full bg-[#1e1e1e] text-[#969696] select-none">
      <div className="text-center space-y-5">
        <div className="text-7xl opacity-20 font-light">⟨/⟩</div>
        <h1 className="text-2xl font-light text-[#cccccc] tracking-wide">
          Mini VS Code
        </h1>
        <div className="space-y-2 text-sm">
          <p>Click on a file in the explorer to start editing</p>
          <p className="text-[#666666] flex items-center justify-center gap-1.5">
            <kbd className="px-1.5 py-0.5 bg-[#3c3c3c] rounded text-[#cccccc] text-[11px] font-mono border border-[#555]">
              Ctrl
            </kbd>
            <span>+ Click also opens and focuses the file tab</span>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ========== Code Editor ========== */

export default function CodeEditor() {
  const activeFileId = useEditorStore((s) => s.activeFileId);
  const theme = useEditorStore((s) => s.theme);
  const fontSize = useEditorStore((s) => s.fontSize);
  const tree = useEditorStore((s) => s.tree);
  const saveContent = useEditorStore((s) => s.saveContent);

  if (!activeFileId) return <WelcomeScreen />;

  const file = findNode(tree, activeFileId);
  if (!file || file.type !== "file") return <WelcomeScreen />;

  return (
    <Editor
      key={activeFileId}
      height="100%"
      defaultValue={file.content || ""}
      language={getLanguage(file.name)}
      theme={theme}
      onChange={(val) => {
        saveContent(activeFileId, val || "");
      }}
      options={{
        fontSize,
        minimap: { enabled: true },
        wordWrap: "on",
        automaticLayout: true,
        scrollBeyondLastLine: false,
        padding: { top: 12 },
        smoothScrolling: true,
        cursorBlinking: "smooth",
        cursorSmoothCaretAnimation: "on",
        renderLineHighlight: "all",
        bracketPairColorization: { enabled: true },
      }}
      loading={
        <div className="flex items-center justify-center h-full bg-[#1e1e1e] text-[#969696]">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 border-2 border-[#007acc] border-t-transparent rounded-full animate-spin" />
            <span>Loading editor…</span>
          </div>
        </div>
      }
    />
  );
}
