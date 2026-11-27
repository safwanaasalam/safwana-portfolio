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

0. **Personal Signature Intro (Opening Animation)**:
   - On initial arrival, Pip holding his paintbrush waddles across a clean warm cotton canvas, physically writing **"Safwana"** in cursive calligraphy.
   - Synchronized stroke-by-stroke animation with an underline flourish and golden star ✦.
   - Pip reacts proudly (happy eyes and tiny wave) before the overlay smoothly fades into the homepage.
   - Includes skip button, reduced-motion bypass, and session storage remembrance.
1. **Hero**:
   - Scrapbook metadata badge: `IMCA '30 • Rajagiri, Kalamessery` + handwritten note `"currently figuring things out" ✦`.
   - Big editorial visual statement for `Safwana Abdul Salam`.
   - Headline: *"Creativity meets code."* with hand-drawn scribble flourish.
   - Warm personal bio and margin note with hand-drawn arrow.
   - Status chip: `Currently building: EasySeva • Exploring full-stack applications`.
   - Proof tags above the fold: GitHub, LinkedIn, and Resume request links.
   - CTA button: "View my work ↓" with smooth hover lift and arrow animation.
   - Gallery composition: portrait photo with washi tape, delicate botanical sprig, and handwritten caption.
2. **Skills & Tools**: Atelier specimen showcase with tactile cards:
   - **Top row (moves left)**: Python, Java, C (Programming), Canva (Design).
   - **Bottom row (moves right)**: ChatGPT, Claude, Antigravity (AI Tools), MySQL (Database).
   *(Interactive hover pause and subtle tilt; switches to a neat static grid for reduced-motion preferences).*
3. **Featured Project**: EasySeva editorial magazine spread:
   - Issue stamp (`Vol. 01 — 2026 // College Team Project • EasySeva`), tags, narrative description.
   - Dual actions: `Live Demo ↗` (GitHub Pages) and `GitHub Repo ↗` (pointing to `https://github.com/safwanaasalam/EasySeva`).
   - Side memo cards highlighting **Team Lead** role and **AI-Assisted Prototyping** note.
4. **Interactive Timeline & Floating Certificate Gallery ("The journey so far.")**:
   - Numbered `// 03 • milestones & credentials`.
   - Title: *"The journey so far."* with subtitle *"A collection of little milestones, new skills and moments I'm proud of."*
   - Interactive vertical timeline with dynamic scroll-progress filling connecting line.
   - Organic floating cards that straighten and elevate on hover.
   - **Chronological Milestones**:
     1. **September 2025**: *Digital Marketing & Creative Advertising* (RCSS, 3-credit course) with **Pip the Artist**.
     2. **24 February 2026**: *Foundations of Data Science, AI & Machine Learning* (GT Bharat × RCSS, Star Performer) with **Pip inspecting algorithms**.
     3. **Academic Year 2025–26 (Special Feature)**: *Academic Excellence · Batch Topper (Second Semester)*.
        - Framed keepsake ceremony photograph receiving the award from Principal Fr. Dr. Saju M.D.
        - Overlapping floating certificate card.
        - Cheering celebratory Pip with gold stars.
        - Interactive Dual Modal allowing visitors to toggle between the stage ceremony photograph and the official certificate.
     4. **28 September 2026**: *End-to-End Machine Learning: From Data to Deployment* (40-hour Star Performer, GT Bharat × RCSS) with **Pip holding a diploma**.
   - **Ending Detail**: *"More milestones to come..."* with **Pip looking up at the stars**.
5. **Contact**: Open stationery invitation with handwritten prompts, direct email link (`safwanaasalam@gmail.com`), and LinkedIn card.
6. **Footer**: Editorial colophon with copyright, year script, and handwritten sign-off: *“Crafted with care, curiosity, and code.” ✦*.
7. **Penguin Mascot Guide ("Pip")**:
   - Fixed in bottom-right corner with a warm paper speech bubble commenting on sections as the visitor scrolls.
   - True transparent mascot image (`images/penguin.png` with 🐧 fallback).
   - Dedicated lines for the Certifications section.
   - Click Pip for another comment anytime; click × to mute until tapped again.
   - Hop animation and accessible `aria-live="polite"` markup.

---

## 📁 Project Structure

```text
Portfolio/
├── images/
│   ├── cert-academic-excellence.jpg           # Batch topper certificate
│   ├── cert-batch-topper-ceremony.jpg         # Stage photo receiving award
│   ├── cert-data-science-ai-ml.jpg            # GT Bharat Data Science & AI certificate
│   ├── cert-digital-marketing.jpg             # RCSS Digital Marketing certificate
│   ├── cert-machine-learning-deployment.jpg   # GT Bharat ML Deployment certificate
│   ├── pip-creative.svg                       # Pip with paintbrush
│   ├── pip-data.svg                           # Pip with magnifying glass
│   ├── pip-celebrate.svg                      # Pip cheering excitedly with gold stars
│   ├── pip-proud.svg                          # Pip holding diploma ribbon
│   ├── pip-future.svg                         # Pip looking forward to future milestones
│   ├── safwana.png                            # Portrait photo
│   ├── penguin.svg                            # Custom pastel penguin illustration
│   └── penguin.png                            # Mascot guide image (transparent, tightly cropped)
├── index.html                                 # Portfolio markup, kinetic skills ticker, timeline & Pip mascot
├── style.css                                  # Responsive styling, animations & artistic design system
├── README.md                                  # Documentation, preview & editing instructions
└── .gitignore                                 # Excludes OS metadata (.DS_Store)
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
