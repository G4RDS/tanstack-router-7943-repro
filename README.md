# TanStack Start RSC: server functions imported only from `'use client'` modules are missing from the production manifest

Minimal reproduction for [TanStack/router#7943](https://github.com/TanStack/router/issues/7943).

With RSC mode enabled (`tanstackStart({ rsc: { enabled: true } })`), a server function
declared with `createServerFn()` whose defining module is only imported from a
`'use client'` module works in dev, but fails at call time in a production build with:

```
Error: Server function info not found for <64-hex id>
    at Module.getServerFnById (dist/server/rsc/index.js:...)
```

Every invocation returns HTTP 500.

## Setup

- `@tanstack/react-start` 1.168.40
- `vite` 8.2.1, `@vitejs/plugin-rsc` 0.5.34

All direct dependencies are pinned to exact versions. In particular
`@tanstack/react-router` must stay at 1.170.23, the version `@tanstack/react-start`
1.168.40 itself depends on: a floating range resolves to 1.170.24, which pulls in a
second copy of `@tanstack/router-core` and breaks RSC payload serialization with an
unrelated `SerovalUnsupportedTypeError`.

The relevant module graph:

```
src/routes/index.tsx              route file
├─ getPage                        createServerFn: renders <ServerPage /> via renderServerComponent
├─ src/serverFns/getCount.ts      getCountServerFn: imported from the route file, works
└─ src/components/ServerPage.tsx  server component (only reachable through getPage's handler)
   └─ src/components/Counter.tsx     'use client' component
      └─ src/serverFns/updateCount.ts  updateCountServerFn: ONLY imported from Counter.tsx, 500 in prod
```

## Steps

```sh
npm install

# 1. Dev works
npm run dev
# open http://localhost:3000, click both buttons; both succeed

# 2. Production build fails
npm run build
npm start
# open http://localhost:3000
#   - "Call getCount"      → succeeds
#   - "Call updateCount"   → HTTP 500, server logs:
#     Error: Server function info not found for 4871320a...
```

## Verification without running the server

The server-function manifest baked into the rsc bundle has only 2 of the 3 functions:

```sh
$ grep -o "functionName: \"[^\"]*\"" dist/server/rsc/index.js
functionName: "getPage_createServerFn_handler"
functionName: "getCountServerFn_createServerFn_handler"
# updateCountServerFn_createServerFn_handler is missing

$ grep -oh '[0-9a-f]\{64\}' dist/client/assets/*.js | sort -u | wc -l
# 3: the client bundle references all three IDs, including the missing one
```
