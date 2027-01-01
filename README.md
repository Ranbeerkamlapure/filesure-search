# FileSure Company Search

[Open the live demo](https://filesure-search-nu.vercel.app/) · No sign-in required

Find a company by its current name, a former name, or its 21-character Corporate Identification Number (CIN). The directory contains **600 fictional companies**, including **90 with former names**, from the FileSure take-home dataset.

Five companies in the sample share the name *Manthan Logistics Private Limited*. Two of them are active in Telangana. Search keeps both records visible so you can compare incorporation dates, paid-up capital and CINs before copying the correct identifier.

## Try these searches

| Search | Expected result |
| --- | --- |
| `Manthan Logistics (P) Ltd` | Five private companies. Filter by **Telangana** and **Active** to narrow the list to two. |
| `Everline Foods` | Quillon Agro India Private Limited, with **Matched former name** next to Everline Foods Pvt Ltd. |
| `Manthan Logist cs` | Seven close matches, despite the misplaced space and missing letter. |
| `Aaro` | 19 current or former Aarohan matches. Companies matching only Agro stay out of the list. |
| `U16488TG1997PTC100685` | One exact match for the Telangana company incorporated on 23 October 1997. |

Use either filter independently, combine them, or browse without entering a query. **Clear filters** keeps the search text. **Esc** in the search box clears the text and keeps the filters. **Search tips** explains the four company statuses.

## Run locally

Tested with Node.js 22.14 and npm 10.9. From the repository root, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The app needs no API keys, database or environment variables.

| Command | Purpose |
| --- | --- |
| `npm test` | Run the Vitest suite against the supplied CSV and focused test fixtures. |
| `npm run build` | Type-check the project and generate the static site in `dist/`. |
| `npm run preview` | Serve the latest production build locally. Run the build first. |

## How matching works

1. **Load and validate the data.** [companies.ts](src/companies.ts) parses the CSV with Papa Parse, checks required fields and rejects duplicate CINs. The app loads the directory once and searches it in the browser.
2. **Separate identifiers from names.** [search.ts](src/search.ts) checks CIN-like input before removing punctuation. CIN lookup ignores case and outer whitespace, then requires an exact match. A single changed digit can identify a different company.
3. **Rank name matches.** Original spellings come first, followed by normalised names, partial matches and spelling suggestions. Within each tier, current names take priority over former names when scores tie. Each CIN appears once.
4. **Handle variations.** The search recognises endings such as `P.V.T. Ltd`, `Pvt. L.T.D.` and `(P) Ltd`. It keeps `Limited` distinct from `Private Limited`. A fragment like `telim` cannot match solely across the words in *Private Limited*.
5. **Recover typos.** [fuzzy.ts](src/fuzzy.ts) uses restricted Damerau–Levenshtein distance. Insertions, deletions, substitutions and adjacent swaps count toward a shared limit of two edits. Short words allow one edit. A fallback uses the registered word boundaries when the query contains misplaced spaces.
6. **Filter and paginate.** [filters.ts](src/filters.ts) applies state and status to the ranked results. The interface distinguishes an empty search result from matches hidden by filters.

For queries of five characters or fewer, a direct match suppresses spelling suggestions. This keeps short prefixes predictable while allowing a typo such as `Argo` to find *Agro* when no direct match exists.

## Architecture and trade-offs

React and TypeScript render the results as a table or cards. Radix UI provides the dropdown controls. Vite bundles the application and copies [the sample CSV](public/companies.csv) into the static build.

At 600 records, scanning cached name variants in the browser keeps the implementation small and avoids a network request on every keystroke. Every visitor can download the full dataset. A much larger or access-controlled directory would call for a server-side search index and paginated responses.

## Deploy on Vercel

Import the repository with the **Vite** framework preset. Use the repository root, `npm run build` as the build command and `dist` as the output directory. After deployment, open the public URL in a signed-out browser and try the former-name and CIN examples above.
