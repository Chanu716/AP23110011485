type LogLevel = "debug" | "info" | "warn" | "error" | "fatal"

type LogPackage =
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

export async function frontendLog(level: LogLevel, pkg: LogPackage, message: string) {
  const endpoint =
    process.env.NEXT_PUBLIC_LOG_API_URL ||
    "http://20.207.122.201/evaluation-service/logs"

  const token = process.env.NEXT_PUBLIC_ACCESS_TOKEN || ""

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
      body: JSON.stringify({
        stack: "frontend",
        level,
        package: pkg,
        message,
      }),
    })

    if (!res.ok) {
      return null
    }

    return await res.json()
  } catch {
    return null
  }
}
