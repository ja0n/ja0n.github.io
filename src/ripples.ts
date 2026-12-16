let active: any = null

export const startRipples = (element: HTMLElement) => {
  let isCancelled = false

  const start = async () => {
    try {
      const { default: $ } = await import('jquery')
      await import('jquery.ripples')
      if (isCancelled) return
      const target: any = $(element)
      target.ripples({ resolution: 512, dropRadius: 20, perturbance: 0.04 })
      active = target
    } catch (error) {
      console.warn('Water ripples are unavailable, using the still wallpaper.', error)
    }
  }
  start()

  return () => {
    isCancelled = true
    active?.ripples('destroy')
    active = null
  }
}

export const splash = () => {
  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      active?.ripples('drop', Math.random() * innerWidth, Math.random() * innerHeight, 30, 0.08)
    }, i * 90)
  }
}
