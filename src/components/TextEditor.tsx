import { TextItem } from '../App'

interface TextEditorProps {
  textItems: TextItem[]
  selectedTextId: string | null
  onSelectText: (id: string | null) => void
  onAddText: () => void
  onUpdateText: (id: string, updates: Partial<TextItem>) => void
  onDeleteText: (id: string) => void
}

function TextEditor({
  textItems,
  selectedTextId,
  onSelectText,
  onAddText,
  onUpdateText,
  onDeleteText
}: TextEditorProps) {
  const selectedText = textItems.find(item => item.id === selectedTextId)

  return (
    <div className="text-editor">
      <button className="add-text-button" onClick={onAddText}>
        Add Text
      </button>

      {textItems.length > 0 && (
        <div className="text-list">
          <h3>Text Items</h3>
          {textItems.map((item) => (
            <div
              key={item.id}
              className={`text-item ${selectedTextId === item.id ? 'selected' : ''}`}
              onClick={() => onSelectText(item.id)}
            >
              <div className="text-item-header">
                <span className="text-preview">{item.text || '(empty)'}</span>
                <button
                  className="delete-text-button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onDeleteText(item.id)
                  }}
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedText && (
        <div className="text-controls">
          <h3>Edit Text</h3>
          <div className="control-group">
            <label>Text Content:</label>
            <input
              type="text"
              value={selectedText.text}
              onChange={(e) => onUpdateText(selectedText.id, { text: e.target.value })}
              placeholder="Enter your text"
            />
          </div>
          <div className="control-group">
            <label>Font Size: {selectedText.fontSize}px</label>
            <input
              type="range"
              min="20"
              max="100"
              value={selectedText.fontSize}
              onChange={(e) => onUpdateText(selectedText.id, { fontSize: parseInt(e.target.value) })}
            />
          </div>
          <div className="control-group">
            <label>Position:</label>
            <div className="position-inputs">
              <div>
                <label>X:</label>
                <input
                  type="number"
                  value={Math.round(selectedText.x)}
                  onChange={(e) => onUpdateText(selectedText.id, { x: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div>
                <label>Y:</label>
                <input
                  type="number"
                  value={Math.round(selectedText.y)}
                  onChange={(e) => onUpdateText(selectedText.id, { y: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>
          </div>
          <p className="hint">💡 Click and drag text on the canvas to reposition</p>
        </div>
      )}
    </div>
  )
}

export default TextEditor

