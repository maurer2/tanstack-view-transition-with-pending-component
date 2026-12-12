import { Outlet } from '@tanstack/react-router';

import { NavBar } from '#components/NavBar/NavBar';

const css = String.raw;

export function App() {
  return (
    <>
      {/* gets moved into <head> in React 19 */}
      <style
        href="view-transitions"
        precedence="default"
      >
        {css`
          @media (prefers-reduced-motion: no-preference) {
            ::view-transition-group(slide),
            ::view-transition-old(slide),
            ::view-transition-new(slide) {
              animation-duration: 1s;
              animation-fill-mode: both;
            }

            ::view-transition-old(slide) {
              z-index: 1;
              animation-name: fadeOutLeft;
            }

            ::view-transition-new(slide) {
              animation-name: fadeInRight;
            }
          }

          /* animate.css - fadeOutLeft */
          @keyframes fadeOutLeft {
            from {
              opacity: 1;
            }
            to {
              opacity: 0;
              transform: translate3d(-100%, 0, 0);
            }
          }

          /* animate.css - fadeInRight */
          @keyframes fadeInRight {
            from {
              opacity: 0;
              transform: translate3d(100%, 0, 0);
            }
            to {
              opacity: 1;
              transform: translate3d(0, 0, 0);
            }
          }
        `}
      </style>
      {/* locally scoped to #root */}
      <style>
        {css`
          @scope {
            :scope {
              display: grid;
              padding: 1.5rem;
              gap: 3rem;
            }

            header {
              margin-trim: block;
              inline-size: min(120ch, 100%);
            }

            main {
              inline-size: min(60ch, 100%);
              view-transition-name: slide;
              overflow: clip;
            }

            dl {
              display: grid;
              grid-template-columns: [term-start] max-content [term-end content-start] 1fr [content-end];
              gap: 0.25rem 1rem;
            }

            dt {
              grid-column: term;
              font-weight: bold;
            }

            dd {
              margin: 0;
              grid-column: content;
            }
          }
        `}
      </style>
      <header>
        <h1>TanStack Router: view transition and pending component</h1>
        <dl>
          <dt>1.170.18</dt>
          <dd>
            The pending component has the regular view transition applied. Once the loader resolves
            and the pending component is removed, the actual component is shown.
          </dd>

          <dt>1.170.19+</dt>
          <dd>
            The pending component appears right away with no view transition at all. The view
            transition is applied when the pending component is removed after the loader has
            finished.
          </dd>
        </dl>
        <NavBar />
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
