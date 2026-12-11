this is my personal website.

see www.jasonkuang.me

## running it

needs node 20.9+ (node 26 is what ci uses).

```sh
npm ci
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
```

## deploying

push to `master`. `.github/workflows/nextjs.yml` builds the static export and deploys it to github pages.

## where things live

- `pages/index.tsx`: bio, fun facts (`funFacts`), side projects (`projects`), currently (`currently`), greeting animation
- `components/WordOfTheDay.tsx`: word of the day list and the stroke-order drawing (character data loads from jsdelivr via hanzi-writer)
- `components/filmSims.ts` + `styles/globals.css`: the film simulation themes (names in the ts file, palettes and photo filters in the css)
- `components/Contacts.tsx`: email / github / linkedin / resume links
- `public/jason-resume.pdf`: the resume the site links to
- `pages/404.tsx`: the 404 page
