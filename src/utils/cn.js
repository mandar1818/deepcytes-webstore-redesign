/**
 * Joins truthy class name strings into a single space-delimited string.
 */
export function cn(...classes) {
  return classes.flat().filter(Boolean).join(' ')
}
