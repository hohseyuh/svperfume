# SV PERFUME — Next.js

Luxury perfume showcase site by Sabuhi Valiev, built with Next.js 14 (App Router).

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Add logo images** (if you have them) into the `public` folder:
   - `SV PERFUME full light.png` — nav logo
   - `SV PERFUME mark light.png` — hero mark

   If these are missing, the site still runs; replace the `Image` components with `img` or add the files to `public/`.

3. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — run production server
- `npm run lint` — run ESLint

## Structure

- `app/` — App Router: `layout.tsx`, `page.tsx`, `globals.css`
- `components/` — Nav, Hero, Gallery, Contact, Footer
- `public/` — static assets (logos, etc.)
