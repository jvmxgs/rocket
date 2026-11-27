/* global Phaser */

import Boton from '../obj/boton.js'
import GameScreen from '../util/gamescreen.js'

export default class MenuScene extends Phaser.Scene {
  constructor () {
    super({ key: 'menuScene' })
  }

  create () {
    this.boton = new Boton(this, GameScreen.getRelativePositionX(50), GameScreen.getRelativePositionY(50), 'buttonplay', 0)
    this.boton.click = () => {
      this.scene.start('ScoreScene')
      this.scene.launch('MainScene')
    }
  }
}
