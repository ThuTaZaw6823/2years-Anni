# To My ပေါက်စလေး — 730 Days of Us

> **Two Years of Us. A Lifetime to Go.**

A private, cinematic second-anniversary digital love letter and interactive memory album created exclusively for **ပေါက်စလေး** (December 10, 2024 — December 10, 2026).

---

## Quick Start (Local Development)

Requires **Node.js 20+** and **npm**.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (for example `http://localhost:5173`).

### Production Build & Type Check

```bash
npm run typecheck
npm run build
npm run preview
```

The production output is generated in `dist/`.

---

## Project Structure

```text
public/
  images/
    originals/     # Unmodified original photographs
    optimized/     # Web-optimized copies
    hero/          # Main hero photograph (hero-couple.jpg)
    memories/      # Photographs used in filmstrip, polaroids, storytelling & gallery
    surprise/      # Secret gift photograph (secret-embrace.jpg)
  music/
    our-song.mp3   # Add your personal song here (optional; missing audio is handled gracefully)
  videos/          # Optional timeline videos
  fonts/           # Optional self-hosted font files
src/
  config/
    anniversary.ts # Nickname, dates, timezone, music, hero/closing copy & featured photos
    memories.ts    # All gallery photos, captions, optional dates, focal points & placement flags
    timeline.ts    # Five relationship timeline chapters
    reasons.ts     # Six interactive "Why I Love You" cards
    loveLetter.ts  # Full editable love letter greeting, paragraphs & sign-off
  components/      # Shared UI (FloatingPetals, MusicPlayer, Navigation, PhotoFilmstrip, PhotoLightbox, SafeImage)
  sections/        # All 11 story chapters
  hooks/           # Background music controller, live timer, reduced-motion hook
  styles/index.css # Palette tokens, typography classes & paper/grain textures
```

---

## How to Customize Content

Every personal text, date, photo, and audio setting lives inside `src/config/`:

### 1. Nickname, Dates, Timezone & Featured Photos
Edit `src/config/anniversary.ts`:
- `nickname`: Set to `'ပေါက်စလေး'` (Myanmar Unicode).
- `startDateIso`: Defaults to `'2024-12-10T00:00:00+07:00'` (`Asia/Bangkok`). Update the exact time if known.
- `photos`: Swap `hero`, `letterAccent`, `surprise`, `finale`, or `closing`, and tune `objectPosition` (e.g. `'50% 28%'`) so faces stay centered.
- `nicknameStory.earlyStoryPhoto`: Optionally add an early relationship photo object here.

### 2. Photographs, Captions & Optional Dates
Edit `src/config/memories.ts`:
- Add or reorder entries in `MEMORIES`.
- Add `date: 'Month Year'` to any photo if you want a date shown in the lightbox.
- Toggle `inFilmstrip`, `inPolaroids`, `inStorytelling`, and `inGallery` per photo.
- Adjust `objectPosition` if you swap images so portraits are never cropped awkwardly.

### 3. Timeline Chapters (with Optional Photos or Videos)
Edit `src/config/timeline.ts`:
- Update `title`, `date`, `description`, `image`, `secondaryImage`, or `video` (e.g. `'./videos/clip.mp4'`).

### 4. Reasons & Love Letter
- Edit `LOVE_REASONS` in `src/config/reasons.ts`.
- Edit `LOVE_LETTER_CONFIG` in `src/config/loveLetter.ts`.

### 5. Background Music
1. Place your chosen MP3 file at:
   ```text
   public/music/our-song.mp3
   ```
2. Optionally adjust `music.title`, `music.defaultVolume`, or `music.letterDuckVolume` inside `src/config/anniversary.ts`.

---

## Privacy Notice (Important)

This site includes `<meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />` in `index.html` and zero analytics, trackers, or cookies.

**However, `noindex` is not true privacy protection.** Search-engine directives only ask search crawlers not to list the URL. Anyone who receives or discovers the public URL of a static site can still view its pages and download the photographs in `public/images/`.

If you want genuine access control before sharing it:
- **Vercel:** Enable **Deployment Protection / Password Protection** (or Vercel Authentication) in Project Settings.
- **Netlify:** Enable **Site Protection → Password Protection** in Site Configuration.
- **Cloudflare Pages:** Put the domain behind **Cloudflare Zero Trust / Access** (email OTP or access rule).

---

## Deployment Guides (Manual)

> This project uses relative asset paths (`base: './'` in `vite.config.ts`) so it works seamlessly on root domains and subpaths alike.

### Option A: Vercel
1. Push this repository to a private GitHub repository (or install the Vercel CLI).
2. Import the project in Vercel:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Deploy and optionally enable Password Protection under Project Settings.

### Option B: Netlify
1. Run `npm run build` locally (or connect your private repository in Netlify).
2. Configure:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. You can also drag and drop the generated `dist/` folder directly into Netlify Drop.

### Option C: GitHub Pages
1. Run `npm run build`.
2. Deploy the `dist/` folder to your `gh-pages` branch (or configure GitHub Actions using `actions/upload-pages-artifact` pointing to `./dist` and `actions/deploy-pages`).
3. Note: Standard GitHub Pages repositories publish publicly unless using GitHub Enterprise Cloud private Pages. Prefer Netlify/Vercel with password protection if you want access control.
