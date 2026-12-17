# Himal Upadhya — 3D Portfolio

This is the original animated portfolio template with its existing layout, transitions, particle background, sliders and visual effects retained. Personal content has been updated for Himal Upadhya, IT student.

## Publish with GitHub Pages

1. Create a new **public** GitHub repository.
2. Extract this ZIP and upload **all files and folders inside** the project root (including `.github/workflows/deploy.yml`).
3. Commit the files to `main` (or `master`).
4. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
5. Open the **Actions** tab and wait for “Deploy portfolio to GitHub Pages” to finish. Your site URL will be shown in the workflow deployment environment.

The included workflow builds and deploys the static site automatically on every push. No API keys, Firebase, backend server, or paid services are required.

## Run locally (optional)

Requires Node.js 22 and pnpm.

```bash
pnpm install
pnpm dev
```

## Notes

- The profile photograph is loaded from the public Blogger image URL supplied by Himal. Keep that image publicly accessible.
- The contact form opens the visitor's default email application; it does not silently send messages or require a mail API key.
- Replace generic project thumbnails with real project screenshots when ready.
