# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## NUSS Website (artifacts/web)

React + Vite website for **NUSS Removals** — Sydney's removalist since 1892.

### Design
- **Style**: Arup.com-inspired — clean editorial layout, Spectral serif font for headings, system-UI for body
- **Brand color**: NUSS red `#E2001A` (hsl 353 100% 44%)
- **Theme**: Light, fresh, human, professional — white-first palette with gray-50 alternating sections
- **Layout**: Full-screen video hero landing → main site with services-first approach
- **Tone**: Professional, service-focused (inspired by santaferelo.com), not overly family-focused

### Key Pages & Sections
- **Landing overlay**: Light bg with softened video (60% opacity) + white card with "Relocation, made seamless." tagline + red "Enter NUSS" CTA
- **Hero**: Video background with lighter gradient overlay + white input quote form
- **Our Services**: 6 real NUSS services on white bg with clean image/text cards
- **Why NUSS**: 3 accreditation cards on gray-50 bg — white cards with primary-tinted icon backgrounds
- **More Expertise**: 4 white cards with image + text below (no dark overlays)
- **Stats/History section**: Gray-50 bg with white stat cards and red numbers

### Navigation
- **Header**: Fixed 3-tier — red promo banner (sessionStorage dismiss) + always-white main nav (h-14, 9 items with hover dropdowns, phone icon, Contact pill, red Get a Quote pill) + light gray-50 utility bar (h-8: Blog, Online Payments, Guides, Media, Contact). Mobile: white accordion dropdowns. Total header height ~88px (56+32). Layout padding `pt-[88px]`, hero sections use `-mt-[88px]`.
- **Mega Dropdowns** (matching nuss.com.au): Local, Interstate, and International use `megaDropdown` property on NavItem with DropdownGroup[] structure. Full-width panels appear on hover below header. `megaPrefix` controls text prefix ("Sydney to " for Interstate/International, none for Local).
  - **Local**: 4 columns (LOWER NORTH SHORE, UPPER NORTH SHORE, EASTERN SUBURBS, NORTHERN BEACHES) with suburb names. "View All Sydney Suburbs →" link at top. ~80 suburbs listed.
  - **Interstate**: 6 state columns (VIC, QLD, SA, WA, TAS, NT) with "Sydney to [City]" format. "View All 35+ Interstate Routes →" link at top. 35+ destinations.
  - **International**: 4 columns (ASIA PACIFIC, EUROPE, NORTH AMERICA & CARIBBEAN, MIDDLE EAST) with flag emoji beside every country. "View All 160+ International Destinations →" link at top. COUNTRY_FLAGS dictionary (100+ entries). Mobile: collapsible region groups.
- **Footer**: White bg with red top border. Real contact info (02 9425 4600, hello@nuss.com.au, Lane Cove address), service links, company links, accreditation badges

### Imagery
- All images are local in `artifacts/web/public/images/` — zero external image dependencies
- **Lifestyle images** (expat.com.au / Santa Fe style): couple-new-home-keys.png (landing hero), family-beach-golden-hour.png (Why NUSS), airport-departure-sunset.png (International), sydney-laneway-lifestyle.png (Contact), sydney-coastline-aerial.png (Local/Sustainability), premium-home-interior.png (About hero)
- **Professional removalist images** (Smart Move style): movers-loading-truck.png (main hero/Services), mover-trolley-action.png (Local service card), removals-truck-highway.png (Interstate index hero), careful-wrapping-closeup.png (Packing), woman-unpacking-kitchen.png (FAQ/Insurance), removalist-team-portrait.png (About/Corporate)
- **State/territory images** (Tourism Australia): 8 images in `artifacts/web/public/images/states/` — nsw.jpg (Camel Rock, Bermagui), vic.jpg (St Kilda Pier), qld.jpg (Hill Inlet, Whitsundays), sa.jpg (Lane Vineyard, Hahndorf), tas.jpg (Bay of Fires), nt.jpg (Nawurlandja lookout), wa.jpg (Salmon Bay, Rottnest Island), act.jpg (Mount Majura Vineyard). Used on interstate destination cards and detail page heroes via `getStateImage()` in `interstate.ts`.
- **Suburb hero images**: Unsplash URLs per suburb and per region. `getHeroImage()` uses `SUBURB_IMAGES[name] || REGION_IMAGES[region]` — no local suburb photos (old `SUBURB_PHOTO_SLUGS` system removed)
- Style: Warm, golden-hour, Australian lifestyle + professional movers in action + authentic local suburb photography

### Content Source
- Authentic content integrated from real NUSS website PDFs (3 comprehensive documents)
- **Stats**: 132 years in business, 100,000+ moves completed, 660+ suburbs, 180+ countries, 4.9★ Google rating (1,000+ reviews)
- **Performance metrics**: 98% on-time delivery, 99% damage-free, 97% client satisfaction, 100% international compliance
- **Accreditations**: AFRA (founding member), FIDI FAIMPLUS (zero non-conformities), IAM, OMNI, EURA, AIMA
- **Testimonials**: Real reviews from Gavin Marchio (Mosman→North Sydney) and David Burke (Sydney→Melbourne)
- **History timeline**: 1892 founding → 1920s–40s motorised fleet → 1960s–80s AFRA founding → 1990s–2000s FIDI certification → Today (100K milestone)
- **Additional services**: Car & Vehicle Transport, Pet Relocation (AQIS-compliant), End-of-Lease Cleaning (bond-back guaranteed)
- **Moving process**: 4 steps (Tell Us → Fixed-Price Quote → Plan Every Detail → Stress-Free Move Day)
- **What's included**: Trained crew, furniture protection, dedicated coordinator, loading/unloading, digital inventory, AFRA & FIDI certified
- **Contact**: (02) 9425 4600, hello@nuss.com.au, 708b Mowbray Road West, Lane Cove NSW 2066
- Professional tone inspired by santaferelo.com

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   ├── web/                # NUSS React + Vite website
│   └── mockup-sandbox/     # Component preview server for canvas
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts
├── pnpm-workspace.yaml     # pnpm workspace
├── tsconfig.base.json      # Shared TS options
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

- **Always typecheck from the root** — run `pnpm run typecheck`
- **`emitDeclarationOnly`** — only emit `.d.ts` files during typecheck
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly`

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/`.

### `artifacts/web` (`@workspace/web`)

NUSS Removals website. React + Vite + Tailwind CSS + Framer Motion.
- Key files: `src/pages/home.tsx`, `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`
- **Shared components**: `src/components/shared/PageHero.tsx` — reusable full-width hero image section with gradient overlay, red accent bar, animated title/subtitle, optional badge
- **Data files**: `src/data/suburbs.ts` (713 unique suburbs, 14 regions, enriched with postcodes, council, landmarks, property types, moving tips, hero images — all 713 suburbs have unique Unsplash hero images sourced from Unsplash Lite dataset), `src/data/interstate.ts` (28 destinations), `src/data/international.ts` (180+ countries, 10 regions), `src/data/services.ts` (12 services incl. piano-moving, premium-removals)
- **Dynamic pages**: `service-detail.tsx`, `suburb-profile.tsx` (in-depth profiles with hero image, suburb snapshot sidebar, landmarks, property types, moving tips, services, nearby suburbs, CTA), `interstate-detail.tsx`, `international-detail.tsx`
- **Index pages**: `local-index.tsx`, `interstate-index.tsx`, `international-index.tsx`
- **Routes**: `/local`, `/removalists/:suburb`, `/interstate`, `/interstate/:destination`, `/international`, `/international/:country`, `/services/:slug`, plus explicit service slugs (`/storage`, `/corporate-relocations`, `/fine-art`, `/piano-moving`, `/premium-removals`, etc.)
- **Hero images**: Every page uses full-width hero images (50vh, gradient overlay, white text) via PageHero component or inline hero sections. All images sourced from the real NUSS website (nuss.com.au/images/hero/ and nuss.com.au/images/content/) — zero stock Unsplash photos remain.

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL.

### `lib/api-spec` (`@workspace/api-spec`)

OpenAPI 3.1 spec and Orval config. Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client.

### `scripts` (`@workspace/scripts`)

Utility scripts package. Run via `pnpm --filter @workspace/scripts run <script>`.
