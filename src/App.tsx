import { useState, useRef } from 'react'
import ImageUpload from './components/ImageUpload'
import Canvas from './components/Canvas'
import TextEditor from './components/TextEditor'

export interface TextItem {
  id: string
  text: string
  x: number
  y: number
  fontSize: number
}

function App() {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [textItems, setTextItems] = useState<TextItem[]>([])
  const [selectedTextId, setSelectedTextId] = useState<string | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleImageUpload = (img: HTMLImageElement) => {
    setImage(img)
    setTextItems([])
    setSelectedTextId(null)
  }

  const addText = () => {
    const newText: TextItem = {
      id: Date.now().toString(),
      text: 'Your text here',
      x: 50,
      y: 50,
      fontSize: 40
    }
    setTextItems([...textItems, newText])
    setSelectedTextId(newText.id)
  }

  const updateText = (id: string, updates: Partial<TextItem>) => {
    setTextItems(textItems.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ))
  }

  const deleteText = (id: string) => {
    setTextItems(textItems.filter(item => item.id !== id))
    if (selectedTextId === id) {
      setSelectedTextId(null)
    }
  }

  const downloadMeme = () => {
    if (!canvasRef.current) return
    
    canvasRef.current.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'meme.png'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    }, 'image/png')
  }

  const selectedText = textItems.find(item => item.id === selectedTextId)

  return (
    <div className="app">
      <header className="app-header">
        <h1>Meme Generator</h1>
      </header>
      <div className="app-content">
        <div className="sidebar">
          <ImageUpload onImageUpload={handleImageUpload} />
          {image && (
            <>
              <div className="divider" />
              <TextEditor
                textItems={textItems}
                selectedTextId={selectedTextId}
                onSelectText={setSelectedTextId}
                onAddText={addText}
                onUpdateText={updateText}
                onDeleteText={deleteText}
              />
              <div className="divider" />
              <button 
                className="download-button" 
                onClick={downloadMeme}
                disabled={!image}
              >
                Download Meme
              </button>
            </>
          )}
        </div>
        <div className="canvas-container">
          {image ? (
            <Canvas
              ref={canvasRef}
              image={image}
              textItems={textItems}
              selectedTextId={selectedTextId}
              onTextPositionChange={(id, x, y) => updateText(id, { x, y })}
              onTextSelect={setSelectedTextId}
            />
          ) : (
            <div className="placeholder">
              <p>Upload an image to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App

