# Hustlyspace — AI Competition Portfolio

Clickable hackathon prototype built from the Figma file `Hack Hustly.fig`
(Vite + React + TypeScript + Tailwind CSS v4).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Structure

- `src/index.css` — design tokens from the Figma variable set "Hustlyspace / dark tokens"
- `src/components/ui.tsx` — Button / Tag (the 8 Figma components), Card, Avatar, headings…
- `src/components/Nav.tsx` — main navigation and the competition navigation
- `src/pages/` — screens (state variants such as `contestSaved` or `shareOn` are one page driven by flags)
- `src/store.tsx` — hash routing, EN/VI language and prototype flags
  (`imported`, `saved`, `reminder`, `invited`, `joined`, `shared`), persisted in localStorage
- `src/i18n/vi.ts` — Vietnamese strings extracted from the VI frames of the Figma file

Click the **VY** avatar to reset the demo state. All data is fictional demo data.
