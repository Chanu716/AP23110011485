"use client"

import { useEffect, useState } from "react"
import { fetchNotifications, fetchPriorityNotifications } from "@/services/api"
import { NotificationItem } from "@/types/notification"
import { frontendLog } from "@/middleware/logger"

type ListMode = "all" | "priority"

export function useNotifications(mode: ListMode, page: number, limit: number, type: string) {
  const [items, setItems] = useState<NotificationItem[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function run() {
      setLoading(true)

      const result =
        mode === "all"
          ? await fetchNotifications(page, limit, type)
          : await fetchPriorityNotifications(limit)

      if (!cancelled) {
        setItems(result.data)
        setTotal(result.total)
        setLoading(false)
      }

      await frontendLog("debug", "hook", `${mode} notifications refreshed`)
    }

    run()

    return () => {
      cancelled = true
    }
  }, [mode, page, limit, type])

  return { items, total, loading }
}
