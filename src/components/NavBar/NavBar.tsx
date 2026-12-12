import { Link, type LinkProps } from '@tanstack/react-router';

const navItems = [
  { to: '/route-normal', label: 'Normal route' },
  { to: '/route-normal2', label: 'Normal route2' },
  { to: '/route-with-pending-component', label: 'Route with pending component' },
] as const satisfies (LinkProps & { label: string })[];
const css = String.raw;

export function NavBar() {
  return (
    <nav aria-label="Slides">
      <style>
        {css`
          @scope {
            ul {
              display: flex;
              margin-block: 0;
              padding-inline-start: 0;
              gap: 1rem;
              flex-wrap: wrap;
              flex-wrap: wrap balance;
              list-style-type: ''; /* Safari hack */
            }

            a {
              padding-block: 0.25rem;

              &[aria-current='page'] {
                font-weight: bold;
              }
            }
          }
        `}
      </style>
      <ul>
        {navItems.map(({ label, to }) => (
          <li key={to}>
            <Link
              to={to}
              viewTransition
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
