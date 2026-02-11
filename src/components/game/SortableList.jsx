import { useState } from 'react'
import { DndContext, PointerSensor, useSensor, useSensors, closestCenter } from '@dnd-kit/core'
import { SortableContext, useSortable, horizontalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { motion } from 'framer-motion'

function SortableItem({ id, value }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`
        w-20 h-20 rounded-2xl
        flex items-center justify-center
        text-3xl font-display font-bold text-white
        cursor-grab active:cursor-grabbing touch-none
        shadow-lg border-4 border-white/30
        ${isDragging ? 'bg-dino-yellow z-50 scale-110' : 'bg-dino-blue'}
      `}
      whileTap={{ scale: 1.05 }}
    >
      {value}
    </motion.div>
  )
}

function SortableList({ question, onAnswer }) {
  const { visualData, correctAnswer } = question
  const [items, setItems] = useState(
    visualData.items.map((value, i) => ({ id: `sort-${i}`, value }))
  )
  const [feedback, setFeedback] = useState(null) // 'correct' | 'wrong' | null

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  const handleDragEnd = (event) => {
    const { active, over } = event
    if (active.id !== over?.id) {
      setItems((prev) => {
        const oldIndex = prev.findIndex((item) => item.id === active.id)
        const newIndex = prev.findIndex((item) => item.id === over.id)
        return arrayMove(prev, oldIndex, newIndex)
      })
    }
  }

  const handleCheck = () => {
    const currentOrder = items.map((item) => item.value)
    const isCorrect = JSON.stringify(currentOrder) === JSON.stringify(correctAnswer)

    setFeedback(isCorrect ? 'correct' : 'wrong')

    setTimeout(() => {
      setFeedback(null)
      onAnswer(currentOrder, isCorrect)
    }, isCorrect ? 600 : 800)
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items.map((i) => i.id)} strategy={horizontalListSortingStrategy}>
          <div className="flex gap-3">
            {items.map((item) => (
              <SortableItem key={item.id} id={item.id} value={item.value} />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <motion.button
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
        onClick={handleCheck}
        disabled={!!feedback}
        className={`
          min-h-[52px] px-8 py-3 rounded-2xl
          text-xl font-display font-bold text-white
          shadow-lg
          ${feedback === 'correct' ? 'bg-dino-green-light' : feedback === 'wrong' ? 'bg-dino-pink' : 'bg-dino-green'}
        `}
      >
        {feedback === 'correct' ? 'Correct!' : feedback === 'wrong' ? 'Try again!' : 'Check Order!'}
      </motion.button>
    </div>
  )
}

export default SortableList
