import Phaser from 'phaser'
import Boot from './scenes/boot.js'
import MenuScene from './scenes/menuScene.js'
import MainScene from './scenes/mainScene.js'
import ScoreScene from './scenes/scoreScene.js'
import config from './util/config'

config.scene = [Boot, MenuScene, MainScene, ScoreScene]

new Phaser.Game(config) // eslint-disable-line no-new
