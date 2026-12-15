# Pathways Canada — newcomer guide

A responsive, bilingual newcomer guide for people across Canada, designed with Sudanese communities in mind and open to newcomers from every background. The new editorial design uses midnight blue, lake blue, maple red, and warm paper tones, with the supplied Canadian lake photo as the hero image.

## Open it

Open `index.html` in a browser. The language and theme controls, mobile menu, province selectors, nationality community finder, searchable resource directory, course tracker, and first-month checklist work in the page. The Community section provides direct links to named Facebook pages and groups for Sudanese, Arab, and African communities, plus the Canadian Arab Institute, Sudanese associations, and African newcomer organizations. It also links to official job-training directories. Social group owners control membership and content; visitors should verify advice and protect personal information.

## Publish with GitHub Pages

1. Upload all files in this repository, including `index.html`, `redesign.css`, `app.js`, `canadian-lake.png`, `manifest.webmanifest`, `icon.svg`, `icon-192.png`, `icon-512.png`, `sw.js`, `robots.txt`, and `sitemap.xml`.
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
- The page includes reduced-motion support, keyboard-accessible controls, responsive mobile navigation, SEO metadata, structured website data, a sitemap, and a robots file. Its styles use local system fonts and local imagery; they do not fetch web fonts or photo assets from a third party.
- The site includes a sitemap and robots file for search engine discovery.
- The location selector helps form a Google query for official federal settlement-service pages. Local resource coverage still needs verified province, territory, and city sources.
- English and Arabic interface text is included. Arabic copy should be reviewed by Sudanese Arabic speakers and professional translators before public launch.
- Tax and immigration content links to official resources and does not determine individual eligibility or give case-specific advice.
- Content and external links need regular review before public use.
