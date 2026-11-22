# Safwana Abdul Salam — Student Portfolio Website

A clean, modern, single-page student portfolio website featuring an original light aesthetic with a customized pastel color palette:
- **Mauve**: `#C38FAD` (project accent & tags)
- **Blush Pink**: `#E9C6CE` (ambient greeting highlight & tags)
- **Pale Blue**: `#C7D7E7` (tag backgrounds & soft card borders)
- **Blue**: `#93BAD9` (primary CTA buttons with high-contrast readable navy text)
- **Sage Green**: `#9BB27B` (academic status indicator & project badges)
- **Soft Yellow**: `#CFC987` (section highlights)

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

## 📁 Project Structure

```text
Portfolio/
├── images/
│   ├── safwana.png   # Portrait photo
│   └── penguin.svg   # Custom pastel penguin illustration
├── index.html        # Light, original portfolio with pastel accents
├── style.css         # Responsive design system with accessible contrast tokens
├── README.md         # Documentation, preview & editing instructions
└── .gitignore        # Excludes OS metadata (.DS_Store)
```

---

## 🌐 Deploying to the Web (When You're Ready)

Push changes to GitHub to update your live GitHub Pages site:
```bash
cd ~/Desktop/Portfolio
git add .
git commit -m "Update portfolio: name, portrait, and normal styling"
git push
```
Your live site will be updated at:
[https://safwanaasalam.github.io/safwana-portfolio/](https://safwanaasalam.github.io/safwana-portfolio/)
