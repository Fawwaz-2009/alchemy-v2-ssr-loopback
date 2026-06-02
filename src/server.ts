import handler from "@tanstack/react-start/server-entry"

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url)

    if (url.pathname === "/api/ping") {
      return Response.json({ ok: true, message: "pong" })
    }

    return handler.fetch(request)
  }
} satisfies ExportedHandler
