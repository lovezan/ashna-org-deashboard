/**
 * Utility Functions
 * Common helper functions used throughout the application
 */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines class names with Tailwind merge
 * Merges Tailwind classes intelligently, handling conflicts and duplicates
 * @param inputs - Array of class values (strings, objects, arrays)
 * @returns Merged class string
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
