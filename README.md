# Portfolio

Run `pnpm dev` in `D:\Portfolio`, then open http://localhost:3000.

The B/ROLE hero is the homepage. The floating navigation links reach temporary section previews for Work, About, Experience and Services. The Contact section contains the working Email, LinkedIn and GitHub links. Replace the preview sections as each part of the portfolio is designed.

Connect toggles a compact contact box beneath the nav item with Email, LinkedIn and GitHub. The desktop navigation shows an arrow beside each label on hover or keyboard focus. On narrow screens, Connect expands a stacked list inside the menu. The gradient controls remain available with Shift+G.

The six hero photos and their CC0 source pages are listed in `src/components/photos.json`. League Gothic is loaded from the supplied font file. Keep `League_Gothic/OFL.txt` with the project.

The approved brand artwork lives in `public/brand`. The hero navbar uses `logo-primary.svg`, and the compact navbar uses `mark-inverse.svg`. Next.js serves `src/app/icon.svg`, `favicon.ico`, and `apple-icon.png` as site icons. The source for these assets and the comparison mockup is in `design/brand-mockups`.

Check changes with `pnpm lint`, `pnpm typecheck`, and `pnpm build`.
