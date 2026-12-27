# Anudev VP | Cybersecurity Analyst

Public portfolio: https://heyyanu.github.io/.

## Edit and publish

1. Open https://heyyanu.github.io/admin/.
2. Sign in to the owner-only private editor using the authorized GitHub account (heyyanu). The public GitHub Pages route is only a sign-in gateway; it no longer serves the editor.
3. Create, edit, reorder, feature, or remove projects and write-ups in the private dashboard. Apply changes locally.
4. Copy the complete updated HTML or download `index.html`.
5. Open https://github.com/heyyanu/heyyanu.github.io/edit/main/index.html, sign in with your authorized GitHub account, replace the file with the generated HTML, review the diff, and commit to `main`.
6. GitHub Pages publishes the change. Confirm the site after deployment.

Upload cover images separately in GitHub under `assets/`. For biography, layout or contacts, edit the main HTML directly with GitHub.

## Security boundaries

- The private admin dashboard is hosted separately at https://heyyanu-github-admin.balmyjive128.chatgpt.site/, with a public sign-in landing page and server-enforced owner-only editor access using GitHub OAuth and a secure session. The editor and all private assets require a verified owner session.
- GitHub authenticates and authorizes repository commits. The editor contains no GitHub tokens, passwords, or write API; local edits are never automatically uploaded.
- All published portfolio text and its repository history remain public. The current site no longer serves `content.json`. Never commit secrets or private drafts.
- Entries are validated and escaped before generating HTML; article bodies are plain text. CSP meta policies restrict scripts, assets and form submission. GitHub Pages cannot enforce custom server response headers or authenticate a private path.
- Enable GitHub 2FA/passkeys, limit collaborators, and review commit diffs.

## Preview locally

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/.
