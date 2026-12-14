# Tracking Plus website

The editable source for trackingplus.net. The complete current site is in `site/`, including service pages, logos, analytics, and Netlify forms. No framework, package installation, or build step is required.

## Make an update

1. Open `site/index.html` in GitHub to edit the homepage, or choose a service page in `site/`.
2. Select the pencil (Edit), change the text, and commit your change.
3. Once this repository is linked to the existing Netlify project, commits to `main` automatically deploy to trackingplus.net.

For larger changes, use a branch and pull request so Netlify can create a Deploy Preview before merging.

### Where to edit

| Change | File |
| --- | --- |
| Homepage, services, coverage, quote form | `site/index.html` |
| Colors, spacing, responsive layout | `site/styles.css` |
| Mobile menu and phone analytics | `site/site.js` |
| Service or platform page | Matching `.html` file in `site/` |
| Images and platform logos | `site/truckfleet.jpg` and `site/logos/` |
| Search engine URLs | `site/sitemap.xml` |

## Connect the EXISTING Netlify project

Keep the Netlify project that currently serves trackingplus.net; no DNS change is needed.

1. In that project's **Project configuration → Developer settings → Continuous deployment → Repository**, choose **Link repository** (or Manage repository → Link to a different repository).
2. Choose GitHub and `trackingplus/tracking-plus-site`.
3. Production branch: `main`. Base directory: empty. Build command: empty. Publish directory: `site`.
4. Deploy. The included `netlify.toml` records these settings.
5. Under **Forms**, confirm form detection is enabled and the `quote` form is detected. Confirm the existing notification recipients. Submit one clearly labeled quote test and verify it appears in Netlify before relying on lead delivery.

The previous prototype in `tracking-plus-version3-github/` is retained for history and is not published. The live site source was recovered from the public website on December 14, 2026; private Netlify settings and submission history are not included.

## Preview locally

Run `python3 -m http.server 8080 --directory site` and open http://localhost:8080. Forms require Netlify hosting; local preview does not deliver submissions.

Check JavaScript with `node --check site/site.js`. All site content and links remain usable without JavaScript.

## Release checklist

- Check desktop and mobile navigation, service links, and phone links.
- Check quote submissions in Netlify, including notification delivery.
- Confirm trackingplus.net shows the intended deployment and HTTPS works.
- If needed, restore the previous published deployment from Netlify's Deploys page.

## Hiring status

Installer hiring is paused. Do not restore a hiring page, contractor application, or recruitment links unless the owner requests it. Old hiring and contractor confirmation URLs temporarily redirect to the homepage.
