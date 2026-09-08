# GenzGreen Website

Official repository hosting the precompiled static website for **GenzGreen**, an Indian manufacturer and exporter of premium moringa leaf powder, herbal products, spices, and agricultural products.

- **Production Domain:** [https://www.genzgreen.com](https://www.genzgreen.com/)
- **GitHub Repository:** [https://github.com/ashwinnithi/genzgreen-website](https://github.com/ashwinnithi/genzgreen-website)

---

## Project Architecture & Deployment

This repository contains the precompiled static website deployed directly through **GitHub Pages**:
- **Deployment Source:** `main` branch, `/ (root)` directory.
- **Custom Domain:** Configured via the `CNAME` file pointing to `genzgreen.com`.
- **Routing:** All pages and navigation use root-relative paths with trailing slashes (e.g., `/about/`, `/products/`, `/contact/`) matching the static directory structure.
- **Form Intake:** Inquiries submit directly to the configured Google Apps Script Web App endpoint.
- **Analytics:** Google Analytics 4 (Measurement ID `G-49J5DJQE51`) with automated enquiry conversion tracking via `js/analytics.js`.

> **Note:** This repository intentionally hosts the static production export. Source-level build artifacts (such as `package.json` or `src/`) are maintained separately. Do not initialize or scaffold a new framework inside this repository.

---

## Local Preview

To preview the website locally, run any static web server from the repository root:

### Using Node.js
```bash
npx serve .
```
Then open the local URL displayed in the terminal (typically `http://localhost:3000`).

### Using Python
```bash
python -m http.server 8000
```
Then visit [http://localhost:8000](http://localhost:8000) in your browser.

---

## Publishing Updates

### 1. Verify Git Status & Remote
Ensure the remote points to the official repository:
```bash
git remote -v
# origin  https://github.com/ashwinnithi/genzgreen-website.git (fetch)
# origin  https://github.com/ashwinnithi/genzgreen-website.git (push)
```

### 2. GitHub Pages Configuration
1. Go to your GitHub repository: [https://github.com/ashwinnithi/genzgreen-website](https://github.com/ashwinnithi/genzgreen-website)
2. Navigate to **Settings** > **Pages**.
3. Under **Build and deployment**:
   - Set **Source** to **Deploy from a branch**.
   - Set **Branch** to **`main`** and folder to **`/ (root)`**.
   - Ensure the custom domain is set to **`genzgreen.com`** with **Enforce HTTPS** checked.
4. Changes pushed to `main` will automatically go live at [https://www.genzgreen.com/](https://www.genzgreen.com/).
