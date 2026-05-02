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
  void level
  void pkg
  void message
  return null
}
