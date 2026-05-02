export type NotificationItem = {
  ID: string
  Type: "Event" | "Result" | "Placement"
  Message: string
  Timestamp: string
}

export type NotificationResponse = {
  data: NotificationItem[]
  total: number
  page?: number
  limit: number
}
