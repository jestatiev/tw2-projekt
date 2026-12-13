// Čitanje isteka tokena bez provjere potpisa (provjeru radi poslužitelj).

const decodeBase64Url = (part) => {
  const base64 = part.replace(/-/g, '+').replace(/_/g, '/')
  const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

export const decodePayload = (token) => {
  try {
    return JSON.parse(decodeBase64Url(String(token).split('.')[1]))
  } catch {
    return null
  }
}

export const isTokenExpired = (token, nowMs = Date.now()) => {
  const payload = decodePayload(token)
  return !payload || typeof payload.exp !== 'number' || payload.exp * 1000 <= nowMs
}
