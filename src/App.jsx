import { useState, useEffect } from "react";

import "./App.css";

import "@progress/kendo-theme-default/dist/all.css";

import { Button } from "@progress/kendo-react-buttons";
// Components
import FormInput from "./components/FormInput";
import ApiKeyDialog from "./components/ApiKeyDialog";
import FormPreview from "./components/FormPreview";
import GeneratedFormDisplay from "./components/GeneratedFormDisplay";
import Notifications from "./components/Notifications";

// Utilities
import { callOpenAI } from "./utils/callOpenAI";
import { generateReactCode } from "./utils/generateReactCode";

const defaultFields = [
  
  {
    id: "fullName",
    type: "text",
    label: "Full Name",
    placeholder: "Enter your full name",
    required: true,
    validation: ["required", "minLength:3", "maxLength:50"],
    value: "Jane Doe"
  },
 
  
  {
    id: "email",
    type: "email",
    label: "Email Address",
    placeholder: "Enter your email",
    required: true,
    validation: ["required", "email"],
    value: "jane.doe@example.com"
  },
  {
    id: "phone",
    type: "maskedtext",
    label: "Phone Number",
    placeholder: "(123) 456-7890",
    required: true,
    validation: ["required"],
    mask: "(999) 000-0000",
    value: "(555) 123-4567"
  },
  {
    id: "experience",
    type: "textarea",
    label: "Work Experience",
    placeholder: "Describe your work experience",
    required: true,
    validation: ["required", "minLength:10", "maxLength:500"],
    value: "I have 5 years of experience in front-end development."
  },
  {
    id: "skills",
    type: "multiselect",
    label: "Skills",
    options: [
      "JavaScript",
      "React",
      "Node.js",
      "CSS",
      "HTML"
    ],
    textField: "text",
    dataItemKey: "value",
    validation: ["required"],
    value: ["JavaScript", "React"] // selected default options
  },
  {
    id: "department",
    type: "select",
    label: "Department",
    options: [
      "Engineering",
      "Design",
      "Marketing",
      "Sales"
    ],
    validation: ["required"],
    value: "Engineering" // default selected
  },
  {
    id: "resume",
    type: "file",
    label: "Upload Resume",
    required: true,
    validation: ["required"],
    value: [] // empty array initially for Kendo Upload
  }
];



// console.log(generateReactCode("Employee Registration Form", defaultFields));
const defaultForm = {
  title: "Employee Registration Form",
  description: "A comprehensive form showcasing various form components",
  fields: defaultFields,
  reactCode: generateReactCode("Employee Registration Form", defaultFields),
};


function App() {
  // const [apiKey, setApiKey] = useState("")
  const [apiKey, setApiKey] = useState(() => {
    return localStorage.getItem("openai_api_key") || "";
  });

  const [isApiKeyDialogOpen, setIsApiKeyDialogOpen] = useState(false);
  const [formPrompt, setFormPrompt] = useState("");
  // const [generatedForm, setGeneratedForm] = useState(null);
  const [generatedForm, setGeneratedForm] = useState(defaultForm);

 
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [notifications, setNotifications] = useState([]);

  const handleApiKeyChange = (key) => {
    setApiKey(key);
    localStorage.setItem("openai_api_key", key);
  };

  // useEffect(() => {

  //   // setGeneratedForm(defaultForm);
  // }, []);

  const suggestionPrompts = [
    {
      label: "Registration Form",
      prompt:
        "User registration form with name, email, password, and profile information",
    },
    {
      label: "Job Application Form",
      prompt:
        "Job application form with personal details, experience, skills, and resume upload",
    },
    {
      label: "Feedback Form",
      prompt:
        "Customer feedback form with rating, comments, and contact information",
    },
    {
      label: "Appointment Form",
      prompt:
        "Appointment booking form with date, time, service type, and contact details",
    },
  ];

  const addNotification = (type, message) => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 5000);
  };

  const generateFormWithAI = async () => {
    if (!apiKey.trim()) {
      addNotification("error", "Please add your OpenAI API key first");
      setIsApiKeyDialogOpen(true);
      return;
    }

    if (!formPrompt.trim()) {
      addNotification("error", "Please describe the form you want to create");
      return;
    }

    setIsGenerating(true);

    try {



      const prompt = `Generate a form based on this description: "${formPrompt}".

      Return a JSON object with this exact structure:
      {
        "title": "Form Title",
        "description": "Brief description",
        "fields": [
          {
            "id": "fieldId",
            "type": "text|email|password|number|textarea|select|multiselect|autocomplete|combobox|checkbox|checkboxgroup|radiogroup|switch|date|time|datetime|daterange|file|imageupload|slider|rangeslider|rating|maskedtext|colorpicker",
            "label": "Field Label",
            "placeholder": "Placeholder text (if applicable)",
            "required": true|false,
            "validation": ["required","email","numeric","date","minLength:3","maxLength:50","regex:^\\\\d+$"],
            "options": ["option1","option2"], // required for select, multiselect, radiogroup, checkboxgroup, combobox, autocomplete; array of strings
            "min": 0, // for number, slider, rangeslider, rating
            "max": 100, // for number, slider, rangeslider, rating
            "step": 1, // for number, slider, rangeslider
            "mask": "(999) 000-0000", // for maskedtext type
            "palette": ["#ff0000", "#00ff00"], // required for colorpicker; array of color strings in hex format
            "value": "default value here if applicable" // must be compatible with type as specified in rules
          }
        ]
      }
      
      Rules:
      1. Always provide a "value" for each field, even for select/multiselect:  
         - For selection fields (select, autocomplete, combobox, radiogroup), "value" should be a string matching one of the options (use the first option as default if no specific default makes sense).  
         - For multiselect/checkboxgroup, "value" should be an array of strings matching options (at least one selected).  
         - For maskedtext, value must be a string matching the mask format.
         - For file/imageupload, value must be an empty array [].
      2. Always include "options" for select, multiselect, radiogroup, checkboxgroup, combobox, and autocomplete as an array of strings, even if just one option.
      3. Ensure numeric and slider fields include min, max, step, and a default value within that range.
      4. For colorpicker, always include "palette" as an array of hex color strings (e.g., ["#ff0000", "#00ff00", "#0000ff"]) with at least 3 colors, and set "value" to one of them as default.
      5. Validation must always be an array, even if it has only one rule.
      6. Make sure all defaults are valid for KendoReact components (e.g., strings for text inputs, array for multiselect, number for numeric, etc.).
      7. Do not omit any field properties; the structure must exactly match the JSON schema above. Only include properties that apply to the field type (e.g., no "min" for text fields, no "options" for date fields). For properties that don't apply, do not include them.
      8. For fields of type "date", always provide the "value" as a string in "YYYY-MM-DD" format.  
         - Example: "2025-09-29"  
      9. For fields of type "time", always provide the "value" as a string in "HH:mm" (24-hour) format.  
         - Example: "14:30"  
      10. For fields of type "datetime", always provide the "value" as a string in "YYYY-MM-DDTHH:mm:ss" ISO format (without timezone).  
          - Example: "2025-09-29T14:30:00"  
      11. For fields of type "daterange", always provide the "value" as an object {"start": "YYYY-MM-DD", "end": "YYYY-MM-DD"} where start is before or equal to end.  
          - Example: {"start": "2025-09-29", "end": "2025-10-05"}  
      12. Do not generate actual Date objects; all date/time defaults must be strings or objects with strings as specified.  
      13. For each field type, ensure "value" is of the correct type and format:  
          - text, email, password, textarea, maskedtext: string (e.g., "example")  
          - number, slider, rating: number (e.g., 5), within min and max if set  
          - checkbox, switch: boolean (true or false)  
          - rangeslider: object {"start": number, "end": number} with start <= end, within min and max  
          - colorpicker: string in hex format "#rrggbb" (e.g., "#ff0000"), matching one from palette if possible  
      14. For checkboxgroup and radiogroup, assume options are array of strings; for radiogroup value is string from options; for checkboxgroup array of strings from options.  
      15. Ensure the generated JSON is valid and can be parsed without errors; use sensible defaults that fit the form description.
      `;
   

      const text = await callOpenAI(prompt, apiKey);

      // Parse the AI response
      const cleanedText = text.replace(/```json\n?|\n?```/g, "").trim();
      const formData = JSON.parse(cleanedText);
      console.log(formData)

      const newForm = {
        title: formData.title,
        description: formData.description,
        fields: formData.fields,
        reactCode: generateReactCode(formData.title, formData.fields),
      };

      setGeneratedForm(newForm);
      setFormPrompt("");
      addNotification("success", "Form generated successfully!");
    } catch (error) {
      addNotification(
        "error",
        "Failed to generate form. Please check your API key and try again."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      addNotification("success", "Code copied to clipboard!");
    } catch (error) {
      addNotification("error", "Failed to copy code to clipboard");
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white">
      <div className="flex justify-between items-center p-6">
        <div></div>
        <h1 className="text-3xl font-mono text-white text-center flex-1">
          AI Form Builder
        </h1>
        <Button
          onClick={() => setIsApiKeyDialogOpen(true)}
          style={{
            backgroundColor: "white",
            color: "black",
            fontWeight: "bold",
          }}
        >
          ADD API KEY
        </Button>
      </div>

      <div className="max-w-4xl mx-auto px-6 pb-12">
        <div className="text-center mb-8">
          <p className="text-lg text-white mb-6">
            Create and customize forms effortlessly. Our AI-powered builder
            automates form creation, saving you time and streamlining your
            workflow.
          </p>

          <div className="border border-white rounded-lg p-4 mb-8">
            <p className="text-gray-200 text-sm">
              <strong className="text-white">Note:</strong> To generate forms
              with AI, please add your OpenAI API key by clicking "ADD API KEY"
              above. A sample form is displayed by default.
            </p>
          </div>
        </div>

        <FormInput
          formPrompt={formPrompt}
          onFormPromptChange={setFormPrompt}
          onGenerate={generateFormWithAI}
          isGenerating={isGenerating}
          suggestionPrompts={suggestionPrompts}
        />

        {generatedForm && (
          <GeneratedFormDisplay
            generatedForm={generatedForm}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onCopyCode={copyToClipboard}
          />
        )}
        <ApiKeyDialog
          isOpen={isApiKeyDialogOpen}
          apiKey={apiKey}
          onClose={() => setIsApiKeyDialogOpen(false)}
          onApiKeyChange={handleApiKeyChange}
        />

        <Notifications
          notifications={notifications}
          onRemoveNotification={(id) =>
            setNotifications((prev) => prev.filter((n) => n.id !== id))
          }
        />
      </div>
    </div>
  );
}
export default App;
