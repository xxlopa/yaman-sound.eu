# YAMAN SOUND — GitHub Pages + Pages CMS

## Deploy

This folder contains the full website source, not a generated `_site` directory. Pull the latest changes in GitHub Desktop first. Keep the existing repository's `.git` directory and any GitHub workflows. Replace the website files in the repository root with this package, and review the Changes tab before committing. Push to the GitHub Pages publishing branch. The custom domain in `CNAME` is `yamansound.eu`.

## Content editing

Open https://app.pagescms.org/ and select the existing website repository. The root `.pages.yml` configures the following content:

| Content | Path |
| --- | --- |
| Events | `_events/` |
| Crew | `_crew/` |
| Releases | `_sound_posts/` |
| Videosets | `_media_posts/` |
| Rental | `_rental_items/` |
| Site settings | `_data/site.yml` |
| Legal | `privacy.md`, `terms.md` |
| Media | `assets/uploads/` |

Create or edit content and save in Pages CMS; GitHub Pages rebuilds after the commit. Event dates use `event_date`, not Jekyll's reserved `date` field. Existing redirect pages preserve links to the Obscura track premieres and the former label page. Do not delete these redirects.

For Sound/Release posts, supply the SoundCloud link and any available streaming links. Copy the free download link from the release description into the Free Download URL field; if absent, that button is hidden. Rental items can be published or unpublished, and optional photos can be added in the CMS.

## Newsletter and legal

The supplied website currently embeds a Kit subscription form in `_includes/newsletter-kit.html`, on `/newsletter.html`. This integration is preserved. The newsletter poster, headline and text can be edited in Site settings. Older Brevo-related CMS settings are retained for compatibility; the active form is Kit, not Brevo. Test a real signup after deployment if needed.

Before using the privacy page for Meta Lead Ads, complete the actual operator name, IČO (if applicable), legal address and contact email in Site settings. Legal pages are `/privacy.html` and `/terms.html`. Review their text for the actual operator and services. Never put API secrets in this public repository.

## SEO

Global metadata is in `_layouts/default.html`; homepage structured data is in `_includes/seo-home.html`. The CMS provides optional SEO title/description overrides for events, crew, releases and media. Sitemap: `https://yamansound.eu/sitemap.xml`. After deploying, submit the sitemap and request homepage indexing in Google Search Console. Ranking is not guaranteed.

## Local development

Use the existing Gemfile with Ruby/Bundler (`bundle install`, then `bundle exec jekyll serve`). The package does not contain Git history, OS metadata, generated output, or old deployment notes. Unreferenced images removed from this source are retained in a separate recovery archive; external references to those images are not verified.
