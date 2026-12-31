# muhammadahmadseoanalyst

Personal website of Muhammad Ahmad, Digital Marketer and SEO Analyst.
Plain HTML, CSS and JavaScript. No build step and no paid dependencies.

> **Hosting plan notice:** Vercel limits the free Hobby plan to personal, non commercial use
> (https://vercel.com/terms). A site that offers paid services is likely to count as commercial.
> Check https://vercel.com/docs/limits/fair-use-guidelines and consider the Pro plan or another host.

## Step 1: add your picture (do this before deploying)

Save your portrait as `images/muhammadahmad.jpg` (exact name, lower case).
Upright 4:5 shape, about 1000 x 1250 px, under 300 KB works best.
Until then the site shows an "MA" frame in its place.

## Step 2: deploy to Vercel

### Option A: GitHub (recommended, easy to update)
1. Unzip the download.
2. On https://github.com/muhammadahmadseo create a new repository named `muhammadahmadseoanalyst`.
3. Upload the **contents** of the `muhammadahmadseoanalyst` folder so that `index.html` and `vercel.json` sit at the repository root. Keep the `assets` and `images` folders.
4. Sign in at https://vercel.com, choose **Add New**, then **Project**, and import the repository.
5. Set Project Name to `muhammadahmadseoanalyst`.
6. Framework Preset: **Other**. Leave Build Command, Output Directory and Install Command empty. Root Directory: `./`
7. Click **Deploy**.

### Option B: Vercel CLI
1. Install Node.js, then run `npm i -g vercel`
2. `cd muhammadahmadseoanalyst`
3. `vercel login`
4. `vercel` (accept the defaults; project name `muhammadahmadseoanalyst`; no build settings)
5. `vercel --prod`

## Step 3: check the live site
- Open the home page, `/services`, and a wrong address such as `/abc` to see the 404 page.
- Confirm the picture appears on Home, About and Contact.
- Test both contact buttons on a phone. Send an Email opens Gmail compose, which needs a Google sign in.
- Fill in the contact form and check that WhatsApp opens with your text.
- In Google Search Console add the property and submit `sitemap.xml`.
- Check a few pages with https://search.google.com/test/rich-results

## CONFIGURATION NOTE: domain
All canonical URLs, social tags, schema, `sitemap.xml` and `robots.txt` use
`https://muhammadahmadseoanalyst.vercel.app`.

If Vercel gives you a different address (the name may already be taken), or you connect a custom domain,
replace that text in every file. From inside this folder, changing only `NEWDOMAIN`:

    macOS:  grep -rl 'muhammadahmadseoanalyst.vercel.app' . --exclude=README.md | xargs sed -i '' 's#muhammadahmadseoanalyst.vercel.app#NEWDOMAIN#g'
    Linux:  grep -rl 'muhammadahmadseoanalyst.vercel.app' . --exclude=README.md | xargs sed -i 's#muhammadahmadseoanalyst.vercel.app#NEWDOMAIN#g'

On Windows, use "Replace in Files" in a code editor such as VS Code. Then redeploy.

## Local preview
Opening `index.html` by double click will not load styles, because paths start at the site root.
Run `npx serve` inside this folder and open the address it prints.

## Files
- `*.html` 23 pages including 404, served at clean URLs (`/about`, `/services`, ...)
- `assets/css/styles.css`, `assets/js/main.js` shared design and behaviour
- `assets/fonts` self hosted Fraunces and Manrope (licences included)
- `assets/icons`, `favicon.ico`, `site.webmanifest`
- `images/og-card.png` social sharing card
- `vercel.json`, `robots.txt`, `sitemap.xml`

## Before publishing
- Read every page and confirm it describes how you really work. The process, deliverables and terms were drafted for you.
- Have the Privacy Policy and Terms checked for your situation. They are general drafts, not legal advice.
- If you add analytics or a form service, update the Privacy Policy and the Content Security Policy in `vercel.json`.
