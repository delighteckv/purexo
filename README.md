# Purexo Catering Services website

A mobile-first Next.js App Router website for Purexo Catering Services, including service pages, sample menus, a browser-local menu planner, a two-step quote preparation flow, metadata, structured data, and a launch-safe noindex mode.

## Local development

Use Node.js 24 (`.nvmrc`) and pnpm 12.3.4 (`packageManager` in `package.json`).

```sh
npm install --global pnpm@12.3.4
pnpm install --frozen-lockfile
```

Copy `.env.example` to `.env.local`, then run `pnpm dev`. To check a production build locally, run `pnpm build` and `pnpm start`. Run `pnpm typecheck` for TypeScript validation.

## AWS Amplify deployment

This project targets **AWS Amplify (Gen 3)** with Next.js 16.4.6. The checked-in `amplify.jsonc` installs the pinned pnpm version, uses the locked AWS Next.js adapter, and deploys `.amplify/`. AWS builds and serves this app on Node.js 24. See the [AWS Next.js deployment guide](https://docs.aws.amazon.com/amplify/latest/userguide/getting-started-next.html).

The older **Amplify Hosting** service uses `amplify.yml` and documents support only through Next.js 15. Use the current Amplify service for this configuration; do not substitute a legacy `.next` build specification. See [AWS's service comparison](https://docs.aws.amazon.com/amplify/latest/userguide/amplify-gen3-vs-amplify-hosting.html) and [legacy framework support](https://docs.aws.amazon.com/amplify/hosting/userguide/ssr-amplify-support.html).

1. Use an AWS CLI v2 release that supports `aws amplifygen3 help`. Authenticate with `aws login` or `aws sso login`, and select the intended AWS Region. Mumbai (`ap-south-1`) supports SSR and is a suitable starting point for this Pune-focused site.
2. From this directory, run `aws amplifygen3 deploy` to create a preview. This creates billable AWS resources. The checked-in configuration is sufficient; no database or authentication backend is required.
3. Copy the actual preview origin from the deployment result and configure its public URL. Replace the example below with that origin, then redeploy:

   ```sh
   aws amplifygen3 var set NEXT_PUBLIC_SITE_URL https://your-preview.amplify.app --env preview
   aws amplifygen3 deploy
   ```

   The first preview uses `https://purexo.example` for metadata if the variable is absent. Set the actual URL before sharing the preview. Use an origin without a path. `NEXT_PUBLIC_*` values are public and baked into the build, so changing them requires another deployment.
4. Push this folder, including `.v0-cms/`, `public/`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, and `amplify.jsonc`, to your GitHub or GitLab repository. To enable continuous deployment, replace the repository URL and branch below:

   ```sh
   aws amplifygen3 app edit --git https://github.com/your-org/your-repository --git-branch main
   ```

   Connecting Git enables production deploys from `main`; finish production environment settings and the launch review before pushing subsequent changes there.
5. Configure the verified production origin in the production environment (and attach the custom domain in Amplify if using one). Then deploy:

   ```sh
   aws amplifygen3 var set NEXT_PUBLIC_SITE_URL https://your-verified-domain.example --env production
   aws amplifygen3 deploy --env production
   ```

   Replace the example hostname with your real domain or actual production Amplify origin. Complete the launch checklist below before enabling indexing.
6. Verify the deployed home page, `/gallery`, `/menus`, each service page, an unknown URL (404), `/robots.txt`, `/sitemap.xml`, and optimized images. Check the menu planner, English/Marathi selection, quote draft copying, and WhatsApp destination on a mobile device.

To generate the AWS artifact locally, run `pnpm build:aws`; `pnpm build` alone produces `.next/`, not the deployment artifact. Do not commit either build folder. Build the deployable artifact on Linux or let Amplify build it in the cloud; a local Windows build is useful for validation but is not a Linux runtime bundle.

CMS entries are local Markdown files read during the build. Content changes require a rebuild/deploy; there is no hosted CMS editor or persistent server filesystem. File tracing explicitly includes `.v0-cms/` for any server-side reads. Existing `next/image` optimization and security headers are preserved. Google fonts are downloaded during the build and served locally afterward, so the build needs access to Google Fonts. Vercel Analytics has been removed; configure analytics separately if needed.

## Preview and publication

The site is intentionally in preview mode. `publishVerifiedSite` in `lib/site-content.ts` defaults to `false`; preview pages are noindex and the sitemap is empty. Do not enable publication until the owner verifies service area, dishes, service details, business contact information, image rights and the production URL. `NEXT_PUBLIC_SITE_URL` is the base for canonicals and structured data after the domain is confirmed.

## Content and imagery

Public business facts, example menu dishes, FAQs and service copy are in `lib/site-content.ts`. These are explicitly draft content and must be approved before launch. Original generated sample images live in `public/images/`; their captions make clear that they do not depict confirmed past jobs. Replace them with owner-approved photos when available. The site does not claim reviews, credentials, prices, capacity or specific service guarantees.

## Enquiry delivery

The current quote flow validates input in the browser and provides a copyable enquiry draft; it does not send or persist personal details. No email delivery backend is configured. The header and menu planner link to WhatsApp number `+91 9765195195`; the owner must verify that destination before launch. A real delivery backend, server-side validation, spam protection and duplicate-submit prevention must be implemented and tested before treating enquiries as sent. The website does not claim a booking is confirmed.

`.env.example` documents the public site URL. Use the actual deployment origin for AWS and keep private credentials out of `NEXT_PUBLIC_*` variables.

## Launch checklist

- [ ] Owner confirms the business name, coverage, services, menu samples and FAQs.
- [ ] Owner approves every image and confirms photo usage rights.
- [ ] Set the production URL and review canonical, Open Graph and JSON-LD output.
- [ ] Configure and test a real enquiry destination, spam prevention and duplicate-submit behavior.
- [ ] Verify privacy wording, contact permission and retention practices.
- [ ] Test a lead end-to-end and confirm failure/retry behavior.
- [ ] Claim/update the Google Business Profile with verified business facts.
- [ ] Set up Google Search Console and submit the production sitemap.
- [ ] Set up Bing Webmaster Tools and submit the production sitemap.
- [ ] Validate structured data using Schema.org's validator and Google's Rich Results Test.
- [ ] Change `publishVerifiedSite` only after approval; confirm robots and sitemap on the deployed site.
