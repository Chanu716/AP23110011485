"use client"

import { FormControl, InputLabel, MenuItem, Select, Stack } from "@mui/material"

type Props = {
  type: string
  limit: number
  disableType?: boolean
  onTypeChange: (value: string) => void
  onLimitChange: (value: number) => void
}

export default function FilterBar({
  type,
  limit,
  disableType = false,
  onTypeChange,
  onLimitChange,
}: Props) {
  return (
    <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
      <FormControl fullWidth disabled={disableType}>
        <InputLabel>Notification Type</InputLabel>
        <Select
          value={type}
          label="Notification Type"
          onChange={(event) => onTypeChange(event.target.value)}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Placement">Placement</MenuItem>
          <MenuItem value="Result">Result</MenuItem>
          <MenuItem value="Event">Event</MenuItem>
        </Select>
      </FormControl>

      <FormControl fullWidth>
        <InputLabel>Limit</InputLabel>
        <Select
          value={String(limit)}
          label="Limit"
          onChange={(event) => onLimitChange(Number(event.target.value))}
        >
          <MenuItem value="5">5</MenuItem>
          <MenuItem value="10">10</MenuItem>
          <MenuItem value="20">20</MenuItem>
        </Select>
      </FormControl>
    </Stack>
  )
}
