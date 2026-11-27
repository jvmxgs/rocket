export default function defineCollisions (scene) {
  const onCollisionStart = (event, bodyA, bodyB) => {
    const pairs = event.pairs || [{ bodyA, bodyB }]

    pairs.forEach(pair => {
      const bodies = [pair.bodyA, pair.bodyB]
      const rocketBody = bodies.find(body => body.label === 'Rocket')
      const coinBody = bodies.find(body => body.label === 'coin')

      if (rocketBody && coinBody && coinBody.gameObject && !coinBody.gameObject.isCollecting) {
        coinBody.gameObject.dissapear()
      }
    })
  }

  scene.matter.world.on('collisionstart', onCollisionStart)
  scene.events.once('shutdown', () => {
    scene.matter.world.off('collisionstart', onCollisionStart)
  })
}
