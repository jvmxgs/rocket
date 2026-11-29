/* global Phaser */
export default class Panelfinal extends Phaser.GameObjects.Container {
  constructor (scene, x, y) {
    super(scene, x, y)
    this.scene = scene
    this.scene.add.existing(this)

    this.panelf = this.scene.add.image(0, 0, 'panelfinal')
    this.add([this.panelf])
    this.setScrollFactor(0)
  }

  show (result) {
    this.title = this.scene.add.text(0, -220, 'EXPEDITION RESULTS', {
      fontFamily: 'Courier',
      fontSize: '32px',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5)

    this.details = this.scene.add.text(0, 20, [
      `Flight time: ${this.formatDuration(result.durationMs)}`,
      `Max ascent: ${result.maxAscent}`,
      `Coins collected: ${result.coinsCollected}`,
      `Ended: ${this.getTerminationLabel(result.terminationReason)}`
    ].join('\n'), {
      fontFamily: 'Courier',
      fontSize: '24px',
      color: '#ffffff',
      align: 'center',
      lineSpacing: 18,
      wordWrap: { width: 440 }
    }).setOrigin(0.5)

    this.add([this.title, this.details])

    this.scene.tweens.add({
      targets: this,
      duration: 600,
      ease: 'Circ.easeInOut',
      y: 700
    })
  }

  formatDuration (durationMs) {
    const totalSeconds = Math.floor(durationMs / 1000)
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0')
    const seconds = (totalSeconds % 60).toString().padStart(2, '0')

    return `${minutes}:${seconds}`
  }

  getTerminationLabel (reason) {
    if (reason === 'fuel_depleted') return 'Fuel depleted'
    return 'Unknown'
  }
}
