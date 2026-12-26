# Public preview on Cloudflare Workers

MowBot uses Next.js and is being prepared for Cloudflare Workers so the app can grow into a full-stack product. GitHub Pages is not the target because it only hosts static exports and cannot run the server-side features planned for authentication, webhooks and tenant-safe APIs.

## Cloudflare setup (one-time account action)

1. Sign in to the Cloudflare dashboard.
2. Open **Workers & Pages** and choose **Create application** / **Workers Builds**.
3. Connect the GitHub account that owns `Mowy21/mowbot` and select this repository.
4. Select branch `feat/mowbot-mvp-foundation` for a preview deployment. Keep `main` as the production branch until the pull request is reviewed and merged.
5. Use these build settings:
   - Build command: `npx opennextjs-cloudflare build`
   - Deploy command: `npx opennextjs-cloudflare deploy`
   - Root directory: `/`
6. Save and start the build. Cloudflare will show a `workers.dev` preview URL when deployment succeeds.

Do not add secrets yet. The current prototype has no live WhatsApp, database or AI integration. Never paste provider tokens into source code or commit them to GitHub.

## Local validation

```bash
npm install
npm run dev
npm run preview
```

`npm run preview` builds and previews the app using the Cloudflare Workers runtime. `npm run deploy` requires Cloudflare authentication and deploys to the account selected by Wrangler.

## Cost

The prototype is designed to start on Cloudflare's free allowance. Usage limits and any paid add-ons must be checked in the Cloudflare dashboard before enabling production traffic. A public preview link does not mean WhatsApp or the backend integrations are active.
