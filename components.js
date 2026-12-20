// Two small A-Frame components the world scene uses.
// blob: a soft round contact shadow lying on the floor.
let blobTexture = null
AFRAME.registerComponent('blob', {
  schema: {radius: {default: 0.3}, opacity: {default: 0.45}},
  init () {
    const THREE = AFRAME.THREE, {radius, opacity} = this.data
    if (!blobTexture) {
      const c = document.createElement('canvas'); c.width = c.height = 64
      const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32)
      r.addColorStop(0, 'rgba(0,0,0,1)'); r.addColorStop(0.55, 'rgba(0,0,0,.55)'); r.addColorStop(1, 'rgba(0,0,0,0)')
      g.fillStyle = r; g.fillRect(0, 0, 64, 64)
      blobTexture = new THREE.CanvasTexture(c)
    }
    const m = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2, radius * 2),
      new THREE.MeshBasicMaterial({map: blobTexture, transparent: true, opacity, depthWrite: false}))
    m.rotation.x = -Math.PI / 2
    m.renderOrder = 1
    this.el.setObject3D('mesh', m)
  },
})

// grass-patch: a low-poly grass disc with a dirt rim.
AFRAME.registerComponent('grass-patch', {
  schema: {radius: {default: 1.45}, height: {default: 0.08}},
  init () {
    const THREE = AFRAME.THREE, {radius, height} = this.data
    const patch = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.94, height, 14),
      [new THREE.MeshLambertMaterial({color: 0x8a6440, flatShading: true}),
       new THREE.MeshLambertMaterial({color: 0x79b84a, flatShading: true}),
       new THREE.MeshLambertMaterial({color: 0x6b4c30})])
    patch.position.y = height / 2
    this.el.setObject3D('mesh', patch)
  },
})
