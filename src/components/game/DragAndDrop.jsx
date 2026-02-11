import { useState } from 'react'
import { DndContext, useDraggable, useDroppable, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { motion } from 'framer-motion'
import Egg from '../../assets/objects/Egg'
import Leaf from '../../assets/objects/Leaf'
import Rock from '../../assets/objects/Rock'

const objectComponents = {
  eggs: Egg,
  egg: Egg,
  leaves: Leaf,
  leaf: Leaf,
  rocks: Rock,
  rock: Rock,
}

function DraggableItem({ id, children }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id })

  const style = transform
    ? { transform: `translate(${transform.x}px, ${transform.y}px)` }
    : undefined

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`w-16 h-16 cursor-grab active:cursor-grabbing touch-none ${isDragging ? 'z-50 opacity-80' : ''}`}
      whileDrag={{ scale: 1.15 }}
    >
      {children}
    </motion.div>
  )
}

function DropZone({ id, children, count, targetCount }) {
  const { isOver, setNodeRef } = useDroppable({ id })

  return (
    <div
      ref={setNodeRef}
      className={`
        relative min-w-[120px] min-h-[100px] p-4
        rounded-2xl border-4 border-dashed
        flex flex-wrap items-center justify-center gap-2
        transition-colors
        ${isOver ? 'border-dino-green bg-dino-green/10' : 'border-dino-brown-light bg-dino-cream'}
      `}
    >
      {children}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-lg font-display text-dino-brown">
        {count} / {targetCount}
      </div>
    </div>
  )
}

function DragAndDrop({ question, onAnswer }) {
  const { visualData } = question
  const targetCount = visualData.targetCount || visualData.removeCount || question.correctAnswer
  const totalAvailable = visualData.totalAvailable || (targetCount + 3)
  const ObjectComp = objectComponents[visualData.object] || Egg

  const [droppedIds, setDroppedIds] = useState([])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  const availableItems = Array.from({ length: totalAvailable }, (_, i) => `item-${i}`)
  const remainingItems = availableItems.filter((id) => !droppedIds.includes(id))

  const handleDragEnd = (event) => {
    const { active, over } = event
    if (over && over.id === 'drop-zone' && !droppedIds.includes(active.id)) {
      const newDropped = [...droppedIds, active.id]
      setDroppedIds(newDropped)

      if (newDropped.length === targetCount) {
        setTimeout(() => {
          onAnswer(newDropped.length, true)
        }, 500)
      }
    }
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="flex flex-col items-center gap-8 w-full">
        {/* Drop zone */}
        <DropZone id="drop-zone" count={droppedIds.length} targetCount={targetCount}>
          {droppedIds.map((id) => (
            <motion.div
              key={id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-12 h-12"
            >
              <ObjectComp className="w-full h-full" />
            </motion.div>
          ))}
        </DropZone>

        {/* Available items */}
        <div className="flex flex-wrap justify-center gap-2 max-w-[400px]">
          {remainingItems.map((id) => (
            <DraggableItem key={id} id={id}>
              <ObjectComp className="w-full h-full" />
            </DraggableItem>
          ))}
        </div>
      </div>
    </DndContext>
  )
}

export default DragAndDrop
