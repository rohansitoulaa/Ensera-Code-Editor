import { usePluginTheme } from "@ensera/plugin-frontend";
import EditorToolbar from "./components/editor/EditorToolbar";
import CodeEditor from "./components/editor/CodeEditor";
import FileExplorer from "./components/editor/sidebar/FileExplorer";
import TabBar from "./components/TabBar";
import StatusBar from "./components/StatusBar";
import { getEditorThemePalette } from "./lib/theme";

export default function EditorPage() {
  const theme = usePluginTheme();
  const palette = getEditorThemePalette(theme.mode);

  return (
    <div
      className="flex h-screen w-screen"
      style={{
        backgroundColor: palette.appBg,
        color: palette.textPrimary,
      }}
    >
      <FileExplorer />

      <div className="flex flex-col flex-1 min-w-0">
        <EditorToolbar />
        <TabBar />
        <div className="flex-1 min-h-0">
          <CodeEditor />
        </div>
        <StatusBar />
      </div>
    </div>
  );
}
