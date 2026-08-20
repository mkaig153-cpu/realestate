import { clsx, type ClassValue } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

/**
 * Formats a raw rupee amount the way Lahore property listings are usually
 * read aloud: crore / lakh, not a plain comma-separated number.
 * e.g. 45000000 -> "4.5 Crore", 950000 -> "9.5 Lakh"
 */
export function formatPKR(amountRs: number): string {
  if (amountRs >= 1_00_00_000) {
    return `${trimZero(amountRs / 1_00_00_000)} Crore`
  }
  if (amountRs >= 1_00_000) {
    return `${trimZero(amountRs / 1_00_000)} Lakh`
  }
  return `Rs ${amountRs.toLocaleString('en-PK')}`
}

function trimZero(n: number): string {
  return n % 1 === 0 ? n.toFixed(0) : n.toFixed(1)
}
