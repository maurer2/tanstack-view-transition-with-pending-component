import { useId, type ReactNode } from 'react';

type SlideProps = {
  children?: ReactNode;
  isPending?: boolean;
};

const css = String.raw;

export function Slide({ children, isPending }: SlideProps) {
  const headingId = useId();

  return (
    <article
      aria-labelledby={headingId}
      aria-busy={isPending ? 'true' : undefined}
    >
      <style>
        {css`
          @scope {
            :scope {
              padding: 2rem;
              min-block-size: 10rem;
              color: light-dark(oklch(0.3 0.06 250), oklch(0.95 0.03 250));
              background-color: light-dark(oklch(0.9 0.08 250), oklch(0.35 0.08 250));
              align-content: center;
              text-align: center;

              /* Pending slide */
              &[aria-busy='true'] {
                color: light-dark(oklch(0.32 0.09 25), oklch(0.94 0.03 25));
                background-color: light-dark(oklch(0.92 0.04 25), oklch(0.38 0.09 25));
              }
            }
          }
        `}
      </style>
      <header id={headingId}>{children}</header>
    </article>
  );
}
