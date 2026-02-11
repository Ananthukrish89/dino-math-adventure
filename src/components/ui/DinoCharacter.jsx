import { TRex, Triceratops, Stegosaurus } from '../../assets/dinos'

const dinoMap = {
  'baby-trex': TRex,
  'triceratops': Triceratops,
  'stegosaurus': Stegosaurus,
}

function DinoCharacter({
  dinoId = 'baby-trex',
  expression = 'happy',
  className = '',
  ...props
}) {
  const DinoComponent = dinoMap[dinoId]

  if (!DinoComponent) {
    return (
      <div className={`animate-breathe ${className}`} {...props}>
        <div className="w-full h-full bg-dino-green-light rounded-full opacity-50" />
      </div>
    )
  }

  return (
    <div className={`animate-breathe ${className}`} {...props}>
      <DinoComponent expression={expression} className="w-full h-full" />
    </div>
  )
}

export default DinoCharacter
