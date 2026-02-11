let questionIdCounter = 0

function nextId() {
  return `q-${++questionIdCounter}`
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function generateDistractors(correctAnswer, count, min = 0, max = 20) {
  const distractors = new Set()
  // Prefer close distractors for plausibility
  const candidates = []
  for (let offset = 1; offset <= 3; offset++) {
    if (correctAnswer + offset <= max) candidates.push(correctAnswer + offset)
    if (correctAnswer - offset >= min) candidates.push(correctAnswer - offset)
  }
  // Add some wider range distractors
  for (let i = min; i <= max; i++) {
    if (i !== correctAnswer) candidates.push(i)
  }

  const shuffled = shuffle(candidates)
  for (const c of shuffled) {
    if (c !== correctAnswer && c >= min && !distractors.has(c)) {
      distractors.add(c)
      if (distractors.size >= count) break
    }
  }
  return [...distractors]
}

function generateChoices(correctAnswer, choiceCount, min = 0, max = 20) {
  const distractors = generateDistractors(correctAnswer, choiceCount - 1, min, max)
  return shuffle([correctAnswer, ...distractors])
}

function generateCountingQuestion(config) {
  const [min, max] = config.numberRange
  const count = randomInt(min, max)
  const type = pickInteractionType(config)

  if (type === 'drag-and-drop') {
    return {
      id: nextId(),
      type: 'drag-and-drop',
      prompt: `Drag ${count} ${config.visualTheme} to the nest!`,
      visualData: { targetCount: count, totalAvailable: Math.min(count + 4, max + 2), object: config.visualTheme },
      correctAnswer: count,
      concept: config.concept,
    }
  }

  return {
    id: nextId(),
    type: 'multiple-choice',
    prompt: config.prompt.replace('{objects}', config.visualTheme).replace('{answer}', String(count)),
    visualData: { objectCount: count, object: config.visualTheme },
    correctAnswer: count,
    choices: generateChoices(count, config.choiceCount, 0, max),
    concept: config.concept,
  }
}

function generateNumberRecognitionQuestion(config) {
  const [min, max] = config.numberRange
  const target = randomInt(min, max)

  return {
    id: nextId(),
    type: 'multiple-choice',
    prompt: config.prompt.replace('{answer}', String(target)),
    visualData: { targetNumber: target },
    correctAnswer: target,
    choices: generateChoices(target, config.choiceCount, min, max),
    concept: config.concept,
  }
}

function generateSequencingQuestion(config) {
  const [min, max] = config.numberRange
  const length = config.sequenceLength || 3
  const nums = new Set()

  while (nums.size < length) {
    nums.add(randomInt(min, max))
  }

  const sorted = [...nums].sort((a, b) => a - b)
  const shuffled = shuffle(sorted)

  return {
    id: nextId(),
    type: 'sortable',
    prompt: config.prompt,
    visualData: { items: shuffled },
    correctAnswer: sorted,
    concept: config.concept,
  }
}

function generateAdditionQuestion(config) {
  const [min, max] = config.numberRange
  const type = pickInteractionType(config)

  let a, b
  // Ensure sum is within reasonable range
  if (config.concept === 'addition-to-5') {
    a = randomInt(min, Math.min(max, 4))
    b = randomInt(min, Math.min(5 - a, max))
  } else {
    a = randomInt(min, max)
    b = randomInt(min, Math.min(10 - a, max))
    if (b < min) b = min
  }
  const answer = a + b

  if (type === 'drag-and-drop') {
    return {
      id: nextId(),
      type: 'drag-and-drop',
      prompt: `Make ${answer}! Drag ${config.visualTheme} to the pile!`,
      visualData: { targetCount: answer, totalAvailable: answer + 3, object: config.visualTheme },
      correctAnswer: answer,
      concept: config.concept,
    }
  }

  return {
    id: nextId(),
    type: 'multiple-choice',
    prompt: config.prompt.replace('{a}', String(a)).replace('{b}', String(b)),
    visualData: { a, b, object: config.visualTheme },
    correctAnswer: answer,
    choices: generateChoices(answer, config.choiceCount, 0, 20),
    concept: config.concept,
  }
}

function generateSubtractionQuestion(config) {
  const [min, max] = config.numberRange
  const type = pickInteractionType(config)

  // Ensure a >= b so result is non-negative
  const a = randomInt(Math.max(min, 2), max)
  const b = randomInt(1, a - 1 > 0 ? a - 1 : 1)
  const answer = a - b

  if (type === 'drag-and-drop') {
    return {
      id: nextId(),
      type: 'drag-and-drop',
      prompt: `Remove ${b} ${config.visualTheme} from the group of ${a}!`,
      visualData: { startCount: a, removeCount: b, object: config.visualTheme },
      correctAnswer: b,
      concept: config.concept,
    }
  }

  return {
    id: nextId(),
    type: 'multiple-choice',
    prompt: config.prompt.replace('{a}', String(a)).replace('{b}', String(b)),
    visualData: { a, b, object: config.visualTheme },
    correctAnswer: answer,
    choices: generateChoices(answer, config.choiceCount, 0, max),
    concept: config.concept,
  }
}

function pickInteractionType(config) {
  const types = config.interactionTypes
  return types[Math.floor(Math.random() * types.length)]
}

function generateSingleQuestion(config) {
  const concept = config.concept

  if (concept === 'counting') return generateCountingQuestion(config)
  if (concept === 'number-recognition') return generateNumberRecognitionQuestion(config)
  if (concept === 'sequencing') return generateSequencingQuestion(config)
  if (concept.startsWith('addition')) return generateAdditionQuestion(config)
  if (concept.startsWith('subtraction')) return generateSubtractionQuestion(config)

  return generateCountingQuestion(config)
}

function ensureInteractionTypeCoverage(questions, config) {
  if (!config.interactionTypes || config.interactionTypes.length <= 1) return questions

  const typesPresent = new Set(questions.map((q) => q.type))
  const result = [...questions]

  for (const requiredType of config.interactionTypes) {
    const mapped = requiredType === 'sortable' ? 'sortable' : requiredType
    if (!typesPresent.has(mapped)) {
      // Replace the last question with one of the required type
      const tempConfig = { ...config, interactionTypes: [requiredType] }
      const replacement = generateSingleQuestion(tempConfig)
      result[result.length - 1] = replacement
      typesPresent.add(mapped)
    }
  }

  return result
}

function deduplicateQuestions(questions) {
  const seen = new Set()
  const result = []

  for (const q of questions) {
    const key = `${q.type}-${q.correctAnswer}-${JSON.stringify(q.visualData)}`
    if (!seen.has(key)) {
      seen.add(key)
      result.push(q)
    }
  }

  return result
}

export function generateQuestions(levelConfig) {
  // Boss levels return hand-authored questions directly
  if (levelConfig.isBoss) {
    return levelConfig.questions
  }

  const count = levelConfig.questionCount || 6
  const maxAttempts = count * 5
  let questions = []
  let attempts = 0

  while (questions.length < count && attempts < maxAttempts) {
    const q = generateSingleQuestion(levelConfig)
    questions.push(q)
    questions = deduplicateQuestions(questions)
    attempts++
  }

  // If we couldn't generate enough unique questions, just pad with what we have
  while (questions.length < count) {
    const q = generateSingleQuestion(levelConfig)
    questions.push(q)
  }

  questions = ensureInteractionTypeCoverage(questions, levelConfig)

  return shuffle(questions)
}
