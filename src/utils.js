import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// This helper allows you to combine Tailwind classes cleanly
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// This helper handles links (mocked for now)
export function createPageUrl(path) {
  return path.startsWith('/') ? path : `/${path}`;
}