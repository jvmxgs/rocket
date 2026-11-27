/* global Phaser */
export default class Boot extends Phaser.Scene {
  constructor () {
    super({ key: 'Boot', active: true })
  }

  preload () {
    const progressBar = this.add.graphics()
    const progressBox = this.add.graphics()
    progressBox.fillStyle(0x222222, 0.8)
    progressBox.fillRect(10, 200, 220, 50)

    const updateProgress = value => {
      progressBar.clear()
      progressBar.fillStyle(0xffffff, 1)
      progressBar.fillRect(20, 210, 200 * value, 30)
    }

    this.load.on('progress', updateProgress)

    this.load.once('complete', () => {
      this.load.off('progress', updateProgress)
      progressBar.destroy()
      progressBox.destroy()
      this.scene.start('menuScene')
    })

    this.load.spritesheet('buttonplay', 'assets/sprites/buttonplay.png', { frameWidth: 64, frameHeight: 64, endFrame: 3 })
    this.load.spritesheet('rocket', './assets/sprites/rocket.png', { frameWidth: 80, frameHeight: 160 })
    this.load.spritesheet('tailfire', './assets/sprites/tailfire.png', { frameWidth: 32, frameHeight: 64 })
    this.load.spritesheet('coin', './assets/sprites/coin.png', { frameWidth: 60, frameHeight: 60 })

    this.load.image('fuel', './assets/sprites/fuel.png')
    this.load.image('fuelindicator', './assets/sprites/fuelindicator.png')
    this.load.image('panelfinal', './assets/sprites/panelfinal.png')
    this.load.image('piggy', './assets/sprites/piggy.png')

    this.load.json('rocketShape', './assets/sprites/rocket.json')
  }
}
