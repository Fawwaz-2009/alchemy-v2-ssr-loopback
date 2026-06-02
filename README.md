# Alchemy v2 SSR Same-Origin Loopback Repro

Minimal reproduction for a local `alchemy dev` issue with `Cloudflare.Vite` and SSR.

The Worker has two routes:

- `/api/ping` returns `{"ok":true}`.
- `/` is a TanStack Start SSR page whose loader calls a server function.

The server function does the same-origin loopback fetch:

```ts
const response = await fetch(new URL("/api/ping", request.url))
```

## Run

```bash
bun install
bun dev
```

In another terminal:

```bash
bun run check
```

## Expected

`GET /` should render:

```html
<main>Loopback result: pong</main>
```

or at least return HTTP 200.

## Actual With `alchemy@2.0.0-beta.50`

`GET /api/ping` succeeds, but `GET /` fails during SSR because the server-side same-origin fetch loses the connection. In the browser this appears as:

```txt
Something went wrong!
Network connection lost.
```

The equivalent curl output is an HTTP 500 page containing `Network connection lost`.

## Notes

This uses `Cloudflare.Vite`, not `wrangler dev`. It intentionally does not include app-specific code, D1, KV, Better Auth, or Effect SQL.

The workaround used in the parent app was to avoid loopback fetches during Worker SSR and dispatch same-Worker `/api/*` requests directly through the backend handler while request bindings are in scope.
