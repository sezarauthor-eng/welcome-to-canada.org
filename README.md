# Pathways Canada — newcomer guide

A responsive, bilingual website for a Canada-wide newcomer support guide, designed with Sudanese communities in mind and open to newcomers from every background. The visual theme uses indigo, blue, coral, and warm neutrals, with the supplied Canadian lake photo used as a set of varied section wallpapers.

## Open it

Open `index.html` in a browser. The language and theme controls, mobile menu, province selectors, nationality community finder, searchable resource directory, course tracker, and first-month checklist work in the page. The Community section begins with Sudanese, Arab, and African Canadian organizations and Facebook group/page searches, then lets visitors search for any nationality. It also links to official and established job-training directories. Social search results are not endorsed or moderated by this site; visitors should verify advice and protect personal information.

## Publish with GitHub Pages

1. Create a GitHub repository and upload all files in this folder, including `index.html`, `styles.css`, `studio.css`, `modern.css`, `app.js`, `canadian-lake.png`, `manifest.webmanifest`, `icon.svg`, `icon-192.png`, `icon-512.png`, `sw.js`, `robots.txt`, and `sitemap.xml`.
2. In the repository, open **Settings → Pages**.
3. Choose the `main` branch and the root folder as the publishing source, then save.
4. GitHub will show the website address when publishing completes.

GitHub Pages serves the static website. The web app manifest and service worker let supported browsers install the guide and cache its core pages for offline reading after an online visit. External government links still require internet access. Chrome-based browsers require the site to be opened over HTTPS and the manifest, icons, and service worker to be present before the install option appears.

## Prototype notes

- No user accounts, personal document uploads, or personal identifier fields are included.
- The Job Search Studio has five self-paced lessons; its course progress and the 30-day checklist are stored only in the visitor's browser and are not sent to a server.
- The Resource Finder filters eight official guides in the page without sending search terms to a server. Separate Google and Facebook community searches open the relevant third-party site and send the search terms there.
- The community directory links to Sudanese Canadian Communities Association, Sudanese Canadian Association of Ottawa, Canadian Arab Institute community resources, African Community Services of Peel, IRCC's newcomer services finder, Job Bank, and selected provincial training directories. The location-specific training search should be used alongside the official directories; availability and eligibility depend on location and individual circumstances.
- Light/dark theme choice and checklist progress are stored in the visitor's browser only.
- The page includes reduced-motion support, keyboard-accessible controls, responsive mobile navigation, SEO metadata, structured website data, a sitemap, and a robots file.
- The site includes a sitemap and robots file for search engine discovery.
- The location selector helps form a Google query for official federal settlement-service pages. Local resource coverage still needs verified province, territory, and city sources.
- English and Arabic interface text is included. Arabic copy should be reviewed by Sudanese Arabic speakers and professional translators before public launch.
- Tax and immigration content links to official resources and does not determine individual eligibility or give case-specific advice.
- Content and external links need regular review before public use.
