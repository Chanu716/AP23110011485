const endpoint =
  process.env.LOG_API_URL || "http://20.207.122.201/evaluation-service/logs"

function getToken() {
  return process.env.ACCESS_TOKEN || ""
}

async function logEvent(stack, level, pkg, message) {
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
      body: JSON.stringify({
        stack,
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

module.exports = { logEvent }
