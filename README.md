# Meru 2027

Website for the fifth Meru Annual Combinatorics Conference, 27–29 May 2027, Department of Mathematics, Cochin University of Science and Technology (CUSAT).

## Publish with GitHub Pages

The website is a static HTML/CSS/JavaScript site. No package manager, build command, API key, or hosting service is required beyond GitHub Pages.

1. Extract the ZIP. Upload `index.html`, `styles.css`, `site.js`, the entire `assets/` folder, `.nojekyll` (optional but recommended), and this `README.md` directly to the **root** of [meruconference/meru](https://github.com/meruconference/meru) on the `main` branch. Preserve the existing `LICENSE`. Do not upload the ZIP itself or put the website inside another subfolder.
2. Commit the files (e.g. `Launch Meru 2027 website`).
3. Open the repository's **Settings → Pages**. Under Build and deployment, choose **Deploy from a branch**, then **main** and **/(root)**, and save. Repository admin/maintainer permissions are required.
4. Once Pages deployment succeeds, the expected default public address is <https://meruconference.github.io/meru/>. Check the URL shown in Settings → Pages; a custom domain or organization settings can affect the address.

Reference: [GitHub Pages publishing-source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

If your system hides dotfiles, `.nojekyll` can be created as an empty file in the GitHub repository using Add file → Create new file. It bypasses Jekyll processing; it is not essential to this simple site.

## Preview and edit locally

Double-click `index.html` to preview it in your browser. Alternatively, in the extracted directory run `python3 -m http.server 8000`, then open `http://localhost:8000/`. All layout and illustrations are local; the only external links are intentional navigation to official or archive sites and the map search.

| File | Purpose |
| --- | --- |
| `index.html` | All public conference content and links, page sections, metadata |
| `styles.css` | Palette, typography, layout, responsive design; edit the variables at the top |
| `site.js` | Small optional responsive navigation script |
| `assets/meru-icon.svg` | Original Meru logo/favicon |
| `assets/meru-prastara.svg` | Original binomial-triangle hero illustration |
| `assets/kochi-lines.svg` | Original abstract Kerala-inspired illustration (not a geographic map) |
| `assets/meru-2027.ics` | All-day calendar event, May 27–29 inclusive |
| `.nojekyll` | Serve the static files without Jekyll |

## Before publishing or when details are confirmed

The announcement uses the supplied conference name, dates, venue and two speaker names. No current affiliations, portraits, lecture topics, programme times, fees, funding commitments, registration links, organising committee members or conference email addresses were assumed. Replace the forthcoming text in `index.html` as information becomes official:

- `#speakers`: add approved speaker photos and confirmed affiliations and lecture titles/abstracts. The current artwork is intentionally abstract, with initials, not a portrait.
- `#programme`: replace the three date cards with the confirmed session timetable or add a schedule PDF link.
- `#registration`: insert the official registration and abstract submission URLs, deadlines, fees and funding/accommodation policies; update the announcement strip at the top. Avoid including private data in the repository.
- `#venue`: add room/building, travel directions, and accommodation arrangements when confirmed.
- `#organisation`: add scientific advisory and local organising committee names, and the official conference email address.
- `#archive`: previous conference links can be updated if the institutions move their pages.
- If the conference dates change, edit all visible dates, page metadata, and the `.ics` calendar file (its end date is exclusive). If the final public URL differs, update the `URL:` entry in the calendar file.

## Source notes

Historical information and archive links are based on the previous editions' official conference websites:

- 2023: <https://www.imsc.res.in/~amri/meru/index2.html>
- 2024: <https://www.imsc.res.in/~amri/meru/index.html>
- 2025: <https://www.bits-pilani.ac.in/goa/meru2025>
- 2026: <https://events.iitbhilai.ac.in/meru2026/>
- CUSAT Department of Mathematics: <https://maths.cusat.ac.in/> and <https://www.cusat.ac.in/maths.php>

The conference-specific text and SVG illustrations were prepared for this site. No externally hosted fonts, photographs, analytics, trackers or third-party JS libraries are included. The site does not collect registration information. Preserve the existing repository licence and ensure you have permission to publish any subsequently added photos or institutional logos.
