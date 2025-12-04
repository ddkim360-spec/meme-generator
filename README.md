# Meme Generator

A modern web-based meme generator built with React, TypeScript, and HTML5 Canvas. Upload an image, add customizable text with white color and black border, resize and position text, and download your meme!

## Features

- 📸 Upload images from your device
- ✏️ Add multiple text overlays
- 🎨 White text with black border for visibility
- 📏 Adjustable font size (20px - 100px)
- 🖱️ Drag and drop text positioning
- 💾 Download memes as PNG files

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

## Usage

1. **Upload an Image**: Click "Choose Image" to select an image from your device
2. **Add Text**: Click "Add Text" to create a new text overlay
3. **Edit Text**: 
   - Click on a text item in the sidebar to select it
   - Modify the text content, font size, or position
   - Click and drag text on the canvas to reposition it
4. **Delete Text**: Click the × button next to a text item
5. **Download**: Click "Download Meme" to save your creation as a PNG file

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Technologies Used

- React 18
- TypeScript
- Vite
- HTML5 Canvas API

## License

MIT

