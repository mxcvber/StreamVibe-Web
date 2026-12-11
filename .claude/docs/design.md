# Design

## The Figma file

- "StreamVibe - Produce UI":
  https://www.figma.com/design/2r18HpPPFNUyIAnr3M27QQ/StreamVibe---Produce-UI (file key
  `2r18HpPPFNUyIAnr3M27QQ`).
- 🌈 Guide page: the palette, as colour styles. The file has no variables or text styles, so
  sizes and spacing were measured on the artboards.
- ⭐ Design page: one frame per page and artboard, named `<Page> - Desktop`, `- Laptop` and
  `- Mobile` (1920, 1440 and 390 wide).
- Icons page: the exported icons, plus the heroicons-outline sets (24px) the outline icons
  come from.

The coding conventions for translating it (breakpoints, tokens, the minus-1px border rule,
aspect ratios) are in `.claude/rules/styling.md`.

## Frames

Node ids on the ⭐ Design page, read 2026-10-27. Pass them to the Figma MCP as written; in a
URL they become `node-id=34-919`.

| Figma page | Desktop 1920 | Laptop 1440 | Mobile 390 | Route |
| --- | --- | --- | --- | --- |
| Home Page | `34:919` | `288:4471` | `288:4912` | `/` |
| Movies & Shows Page | `97:2` | `305:2` | `305:1606` | `/movies` (the movie parts) |
| Movies Page Open | `106:1301` | `312:2552` | `312:3580` | `/movies/[id]` (reviews not built yet) |
| Shows Page Open | `226:2795` | `312:4166` | `312:4573` | out of scope |
| Support Page | `107:323` | `312:5165` | `315:5680` | `/support` |
| Subscription Page | `109:844` | `315:6146` | `315:6595` | `/subscriptions` |

`/movies/all` and the genre and top-ten pages have no artboards: they reuse the Movies page's
catalog box, but not its hero (decided 2026-12-01).

## Deliberate deviations

These differences from the artboards were chosen on purpose. Don't "fix" them back without
asking.

**Scope**
- Movies only (decided 2026-10-27): the Shows pages and the mobile Movies/Shows tab bar are out
  of scope, since the backend has no TV data. The nav item reads "Movies" rather than Figma's
  "Movies & Shows", and the footer has no "Shows" column. On phones, `CatalogBox`'s linked
  label pill leads to "All Movies" instead of the tab bar.

**Layout**
- Tablets (768–1023) have no artboard. They keep the mobile layout with 2-column grids, 40px
  gutters, side-by-side heading rows and a 3-column footer.
- The Movies hero shows its two-line description from `sm` (640). The mobile artboard drops it.
- The phone menu is a right-side `Sheet` drawer, because Figma has no open state. Its hamburger
  is lucide's `Menu` until Figma node 291:4952 is exported.
- The Movies hero, the movie page and the plan comparison heading take their copy width from
  the artboard's text box as a max-width rather than Figma's side padding, so the copy degrades
  between 1024 and 1440.
- `ContactSection` splits its columns 429fr : 800fr (533 : 976 on desktop) rather than fixing
  the left one at 429px, which would leave the form about 385px wide at 1024.
- `ContactPosterBox` isn't the artboards' box. Below `lg` it is a centred 5:6 frame, 344px tall
  (600px from `sm`), and from `lg` it grows to fill the column beside the form. It centres a
  4×4 mosaic of posters 01–16 at a fixed size per step, `sm:` and `xl:` included. The
  artboards' box spans the column and shows the hero mosaic's first four columns at 97×122px
  tiles (135×168 on desktop).
- `PlanCard` keeps 16px padding below 375px. Figma's 24px would overflow the buttons on 360px
  phones.
- The plan cards stay in one column, up to 550px wide, below 1300px, and sit three across from
  1300px.
- FAQ rows on phones have 24px above and below (decided 2026-12-03). The mobile artboard adds
  a 20px gutter beside each divider, 44px in all.
- Must-watch shows 3 cards per page up to 1279px and 4 from 1280. The laptop artboard's 4
  leave the chips no room below about 1300px. Plain genre cards, Trending and New Releases show
  4 from `lg` and 5 from `xl`; Top Genres shows 3 from `lg` and 4 from `xl`.
- The home hero's poster mosaic is 2×4 below `lg` and 3×6 below `2xl` (decided 2026-10-31),
  not the artboards' 4×9, so smaller screens download only the posters they show. Below `lg`
  its box is at least 672px wide, so phones crop the outer columns.
- The movie page puts its info sidebar beside the content only from `xl` (1280), not `lg`. At
  1024 a 416px sidebar would leave eight 35px cast photos. Below 1280 the sections stack in the
  mobile artboard's order (description, info, cast and crew) at the laptop sizes.
- The movie page's ratings grid stays 336px wide (the laptop sidebar's content) below `2xl`, so
  the rating cards keep their designed size where the info box spans the page.
- `FreeTrialBanner` is 500px tall at every width, with 80px of vertical padding, and its poster
  mosaic is one centred box, 1596px wide (`min-w-desktop`) and as tall as the banner. The
  artboards pad the banner 50, 80 and 100px vertically (mobile, laptop, desktop) instead, and
  give the mosaic its own box on each: 1395×693, 1281×355 and 1646×395, the desktop one 25px
  right of centre.

**Content and labels**
- Release dates use the short month ("30 Sept 2026"), because long months don't fit the cards.
  On narrow cards the "Released at" lead-in is screen-reader-only.
- Trending and must-watch chips compact on narrow cards: they drop their icons, and Trending's
  runtime shortens to "1h 39m".
- Ratings round to half stars, because Figma draws only full, half and empty stars.
- The movie page keeps only Play Now and the bookmark (no add, like or sound buttons), and the
  Movies hero only Play Now and the watchlist button (no like or sound). Both stay on one row
  on phones, where the mobile artboards put a full-width Play Now over a row of three icon
  buttons.
- The footer's Movies column ends with "Must - Watch" (`/movies#must-watch`), the page's
  must-watch row, where Figma has "Popular".
- Movie page fields the database doesn't hold map onto real columns: IMDb rating → TMDB
  rating, spoken languages → country of origin ("Available Languages" reads "Country of
  Origin", with country names), and "From India" is dropped. Check each new field against
  `../api/prisma/schema.prisma`, and ask before extending the schema.
- The movie page's info box shows the full release date ("30 April 2008"), not the year. It
  adds Runtime, Budget, Revenue (compact USD, "$140M") and Homepage (the hostname), with
  heroicons-outline icons from the Icons page. Figma's Director and Music blocks are dropped:
  the Crew carousel shows those people.
- The plan comparison copy has the design's typos fixed ("Free Trail", "Two device",
  "a widest"). It says "movies" for "movies and shows", and keeps one Family Sharing text on
  phones.
- The device cards repeat one description six times, as the design does.

**Undesigned additions**
- The Movies hero autoplays every 7s. It pauses on hover, keyboard focus, drag and hidden tabs,
  and is off for reduced motion.
- The top-10 rank badge on catalog cards copies `TopGenresCard`'s "Top 10 In" badge.
- The movie page's Crew carousel copies the Cast box. Under each photo both show a caption, the
  character or the jobs, and the person's name shows in a tooltip (shadcn's, unstyled by
  Figma) on mouse hover or keyboard focus, never on touch. A photo links to `/people/<id>`, and
  a person without one gets a grey user icon.
- Error, empty, loading and success states stay quiet: grey inline messages, red borders with
  a short message on fields, skeletons sized like the content. The exception is the contact
  form's send outcome: a Sonner toast at the top centre, in Sonner's dark rich colours. A
  checked checkbox uses the brand red, and the terms checkbox starts checked, though the
  artboards draw it unchecked.
- The FAQ is two independent columns, so opening an item only reflows its own column.
- The country picker offers 10 curated countries, not all ~240: each flag is bundled per
  import, and a full list would need a searchable combobox. It defaults to Canada, though the
  artboards show India's flag, and India isn't offered.
- Small controls get invisible, enlarged hit areas.

**Approximations**
- The device cards' red glow imitates the rendered design, because Figma's exported gradient
  was garbled.
- The `surface` button's Black/15 hairline also covers the Movies hero's arrows, which Figma
  draws with Black/12. Over an image the difference is invisible.
- The nav pill's 8px padding is drawn as a 4px border plus 4px of padding.
