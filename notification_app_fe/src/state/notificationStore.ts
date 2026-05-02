import { readViewed, writeViewed } from "@/utils/storage"

export function getViewedNotifications() {
  return readViewed()
}

export function markNotificationViewed(id: string) {
  const ids = readViewed()

  if (ids.includes(id)) {
    return ids
  }

  const next = [...ids, id]
  writeViewed(next)
  return next
}
