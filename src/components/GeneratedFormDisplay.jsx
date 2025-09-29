"use client";
import { TabStrip, TabStripTab } from "@progress/kendo-react-layout"
import { Button } from "@progress/kendo-react-buttons"
import FormPreview from "./FormPreview"

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism"
import { memo } from "react";
const MemoizedFormPreview = memo(FormPreview);
export default function GeneratedFormDisplay({
  generatedForm,
  activeTab,
  onTabChange,
  onCopyCode,
}) {
  if (!generatedForm) return null;
  console.log("GeneratedFormDisplay rendered, activeTab:", activeTab);

  

  return (
    <div className="w-full bg-white rounded-lg overflow-hidden">
      <div className="flex items-center justify-between p-4">
        <h2 className="text-2xl font-semibold text-gray-900">Generated Form</h2>
        <Button
          // primary={false}
           themeColor="base"
          onClick={() => onCopyCode(generatedForm.reactCode)}
          style={{ backgroundColor: "white", color: "black", border: "1px solid #ccc" }}
        >
          Copy Code
        </Button>
      </div>

      <TabStrip
        selected={activeTab}
        onSelect={(e) => onTabChange(e.selected)}
        style={{ backgroundColor: "transparent" }}
        animation={false} 
      >
        <TabStripTab title="Preview" contentClassName="w-full" style={{ color: "#000" }}>
          {/* <div className="w-full p-4 bg-black"> */}
            <FormPreview fields={generatedForm.fields} title={generatedForm.title} />
          {/* </div> */}
        </TabStripTab>

         <TabStripTab title="Code" contentClassName="w-full" style={{ color: "#000" }}>
          <div className="w-full p-4 bg-white">
            <pre className="bg-gray-100 text-gray-900 p-4 rounded overflow-x-auto text-sm">
              <SyntaxHighlighter language="jsx" style={oneDark} wrapLines={true}>
                {generatedForm.reactCode}
              </SyntaxHighlighter>
              {/* <code>{generatedForm.reactCode}</code> */}
            </pre>
          </div>
        </TabStripTab> 
      </TabStrip>
    </div>
  )
}