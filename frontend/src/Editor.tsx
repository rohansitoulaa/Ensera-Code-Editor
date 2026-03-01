import EditorToolbar from "./components/editor/EditorToolbar";
import CodeEditor from "./components/editor/CodeEditor";
import FileExplorer from "./components/editor/sidebar/FileExplorer";
import TabBar from "./components/TabBar";

export default function EditorPage() {
  return (
    <div className="flex h-screen w-screen bg-slate-900 text-white">
      <FileExplorer />

      <div className="flex flex-col flex-1">
        <EditorToolbar />
        <TabBar />

        <div className="flex-1">
          <CodeEditor />
        </div>
      </div>
    </div>
  );
}
