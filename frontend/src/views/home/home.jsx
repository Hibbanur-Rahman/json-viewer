import React, { useState, useCallback } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Panel,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Search, Download, Copy, Moon, Sun, Trash2, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import CustomNode from '@/components/CustomNode';
import JsonInput from '@/components/JsonInput';
import SearchBar from '@/components/SearchBar';
import './home.scss';

const nodeTypes = {
  custom: CustomNode,
};

const SAMPLE_JSON = {
  "name": "jsontree",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "@headlessui/react": "^1.7.15",
    "@monaco-editor/react": "^4.5.1",
    "tailwindcss/forms": "^0.5.4"
  },
  "devDependencies": {
    "@types/lodash.debounce": "^4.0.7",
    "husky": "^8.3"
  },
  "user": {
    "name": "John Doe",
    "age": 30,
    "active": true,
    "address": {
      "street": "123 Main St",
      "city": "New York",
      "country": "USA"
    },
    "hobbies": ["reading", "coding", "gaming"]
  }
};

const Home = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [jsonInput, setJsonInput] = useState(JSON.stringify(SAMPLE_JSON, null, 2));
  const [darkMode, setDarkMode] = useState(true);
  const [searchPath, setSearchPath] = useState('');
  const [highlightedNode, setHighlightedNode] = useState(null);

  const getNodeColor = (type) => {
    switch (type) {
      case 'object':
        return darkMode ? '#8B5CF6' : '#7C3AED'; // Purple
      case 'array':
        return darkMode ? '#10B981' : '#059669'; // Green
      case 'primitive':
        return darkMode ? '#F59E0B' : '#D97706'; // Orange
      default:
        return darkMode ? '#6B7280' : '#9CA3AF';
    }
  };

  const createNodesAndEdges = useCallback((jsonData) => {
    const newNodes = [];
    const newEdges = [];
    let nodeId = 0;
    const levelCounters = {};

    const traverse = (obj, parentId = null, key = 'root', level = 0, path = '$') => {
      const currentId = `node-${nodeId++}`;
      const isArray = Array.isArray(obj);
      const isObject = typeof obj === 'object' && obj !== null && !isArray;
      const isPrimitive = !isObject && !isArray;

      let nodeType = 'primitive';
      let label = key;
      let value = obj;

      if (isObject) {
        nodeType = 'object';
        label = key;
        value = `{${Object.keys(obj).length}}`;
      } else if (isArray) {
        nodeType = 'array';
        label = key;
        value = `[${obj.length}]`;
      } else {
        value = JSON.stringify(obj);
      }

      // Better positioning algorithm
      if (!levelCounters[level]) {
        levelCounters[level] = 0;
      }

      const position = {
        x: level * 300,
        y: levelCounters[level] * 120,
      };

      levelCounters[level]++;

      newNodes.push({
        id: currentId,
        type: 'custom',
        position,
        data: {
          label,
          value,
          nodeType,
          color: getNodeColor(nodeType),
          path,
          fullData: obj,
        },
      });

      if (parentId !== null) {
        newEdges.push({
          id: `edge-${parentId}-${currentId}`,
          source: parentId,
          target: currentId,
          type: 'smoothstep',
          animated: false,
          style: { stroke: darkMode ? '#4B5563' : '#D1D5DB', strokeWidth: 2 },
        });
      }

      if (isObject) {
        Object.entries(obj).forEach(([childKey, childValue]) => {
          traverse(childValue, currentId, childKey, level + 1, `${path}.${childKey}`);
        });
      } else if (isArray) {
        obj.forEach((item, index) => {
          traverse(item, currentId, `[${index}]`, level + 1, `${path}[${index}]`);
        });
      }
    };

    try {
      traverse(jsonData);
      return { nodes: newNodes, edges: newEdges };
    } catch (error) {
      console.error('Error creating tree:', error);
      return { nodes: [], edges: [] };
    }
  }, [darkMode]);

  const handleVisualize = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      const { nodes: newNodes, edges: newEdges } = createNodesAndEdges(parsed);
      setNodes(newNodes);
      setEdges(newEdges);
      setHighlightedNode(null);
      toast.success('JSON visualized successfully!');
    } catch (error) {
      toast.error('Invalid JSON: ' + error.message);
    }
  };

  const handleSearch = () => {
    if (!searchPath.trim()) {
      toast.error('Please enter a search path');
      return;
    }

    const foundNode = nodes.find(node => node.data.path === searchPath.trim());
    
    if (foundNode) {
      setHighlightedNode(foundNode.id);
      setNodes(nds =>
        nds.map(node => ({
          ...node,
          data: {
            ...node.data,
            highlighted: node.id === foundNode.id,
          },
        }))
      );
      
      // Center the node
      const element = document.querySelector(`[data-id="${foundNode.id}"]`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      
      toast.success('Match found!');
    } else {
      toast.error('No match found');
      setNodes(nds =>
        nds.map(node => ({
          ...node,
          data: {
            ...node.data,
            highlighted: false,
          },
        }))
      );
    }
  };

  const handleClear = () => {
    setJsonInput('');
    setNodes([]);
    setEdges([]);
    setSearchPath('');
    setHighlightedNode(null);
    toast.success('Cleared successfully!');
  };

  const handleReset = () => {
    setJsonInput(JSON.stringify(SAMPLE_JSON, null, 2));
    handleVisualize();
    setSearchPath('');
    toast.success('Reset to sample JSON!');
  };

  const handleDownload = () => {
    // This is a simplified version - you can use html2canvas or similar library for better results
    toast.success('Download feature - Use browser screenshot or integrate html2canvas');
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    toast.success(`Switched to ${!darkMode ? 'dark' : 'light'} mode`);
  };

  const handleNodeClick = useCallback((event, node) => {
    navigator.clipboard.writeText(node.data.path);
    toast.success(`Copied path: ${node.data.path}`);
  }, []);

  return (
    <div className={`home-container ${darkMode ? 'dark' : 'light'}`}>
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">
              <span className="bracket">{'{'}</span>
              <span className="bracket">{'}'}</span>
            </div>
            <h1>JSON Tree Visualizer</h1>
          </div>
          
          <div className="header-actions">
            <button onClick={toggleTheme} className="icon-btn" title="Toggle theme">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={handleDownload} className="icon-btn" title="Download as image">
              <Download size={20} />
            </button>
            <button onClick={handleReset} className="icon-btn" title="Reset to sample">
              <RefreshCw size={20} />
            </button>
            <button onClick={handleClear} className="icon-btn" title="Clear all">
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="main-content">
        {/* Left Panel - JSON Input */}
        <JsonInput
          jsonInput={jsonInput}
          setJsonInput={setJsonInput}
          handleVisualize={handleVisualize}
          darkMode={darkMode}
        />

        {/* Right Panel - Tree Visualization */}
        <div className="visualization-panel">
          <SearchBar
            searchPath={searchPath}
            setSearchPath={setSearchPath}
            handleSearch={handleSearch}
            darkMode={darkMode}
          />

          <div className="tree-container">
            {nodes.length > 0 ? (
              <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onNodeClick={handleNodeClick}
                nodeTypes={nodeTypes}
                fitView
                className="react-flow-wrapper"
              >
                <Background 
                  color={darkMode ? '#374151' : '#E5E7EB'} 
                  gap={16} 
                  size={1}
                />
                <Controls className="react-flow-controls" />
                <MiniMap 
                  nodeColor={(node) => node.data.color}
                  className="react-flow-minimap"
                  maskColor={darkMode ? 'rgba(0, 0, 0, 0.6)' : 'rgba(255, 255, 255, 0.6)'}
                />
                <Panel position="bottom-left" className="legend-panel">
                  <div className="legend">
                    <div className="legend-item">
                      <div className="legend-color" style={{ backgroundColor: getNodeColor('object') }}></div>
                      <span>Object</span>
                    </div>
                    <div className="legend-item">
                      <div className="legend-color" style={{ backgroundColor: getNodeColor('array') }}></div>
                      <span>Array</span>
                    </div>
                    <div className="legend-item">
                      <div className="legend-color" style={{ backgroundColor: getNodeColor('primitive') }}></div>
                      <span>Primitive</span>
                    </div>
                  </div>
                </Panel>
              </ReactFlow>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">
                  <span className="bracket">{'{'}</span>
                  <span className="bracket">{'}'}</span>
                </div>
                <h2>No JSON Visualized Yet</h2>
                <p>Paste your JSON in the editor and click "Visualize Tree" to get started</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;