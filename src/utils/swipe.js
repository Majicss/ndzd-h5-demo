const listeners = new WeakMap()

export default function registerSwipe(Vue) {
  function directive(direction) {
    return {
      bind(el, binding) {
        let origin
        const start = e => { origin = e.touches.length === 1 ? e.touches[0] : null }
        const end = e => {
          const target = e.changedTouches[0]
          if (!origin || !target) return
          const dx = target.clientX - origin.clientX
          const dy = target.clientY - origin.clientY
          origin = null
          if (dy * direction > 45 && Math.abs(dy) > Math.abs(dx)) binding.value(e)
        }
        const cancel = () => { origin = null }
        const handlers = { touchstart: start, touchend: end, touchcancel: cancel }
        const all = listeners.get(el) || new Map()
        listeners.set(el, all)
        all.set(direction, handlers)
        Object.keys(handlers).forEach(name => el.addEventListener(name, handlers[name], { passive: true }))
      },
      unbind(el) {
        const all = listeners.get(el)
        if (!all || !all.has(direction)) return
        const handlers = all.get(direction)
        Object.keys(handlers).forEach(name => el.removeEventListener(name, handlers[name]))
        all.delete(direction)
        if (!all.size) listeners.delete(el)
      }
    }
  }
  Vue.directive('swipeup', directive(-1))
  Vue.directive('swipedown', directive(1))
}