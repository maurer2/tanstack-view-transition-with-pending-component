import { Outlet } from '@tanstack/react-router';

import { NavBar } from '#components/NavBar/NavBar';

const css = String.raw;

export function App() {
  return (
    <>
      <style>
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
          }
        `}
      </style>
      <header>
        <h1>TanStack Router view transition and pending component</h1>
        <p>Text</p>
      </header>
      <NavBar />
      <main>
        <Outlet />
      </main>
    </>
  );
}
