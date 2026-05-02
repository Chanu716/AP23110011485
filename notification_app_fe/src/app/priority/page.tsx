"use client"

import { useEffect, useState } from "react"
import { Container, Stack, Typography } from "@mui/material"
import Navbar from "@/components/Navbar"
import FilterBar from "@/components/FilterBar"
import Loader from "@/components/Loader"
import EmptyState from "@/components/EmptyState"
import NotificationCard from "@/components/NotificationCard"
import { useNotifications } from "@/hooks/useNotifications"
import { getViewedNotifications } from "@/state/notificationStore"

export default function PriorityPage() {
  const [limit, setLimit] = useState(10)
  const [viewedIds, setViewedIds] = useState<string[]>([])
  const { items, loading } = useNotifications("priority", 1, limit, "All")

  useEffect(() => {
    setViewedIds(getViewedNotifications())
  }, [])

  function handleViewed(id: string) {
    setViewedIds((current) => (current.includes(id) ? current : [...current, id]))
  }

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Stack spacing={3}>
          <Typography variant="h4" fontWeight={800}>
            Priority Inbox
          </Typography>

          <FilterBar
            type="All"
            limit={limit}
            disableType
            onTypeChange={() => {}}
            onLimitChange={setLimit}
          />

          {loading ? (
            <Loader />
          ) : items.length ? (
            <Stack spacing={2}>
              {items.map((item) => (
                <NotificationCard
                  key={item.ID}
                  item={item}
                  viewed={viewedIds.includes(item.ID)}
                  onViewed={handleViewed}
                />
              ))}
            </Stack>
          ) : (
            <EmptyState
              title="No priority notifications found"
              subtitle="Try again later."
            />
          )}
        </Stack>
      </Container>
    </>
  )
}
