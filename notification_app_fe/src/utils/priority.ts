import { NotificationItem } from "@/types/notification"

const weightMap = {
  Placement: 3,
  Result: 2,
  Event: 1,
}

export function sortPriority(items: NotificationItem[]) {
  if (!items.length) {
    return []
  }

  const latestTime = Math.max(...items.map((item) => new Date(item.Timestamp).getTime()))

  return [...items].sort((a, b) => {
    const aGap = latestTime - new Date(a.Timestamp).getTime()
    const bGap = latestTime - new Date(b.Timestamp).getTime()
    const aScore = weightMap[a.Type] * 100000 - aGap
    const bScore = weightMap[b.Type] * 100000 - bGap
    return bScore - aScore
  })
}
