# JSON Tree Visualizer 🌳

An interactive web application that visualizes JSON data as a hierarchical tree structure with advanced search and highlighting functionality.

![JSON Tree Visualizer](https://img.shields.io/badge/React-19.1.1-blue) ![React Flow](https://img.shields.io/badge/React%20Flow-Latest-green) ![License](https://img.shields.io/badge/license-MIT-blue)

## ✨ Features

### Core Features
- **JSON Input & Parsing**: Paste or type JSON data with real-time validation
- **Interactive Tree Visualization**: Built with React Flow for smooth interactions
- **Advanced Search**: Search nodes by JSON path (e.g., `$.user.address.city` or `$.items[0].name`)
- **Node Highlighting**: Auto-highlight and center matched nodes
- **Color-Coded Nodes**: 
  - 🟣 Purple for Objects
  - 🟢 Green for Arrays
  - 🟠 Orange for Primitives

### Interactive Features
- **Zoom Controls**: Zoom in, zoom out, and fit view
- **Pan & Drag**: Navigate the canvas freely
- **Node Hover**: Display path and value information
- **Click to Copy**: Click any node to copy its JSON path
- **MiniMap**: Overview of the entire tree structure

### Bonus Features
- 🌓 **Dark/Light Mode Toggle**
- 🗑️ **Clear/Reset Buttons**
- 📋 **Copy JSON Path**
- 🔄 **Sample JSON Included**
- 📱 **Responsive Design**

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## 🛠️ Tech Stack

- **React 19.1.1** - UI Framework
- **React Flow** - Tree Visualization Library
- **Vite** - Build Tool
- **SCSS** - Styling
- **Tailwind CSS** - Utility-First CSS
- **Lucide React** - Icons
- **React Hot Toast** - Toast Notifications
- **React Router DOM** - Routing

## 📖 Usage

### Basic Usage
1. Paste your JSON data into the left panel
2. Click "Visualize Tree" button
3. Explore the tree visualization on the right panel

### Searching
1. Enter a JSON path in the search bar (e.g., `$.user.name`)
2. Click "Search" or press Enter
3. The matching node will be highlighted and centered

### Path Format Examples
- Object property: `$.user.address.city`
- Array item: `$.items[0].name`
- Nested array: `$.data[0].items[1]`
- Root: `$`

### Theme Toggle
Click the sun/moon icon in the header to switch between dark and light modes.

### Copying Paths
Click on any node to copy its JSON path to clipboard.

## 🎨 UI/UX Highlights

- **Glassmorphism Design**: Modern frosted glass effects
- **Smooth Animations**: Buttery smooth transitions and hover effects
- **Color Gradients**: Eye-catching gradient backgrounds
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Accessibility**: Keyboard navigation and proper ARIA labels

## 📁 Project Structure

```
frontend/
├── src/
│   ├── views/
│   │   └── home/
│   │       ├── components/
│   │       │   ├── CustomNode.jsx
│   │       │   ├── JsonInput.jsx
│   │       │   └── SearchBar.jsx
│   │       ├── home.jsx
│   │       └── home.scss
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── README.md
```

## 🔧 Configuration

### Vite Config
The project uses Vite for fast development and building. Configuration is in `vite.config.js`.

### Tailwind Config
Tailwind CSS is configured for utility classes. See `components.json` for shadcn/ui configuration.

## 📦 Building for Production

```bash
npm run build
```

The build output will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🚀 Deployment

This project can be deployed to:
- **Vercel** (Recommended)
- **Netlify**
- **GitHub Pages**
- Any static hosting service

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- React Flow for the amazing tree visualization library
- shadcn/ui for beautiful UI components
- Lucide for the icon set

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Made with ❤️ using React and React Flow**

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
