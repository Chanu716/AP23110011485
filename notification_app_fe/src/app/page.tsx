"use client"

import { useEffect, useState } from "react"
import { Container, Stack, Typography } from "@mui/material"
import Navbar from "@/components/Navbar"
import FilterBar from "@/components/FilterBar"
import Loader from "@/components/Loader"
import EmptyState from "@/components/EmptyState"
import NotificationCard from "@/components/NotificationCard"
import PaginationBar from "@/components/PaginationBar"
import { useNotifications } from "@/hooks/useNotifications"
import { getViewedNotifications } from "@/state/notificationStore"

export default function HomePage() {
  const [type, setType] = useState("All")
  const [limit, setLimit] = useState(10)
  const [page, setPage] = useState(1)
  const [viewedIds, setViewedIds] = useState<string[]>([])
  const { items, total, loading } = useNotifications("all", page, limit, type)

  useEffect(() => {
    setViewedIds(getViewedNotifications())
  }, [])

  function handleTypeChange(value: string) {
    setType(value)
    setPage(1)
  }

  function handleViewed(id: string) {
    setViewedIds((current) => (current.includes(id) ? current : [...current, id]))
  }

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Stack spacing={3}>
          <Typography variant="h4" fontWeight={800}>
            All Notifications
          </Typography>

          <FilterBar
            type={type}
            limit={limit}
            onTypeChange={handleTypeChange}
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
              title="No notifications found"
              subtitle="Try another filter."
            />
          )}

          {!loading && total > limit ? (
            <PaginationBar page={page} total={total} limit={limit} onChange={setPage} />
          ) : null}
        </Stack>
      </Container>
    </>
  )
}
