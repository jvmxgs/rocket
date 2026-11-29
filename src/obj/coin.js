/* global Phaser */

import GameScreen from '../util/gamescreen.js'

export default class Coin extends Phaser.Physics.Matter.Sprite {
  constructor (scene, x, y) {
    super(scene.matter.world, x, y, 'coin', 0, { isSensor: true })
    scene.add.existing(this)
    this.scene = scene

    this.setIgnoreGravity(true)
      .setVelocity(0, 10)
      .setFrictionAir(0)

    this.body.label = 'coin'
  }

  dissapear (x, y) {
    if (this.isCollecting) return
    this.isCollecting = true

    const coinX = this.body.position.x
    this.setScrollFactor(0)
      .setPosition(coinX, 900)
    this.body.destroy()
    this.scene.registry.events.emit('coinCollected')

    this.scene.tweens.add({
      targets: this,
      duration: 600,
      ease: 'Sine.easeInOut',
      x: GameScreen.getRelativePositionX(95),
      y: GameScreen.getRelativePositionY(2),
      onComplete: () => {
        this.destroy()
      }
    })
  }
}
