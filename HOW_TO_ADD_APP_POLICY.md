# How to Publish Terms & Privacy Policies for Each New App

Every app published under **Neeraj Kumar's** Individual Google Play Console can have its own permanent, Google Play–ready **Terms & Conditions** and **Privacy Policy** URLs in about 60 seconds.

---

## Step 1: Copy the Template Folder
Duplicate `apps/template/` and rename it to a short URL-friendly slug for your app:

```text
apps/template/   →   apps/my-app-name/
```

For example, if your app is called **Quick Scanner**, copy it to:
`apps/quick-scanner/`

---

## Step 2: Update Both HTML Files
Open these two files inside `apps/my-app-name/`:
- `terms.html`
- `privacy.html`

Search and replace:
1. `[App Name]` → Your exact Google Play app name
2. `[com.example.app]` → Your exact Android package ID
3. `[Month Day, Year]` → Today's effective date
4. `contact@shadowltd.com` → Your exact Google Play Console developer support email
5. In `privacy.html`, fill in **Permissions Used**, **Third-Party SDKs**, and match your **Google Play Data Safety** form accurately (e.g., whether you use AdMob, Firebase, or collect no data).

---

## Step 3: List the App on the Main Page
Open both `index.html` and `team/index.html`, find the `<ul class="app-policy-list">` section inside `#policies`, and add a clean entry for the app:

```html
<li class="app-policy-row">
  <div class="app-policy-info">
    <div class="app-policy-name-wrap">
      <span class="app-policy-name">Quick Scanner</span>
      <span class="role-badge role-badge--emerald">Published</span>
    </div>
    <span class="app-policy-id">com.neeraj.quickscanner</span>
  </div>
  <div class="app-policy-actions">
    <a href="apps/quick-scanner/terms.html" class="pill-link">Terms &amp; Conditions</a>
    <a href="apps/quick-scanner/privacy.html" class="pill-link">Privacy Policy</a>
  </div>
</li>
```

*(In `team/index.html`, prefix the `href` paths with `../`, e.g. `../apps/quick-scanner/terms.html`.)*

---

## Step 4: Push to GitHub
Run from `/home/codex-zubair/Work_128gb/APPS/shadow_ltd_webiste`:

```bash
git add .
git commit -m "Add Terms and Privacy Policy for Quick Scanner"
git push
```

Once live on `shadowltd.com`, paste these URLs directly into Google Play Console:
- **Terms & Conditions:** `https://shadowltd.com/apps/my-app-name/terms.html`
- **Privacy Policy:** `https://shadowltd.com/apps/my-app-name/privacy.html`

> **Tip:** Before pasting into Google Play Console, make sure you also replace `contact@shadowltd.com` inside `index.html`, `team/index.html`, `legal/terms.html`, and `legal/privacy.html` with your real monitored Play Console developer email.
