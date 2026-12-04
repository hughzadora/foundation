# Third-party notices

The web application and its browser build directly use the following third-party packages. License texts for browser-shipped code, fonts, and generated CSS are copied into `apps/web/public/licenses/` and served from `/licenses/` in the built application.

| Package                      |  Version | License    | Notice                                                                          |
| ---------------------------- | -------: | ---------- | ------------------------------------------------------------------------------- |
| `@base-ui/react`             |    1.9.0 | MIT        | [License](apps/web/public/licenses/base-ui-react-1.9.0-LICENSE.txt)             |
| `@fontsource-variable/geist` |    5.3.0 | OFL-1.1    | [License](apps/web/public/licenses/fontsource-variable-geist-5.3.0-LICENSE.txt) |
| `class-variance-authority`   |    0.7.1 | Apache-2.0 | [License](apps/web/public/licenses/class-variance-authority-0.7.1-LICENSE.txt)  |
| `cn`                         |    0.5.2 | MIT        | [License](apps/web/public/licenses/cn-0.5.2-LICENSE.txt)                        |
| `lucide-react`               |   1.87.0 | ISC        | [License](apps/web/public/licenses/lucide-react-1.87.0-LICENSE.txt)             |
| `motion`                     |  14.14.0 | MIT        | [License](apps/web/public/licenses/motion-14.14.0-LICENSE.txt)                  |
| `react`                      |   19.3.1 | MIT        | [License](apps/web/public/licenses/react-19.3.1-LICENSE.txt)                    |
| `react-dom`                  |   19.3.1 | MIT        | [License](apps/web/public/licenses/react-dom-19.3.1-LICENSE.txt)                |
| `shadcn`                     |   4.24.0 | MIT        | [License](apps/web/public/licenses/shadcn-4.24.0-LICENSE.txt)                   |
| `tailwindcss`                |    4.3.5 | MIT        | [License](apps/web/public/licenses/tailwindcss-4.3.5-LICENSE.txt)               |
| `tw-animate-css`             |    1.4.0 | MIT        | [License](apps/web/public/licenses/tw-animate-css-1.4.0-LICENSE.txt)            |
| `@tanstack/react-router`     | 1.170.46 | MIT        | [License](apps/web/public/licenses/tanstack-react-router-1.170.46-LICENSE.txt)  |
| `@tanstack/react-start`      |  1.170.0 | MIT        | [License](apps/web/public/licenses/tanstack-react-start-1.170.0-LICENSE.txt)    |

This list covers direct application and browser-build dependencies, not every transitive package. To inspect the complete installed production dependency license inventory for the selected workspace and lockfile, run `bun pm licenses --prod`. Recheck the inventory whenever dependencies change.
