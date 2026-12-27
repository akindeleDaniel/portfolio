export const projectSlugs = ['storehatch', 'techagrobridge', 'prime-haven'] as const
export type ProjectSlug = (typeof projectSlugs)[number]

type ViewportRect = { left: number; right: number; top: number; bottom: number }

export function visibleProjectArea(
  rect: ViewportRect,
  width: number,
  height: number,
  top = 0,
): number {
  const visibleWidth = Math.max(0, Math.min(rect.right, width) - Math.max(rect.left, 0))
  const visibleHeight = Math.max(0, Math.min(rect.bottom, height) - Math.max(rect.top, top))
  return visibleWidth * visibleHeight
}

export function activeProjectTheme(
  scores: Partial<Record<ProjectSlug, number>>,
  focused: ProjectSlug | null,
  hovered: ProjectSlug | null,
  mobile: boolean,
  dominant: ProjectSlug | null,
): ProjectSlug | null {
  if (focused && (scores[focused] ?? 0) > 0) return focused
  if (hovered && (scores[hovered] ?? 0) > 0) return hovered
  return mobile ? dominant : null
}

export function readProjectSlug(search: string): ProjectSlug | null {
  const value = new URLSearchParams(search).get('project')
  return projectSlugs.find((slug) => slug === value) ?? null
}

export function projectHref(search: string, slug: ProjectSlug | null): string {
  const params = new URLSearchParams(search)
  if (slug) params.set('project', slug)
  else params.delete('project')
  const query = params.toString()
  return `/${query ? `?${query}` : ''}#projects`
}

// Compare visible area, not intersection ratio: cards can have different heights.
// Keep the current card near a tie so a mobile scroll doesn't flicker the theme.
export function dominantProject(
  scores: Partial<Record<ProjectSlug, number>>,
  previous: ProjectSlug | null,
): ProjectSlug | null {
  const winner = projectSlugs.reduce<ProjectSlug | null>((best, slug) => {
    if ((scores[slug] ?? 0) <= 0) return best
    return !best || (scores[slug] ?? 0) > (scores[best] ?? 0) ? slug : best
  }, null)
  if (winner && previous && (scores[previous] ?? 0) >= (scores[winner] ?? 0) * 0.85) {
    return previous
  }
  return winner
}
