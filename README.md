# TanStack Router: view transition vs `pendingComponent`

Minimal reproduction of the behaviour that made `fritz-box-challenge` pin
`@tanstack/react-router` to `1.170.18` (commit `a5960e1`): from `1.170.19` on, the view
transition no longer animates the swap from the **old route to the `pendingComponent`**,
it animates the swap from the **`pendingComponent` to the real component**.

With an animation that is immediately visible: the skeleton appears as a hard cut, and
the animation then plays on the skeleton leaving instead of on the page change.

## Setup

Three routes, one nav bar, one named view transition element:

- `/alpha` and `/gamma` have no loader and render straight away.
- `/beta` has a 2.5s loader plus a `pendingComponent` (`pendingMs: 0`, so the fallback
  shows immediately), and `gcTime: 0`, so every visit is a cold one.
- `main` carries `view-transition-name: slide-viewport`. Both the `pendingComponent` and
  the real slide render inside it, so whichever of the two swaps the router wraps in a
  view transition is the one that gets animated.
- The nav passes `viewTransition` on every `Link`. The outgoing snapshot runs `hinge` from
  [animate.style](https://animate.style/), copied verbatim from its
  `source/specials/hinge.css`, and the incoming one fades in. The hinge is deliberately
  theatrical, since the whole question is which of the two swaps it plays on. Nothing about
  the bug depends on the choice of animation.

Styling follows the pseudo single file component pattern: each component carries its own
`<style>` tag with a `const css = String.raw` template, and the rules sit inside `@scope`,
whose implicit root is the element the style tag is written in. The tags deliberately have
no `href`/`precedence`, since React would hoist them into `<head>` and the implicit scope
root would be lost. Rules that cannot be scoped, the `::view-transition-*` pseudo-elements
and their `@keyframes`, sit outside the `@scope` block in `App.tsx`. `src/index.css` keeps
only what is genuinely global: the layer order, `modern-normalize`, tokens and base.

## Running it

```sh
nvm use
pnpm install
pnpm dev
```

Then click `Alpha → Beta` and watch the slide area. The hinge runs for 2s, animate.css's
own duration for it, so which of the two swaps it plays on is impossible to miss.

## What you see

Expected, and what `1.170.18` does: the Alpha slide swings off on its hinge while the
skeleton fades in behind it, so the animation plays on **that** swap. When the loader
resolves 2.5s later, the real Beta content simply appears where the skeleton was, as a
plain render. That is the behaviour you want, the navigation animates and the content then
fills in.

Actual, from `1.170.19` on (the version this repo is pinned to): the skeleton replaces
Alpha as a hard cut, with no animation at all, and the **skeleton** is then the thing that
swings off the hinge once the loader resolves. The transition has moved one swap too late.

The console still marks the two moments, so the animation can be lined up against them:

```
[navigate] → /beta
[pending] pendingComponent mounted
```

## Switching versions

```sh
pnpm add @tanstack/react-router@1.170.18   # old behaviour
pnpm add @tanstack/react-router@1.170.19   # new behaviour (first affected release)
```

Restart the dev server with `pnpm dev --force` afterwards, otherwise Vite keeps serving
the previously optimised copy of the router.

## Where the change comes from

`1.170.19` is the release that bumps `@tanstack/router-core` from `1.171.15` to `1.171.16`,
which replaces `load-matches.ts` with `load-client.ts` and reworks how the pending UI is
presented:

- `offerPending()` publishes the `pendingComponent` through a plain
  `router.startTransition(...)`, with no view transition around it.
- The real matches are committed further down in `router.startViewTransition(async () => …)`.

Before that rewrite, the pending state was rendered by throwing the match promise into the
route's Suspense boundary (`_displayPending` in `Match.tsx`), so the fallback appeared
inside the transition that the navigation had already started, and the Suspense resolution
afterwards was not a transition.

## Notes

- The animation is gated behind `prefers-reduced-motion: no-preference`, so with reduced
  motion switched on there is nothing to see.
- `defaultPreload` is off on purpose. With preloading on intent, the slow loader runs on
  hover and the `pendingComponent` never appears.
- There is no `<StrictMode>`, so each mount is logged once.
