"use client"

import { TextArea } from "@progress/kendo-react-inputs"
import { Button } from "@progress/kendo-react-buttons"
import { Loader } from "@progress/kendo-react-indicators"



export default function FormInput({
  formPrompt,
  onFormPromptChange,
  onGenerate,
  isGenerating,
  suggestionPrompts,
}) {
  return (
    <div className="mb-8">
      <div className="mb-4">
        <label className="block mb-2 text-white">Describe your form</label>
        <TextArea
          value={formPrompt}
          onChange={(e) => onFormPromptChange(e.target.value)}
          placeholder="I want to build a contact form with name, email, phone, and message fields..."
          rows={6}
          className="w-full"
          style={{
            backgroundColor: "#1a1a1a",
            color: "white",
            border: "1px solid #333",
            borderRadius: "8px",
          }}
        />
      </div>

      <div className="text-right mb-4">
        <span className="text-gray-500 text-sm">{5000 - formPrompt.length} characters remaining</span>
      </div>

      <Button
  themeColor="primary"
  onClick={onGenerate}
  disabled={isGenerating}
  className="w-full py-4 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50"
  style={{
    backgroundColor: "white",
    color: "black",
    fontWeight: "bold",
    fontSize: "18px",
    height: "60px",
    border: "none",
  }}
>
  {isGenerating ? (
    <div className="flex items-center justify-center gap-2">
      <Loader size="small" />
      Generating Form...
    </div>
  ) : (
    "Generate Form"
  )}
</Button>


      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {suggestionPrompts.map((suggestion, index) => (
          <Button
            key={index}
            themeColor="primary"
            onClick={() => onFormPromptChange(suggestion.prompt)}
            style={{
              backgroundColor: "transparent",
              color: "white",
              border: "1px solid #333",
              padding: "12px",
              fontSize: "14px",
            }}
          >
            {suggestion.label}
          </Button>
        ))}
      </div>
    </div>
  )
}
