# Surve Infotech Pvt. Ltd. — Website (GitHub Pages)

React + Vite website. **No backend.** The contact form sends email through [EmailJS](https://www.emailjs.com). 

## 1. Set up EmailJS (one time, free plan = 200 emails/month)
1. Sign up at https://www.emailjs.com → **Email Services → Add New Service** (Gmail etc.) → copy the **Service ID**.
2. **Email Templates → Create New Template**. Set **To Email** to the address that should receive enquiries. Use these variables in the subject/body:
   `{{subject}}`, `{{from_name}}`, `{{reply_to}}`, `{{phone}}`, `{{service}}`, `{{message}}`, `{{sent_at}}`
   and set **Reply To** = `{{reply_to}}`. Copy the **Template ID**.
3. **Account → General** → copy the **Public Key**.
4. Open `src/emailConfig.js` and replace `YOUR_SERVICE_ID`, `YOUR_TEMPLATE_ID`, `YOUR_PUBLIC_KEY`.
5. (Recommended) EmailJS → **Security** → allow only your site domain, e.g. `yourname.github.io`.

## 2. Run on your computer
```bash
npm install
npm run dev
```
(or double-click `start-frontend.bat`)

## 3. Host on GitHub (free)
1. Create a new repository on github.com (e.g. `surve-infotech-website`).
2. Upload everything from this folder (or use git):
   ```bash
   git init
   git add .
   git commit -m "Surve Infotech website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes automatically on every push to `main`.
   Your site will be at `https://<your-username>.github.io/<repo-name>/`
   (Check progress in the repository's **Actions** tab.)

This is a single-page site: the menu links jump to sections (`#services`, `#projects`, `#vision`, `#about`, `#contact`), which works on GitHub Pages without extra setup.

**EmailJS on GitHub Pages:** either paste the 3 values into `src/emailConfig.js`, or add them in the repo under *Settings → Secrets and variables → Actions → Variables* as `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` (the workflow passes them to the build).

## Editing
- All text, services, projects, milestones, contact details: `src/data/siteData.js`
- Colours (night + day): top of `src/styles.css`
- Images: `public/images/`; logos are transparent PNGs: `public/surve-logo-night.png` / `surve-logo-day.png`
- Optional offline Earth picture: `public/textures/earth.jpg`
