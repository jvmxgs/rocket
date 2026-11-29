/* global Phaser */
import Rocket from '../obj/rocket.js'
import Camera from '../obj/camera.js'
import Panelfinal from '../obj/panelfinal.js'
import Coins from '../groups/coins.js'
import defineCollisions from '../helpers/collisions.js'
import defineAnimations from '../helpers/animations.js'
import { createExpeditionResult } from '../domain/expedition/result.js'
import config from '../util/config'

export default class MainScene extends Phaser.Scene {
  constructor () {
    super({ key: 'MainScene' })
  }

  create () {
    // this.matter.world.setBounds(0, 0, config.width, config.height)

    defineAnimations(this)

    this.rocket = new Rocket(this, config.width / 2, config.height - 200)

    this.camera = new Camera(this, this.rocket.sprite)

    this.panelfinal = new Panelfinal(this, config.width / 2, config.height / 2 - 1500)

    this.coins = new Coins(this)

    this.coinSpawnElapsed = 0
    this.coinSpawnInterval = 41 * (1000 / 60)
    this.expedition = {
      startedAt: this.time.now,
      startingY: this.rocket.sprite.y,
      lowestY: this.rocket.sprite.y,
      coinsCollected: 0,
      result: null
    }

    this.onCoinCollected = () => {
      this.expedition.coinsCollected++
    }
    this.registry.events.on('coinCollected', this.onCoinCollected)
    this.events.once('shutdown', this.shutdown, this)

    defineCollisions(this)
  }

  update (time, delta) {
    if (this.expedition.result) return

    this.coinSpawnElapsed += delta
    if (this.coinSpawnElapsed >= this.coinSpawnInterval) {
      this.coins.addCoin(this, Phaser.Math.Between(150, 600), this.rocket.sprite.body.position.y - 1000)
      this.coinSpawnElapsed %= this.coinSpawnInterval
    }

    this.camera.update(delta)

    this.rocket.update(delta)

    this.expedition.lowestY = Math.min(this.expedition.lowestY, this.rocket.sprite.y)

    if (!this.rocket.isFlying) this.finishExpedition()
  }

  finishExpedition () {
    this.expedition.result = createExpeditionResult({
      startedAt: this.expedition.startedAt,
      endedAt: this.time.now,
      startingY: this.expedition.startingY,
      lowestY: this.expedition.lowestY,
      coinsCollected: this.expedition.coinsCollected,
      terminationReason: 'fuel_depleted'
    })

    this.matter.world.pause()
    this.panelfinal.show(this.expedition.result)

    this.coins.getChildren().slice().forEach(coin => {
      this.tweens.killTweensOf(coin)
      coin.setActive(false).setVisible(false)
      coin.removeFromDisplayList()
      coin.removeFromUpdateList()

      if (!coin.isCollecting && coin.body) coin.body.destroy()
    })
    this.coins.clear()
  }

  shutdown () {
    this.registry.events.off('coinCollected', this.onCoinCollected)
  }
}
