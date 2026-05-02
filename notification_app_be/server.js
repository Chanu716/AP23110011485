const express = require("express")
const cors = require("cors")
const notificationsRouter = require("./routes/notifications")
const { backendLog } = require("./middleware/logger")

const app = express()
const port = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

app.get("/health", async (_req, res) => {
  await backendLog("info", "route", "health check requested")
  res.json({ ok: true })
})

app.use("/notifications", notificationsRouter)

app.use(async (err, _req, res, _next) => {
  await backendLog("error", "middleware", err.message || "unexpected server error")
  res.status(500).json({ message: "Something went wrong" })
})

app.listen(port, async () => {
  await backendLog("info", "service", `backend started on port ${port}`)
})
