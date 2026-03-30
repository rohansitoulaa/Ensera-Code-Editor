import Editor from "@monaco-editor/react";
import { usePluginTheme } from "@ensera/plugin-frontend";
import { useEditorStore, findNode } from "../../store/editor.store";
import { getLanguage } from "../../lib/languageMap";
import { getEditorThemePalette } from "../../lib/theme";

function WelcomeScreen() {
  const theme = usePluginTheme();
  const palette = getEditorThemePalette(theme.mode);

  return (
    <div
      className="flex h-full select-none items-center justify-center"
      style={{
        backgroundColor: palette.appBg,
        color: palette.textSecondary,
      }}
    >
      <div className="space-y-5 text-center">
        <div
          className="text-7xl font-light opacity-20"
          style={{ color: palette.textMuted }}
        >
          {"</>"}
        </div>
        <h1
          className="text-2xl font-light tracking-wide"
          style={{ color: palette.textPrimary }}
        >
          Mini VS Code
        </h1>
        <div className="space-y-2 text-sm">
          <p>Click on a file in the explorer to start editing</p>
          <p className="flex items-center justify-center gap-1.5">
            <kbd
              className="rounded border px-1.5 py-0.5 text-[11px] font-mono"
              style={{
                backgroundColor: palette.panelBg,
                borderColor: palette.borderStrong,
                color: palette.textPrimary,
              }}
            >
              Ctrl
            </kbd>
            <span>+ Click also opens and focuses the file tab</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function CodeEditor() {
  const activeFileId = useEditorStore((s) => s.activeFileId);
  const editorTheme = useEditorStore((s) => s.theme);
  const fontSize = useEditorStore((s) => s.fontSize);
  const tree = useEditorStore((s) => s.tree);
  const saveContent = useEditorStore((s) => s.saveContent);
  const theme = usePluginTheme();
  const palette = getEditorThemePalette(theme.mode);

  if (!activeFileId) return <WelcomeScreen />;

  const file = findNode(tree, activeFileId);
  if (!file || file.type !== "file") return <WelcomeScreen />;

  return (
    <Editor
      key={activeFileId}
      height="100%"
      defaultValue={file.content || ""}
      language={getLanguage(file.name)}
      theme={editorTheme}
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
        <div
          className="flex h-full items-center justify-center"
          style={{
            backgroundColor: palette.appBg,
            color: palette.textSecondary,
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="h-5 w-5 animate-spin rounded-full border-2 border-t-transparent"
              style={{
                borderColor: palette.accentSolid,
                borderTopColor: "transparent",
              }}
            />
            <span>Loading editor...</span>
          </div>
        </div>
      }
    />
  );
}
