# Ivan Chen
Research and development portfolio at https://ivanzhchen.com.
Next.js App Router, TypeScript, static HTML export. No database or analytics. The optional book reader keeps its place in the URL.

## Development
```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm run test:export
```

The homepage introduces Ivan and features a study, a software project, selected roles and a personal note.
The full collections live at `/research/`, `/development/`, `/experience/` and `/about/`.
`components/portfolio-shell.tsx` handles navigation. Edit study and project content in `lib/work.ts` and roles in `lib/experience.ts`.
`components/research-figure.tsx` renders compact comparisons at build time from the published records in `public/artifacts/`.
Research entries require a measured finding, actual figure, results table, and downloadable data.
Run scripts/prepare-research.py on the mini to regenerate numeric extracts from original experiments;
use matplotlib with scripts/render-research.py to regenerate their figures.
Generated static files are in out/. See docs/content-evidence.md for artifact provenance
and docs/deployment.md for preview and deployment instructions.

After building, `npm start` serves the static export on http://127.0.0.1:3001 (Python 3 required).

Runtime figures: scripts/prepare-runtime.py projects numeric fields from private evaluation traces; scripts/render-comparisons.py renders the published data. Handshake method comparisons are curated historical observations, not controlled causal estimates.


## Portfolio book

Open `/book/` for the illustrated edition. Choose a chapter in Contents, use the left and right arrow keys, click a page edge or swipe. Home and End go to the first and last spread. The book uses two pages above 760 px and single pages on narrower screens. A link such as `/book/#page-5` opens the same chapter in both layouts. Reduced motion skips the turn animation. List view returns to the standard homepage.

Edit spreads in `app/book/page.tsx`, navigation in `app/book/reader.tsx` and print styles in `app/book/book.css`. The drawings in `public/book/` are illustrations. The data table, restaurant screenshot and geometry output use the same public artifacts as the full studies.

After running the checks above, test forward and backward turns, a contents jump, browser Back, and reloading a page link at desktop and phone widths. Check the footers on each spread for overlap and confirm that reduced motion removes the page turn.
