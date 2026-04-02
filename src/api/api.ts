import type { History } from "../types"

const key = "history"

export function saveHistory(history: History[]) {
  localStorage.setItem(key, JSON.stringify(history))
}

export function getHistory(): History[] {
  const data = localStorage.getItem(key)
  if (data) return JSON.parse(data)
  return []
}
