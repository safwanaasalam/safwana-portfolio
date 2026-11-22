# Safwana — Student Portfolio Website

A clean, modern, single-page student portfolio website featuring an original light aesthetic with a customized pastel color palette:
- **Mauve**: `#C38FAD` (project accent & tags)
- **Blush Pink**: `#E9C6CE` (ambient greeting highlight & tags)
- **Pale Blue**: `#C7D7E7` (tag backgrounds & soft card borders)
- **Blue**: `#93BAD9` (primary CTA buttons with high-contrast readable navy text)
- **Sage Green**: `#9BB27B` (academic status indicator & project badges)
- **Soft Yellow**: `#CFC987` (editable placeholder tags & section highlights)

All text pairings have been tested for WCAG contrast to ensure complete readability across mobile and desktop devices.

---

## 🚀 How to Preview the Website

### Option 1: Open Directly in Your Browser (Easiest)
1. Open Finder on your Mac.
2. Go to `Desktop > Portfolio`.
3. Double-click [**`index.html`**](file:///Users/safwanaabdulsalam/Desktop/Portfolio/index.html) to open it in Chrome, Safari, or your default browser.

### Option 2: Run a Local Development Server
In your terminal, navigate to this directory and start a local server:

```bash
cd ~/Desktop/Portfolio
python3 -m http.server 8000
```
Then open [http://localhost:8000](http://localhost:8000) in your web browser.

---

## ✏️ Editable Placeholders

The site includes clearly commented placeholders in [`index.html`](file:///Users/safwanaabdulsalam/Desktop/Portfolio/index.html):

### 1. College or University
```html
<p class="placeholder-text">
  Pursuing Integrated Master's In Computer Application (IMCA) at 
  <span class="editable-field">[Rajagiri College Of Social Sciences, Kalamessery]</span> (2026–2030)
</p>
```
You can update your college name or details directly inside the span.

### 2. Short Personal Introduction
```html
<p class="placeholder-text">
  A student who enjoys exploring different things...
</p>
```
You can update this paragraph anytime to reflect your latest interests, coursework, or goals.

### 3. Contact Email
Your real email is already configured:
```html
<a href="mailto:safwanaasalam@gmail.com" class="email-address-link">
  safwanaasalam@gmail.com
</a>
```

---

## 📁 Project Structure

```text
Portfolio/
├── index.html       # Light, original portfolio with pastel accents
├── style.css        # Responsive design system with accessible contrast tokens
├── README.md        # Documentation, preview & editing instructions
└── .gitignore       # Excludes OS metadata (.DS_Store)
```

---

## 🌐 Deploying to the Web (When You're Ready)

- **Netlify**: Drag and drop the `Portfolio` folder into [app.netlify.com/drop](https://app.netlify.com/drop).
- **GitHub Pages**: Push this Git repository to GitHub and enable Pages under Settings > Pages.
- **Vercel**: Import the repository on [vercel.com](https://vercel.com).
