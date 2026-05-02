"use client"

import { Pagination, Stack, Typography } from "@mui/material"

type Props = {
  page: number
  total: number
  limit: number
  onChange: (value: number) => void
}

export default function PaginationBar({ page, total, limit, onChange }: Props) {
  const count = Math.max(1, Math.ceil(total / limit))

  return (
    <Stack spacing={2} alignItems="center" sx={{ pt: 2 }}>
      <Typography color="text.secondary">Page {page} of {count}</Typography>
      <Pagination page={page} count={count} onChange={(_, value) => onChange(value)} />
    </Stack>
  )
}
