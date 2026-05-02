const weightMap = {
  Placement: 3,
  Result: 2,
  Event: 1,
}

function toTime(value) {
  return new Date(value).getTime()
}

function scoreNotification(item, latestTime) {
  const typeWeight = weightMap[item.Type] || 0
  const ageGap = Math.max(0, latestTime - toTime(item.Timestamp))
  const freshness = 1 / (1 + ageGap / 1000)
  return typeWeight * 100000 + freshness
}

function sortByPriority(items) {
  if (!items.length) {
    return []
  }

  const latestTime = Math.max(...items.map((item) => toTime(item.Timestamp)))

  return [...items].sort((a, b) => {
    const aScore = scoreNotification(a, latestTime)
    const bScore = scoreNotification(b, latestTime)

    if (bScore !== aScore) {
      return bScore - aScore
    }

    return toTime(b.Timestamp) - toTime(a.Timestamp)
  })
}

function getTopNotifications(items, limit) {
  return sortByPriority(items).slice(0, limit)
}

module.exports = {
  sortByPriority,
  getTopNotifications,
  weightMap,
}
