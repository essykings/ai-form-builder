"use client"

import { Dialog, DialogActionsBar } from "@progress/kendo-react-dialogs"
import { Input } from "@progress/kendo-react-inputs"
import { Button } from "@progress/kendo-react-buttons"


export default function ApiKeyDialog({ isOpen, apiKey, onClose, onApiKeyChange }) {
  if (!isOpen) return null

  return (
    <Dialog title="Add OpenAI API Key" onClose={onClose} style={{ backgroundColor: "white" }}>
      <div className="mb-4">
        <label className="block mb-2 text-gray-700 font-medium">OpenAI API Key:</label>
        <Input
          type="password"
          value={apiKey}
          onChange={(e) => onApiKeyChange(e.target.value)}
          placeholder="sk-..."
          className="w-full"
        />
      </div>
      <p className="text-sm text-gray-600 mb-6">
        Your API key is stored locally and never sent to our servers. Get your API key from{" "}
        <a
          href="https://platform.openai.com/api-keys"
          target="_blank"
          className="text-blue-600 hover:underline"
          rel="noreferrer"
        >
          OpenAI Platform
        </a>
        .
      </p>
      <DialogActionsBar>
        <Button  onClick={onClose}>
          Save API Key
        </Button>
        <Button onClick={onClose}>Cancel</Button>
      </DialogActionsBar>
    </Dialog>
  )
}
