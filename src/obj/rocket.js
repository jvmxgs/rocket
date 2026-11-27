import Phaser from 'phaser'
import Controls from '../obj/controls.js'
import { consumeFuel } from '../util/fuel.js'

export default class Rocket {
  constructor (scene, x, y) {
    this.scene = scene

    this.isFlying = true
    this.velocity = 1
    this.moveAngle = 0
    this.maxFuel = 1000
    this.fuel = 1000
    this.fuelBurnRate = 60

    scene.data.set('fuelPercentage', 100)

    const rocketShape = scene.cache.json.get('rocketShape')

    this.sprite = scene.matter.add.sprite(0, 0, 'rocket', 0, {
      shape: rocketShape.rocket,
      render: { sprite: { xOffset: 0, yOffset: 0 } }
    })

    this.tailfire = scene.matter.add.sprite(0, 0, 'tailfire', 1).setOrigin(0)
    this.sprite
      .setFixedRotation()
      .setDepth(3)
      .setPosition(x, y)
      .setIgnoreGravity(true)

    this.sprite.centerOfMass.y = 0.1

    this.tailfire
      .setExistingBody(this.sprite.body.parts[1], false)
      .setFixedRotation()
      .setDepth(2)
      .setPosition(this.sprite.body.parts[1].position.x, this.sprite.body.parts[1].position.y)

    this.tailfire.anims.load('tailfiring')
    this.tailfire.anims.play('tailfiring')
    this.sprite.anims.load('rollingleft')

    this.controls = new Controls(scene)
  }

  turnOnEngine (delta) {
    if (this.thereAreFuel()) {
      this.isFlying = true
      this.sprite.setVelocityY(-this.velocity)
      this.decreaseFuel(delta)
    } else {
      this.isFlying = false
      this.scene.cameras.main.stopFollow()
      this.tailfire.anims.stop()
      this.tailfire.setFrame(0)
      this.sprite.applyForce({ x: 0, y: -0.9 })
      this.sprite.setAngularVelocity(Phaser.Math.Between(-10, 10) / 100).setIgnoreGravity(false)
      this.sprite.collideWorldBounds = false
      this.scene.panelfinal.show()
    }
  }

  moveToSide (angle) {
    if (this.sprite.angle < 30 && this.sprite.angle > -30) {
      this.moveAngle = angle
    }
  }

  updateAngle (delta) {
    const frameScale = delta / (1000 / 60)

    if (this.moveAngle !== 0) {
      if (this.moveAngle > 0) {
        const turn = Math.min(this.moveAngle, frameScale)
        this.sprite.angle += turn
        this.moveAngle -= turn
        this.sprite.applyForce({ x: (this.moveAngle * 0.0005), y: 0 })
      } else {
        const turn = Math.min(-this.moveAngle, frameScale)
        this.sprite.angle -= turn
        this.moveAngle += turn
        this.sprite.applyForce({ x: (this.moveAngle * 0.0005), y: 0 })
      }
    } else {
      if (this.sprite.angle > 2) {
        this.sprite.angle = Math.max(0, this.sprite.angle - (0.8 * frameScale))
      } else if (this.sprite.angle < -2) {
        this.sprite.angle = Math.min(0, this.sprite.angle + (0.8 * frameScale))
      } else {
        this.sprite.angle = 0
      }
    }
  }

  update (delta) {
    if (this.isFlying) {
      this.turnOnEngine(delta)
      if (this.controls.keyLeft() || (this.controls.touchedDown() && this.controls.firstHalf)) {
        this.moveToSide(-20)
        this.sprite.anims.play('rollingleft')
      }

      if (this.controls.keyRight() || (this.controls.touchedDown() && !this.controls.firstHalf)) {
        this.moveToSide(20)
        this.sprite.anims.play('rollingright')
      }
      this.updateAngle(delta)
    }
  }

  thereAreFuel () {
    if (this.fuel > 0) {
      return true
    } else {
      return false
    }
  }

  decreaseFuel (delta) {
    this.fuel = consumeFuel(this.fuel, delta, this.fuelBurnRate)
    const fuelPercentage = Math.floor((this.fuel / this.maxFuel) * 100)
    this.scene.registry.events.emit('changeFuelPercentaje', fuelPercentage)
  }
}
