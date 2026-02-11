const dinosaurs = [
  {
    id: 'baby-trex',
    name: 'Baby T-Rex',
    color: '#4a7c59',
    worldId: 'counting-caves',
    funFact: 'T-Rex was one of the biggest dinosaurs ever! Its name means "King of the Tyrant Lizards"!',
  },
  {
    id: 'triceratops',
    name: 'Triceratops',
    color: '#5bb8e8',
    worldId: 'addition-jungle',
    funFact: 'Triceratops had 3 horns on its head and a big bony frill to protect its neck!',
  },
  {
    id: 'stegosaurus',
    name: 'Stegosaurus',
    color: '#f5923e',
    worldId: 'subtraction-summit',
    funFact: 'Stegosaurus had big plates on its back and spikes on its tail! Its brain was tiny — the size of a walnut!',
  },
]

export default dinosaurs

export function getDinoById(id) {
  return dinosaurs.find((d) => d.id === id)
}

export function getDinoByWorld(worldId) {
  return dinosaurs.find((d) => d.worldId === worldId)
}
