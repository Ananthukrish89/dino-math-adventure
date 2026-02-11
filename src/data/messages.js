export const correctMessages = [
  'Amazing!',
  'You got it!',
  'Roar-some!',
  'Super smart!',
  'Way to go!',
  'Dino-mite!',
  'Brilliant!',
  'Awesome!',
]

export const wrongMessages = [
  'Almost! Try again!',
  "You're so close!",
  "Oops! Let's try another one!",
  'Keep trying!',
  'Not quite, but great effort!',
]

export const levelFailMessages = [
  "Let's take a break and try again! You're doing great!",
  "Don't worry! Every dino stumbles sometimes!",
  "You're getting better! Let's try once more!",
]

export function randomMessage(messages) {
  return messages[Math.floor(Math.random() * messages.length)]
}
