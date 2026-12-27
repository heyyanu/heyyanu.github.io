# Anudev VP | Cybersecurity Analyst

Static portfolio hosted at https://heyyanu.github.io/.

## Edit and publish

1. Open https://heyyanu.github.io/admin/.
2. Create, edit, reorder, feature, or remove projects and write-ups. Apply changes locally.
3. Copy the complete updated HTML or download `index.html`.
4. Open https://github.com/heyyanu/heyyanu.github.io/edit/main/index.html, sign in with your authorized GitHub account, replace the file with the generated HTML, review the diff, and commit to `main`.
5. GitHub Pages publishes the change. Confirm the site after deployment.

Upload cover images separately in GitHub under `assets/`. For biography, layout or contacts, edit the main HTML directly with GitHub.

## Security boundaries

- GitHub Pages is static public hosting. The editor does not implement authentication or a write API; GitHub authenticates and authorizes repository commits. Never paste a GitHub token, password, or private draft into the editor. Changes remain only in browser memory until exported; nothing is uploaded by the editor.
- All published text is public, including HTML source, template bodies and repository history. `content.json` is no longer served by the current tree; historical versions in the public repository remain accessible. Avoid committing secrets or private drafts.
- Entries are validated (type, ID, size, unique ID, HTTPS links, valid dates, restricted local cover paths) and escaped before insertion into generated HTML. Article bodies are plain text, not executable markup.
- CSP meta policies restrict document scripts, connections, assets and form submission. A static GitHub Pages site cannot configure response headers such as CSP frame-ancestors, HSTS, or X-Frame-Options in application code. For a server-authenticated private admin or custom response headers, use a separately hosted backend.
- Enable GitHub 2FA/passkeys, limit collaborator permissions, and review commits. Do not use a browser-stored personal access token or a client-side password as access control.

## Preview locally

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ and http://127.0.0.1:8000/admin/.
