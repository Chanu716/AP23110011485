"use client"

import Link from "next/link"
import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material"

export default function Navbar() {
  return (
    <AppBar position="static" color="inherit" elevation={0} sx={{ borderBottom: "1px solid #e7e7e7" }}>
      <Toolbar sx={{ maxWidth: 1100, width: "100%", mx: "auto", px: { xs: 2, md: 3 } }}>
        <Typography variant="h6" fontWeight={800} sx={{ flexGrow: 1 }}>
          Campus Notifications
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button component={Link} href="/" color="inherit">
            All
          </Button>
          <Button component={Link} href="/priority" color="inherit">
            Priority
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
