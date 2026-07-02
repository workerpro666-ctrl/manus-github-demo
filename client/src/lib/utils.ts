import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}


/**
 * Format date string to localized format
 * @param dateStr - Date string in YYYY-MM-DD format
 * @param lang - Language code (zh-TW, zh-CN, en)
 * @returns Formatted date string
 */
export function formatDate(
  dateStr: string,
  lang: "zh-TW" | "zh-CN" | "en"
): string {
  try {
    const date = new Date(dateStr + "T00:00:00Z");
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();

    if (lang === "zh-TW") {
      return `${year}年${month}月${day}日`;
    } else if (lang === "zh-CN") {
      return `${year}年${month}月${day}日`;
    } else {
      // English format: Jun 10, 2026
      const monthNames = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];
      return `${monthNames[month - 1]} ${day}, ${year}`;
    }
  } catch {
    return dateStr;
  }
}
