"use client"

import { useState } from "react"
import { Chip, Paper, Stack, Typography } from "@mui/material"
import { NotificationItem } from "@/types/notification"
import { markNotificationViewed } from "@/state/notificationStore"
import { frontendLog } from "@/middleware/logger"

type Props = {
  item: NotificationItem
  viewed: boolean
  onViewed: (id: string) => void
}

const colorMap = {
  Placement: "success",
  Result: "warning",
  Event: "info",
} as const

export default function NotificationCard({ item, viewed, onViewed }: Props) {
  const [busy, setBusy] = useState(false)

  async function handleOpen() {
    if (busy) {
      return
    }

    setBusy(true)
    markNotificationViewed(item.ID)
    onViewed(item.ID)
    await frontendLog("info", "component", `notification opened ${item.ID}`)
    setBusy(false)
  }

  return (
    <Paper
      onClick={handleOpen}
      sx={{
        p: 3,
        borderRadius: 4,
        cursor: "pointer",
        border: viewed ? "1px solid #ececec" : "1px solid #b7d7ff",
        backgroundColor: viewed ? "#fff" : "#f6fbff",
      }}
    >
      <Stack spacing={1.5}>
        <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
          <Chip label={item.Type} color={colorMap[item.Type]} size="small" />
          <Typography variant="caption" color="text.secondary">
            {viewed ? "Viewed" : "New"}
          </Typography>
        </Stack>
        <Typography variant="h6" fontWeight={700}>
          {item.Message}
        </Typography>
        <Typography color="text.secondary">{item.Timestamp}</Typography>
      </Stack>
    </Paper>
  )
}
