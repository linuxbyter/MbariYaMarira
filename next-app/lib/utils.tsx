/**
 * Utility functions for the project.
 * Keep this file lightweight to avoid server component issues.
 */

/**
 * Merge Tailwind class names with conditional logic.
 * Uses native conditional class joining instead of clsx for better compatibility.
 */
export function cn(classes: string | string[], condition: boolean, trueClass: string, falseClass: string): string
export function cn(classes: string | string[], condition: boolean, trueClass: string): string
export function cn(classes: string | string[], condition: boolean, ...args: string[]): string {
  const arr = typeof classes === "string" ? classes.split(" ") : classes
  if (condition) {
    return arr.concat(trueClass).join(" ")
  }
  return arr.join(" ")
}