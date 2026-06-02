import { createFileRoute } from "@tanstack/react-router"
import { fetchPing } from "../server-fns/ping"

export const Route = createFileRoute("/")({
  loader: async () => {
    const message = await fetchPing()
    return { message }
  },
  component: Home
})

function Home() {
  const { message } = Route.useLoaderData()

  return (
    <main>
      <h1>Alchemy SSR same-origin loopback repro</h1>
      <p>Loopback result: {message}</p>
    </main>
  )
}
