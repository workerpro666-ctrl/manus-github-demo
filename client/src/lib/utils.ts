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
  value: string | Date | number,
  lang: "zh-TW" | "zh-CN" | "en"
): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();

  if (lang === "zh-TW" || lang === "zh-CN") {
    return `${year}年${month}月${day}日`;
  }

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
