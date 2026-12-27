// Ordinary buttons retain Tab behavior; arrow keys offer a convenient shortcut.
export function workshopDestination(key: string, current: number, count: number): number | null {
  if (count < 1 || current < 0 || current >= count) return null
  if (key === 'Home') return 0
  if (key === 'End') return count - 1
  if (key === 'ArrowRight' || key === 'ArrowDown') return (current + 1) % count
  if (key === 'ArrowLeft' || key === 'ArrowUp') return (current + count - 1) % count
  return null
}
