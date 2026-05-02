const { backendLog } = require("../middleware/logger")
const { getTopNotifications } = require("../utils/priority")

const sampleNotifications = [
  { ID: "1", Type: "Placement", Message: "AMD hiring", Timestamp: "2026-04-22 17:49:42" },
  { ID: "2", Type: "Result", Message: "project review", Timestamp: "2026-04-22 17:49:54" },
  { ID: "3", Type: "Event", Message: "tech fest", Timestamp: "2026-04-22 17:50:06" },
  { ID: "4", Type: "Placement", Message: "Microsoft drive", Timestamp: "2026-04-22 17:50:58" },
  { ID: "5", Type: "Result", Message: "mid sem marks", Timestamp: "2026-04-22 17:51:33" },
  { ID: "6", Type: "Placement", Message: "Google round", Timestamp: "2026-04-22 17:51:44" },
  { ID: "7", Type: "Event", Message: "hackathon finals", Timestamp: "2026-04-22 17:51:56" },
]

async function fetchFromSource(query) {
  const baseUrl =
    process.env.NOTIFICATIONS_API_URL ||
    "http://20.207.122.201/evaluation-service/notifications"

  const token = process.env.ACCESS_TOKEN

  if (!token) {
    await backendLog("warn", "api", "access token missing, using sample notifications")
    return sampleNotifications
  }

  const params = new URLSearchParams()

  if (query.limit) params.set("limit", query.limit)
  if (query.page) params.set("page", query.page)
  if (query.notification_type) params.set("notification_type", query.notification_type)

  const url = `${baseUrl}${params.toString() ? `?${params.toString()}` : ""}`

  try {
    await backendLog("info", "api", "fetching notifications")

    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    if (!res.ok) {
      await backendLog("warn", "api", "remote notifications fetch failed, using sample notifications")
      return sampleNotifications
    }

    const data = await res.json()
    return Array.isArray(data) ? data : data.data || sampleNotifications
  } catch {
    await backendLog("warn", "api", "remote notifications unavailable, using sample notifications")
    return sampleNotifications
  }
}

async function getNotifications(req, res, next) {
  try {
    const items = await fetchFromSource(req.query)
    const type = req.query.notification_type || ""
    const page = Number(req.query.page || 1)
    const limit = Number(req.query.limit || 10)
    const filtered = type ? items.filter((item) => item.Type === type) : items

    const start = (page - 1) * limit
    const data = filtered.slice(start, start + limit)

    await backendLog("info", "controller", "notifications sent")

    res.json({
      data,
      total: filtered.length,
      page,
      limit,
    })
  } catch (error) {
    next(error)
  }
}

async function getPriorityNotifications(req, res, next) {
  try {
    const items = await fetchFromSource({})
    const limit = Number(req.query.limit || 10)
    const data = getTopNotifications(items, limit)

    await backendLog("info", "controller", "priority notifications sent")

    res.json({
      data,
      total: items.length,
      limit,
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getNotifications,
  getPriorityNotifications,
}
