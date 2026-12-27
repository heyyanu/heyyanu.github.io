# Anudev VP cybersecurity portfolio | GitHub Pages

A static, responsive portfolio for GitHub Pages. The public site has no admin API, account credentials, databases or write permissions. All content changes are controlled by the repository's GitHub permissions.

## Edit and publish
Open `content.json` in this repository using GitHub's web editor. Entries have `kind` (project or writing), `title`, `summary`, `category`, `date`, `tags`, `url` (GitHub/Medium URL), `secondary` (optional supporting link), `body` (optional standalone article text), `cover` (optional relative image path), `id` (unique), `order` (lower numbers appear first), and `featured` (true for large project card). Add, change or remove entries and commit. To publish a cover image, upload it under `assets/`, for example `assets/cloud-soc.png`, and set the entry's cover field to that path. To host a new write-up, place its full plain-text content in `body` with paragraph breaks; leave `url` blank or include its original Medium link.

GitHub Pages rebuilds after commits to the configured publishing branch. Never enter account tokens in the website or repository. Do not add private drafts or sensitive information to a public repository.

## Deployment
Settings → Pages → Deploy from a branch → main → / (root), if these files are in the root of the Pages repository. If they are in `docs/` of a project repository, select main → /docs. If the plan does not support private Pages, publish only these static files in a separate public repository, preserving the private server source separately.

GitHub Pages serves static files; it cannot run the previous Worker-backed editor, D1 or R2. The GitHub web editor is the authenticated management workflow. The previous backend security report does not cover the hosting platform; the static page uses escaped rendering, restricted URLs and relative image paths without write API access.
