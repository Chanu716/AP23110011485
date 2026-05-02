"use client"

import { ReactNode } from "react"
import { ThemeProvider, createTheme } from "@mui/material/styles"
import CssBaseline from "@mui/material/CssBaseline"

const theme = createTheme({
  palette: {
    primary: {
      main: "#0f5bd3",
    },
    background: {
      default: "#f7f8fb",
    },
  },
  shape: {
    borderRadius: 18,
  },
  typography: {
    fontFamily: "Arial, sans-serif",
  },
})

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}
