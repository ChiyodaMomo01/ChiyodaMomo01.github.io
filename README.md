# Ruiqi Shu Homepage

[Ruiqi Shu’s academic homepage](https://chiyodamomo01.github.io/) is built with Vite, React, and TypeScript. The design uses a full-width de Chirico cover, a pure white background in light mode with Clay accents, a sticky profile column, locally bundled Source Serif 4 and DM Sans fonts, and larger reading typography. Mobile layouts use a single column; light and dark appearances are available.

## Development

```bash
npm install
npm run dev
```

Open the URL printed by Vite to preview changes as you edit.

## Content and layout

- `src/data/profile.ts`: personal details, news, experience, presentations, awards, and service.
- `src/data/publications.ts` holds the paper titles, authors, roles, figures, and links. The default selection is set in `src/components/PublicationList.tsx`.
- `src/data/blog.ts`: article registry and the first bilingual note, including references, formulas, and slides.
- `src/data/posts/`: full Chinese and English content for the later notes, including figure captions and numerical tables.
- `src/data/blogIndex.ts`: shared lightweight metadata for the blog and homepage previews.
- `src/data/blogTypes.ts`: supported article blocks, including equations, figures, tables, references, and slides.
- `src/components/`: profile sidebar, homepage, publication filters, and the separately loaded bilingual blog.
- `src/styles.css`: typography, colors, responsive layouts, print styling, and focus states.
- `public/images/` and `public/files/`: original photographs, publication figures, and English/Chinese CV PDFs.

Chinese text uses the system's Kai typeface (`Kaiti SC`, `STKaiti`, or `KaiTi`). The CVs embed the Kai font so that their appearance is preserved when opened on another computer.

The three-part **Some Thoughts on Hybrid Physics-AI Ocean and Atmosphere Models** series is available at `#blog/ocean-hybrid-ai-thinking-1`, `-2`, and `-3`, with Chinese/English switching. Parts 2 and 3 retain the original technical body, equations, numerical tables, eight figures, and reference lists; their opening work-promotion cards are omitted. Figure assets are served locally from `public/images/blog/`. Wide tables and equations scroll independently on small screens, and figure links open the original image. These later notes display the source month, November 2026, without inventing an exact publication day.

The homepage shows the latest three research notes. Earlier notes expand in place, and the blog index lists every article. The bilingual series *When Physics Solvers Stop Being Differentiable* covers adjoints, FORGE, and EventFlip.

## Final appearance

The chosen homepage is **Inside the Painting (05)** with the **Clay** palette. The production page opens directly on Giorgio de Chirico's *Gare Montparnasse (The Melancholy of Departure)*, followed by the academic content. The design and palette preview controls have been removed. Old `art` and `palette` query parameters are ignored and removed from the URL, so old links also open the final design. Light/dark appearance remains available and is remembered.

The cover uses the full painting near its original aspect ratio on ordinary desktop screens. Wider screens crop mainly the lower foreground, keeping the clock tower, far figures, and architectural perspective. Phone screens focus on the right-hand vista, with a separate bottom shade for legible text. The original JPEG remains unchanged. Styles are in `src/art-designs.css`; artwork metadata and attribution are in `src/data/artDesigns.ts`.

Image and catalogue source: [MoMA: Gare Montparnasse](https://www.moma.org/collection/works/80538). The museum attribution, date, and listed rights credit remain in the page caption/footer. The earlier five-design previews are local design history and are not part of the published site.

The website and bilingual CVs share the Clay colors, Source Serif 4, DM Sans, and bold Kai Chinese text.

## CVs

Edit `cv/ruiqi_shu_cv.tex` and `cv/ruiqi_shu_cv_zh.tex`, then run `npm run build:cv` from the project root. This requires XeLaTeX and the locally installed `Kaiti SC` font. The script compiles each document twice to resolve page numbers and links, then updates both `cv/` and the homepage's `public/files/` downloads.

The CV design shares the homepage's white light-mode background, Source Serif 4, DM Sans, brown links, and date column. The print fonts in `cv/fonts/` come from the same Fontsource packages as the website; their SIL Open Font License files are included. Both CVs list publications and preprints.

## Build

```bash
npm run build
npm run lint
```

The production build is written to `dist/`. To inspect it locally, run `npm run preview` and open the URL printed by Vite.

## Deployment

GitHub Actions builds and deploys the site to GitHub Pages on pushes to `main`.

Do not commit files under `task/`; that directory contains planning material and may include credentials.
