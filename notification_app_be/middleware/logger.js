const { logEvent } = require("../../logging_middleware/logger")

async function backendLog(level, pkg, message) {
  return logEvent("backend", level, pkg, message)
}

module.exports = { backendLog }
