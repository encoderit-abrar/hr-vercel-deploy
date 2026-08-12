import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Converts a 6-digit hex color to an rgba() string. Use this instead of
 * appending an alpha suffix to a hex string (e.g. `${hex}1A`) in inline
 * `style` props — browsers normalize 8-digit hex-with-alpha values to
 * `rgba(...)` once parsed, so a server-rendered `#RRGGBBAA` string never
 * matches the client's re-read `element.style` value and triggers a
 * hydration mismatch.
 */
export function hexToRgba(hex: string, alpha: number): string {
  const normalized = hex.replace("#", "")
  const bigint = parseInt(normalized, 16)
  const r = (bigint >> 16) & 255
  const g = (bigint >> 8) & 255
  const b = bigint & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
