import { createServerFn } from "@tanstack/react-start"
import { getRequest } from "@tanstack/react-start/server"

export const fetchPing = createServerFn({ method: "GET" }).handler(async (): Promise<string> => {
  const request = getRequest()

  // This is the repro: an SSR/server-function same-origin fetch back into the
  // same Worker. Under alchemy@2.0.0-beta.50 local dev, this throws:
  // "Network connection lost."
  const response = await fetch(new URL("/api/ping", request.url))

  if (!response.ok) {
    throw new Error(`Expected /api/ping to return 200, got ${response.status}`)
  }

  const data = (await response.json()) as { message: string }
  return data.message
})
