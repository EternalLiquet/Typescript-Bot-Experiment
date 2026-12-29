# Typescript-Bot-Experiment
test

wow pro discord bot maker xd

## Dependency checks

Use npm 9 or later so that the security-sensitive transitive dependency overrides
and v3 lockfile are respected. Run:

```sh
npm ci
npm exec -- tsc --noEmit
npm test
npm audit
```

The tests run offline using the real client and mocked login; no Discord token is
required. The project retains npm 6-style peer resolution to avoid installing
the legacy Discord client's unused, unsupported native WebSocket peer.
