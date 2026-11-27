import assert from 'node:assert/strict'
import { test } from 'node:test'
import defineCollisions from '../src/helpers/collisions.js'
import { consumeFuel } from '../src/util/fuel.js'

function createScene () {
  const worldListeners = new Map()
  const sceneListeners = new Map()

  return {
    matter: {
      world: {
        on (event, listener) {
          worldListeners.set(event, listener)
        },
        off (event, listener) {
          if (worldListeners.get(event) === listener) worldListeners.delete(event)
        }
      }
    },
    events: {
      once (event, listener) {
        sceneListeners.set(event, listener)
      }
    },
    worldListeners,
    sceneListeners
  }
}

function createCoinBody () {
  const coin = {
    isCollecting: false,
    collectionCount: 0,
    dissapear () {
      this.isCollecting = true
      this.collectionCount++
    }
  }

  return { label: 'coin', gameObject: coin }
}

test('handles rocket and coin in either order across all collision pairs', () => {
  const scene = createScene()
  defineCollisions(scene)

  const firstCoin = createCoinBody()
  const secondCoin = createCoinBody()
  const rocketBody = { label: 'Rocket' }
  const onCollisionStart = scene.worldListeners.get('collisionstart')

  onCollisionStart({
    pairs: [
      { bodyA: firstCoin, bodyB: rocketBody },
      { bodyA: rocketBody, bodyB: secondCoin }
    ]
  }, firstCoin, rocketBody)

  assert.equal(firstCoin.gameObject.collectionCount, 1)
  assert.equal(secondCoin.gameObject.collectionCount, 1)
})

test('ignores already collecting coins and removes the world listener on shutdown', () => {
  const scene = createScene()
  defineCollisions(scene)

  const coinBody = createCoinBody()
  const rocketBody = { label: 'Rocket' }
  const onCollisionStart = scene.worldListeners.get('collisionstart')

  onCollisionStart({ pairs: [{ bodyA: coinBody, bodyB: rocketBody }] }, coinBody, rocketBody)
  onCollisionStart({ pairs: [{ bodyA: rocketBody, bodyB: coinBody }] }, rocketBody, coinBody)
  assert.equal(coinBody.gameObject.collectionCount, 1)

  scene.sceneListeners.get('shutdown')()
  assert.equal(scene.worldListeners.has('collisionstart'), false)
})

test('burns the same fuel over equal elapsed time at different update rates', () => {
  let thirtyFpsFuel = 1000
  let oneTwentyFpsFuel = 1000

  for (let frame = 0; frame < 30; frame++) thirtyFpsFuel = consumeFuel(thirtyFpsFuel, 1000 / 30, 60)
  for (let frame = 0; frame < 120; frame++) oneTwentyFpsFuel = consumeFuel(oneTwentyFpsFuel, 1000 / 120, 60)

  assert.ok(Math.abs(thirtyFpsFuel - 940) < 1e-9)
  assert.ok(Math.abs(oneTwentyFpsFuel - 940) < 1e-9)
  assert.equal(consumeFuel(0.5, 1000, 60), 0)
})
