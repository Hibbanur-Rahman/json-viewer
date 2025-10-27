import React from 'react';
import { FileJson } from 'lucide-react';

const JsonInput = ({ jsonInput, setJsonInput, handleVisualize, darkMode }) => {
  return (
    <div className="json-input-panel">
      <div className="panel-header">
        <div className="panel-title">
          <FileJson size={20} />
          <h2>JSON Input</h2>
        </div>
        <button onClick={handleVisualize} className="visualize-btn">
          Visualize Tree
        </button>
      </div>
      
      <div className="textarea-wrapper">
        <textarea
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder="Paste your JSON here..."
          className="json-textarea"
          spellCheck={false}
        />
      </div>
      
      <div className="panel-footer">
        <span className="hint">
          Tip: Use valid JSON format. Arrays and objects are supported.
        </span>
      </div>
    </div>
  );
};

export default JsonInput;
