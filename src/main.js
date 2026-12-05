import Phaser from 'phaser'

const game_width = 800
const game_height = 600




// game
function create_game() {
  const scene = this

  scene.add.text(game_width / 2, game_height / 2, 'Hello World', {
    fontFamily: 'Arial, sans-serif',
    fontSize: '48px',
    color: '#ffffff',
    fontStyle: 'bold'
  }).setOrigin(0.5)

  scene.add.rectangle(game_width / 2, game_height / 2 + 140, 80, 80, 0x4fd1c5)

  console.log('run')
}

function update_game() {
}
// set
const game_config = {
  type: Phaser.AUTO,
  width: game_width,
  height: game_height,
  backgroundColor: '#8fd3ff',
  parent: 'game_box',
  scene: {
    create: create_game,
    update: update_game
  }
}

const game = new Phaser.Game(game_config)
