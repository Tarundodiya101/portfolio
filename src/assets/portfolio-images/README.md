# Portfolio images — Tarun Dodiya

Every image currently used by the live site, as normal image files (no `.asset.json` pointers).

## Profile photo

| File | Used in | Size |
| --- | --- | --- |
| `profile-tarun-dodiya.jpg` | `src/components/HeroSection.tsx` — the editor-style profile card | 770 x 1000 |

## Project thumbnails (in the order they appear on the page)

| File | Project |
| --- | --- |
| `project-01-hotfix-erp.webp` | Hotfix ERP |
| `project-02-fleet-tracker.webp` | Fleet Tracker GPS Command Center |
| `project-03-vastu-woods.webp` | Vastu Woods |
| `project-04-sourceseas.webp` | SourceSeas |
| `project-05-sourceseas-admin.webp` | SourceSeas Admin |
| `project-06-transaction-management.webp` | Transaction Management System |
| `project-07-global-cafe.webp` | Global Cafe Experience |
| `project-08-funkyz-timekeepers.webp` | Funkyz Timekeepers |
| `project-09-sparkle-delivery.webp` | Sparkle Delivery Dreams |
| `project-10-looma-wear.webp` | Looma Wear |
| `project-11-inspired-walls.webp` | Inspired Walls |
| `project-12-evebombay-web-feast.webp` | Evebombay Web Feast |
| `project-13-keya-fashion-spot.webp` | Keya Fashion Spot |
| `project-14-creative-tee-shop.webp` | Creative Tee Shop |

All thumbnails are 1200 x 750 (16:10).

## Using them in your own VS Code project

1. Copy the files into your project, for example `src/assets/images/`.
2. Import them directly — Vite resolves `.webp` and `.jpg` out of the box:

```tsx
import hotfixErp from '@/assets/images/project-01-hotfix-erp.webp';
import profilePhoto from '@/assets/images/profile-tarun-dodiya.jpg';

<img src={hotfixErp} alt="Hotfix ERP" />
<img src={profilePhoto} alt="Tarun Dodiya" />
```

3. If TypeScript complains about the image imports, add this file once:

```ts
// src/vite-env.d.ts
/// <reference types="vite/client" />
```
