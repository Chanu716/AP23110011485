const key = "viewed_notifications"

export function readViewed() {
  if (typeof window === "undefined") {
    return []
  }

  const raw = window.localStorage.getItem(key)

  if (!raw) {
    return []
  }

  try {
    return JSON.parse(raw) as string[]
  } catch {
    return []
  }
}

export function writeViewed(ids: string[]) {
  if (typeof window === "undefined") {
    return
  }

  window.localStorage.setItem(key, JSON.stringify(ids))
}
