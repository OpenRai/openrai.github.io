# OpenRai website

Run `npm ci` and `npm run dev` for the Eleventy preview. Run `npm run build` after editing. The build writes the static site to `_site/` and refreshes the repository-root HTML pages for local browsing. GitHub Actions publishes only the CI-built `_site/` artifact to `https://openrai.github.io/` on pushes to main. Select GitHub Actions as the Pages source and leave the custom domain empty. Cloudflare handles the separate `openrai.org` redirect to the GitHub organization.

Edit pages in `site/`, shared templates in `site/_includes/`, and project, service and proposal records in `site/_data/`. The homepage and project directory read the same project records. The visual system lives in `portfolio.css`.

Add a Markdown file under `site/journal/` to publish a note. Copy an existing post’s front matter, set its display date and give it a higher numeric order to put it first. The filename defines its permanent URL. The archive and homepage pick up the entry automatically.

Journal order is editorial: higher `order` values appear first, independently of the post date and URL. Retain the filename when revising a published entry. For a quiet area, review the period since its last substantive update after roughly a quarter and combine related changes into one sourced note when they warrant coverage. Projects follow array order in `projects.json`; set `featured` to include a project on the homepage.
