import { NotificationResponse } from "@/types/notification"
import { frontendLog } from "@/middleware/logger"

const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:4000"

export async function fetchNotifications(page: number, limit: number, type: string) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  })

  if (type && type !== "All") {
    params.set("notification_type", type)
  }

  const url = `${baseUrl}/notifications?${params.toString()}`

  try {
    await frontendLog("info", "api", `fetching notifications from page ${page}`)
    const res = await fetch(url, { cache: "no-store" })

    if (!res.ok) {
      throw new Error("fetch failed")
    }

    return (await res.json()) as NotificationResponse
  } catch {
    await frontendLog("error", "api", "notifications fetch failed")
    return {
      data: [],
      total: 0,
      page,
      limit,
    }
  }
}

export async function fetchPriorityNotifications(limit: number) {
  const url = `${baseUrl}/notifications/priority?limit=${limit}`

  try {
    await frontendLog("info", "api", `fetching priority notifications limit ${limit}`)
    const res = await fetch(url, { cache: "no-store" })

    if (!res.ok) {
      throw new Error("fetch failed")
    }

    return (await res.json()) as NotificationResponse
  } catch {
    await frontendLog("error", "api", "priority notifications fetch failed")
    return {
      data: [],
      total: 0,
      limit,
    }
  }
}
