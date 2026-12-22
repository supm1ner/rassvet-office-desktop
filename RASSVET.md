# Rassvet Office — desktop frontend fork

This repository is a community fork of
[ONLYOFFICE/desktop-apps](https://github.com/ONLYOFFICE/desktop-apps),
rebranded and restyled as **Rassvet Office** using the light/dark palette from
[rassvet.xyz](https://rassvet.xyz). It is not affiliated with or endorsed by
Ascensio System SIA.

## Branding & license

- All upstream copyright notices and the **GNU AGPL-3.0-only** license are
  preserved. See [`LICENSE`](LICENSE).
- New fork files carry an AGPL-3.0 notice and credit to Ascensio System SIA.
- The start-window UI, about dialog, window title, loading screen, and product
  names in the loginpage locale files are rebranded to **Rassvet Office**.
- References to upstream or third-party cloud services and integrations remain
  the property of their respective owners.

## What changed

All UI changes live in the start-window loginpage
(`common/loginpage/`):

- **Theme override** — `src/styles/themes/rassvet.css` is imported last from
  `src/styles/layout.css`, so it overrides every stock theme class
  (`theme-white`, `theme-classic-light`, `theme-gray`, `theme-night`,
  `theme-dark`, `theme-contrast-dark`, plus modern/light variants).
- **Palette** — rassvet.xyz light tokens (`#f6f7fc` background, `#ffffff`
  surface, `#0e1124` text, `#6b42e8` accent, `#5731d4` pressed) and dark
  tokens (`#090b14` background, `#111424` surface, `#f4f6ff` text, `#825bf6`
  accent, `#9b7bf9` pressed). Brand gradient:
  `#933ce0 → #6b42e8 → #287cf0 → #0cc2d4` (light) and
  `#a864f5 → #7e5bf6 → #3b91ff → #22d3ee` (dark).
- **UI polish** — subtle radial glow on the start window, glassy elevation and
  rounded corners on panels and document tiles, hover lift on tiles, gradient
  headline/primary actions, focus-visible rings, pill scrollbars, updated
  loader spinner, sidebar selected-state accent and tinted drop zone.
- **Branding layer** — `src/rassvet-branding.js` (imported from `src/main.jsx`)
  replaces visible `ONLYOFFICE` product-name text and document attributes with
  `Rassvet Office` while skipping scripts, styles and editable content.
  `src/index.html` now titles the window **Rassvet Office**.
- **About dialog** — `res/img/idx-logo.svg` and the loginpage about logo are
  replaced with the Rassvet mark (light/dark asset:
  `src/styles/themes/rassvet-logo.png`).
- **Localization** — all loginpage locale files under `common/loginpage/locale`
  use the new product name; the cloud-page fallback string is updated too.

## Local packaged build used for testing

A lightweight, no-build patch was applied to a local copy of the packaged app
(`~/.local/opt/rassvet-office`): injected start-window and editor CSS, injected
the branding script into HTML pages, replaced logos/favicons, and installed a
local launcher (`~/.local/bin/rassvet-office`) and desktop entry
(`~/.local/share/applications/rassvet-office.desktop`). No compilation was
performed on this machine, so the Vite loginpage build has not been re-run
from this source tree yet.
