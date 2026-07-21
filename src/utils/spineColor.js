const SPINES = ['#8a3a3a', '#2f5233', '#2c4870', '#6c4a2f', '#7a5a8a', '#4a5d52'];

/**
 * Deterministically picks a spine colour for a book based on its id,
 * so the same title always renders with the same colour on re-render.
 */
export function spineColorFor(id = '') {
  let hash = 0;
  for (const char of id) {
    hash = (hash * 31 + char.charCodeAt(0)) % SPINES.length;
  }
  return SPINES[hash];
}
