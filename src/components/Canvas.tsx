import { forwardRef, useEffect, useRef, useState } from 'react'
import { TextItem } from '../App'

interface CanvasProps {
  image: HTMLImageElement
  textItems: TextItem[]
  selectedTextId: string | null
  onTextPositionChange: (id: string, x: number, y: number) => void
  onTextSelect: (id: string | null) => void
}

const Canvas = forwardRef<HTMLCanvasElement, CanvasProps>(
  ({ image, textItems, selectedTextId, onTextPositionChange, onTextSelect }, ref) => {
    const [isDragging, setIsDragging] = useState(false)
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
      const canvas = ref as React.MutableRefObject<HTMLCanvasElement>
      if (!canvas.current || !image) return

      const ctx = canvas.current.getContext('2d')
      if (!ctx) return

      // Set canvas size to match image
      canvas.current.width = image.width
      canvas.current.height = image.height

      // Draw image
      ctx.drawImage(image, 0, 0)

      // Draw text items
      textItems.forEach((item) => {
        ctx.font = `${item.fontSize}px Arial`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'

        // Draw black stroke (border)
        ctx.strokeStyle = 'black'
        ctx.lineWidth = 5
        ctx.lineJoin = 'round'
        ctx.miterLimit = 2
        ctx.strokeText(item.text, item.x, item.y)

        // Draw white fill
        ctx.fillStyle = 'white'
        ctx.fillText(item.text, item.x, item.y)
      })
    }, [image, textItems, ref])

    const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = ref as React.MutableRefObject<HTMLCanvasElement>
      if (!canvas.current) return

      const rect = canvas.current.getBoundingClientRect()
      const scaleX = canvas.current.width / rect.width
      const scaleY = canvas.current.height / rect.height
      const x = (e.clientX - rect.left) * scaleX
      const y = (e.clientY - rect.top) * scaleY

      // Find clicked text item
      const clickedText = textItems.find(item => {
        const ctx = canvas.current!.getContext('2d')
        if (!ctx) return false
        ctx.font = `${item.fontSize}px Arial`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        const metrics = ctx.measureText(item.text)
        const textWidth = metrics.width
        const textHeight = item.fontSize

        return (
          x >= item.x - textWidth / 2 &&
          x <= item.x + textWidth / 2 &&
          y >= item.y - textHeight / 2 &&
          y <= item.y + textHeight / 2
        )
      })

      if (clickedText) {
        setIsDragging(true)
        setDragOffset({
          x: x - clickedText.x,
          y: y - clickedText.y
        })
        // Select the text item
        if (selectedTextId !== clickedText.id) {
          onTextSelect(clickedText.id)
        }
      } else {
        // Deselect if clicking on empty space
        onTextSelect(null)
      }
    }

    const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (!isDragging || !selectedTextId) return

      const canvas = ref as React.MutableRefObject<HTMLCanvasElement>
      if (!canvas.current) return

      const rect = canvas.current.getBoundingClientRect()
      const scaleX = canvas.current.width / rect.width
      const scaleY = canvas.current.height / rect.height
      const x = (e.clientX - rect.left) * scaleX - dragOffset.x
      const y = (e.clientY - rect.top) * scaleY - dragOffset.y

      onTextPositionChange(selectedTextId, x, y)
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    return (
      <div ref={containerRef} className="canvas-wrapper">
        <canvas
          ref={ref}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          style={{
            maxWidth: '100%',
            maxHeight: '80vh',
            cursor: isDragging ? 'grabbing' : 'grab',
            border: '1px solid #ddd',
            borderRadius: '8px'
          }}
        />
      </div>
    )
  }
)

Canvas.displayName = 'Canvas'

export default Canvas

