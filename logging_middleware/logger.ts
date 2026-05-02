export type LogStack = "backend" | "frontend"
export type LogLevel = "debug" | "info" | "warn" | "error" | "fatal"

export type LogPackage =
  | "cache"
  | "controller"
  | "cron_job"
  | "db"
  | "domain"
  | "handler"
  | "repository"
  | "route"
  | "service"
  | "api"
  | "component"
  | "hook"
  | "page"
  | "state"
  | "style"
  | "auth"
  | "config"
  | "middleware"
  | "utils"

type LogPayload = {
  stack: LogStack
  level: LogLevel
  package: LogPackage
  message: string
}

const endpoint =
  process.env.NEXT_PUBLIC_LOG_API_URL ||
  process.env.LOG_API_URL ||
  "http://20.207.122.201/evaluation-service/logs"

function getToken() {
  return process.env.NEXT_PUBLIC_ACCESS_TOKEN || process.env.ACCESS_TOKEN || ""
}

export async function logEvent(payload: LogPayload) {
  const token = getToken()

  if (!token) {
    return null
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      return null
    }

    return await res.json()
  } catch {
    return null
  }
}

