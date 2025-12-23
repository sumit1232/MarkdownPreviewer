import { useState } from "react";
import { marked } from "marked";

function App() {
  const [markdown, setMarkdown] = useState("# Hello Markdown!\n\nType some text...");

  const handleChange = (e) => {
    setMarkdown(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-indigo-700 mb-6 text-center">
        Markdown Previewer
      </h1>

      <div className="flex flex-col md:flex-row gap-6 max-w-6xl mx-auto">
        {/* Editor */}
        <div className="flex-1">
          <h2 className="text-2xl font-semibold mb-2">Editor</h2>
          <textarea
            value={markdown}
            onChange={handleChange}
            className="w-full h-96 p-4 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        {/* Preview */}
        <div className="flex-1 bg-white p-4 border rounded-lg h-96 overflow-y-auto">
          <h2 className="text-2xl font-semibold mb-2">Preview</h2>
          <div
            className="prose max-w-full"
            dangerouslySetInnerHTML={{ __html: marked(markdown) }}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
