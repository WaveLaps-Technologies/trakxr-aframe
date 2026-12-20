// Puts an A-Frame scene on top of the TrakXR camera. TrakXR draws the camera picture on its own canvas; A-Frame draws
// on a transparent canvas above it, once per camera picture, so the two never drift apart.
// TrakXRAFrame.pipelineModule(sceneEl, {followPose}) takes the place of SLAM.Threejs.pipelineModule() in the list:
//   followPose true  - world tracking: the A-Frame camera moves with the phone.
//   followPose false - marker tracking: the camera stays at the origin and the marker pose is relative to it.
window.TrakXRAFrame = (() => {
  // A-Frame normally renders on its own clock. Here the camera pipeline drives it instead.
  const takeOver = sceneEl => {
    const stop = () => sceneEl.renderer.setAnimationLoop(null)
    if (sceneEl.renderStarted) stop()
    else sceneEl.addEventListener('renderstart', stop, {once: true})
  }
  const pipelineModule = (sceneEl, {followPose = true} = {}) => ({
    name: 'trakxr-aframe',
    onUpdate: ({processCpuResult}) => {
      const r = processCpuResult && processCpuResult.reality, camera = sceneEl.camera
      if (!r || !camera) return
      if (r.intrinsics) {
        camera.projectionMatrix.fromArray(r.intrinsics)
        camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
      }
      if (followPose && r.rotation) camera.quaternion.copy(r.rotation)
      if (followPose && r.position) camera.position.copy(r.position)
      camera.updateMatrixWorld()
    },
    onRender: () => sceneEl.render(),
  })
  return {takeOver, pipelineModule}
})()
