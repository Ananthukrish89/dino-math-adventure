import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import QuestionCard from '../../src/components/game/QuestionCard'

// Mock useNarration hook since speechSynthesis isn't available in jsdom
vi.mock('../../src/hooks/useNarration', () => ({
  default: () => ({
    speak: vi.fn(),
    cancel: vi.fn(),
    isSpeaking: false,
  }),
}))

// Mock framer-motion to avoid animation issues in tests
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => <div {...filterDomProps(props)}>{children}</div>,
    button: ({ children, ...props }) => <button {...filterDomProps(props)}>{children}</button>,
  },
  AnimatePresence: ({ children }) => <>{children}</>,
}))

// Filter out framer-motion specific props that aren't valid DOM attributes
function filterDomProps(props) {
  const {
    initial, animate, exit, transition, whileTap, whileHover, whileDrag,
    layoutId, layout, variants, onAnimationComplete, ...rest
  } = props
  return rest
}

describe('QuestionCard', () => {
  const multipleChoiceQuestion = {
    id: 'test-mc-1',
    type: 'multiple-choice',
    prompt: 'How many dinos are there?',
    correctAnswer: 3,
    choices: [1, 2, 3, 4],
    concept: 'counting',
  }

  it('renders null when no question is provided', () => {
    const { container } = render(<QuestionCard question={null} onAnswer={vi.fn()} />)
    expect(container.firstChild).toBeNull()
  })

  it('renders the question prompt', () => {
    render(<QuestionCard question={multipleChoiceQuestion} onAnswer={vi.fn()} />)
    expect(screen.getByText('How many dinos are there?')).toBeInTheDocument()
  })

  it('renders all answer choices for a multiple-choice question', () => {
    render(<QuestionCard question={multipleChoiceQuestion} onAnswer={vi.fn()} />)
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('4')).toBeInTheDocument()
  })

  it('renders choices as clickable buttons', () => {
    render(<QuestionCard question={multipleChoiceQuestion} onAnswer={vi.fn()} />)
    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBe(4)
  })
})
