import { Slide } from '#components/Slide/Slide';

const css = String.raw;

export function SlidePending() {
  return (
    <Slide isPending>
      {/* scoped to <header> */}
      <style>
        {css`
          @scope {
            output {
              display: block;
              block-size: 1lh;
              border-radius: 0.25rem;
              background-color: currentColor;
              opacity: 0.5;
            }

            @media (prefers-reduced-motion: no-preference) {
              output {
                /* tailwind approach */
                animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
                inline-size: 100%;
                inline-size: stretch; /* not supported in FF */
                inline-size: random(50%, 100%);
                margin-inline: auto;
              }
            }

            .visually-hidden {
              clip-path: inset(50%);
              height: 1px;
              overflow: hidden;
              position: absolute;
              white-space: nowrap;
              width: 1px;
            }
          }

          @keyframes pulse {
            50% {
              opacity: 0.1;
            }
          }
        `}
      </style>
      <output>
        <span className="visually-hidden">Loading next slide</span>
      </output>
    </Slide>
  );
}
