# Safwana Abdul Salam — Personal Portfolio Website

An artistic, personal, and editorial creative space for **Safwana Abdul Salam** — combining the feeling of a personal journal, an editorial design magazine, and a modern developer's portfolio.

### 🎨 Visual & Editorial Identity
- **Palette**: Warm ivory / cotton paper backgrounds (`#faf8f5`), espresso/charcoal text (`#231f20`), muted dusty rose (`#cf8a8a`), botanical sage green (`#7d8c6e`), warm butter gold (`#c99a4c`), and soft slate blue (`#6d93b3`).
- **Typography Stack**:
  - **Editorial Display**: *Newsreader* (classic serif with graceful italics).
  - **Handwritten Annotations**: *Caveat* (natural handwriting for notes, margin doodles, and sketchbook details).
  - **Clean UI & Body**: *Plus Jakarta Sans* (modern, highly legible sans-serif).
- **Artistic Details**: Botanical line illustrations, washi tape photo matting, hand-drawn doodle underlines and arrows, corner registration cross-marks (`+`), and an artisan specimen showcase.
- **Pip the Interactive Penguin Guide**: Friendly tour guide mascot pinned in the bottom-right corner that hops and comments on each section as you explore.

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

## 🛠️ Sections Included

1. **Hero**:
   - Scrapbook metadata badge: `IMCA '30 • Rajagiri, Kalamessery` + handwritten note `"currently figuring things out" ✦`.
   - Big editorial visual statement for `Safwana Abdul Salam`.
   - Headline: *"Creativity meets code."* with hand-drawn scribble flourish.
   - Warm personal bio and margin note with hand-drawn arrow.
   - Status chip: `Currently building: Form Friend • Exploring full-stack applications`.
   - Proof tags above the fold: GitHub, LinkedIn, and Resume request links.
   - CTA button: "View my work ↓" with smooth hover lift and arrow animation.
   - Gallery composition: portrait photo with washi tape, delicate botanical sprig, and handwritten caption.
2. **Skills & Tools**: Atelier specimen showcase with tactile cards:
   - **Top row (moves left)**: Python, Java, C (Programming), Canva (Design).
   - **Bottom row (moves right)**: ChatGPT, Claude, Antigravity (AI Tools), MySQL (Database).
   *(Interactive hover pause and subtle tilt; switches to a neat static grid for reduced-motion preferences).*
3. **Featured Project**: Form Friend editorial magazine spread:
   - Issue stamp (`Vol. 01 — 2026 // College Team Demo`), tags, narrative description, and `View Demo ↗` link.
   - Side memo cards highlighting **Team Lead** role and **AI-Assisted Prototyping** note.
4. **Contact**: Open stationery invitation with handwritten prompts, direct email link (`safwanaasalam@gmail.com`), and LinkedIn card.
5. **Footer**: Editorial colophon with copyright, year script, and handwritten sign-off: *“Crafted with care, curiosity, and code.” ✦*.
6. **Penguin Mascot Guide ("Pip")**:
   - Fixed in bottom-right corner with a warm paper speech bubble commenting on sections as the visitor scrolls.
   - True transparent mascot image (`images/penguin.png` with 🐧 fallback).
   - Click Pip for another comment anytime; click × to mute until tapped again.
   - Hop animation and accessible `aria-live="polite"` markup.

---

## 📁 Project Structure

```text
Portfolio/
├── images/
│   ├── safwana.png   # Portrait photo
│   ├── penguin.svg   # Custom pastel penguin illustration
│   └── penguin.png   # Mascot guide image (transparent, tightly cropped)
├── index.html        # Portfolio markup, kinetic skills ticker & Pip mascot guide
├── style.css         # Responsive styling, animations & artistic design system
├── README.md         # Documentation, preview & editing instructions
└── .gitignore        # Excludes OS metadata (.DS_Store)
```

---

## 🌐 Deploying to the Web (When You're Ready)

Push changes to GitHub to update your live GitHub Pages site:
```bash
cd ~/Desktop/Portfolio
git add .
git commit -m "feat: artistic, editorial, and personal redesign"
git push
```
Your live site will be updated at:
[https://safwanaasalam.github.io/safwana-portfolio/](https://safwanaasalam.github.io/safwana-portfolio/)
