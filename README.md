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

The homepage pairs a short profile with the FlareNet hackathon win, expandable roles, four selected projects, agent evaluations, coding practice and a personal note. Select the illustrated portrait to see Ivan’s original GitHub photo. Both images are hosted locally. The skill rows have a pause button and become static lists when reduced motion is enabled. The theme switch saves the reader’s preference on this device. Press ⌘K or Ctrl+K to search by title, topic or URL keyword, then use the arrow keys and Enter to open a result.

The site serves [Figtree](https://github.com/erikdkennedy/figtree) locally under the [SIL Open Font License](public/figtree-license.txt). Brand marks come from [Simple Icons](https://simpleicons.org/) under CC0 and the original Slice OS assets. Trademarks belong to their respective owners.

The contribution calendar uses a dated public snapshot in `lib/activity.json`. Run `node scripts/update-activity.mjs` from the project root to refresh it before building. The script verifies the date range and total against GitHub before writing. The build itself needs no GitHub connection.

The full collections live at `/research/`, `/development/`, `/experience/` and `/about/`.
`components/portfolio-shell.tsx` handles navigation. Edit study and project content in `lib/work.ts` and `lib/showcase.ts` and roles in `lib/experience.ts`.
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

Edit spreads in `app/book/page.tsx`, navigation in `app/book/reader.tsx` and print styles in `app/book/book.css`. The drawings in `public/book/` are illustrations. The data table, restaurant screenshot and robotics frames use the same public artifacts as the full studies.

After running the checks above, test forward and backward turns, a contents jump, browser Back, and reloading a page link at desktop and phone widths. Check the footers on each spread for overlap and confirm that reduced motion removes the page turn.

## Portfolio evidence and résumé

See [content evidence](docs/content-evidence.md) for experiment scope, source revisions and the media inventory. The seven captioned clips live in `public/showcase/`. Check playback on the Understudy, SwingScope, Mei.ai, ClearFlow, knowledge base and chess detection pages on desktop and phone. Use the Projects menu to browse by subject and Research for model comparisons.

### Editing an article

Each of the 20 entries at `/work/<slug>/` has a direct `#demo` link and an `#article` link. The catalog in `lib/work.ts` and `lib/showcase.ts` supplies the project summary, technical sections, evidence and sources. In `lib/articles.ts`, add the headline, opening example, analysis and related article using the same slug. Keep the last section explicit about limits and future tests.

Choose a clip in `lib/clips.ts` or register an interactive example in `lib/demos.ts` and `components/project-demo.tsx`. Components in `components/labs/` handle the controls. Keep sample data clearly labeled and pass only public values to the browser. The SwingScope calculator is a separate static example at `/showcase/flight/`.

The [Slice OS demo](/components/labs/slice-launcher.tsx) uses a local sample catalog and real project screenshots. Search for “rubric” and open the wiki. Return to the launcher, choose New app and try the sample counter. After making it live, check that it appears in Your apps and stays out of Slice apps until shared. Reset the demo or reload to remove it.

After building, run `npm run test:export`. Follow a direct demo link from each index, check the controls and article contents menu, then use the related article link. Try a narrow mobile viewport and both color themes.

The static export includes `public/resume.pdf`. Edit and regenerate it with `python3 scripts/render-resume.py` using ReportLab and licensed Arial regular and bold TrueType fonts. The script defaults to the macOS supplemental font directory. Set `RESUME_FONTS` to a directory containing `Arial.ttf` and `Arial Bold.ttf` on other systems. Check the resulting one-page PDF and links before publishing. The site build reads the checked-in PDF directly.
