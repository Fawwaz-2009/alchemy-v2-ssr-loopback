import * as Alchemy from "alchemy"
import * as Cloudflare from "alchemy/Cloudflare"
import * as Effect from "effect/Effect"

export default Alchemy.Stack(
  "AlchemyLoopbackRepro",
  {
    providers: Cloudflare.providers(),
    state: Cloudflare.state()
  },
  Effect.gen(function* () {
    const app = yield* Cloudflare.Vite("Website", {
      compatibility: {
        date: "2025-05-01",
        flags: ["nodejs_compat"]
      },
      dev: {
        port: 1337,
        strictPort: true
      }
    })

    return {
      url: app.url
    }
  })
)
