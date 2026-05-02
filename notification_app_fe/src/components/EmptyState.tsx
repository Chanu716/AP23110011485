"use client"

import { Paper, Typography } from "@mui/material"

type Props = {
  title: string
  subtitle: string
}

export default function EmptyState({ title, subtitle }: Props) {
  return (
    <Paper sx={{ p: 4, borderRadius: 4 }}>
      <Typography variant="h6" fontWeight={700}>
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 1 }}>
        {subtitle}
      </Typography>
    </Paper>
  )
}
