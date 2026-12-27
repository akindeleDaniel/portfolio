import type { ProjectSlug } from '../projectExperience.ts'

export default function ProjectBrand({
  slug,
  iconOnly = false,
}: {
  slug: ProjectSlug
  iconOnly?: boolean
}) {
  if (slug === 'techagrobridge') {
    return (
      <span className="project-brand project-brand-techagrobridge" aria-hidden="true">
        <img
          src={iconOnly ? '/brands/techagrobridge-symbol.svg' : '/brands/techagrobridge.svg'}
          width={iconOnly ? 32 : 240}
          height={iconOnly ? 27 : 50}
          alt=""
        />
      </span>
    )
  }
  return (
    <span className={`project-brand project-brand-${slug}`} aria-hidden="true">
      {slug === 'storehatch' ? (
        <img src="/brands/storehatch.svg" width="32" height="32" alt="" />
      ) : (
        <svg viewBox="0 0 44 48" width="30" height="32" fill="none" focusable="false">
          <use href="/brands/prime-haven.svg#prime-haven-mark" />
        </svg>
      )}
      {!iconOnly &&
        (slug === 'storehatch' ? (
          <span className="project-brand-wordmark">storehatch</span>
        ) : (
          <span className="project-brand-wordmark">
            PRIME HAVEN<span>PROPERTIES</span>
          </span>
        ))}
    </span>
  )
}
