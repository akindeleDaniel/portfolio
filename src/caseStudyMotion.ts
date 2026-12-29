type Bounds = { left: number; top: number; width: number; height: number }
export type MotionFrame = {
  bounds: Bounds
  radius: string
  opacity: string
  backdrop: string
  preview: string
}

// A direct link or an offscreen card must never fly through unrelated content.
export function motionOrigin(
  source: Bounds | null,
  target: Bounds,
  width: number,
  height: number,
): Bounds {
  if (
    source &&
    source.width > 0 &&
    source.height > 0 &&
    source.left < width &&
    source.left + source.width > 0 &&
    source.top < height &&
    source.top + source.height > 0
  )
    return source
  return {
    left: target.left + target.width * 0.08,
    top: target.top + target.height * 0.08,
    width: target.width * 0.84,
    height: target.height * 0.84,
  }
}

export function animateCaseStudy(
  dialog: HTMLDialogElement,
  reader: HTMLDivElement,
  opening: boolean,
  interrupted?: MotionFrame,
) {
  const source = document.querySelector<HTMLElement>(
    `.project[data-project="${dialog.dataset.project}"] .project-image`,
  )
  const target = dialog.getBoundingClientRect()
  const sourceRect = source?.getBoundingClientRect() ?? null
  const origin = motionOrigin(sourceRect, target, window.innerWidth, window.innerHeight)
  const shared = origin === sourceRect && source !== null
  const radius = getComputedStyle(dialog).borderRadius
  const originRadius = shared ? getComputedStyle(source).borderRadius : radius
  const geometry = (rect: Bounds, borderRadius: string) => ({
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
    borderRadius,
  })
  const small = geometry(origin, originRadius)
  const large = geometry(target, radius)
  const start = interrupted
    ? geometry(interrupted.bounds, interrupted.radius)
    : opening
      ? small
      : large
  const end = opening ? large : small
  const options = {
    duration: 400,
    easing: 'cubic-bezier(0.22, 0.75, 0.2, 1)',
    fill: 'both' as const,
  }
  const animations: Animation[] = []
  let disposed = false
  const originalVisibility = source?.style.visibility ?? ''
  // Freeze line lengths while the shell changes size; never scale live text.
  reader.style.width = `${dialog.clientWidth}px`
  dialog.dataset.moving = ''

  const image = shared ? source.querySelector('img') : null
  let preview: HTMLDivElement | undefined
  if (image?.complete && image.naturalWidth > 0) {
    preview = document.createElement('div')
    preview.className = 'case-study-motion-preview'
    preview.setAttribute('aria-hidden', 'true')
    preview.style.background = getComputedStyle(source!).background
    const copy = image.cloneNode() as HTMLImageElement
    copy.removeAttribute('srcset')
    copy.removeAttribute('sizes')
    copy.src = image.currentSrc || image.src
    copy.loading = 'eager'
    copy.alt = ''
    preview.append(copy)
    dialog.append(preview)
    source!.style.visibility = 'hidden'
    animations.push(preview.animate([start, end], options))
    animations.push(
      preview.animate(
        opening
          ? [{ opacity: interrupted?.preview ?? 1 }, { opacity: 0 }]
          : [{ opacity: interrupted?.preview ?? 0 }, { opacity: 1, offset: 0.65 }, { opacity: 1 }],
        options,
      ),
    )
  }
  animations.push(
    reader.animate(
      opening
        ? [{ opacity: interrupted?.opacity ?? 0 }, { opacity: 1 }]
        : [{ opacity: interrupted?.opacity ?? 1 }, { opacity: 0, offset: 0.65 }, { opacity: 0 }],
      options,
    ),
  )
  animations.push(
    dialog.animate(
      [start, end].map((frame, index) => ({
        ...frame,
        margin: '0px',
        right: 'auto',
        bottom: 'auto',
        maxHeight: 'none',
        '--case-backdrop-opacity':
          index === 0 ? (interrupted?.backdrop ?? (opening ? 0 : 1)) : opening ? 1 : 0,
      })),
      options,
    ),
  )

  return {
    finished: Promise.all(animations.map((animation) => animation.finished)),
    snapshot: (): MotionFrame | undefined =>
      disposed
        ? undefined
        : {
            bounds: dialog.getBoundingClientRect(),
            radius: getComputedStyle(dialog).borderRadius,
            opacity: getComputedStyle(reader).opacity,
            backdrop: getComputedStyle(dialog).getPropertyValue('--case-backdrop-opacity'),
            preview: preview ? getComputedStyle(preview).opacity : '0',
          },
    finish: () => {
      if (!disposed) animations.forEach((animation) => animation.finish())
    },
    cancel: () => {
      disposed = true
      animations.forEach((animation) => animation.cancel())
      preview?.remove()
      reader.style.removeProperty('width')
      delete dialog.dataset.moving
      if (source) source.style.visibility = originalVisibility
    },
  }
}
