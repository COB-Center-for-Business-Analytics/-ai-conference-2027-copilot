# CSUS Interdisciplinary AI Conference 2027

A dependency-free, single-page conference website for the Center for Business Analytics. The proposed date is April 9, 2027; unconfirmed information is explicitly marked as forthcoming.

## Structure and maintenance

- `index.html` contains the conference content and section links. Update it as speakers, the program, registration, venue details, committee members, sponsors, and contact information are confirmed. Keep the date labeled proposed until confirmed.
- `styles.css` contains the colors, layout, and responsive styles.
- `script.js` provides the mobile navigation menu. The navigation remains available without JavaScript.

## Conference contact information

The official Center for Business Analytics URL is `https://www.csus.edu/college/business-administration/centers-programs/business-analytics.html`, and the conference email is `cbaanalytics@csus.edu`.

Keep these values consistent in `index.html` wherever they appear: the About the Conference section, Sponsors & Partners, Contact, and the footer. For the email, use a `mailto:cbaanalytics@csus.edu` link with the visible address as `cbaanalytics@csus.edu`. Use clear link text and preserve the existing focus and mobile styles when updating the links.

Use descriptive link text, keep the heading hierarchy and visible keyboard focus, and verify color contrast when making changes. All artwork is CSS-generated; no university logos or external images are used.

## Preview and deployment

Open `index.html` in a browser, or run `python3 -m http.server 8000` from the repository root and visit `http://localhost:8000/`. Check the page at desktop and mobile widths, test navigation with a keyboard and without JavaScript, and verify updated content.

For GitHub Pages, push the site files to the publishing branch, then in repository **Settings → Pages**, select **Deploy from a branch**, the desired branch, and `/ (root)`. Save and use the published Pages URL. Internal assets and navigation use relative paths, so the site also works under a repository subpath.
