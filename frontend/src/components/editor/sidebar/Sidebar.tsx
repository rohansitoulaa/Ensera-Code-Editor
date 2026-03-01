// import { useState } from "react";
// import { useFileTreeStore, FileNode } from "../../../store/fileTreeStore";
// import { useEditorStore } from "../../../store/editor.store";

// export default function Sidebar() {
//   const tree = useFileTreeStore((s) => s.tree);
//   const addNode = useFileTreeStore((s) => s.addNode);

//   return (
//     <div className="w-64 bg-slate-950 border-r border-slate-800 h-full overflow-auto">
//       <div className="p-2 border-b border-slate-800 flex gap-2">
//         <button
//           onClick={() =>
//             addNode(null, {
//               id: crypto.randomUUID(),
//               name: "New Folder",
//               type: "folder",
//               children: [],
//             })
//           }
//         >
//           📁
//         </button>

//         <button
//           onClick={() =>
//             addNode(null, {
//               id: crypto.randomUUID(),
//               name: "file.ts",
//               type: "file",
//               language: "typescript",
//               content: "",
//             })
//           }
//         >
//           📄
//         </button>
//       </div>

//       {tree.map((node) => (
//         <NodeItem key={node.id} node={node} depth={0} />
//       ))}
//     </div>
//   );
// }

// function NodeItem({ node, depth }: { node: FileNode; depth: number }) {
//   const [open, setOpen] = useState(true);

//   const addNode = useFileTreeStore((s) => s.addNode);
//   const deleteNode = useFileTreeStore((s) => s.deleteNode);
//   const setActiveFile = useEditorStore((s) => s.setActiveFile);

//   const isFolder = node.type === "folder";

//   return (
//     <div style={{ marginLeft: depth * 14 }}>
//       <div
//         className="flex items-center justify-between text-sm text-slate-300 hover:text-white cursor-pointer py-1"
//         onClick={() => {
//           if (isFolder) setOpen(!open);
//           else setActiveFile(node.id);
//         }}
//       >
//         <div className="flex items-center gap-1">
//           {isFolder && <span>{open ? "▾" : "▸"}</span>}
//           <span>
//             {isFolder ? "📁" : "📄"} {node.name}
//           </span>
//         </div>

//         <div className="flex gap-1 opacity-60 hover:opacity-100">
//           {isFolder && (
//             <>
//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   addNode(node.id, {
//                     id: crypto.randomUUID(),
//                     name: "newFile.ts",
//                     type: "file",
//                     language: "typescript",
//                     content: "",
//                   });
//                 }}
//               >
//                 +
//               </button>

//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   addNode(node.id, {
//                     id: crypto.randomUUID(),
//                     name: "New Folder",
//                     type: "folder",
//                     children: [],
//                   });
//                 }}
//               >
//                 📁
//               </button>
//             </>
//           )}

//           <button
//             onClick={(e) => {
//               e.stopPropagation();
//               deleteNode(node.id);
//             }}
//           >
//             ✕
//           </button>
//         </div>
//       </div>

//       {isFolder &&
//         open &&
//         node.children?.map((child) => (
//           <NodeItem key={child.id} node={child} depth={depth + 1} />
//         ))}
//     </div>
//   );
// }
