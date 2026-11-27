export default class Camera {
  constructor (scene, sprite) {
    this.camera = scene.cameras.main
    this.camera.startFollow(sprite)
    this.camera.setRoundPixels(true)
    this.yOffset = 0
  }

  fixYOffset (delta) {
    if (this.yOffset < 300) {
      this.yOffset = Math.min(300, this.yOffset + (3 * delta / (1000 / 60)))
      this.camera.setFollowOffset(0, this.yOffset)
    }
  }

  update (delta) {
    this.fixYOffset(delta)
  }
}
