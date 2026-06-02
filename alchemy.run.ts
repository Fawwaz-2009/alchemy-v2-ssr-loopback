import * as Alchemy from "alchemy"
import * as Cloudflare from "alchemy/Cloudflare"
import * as Effect from "effect/Effect"
import type * as Layer from "effect/Layer"
import type { StackServices } from "alchemy/Stack"
import type { State } from "alchemy/State"

export default Alchemy.Stack(
  "AlchemyLoopbackRepro",
  {
    providers: Cloudflare.providers() as Layer.Layer<Cloudflare.ProviderRequirements, never, StackServices>,
    state: Cloudflare.state() as Layer.Layer<State, never, StackServices>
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
