# CLAUDE CODE PLAN: Prezentace k workshopu portfolia

## O co jde

Interaktivní prezentace v Reactu pro tříhodinový workshop. Třeťáci na VOŠ — concept art, VFX, 3D, animace, motion, game art. Většina neprogramuje. Prezentace je zároveň ukázka toho, co budou sami stavět.

Tón: klidný, věcný, bez hype. Mluvíme jako designéři, ne jako startupisté. Žádné buzzwordy, žádné "revolucionární". Prostě nástroje, které fungují.

---

## DESIGN

### Estetika
Brutalistický Swiss editorial. Černá a bílá. Nulové zaoblení. Žádné emoji, žádné ikony.
Typografie je grafika. Bílý prostor je struktura. Linky a rámečky jsou kompozice.

### Font
**Neue Montreal** od Pangram Pangram.
- Free trial verze z pangrampangram.com (osobní/portfolio/pitch use)
- CDN fallback: cdnfonts.com/pp-neue-montreal
- Váhy: Light (300), Regular (400), Medium (500), Bold (700)
- Monospace pro kód: JetBrains Mono

### Pravidla
- border-radius: 0 všude
- barvy: pouze #000000 a #FFFFFF, žádné šedé
- žádné stíny, gradienty, záře
- linky (1px solid) jako designový prvek
- titulky velké (clamp(48px, 8vw, 120px)), těsný tracking (-0.03em)
- body 18-22px, řádkování 1.5

---

## KNIHOVNY A KOMPONENTY — VÝZKUM

### Before/After Slider
**react-compare-slider** (npm: react-compare-slider)
- Zero dependencies, podporuje jakékoliv React komponenty (ne jen obrázky)
- Landscape i portrait orientace
- Plně stylizovatelný — můžeme handle udělat jako tenkou černou linku
- Alternativa: **img-comparison-slider** — web component, funguje i bez Reactu, jednodušší pro studenty

### 3D Viewer / Turntable
Dvě cesty:

**A) @google/model-viewer** (web component)
- Nejjednodušší řešení: `<model-viewer src="model.glb" auto-rotate camera-controls>`
- Turntable z výroby, auto-rotate, camera controls
- Nevyžaduje React wrapper — čistý HTML tag
- Ideální pro studenty — copy-paste a funguje
- Podporuje .glb/.gltf

**B) @react-three/fiber + @react-three/drei** (React)
- Pro pokročilejší: wireframe/clay/solid toggle, vlastní osvětlení
- `useGLTF` pro načtení modelu, `OrbitControls` pro ovládání
- Wireframe toggle přes `meshStandardMaterial wireframe={true}`
- Clay render = `meshStandardMaterial color="#cccccc"` bez textur
- @react-three/gltfjsx pro konverzi GLB na JSX komponentu
- Lepší pro showcase v prezentaci, model-viewer lepší pro studenty

### Prezentační framework
**Vlastní, minimální.** Žádný reveal.js, žádný Spectacle.
- Pole React komponent, keyboard navigace, URL hash
- Framer Motion pro přechody (nebo žádné — hard cut je taky estetika)
- Proč: plná kontrola nad designem, žádné cizí CSS

### Galerie
**Vlastní komponenta.** Masonry layout přes CSS columns nebo CSS grid.
- Lightbox: prostý fullscreen overlay s klávesovou navigací
- Žádná knihovna — je to 50 řádků kódu a máme plnou kontrolu

### Video
**Vlastní player.** HTML5 `<video>` s custom controls.
- Pro Vimeo/YouTube: lite-youtube-embed nebo lite-vimeo-embed (lazy loading, žádný tracking)
- Custom chrome: play/pause text button, progress bar jako tenká čára

### Process Timeline
**Vlastní.** Horizontální scroll nebo krokový navigátor.
- Pole obrázků s labely: SKICA — LINEART — BARVA — FINÁL
- CSS scroll-snap pro plynulé zastavování

### Admin / CMS
**Zustand + localStorage.** Žádný backend.
- Toggle viditelnosti sekcí
- Inline editace textů (contentEditable)
- Export/import JSON
- Aktivace: Ctrl+Shift+A

---

## TECH STACK

```
React 18 (Vite + TypeScript)
Tailwind CSS (custom config: zero radius, B&W)
Framer Motion (přechody slidů, stagger animace)
Zustand (admin state, localStorage persist)
@react-three/fiber + @react-three/drei (3D viewer v prezentaci)
@google/model-viewer (3D viewer pro studentský balíček)
react-compare-slider (before/after)
```

---

## STRUKTURA SLIDŮ

### 00 — Titulní
```
PORTFOLIO
WORKSHOP

Od nápadu k webu za tři hodiny.

Martin Tomek / 2026
```
Celá černá, bílý text. Titulek zabírá 70 % výšky.

### 01 — Kdo jste?
```
CO DĚLÁTE?
```
Velké klikatelné textové bloky disciplín:
CONCEPT ART / VFX / 3D / ANIMACE / MOTION / GAME ART

Klik = inverze (bílá na černé). Čistě pro engagement, nic se nesbírá.
Dole: "Každá disciplína potřebuje jiné věci. Pojďme se podívat."

### 02 — Proč portfolio?
```
PORTFOLIO NENÍ SBÍRKA PRACÍ.
JE TO ARGUMENT.
```
Dva sloupce, ostrá dělicí čára:
- Levý: "Hledám práci" — co studia a firmy hledají
- Pravý: "Prezentuji tvorbu" — jak se prezentuje autorská práce
Dole: "Obojí je v pořádku. Důležité je vědět, co děláte."

### 03 — Co potřebujete podle disciplíny
Mřížka 2×3, každá dlaždice = disciplína + klíčové materiály:
- CONCEPT ART: statické obrázky, process, mood boardy
- VFX: showreel, before/after, breakdown, popis práce
- 3D: turntable, wireframe, clay, různé pózy
- ANIMACE: showreel, playblasty, referenční videa
- MOTION: showreel, loopující ukázky
- GAME ART: in-engine screenshoty, asset sheets, environment breakdown

Klik na dlaždici = rozbalení s detaily (z emailu).

### 04 — Inspirace
Ukázky existujících portfolií:
- Three.js portfolia (awwwards)
- jakubjansa.com
- paulinecurniejardin.com

Screenshoty nebo iframe. Ke každému krátká anotace: co funguje a proč.

### 05 — Nástroje, které dneska existují
```
NÁSTROJE
```
Žádný hype, žádný timeline. Prostý přehled:

**WINDSURF** — "Editor s AI. Píšete co chcete, dostanete kód."
**CLAUDE CODE** — "AI v terminálu. Textový příkaz, hotový projekt."
**GITHUB** — "Kde žije váš kód. Zdarma hosting přes GitHub Pages."

Tři bloky. Obrovský text názvu, malý text popisu.
Žádné logy, žádné ikony. Čistá typografie.

### 06 — Vibe coding
```
VIBE CODING

Nepíšete kód.
Popisujete, co chcete.
AI kód napíše za vás.
```
Jednoduchý slide. Tři řádky. Velký text.
Pod tím: "Jedinou dovednost, kterou potřebujete, je schopnost popsat, co chcete."

### 07 — Jak to funguje
Vizuální schéma (čistě typografické):
```
VÁŠ TEXT → WINDSURF → KÓD → PROHLÍŽEČ → GITHUB → WEB
```
Horizontální sekvence. Každý krok = slovo v rámečku.
Pod tím: stručné vysvětlení každého kroku jednou větou.

### 08 — GitHub jednoduše
```
GITHUB = CTRL+S PRO PROGRAMÁTORY
```
Čtyři pojmy:
- Repository = složka s projektem
- Commit = uložení
- Push = nahrání na server
- GitHub Pages = váš web zdarma

Falešný terminál s animovanými příkazy (typewriter efekt).

### 09 — Ukázky komponent (HLAVNÍ SEKCE)
Záložky nahoře — každá záložka = jedna komponenta.

Každá pod-stránka:
- Název komponenty + krátký popis
- ŽIVÁ INTERAKTIVNÍ UKÁZKA
- Malý code snippet jak to použít
- "Tohle dostanete ve startovním balíčku"

#### 09a — Before/After
react-compare-slider. Draggable vertikální dělicí čára.
Placeholder obrázky: šedý obdélník s textem BEFORE / AFTER.
Handle: tenká černá linka.

#### 09b — 3D Prohlížeč
@react-three/fiber + drei. OrbitControls.
Textové přepínače: SOLID / WIREFRAME / CLAY
Černá podlaha grid. Jednoduchá directional light.
Ukázkový .glb model.

#### 09c — Galerie
Mřížkový layout. Klik = fullscreen lightbox.
Klávesová navigace v lightboxu.
Tenké černé rámečky mezi obrázky.

#### 09d — Video
Velký přehrávač. Custom minimální ovládání (text buttony).
Autoplay při vstupu na slide.
Pod videem: shot breakdown (timecode + popis).

#### 09e — Turntable
model-viewer s auto-rotate. Klik = pauza.
Textové ovládání: POMALU / NORMÁLNĚ / RYCHLE
Přepínač pozadí: ČERNÁ / BÍLÁ

#### 09f — Process
Horizontální scroll. CSS scroll-snap.
Kroky: obrázek + label. SKICA → LINEART → BARVA → FINÁL

### 10 — Admin
```
VÁŠ VLASTNÍ ADMIN
```
Živá ukázka admin panelu:
- Zapínání/vypínání sekcí
- Přeřazování pořadí
- Editace textů
"Kontrolujete, co je vidět. Bez kódu."

### 11 — Jak začít
```
1 — Stáhněte Windsurf
2 — Založte GitHub účet
3 — Naklonujte šablonu
4 — Otevřete ve Windsurf
5 — Promptěte
6 — Pushněte na GitHub
7 — Zapněte GitHub Pages
```
Velké číslované kroky, staggered animace (jeden po druhém).

### 12 — Stahujte
QR kód na Windsurf download.
Stručný setup checklist.

### 13 — Teď vy
```
TEĎ VY.
```
Celá černá. Obrovský bílý text.
"Otevřete Windsurf. Začněte psát."

### 14 — Startovní prompty
```
NEVÍTE CO NAPSAT?
```
Předpřipravené prompty ke kopírování:
- "Vytvoř minimalistické portfolio pro VFX kompositora. Černobílý design..."
- "Postav portfolio pro concept artista s galerií a stránkami projektů..."
- "Udělej portfolio pro 3D umělce s interaktivním prohlížečem modelů..."

Každý prompt v CodeBlock s kliknutím ke zkopírování.

### 15 — Tipy
```
CO STUDIA HLEDAJÍ
```
Stručně podle disciplíny:
- Ukažte svůj přínos. Popište co jste dělali vy.
- Kvalita nad kvantitou.
- Labeling, kontext, breakdown.

### 16 — Kontakt
```
MARTIN TOMEK
martintomek.vfx@gmail.com

Konzultace: compositing / analogové kamery /
focení a vyvolávání / street art
```

---

## ADMIN SYSTÉM

### Zustand store
```typescript
interface AdminState {
  isAdmin: boolean
  password: string // hardcoded, není kritické
  sections: {
    [id: string]: {
      visible: boolean
      order: number
      editedContent?: Record<string, string>
    }
  }
  toggleSection: (id: string) => void
  reorderSection: (id: string, direction: 'up' | 'down') => void
  updateContent: (sectionId: string, key: string, value: string) => void
  exportConfig: () => string
  importConfig: (json: string) => void
  resetAll: () => void
}
```

### Ovládání
- Ctrl+Shift+A = zapnout/vypnout admin
- Heslo při prvním vstupu (jednoduché, ne bezpečnostní)
- Panel vyjíždí zprava, 350px, černý, bílý text
- Sekce: SLIDY (toggles) / OBSAH (editace) / EXPORT (JSON)

### Persistence
- Zustand middleware: persist do localStorage
- Automatický save při každé změně
- Reset tlačítko obnoví výchozí stav

---

## STUDENTSKÝ BALÍČEK

### Co dostanou
Čistý repo ke klonování:

```
portfolio-starter/
├── README.md (česky, krok za krokem)
├── src/
│   ├── components/
│   │   ├── BeforeAfter.tsx (react-compare-slider wrapper)
│   │   ├── ModelViewer.tsx (google model-viewer wrapper)
│   │   ├── Gallery.tsx (grid + lightbox)
│   │   ├── VideoPlayer.tsx (custom HTML5 player)
│   │   ├── Turntable.tsx (model-viewer s auto-rotate)
│   │   ├── ProcessSteps.tsx (horizontální kroky)
│   │   └── AssetGrid.tsx (mřížka assetů s detailem)
│   ├── layouts/
│   │   └── PortfolioLayout.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   └── Project.tsx
│   ├── data/
│   │   └── portfolio.json (ukázková data)
│   └── App.tsx
├── public/
│   ├── fonts/ (Neue Montreal)
│   └── assets/ (placeholder obrázky)
├── package.json
├── vite.config.ts
└── tailwind.config.ts
```

### README.md (česky)
1. Nainstalujte Node.js
2. Otevřete terminál, napište `git clone [url]`
3. `npm install`
4. `npm run dev`
5. Otevřete v prohlížeči
6. Změňte portfolio.json — vaše texty a cesty k obrázkům
7. Vyměňte obrázky v public/assets
8. Přidejte/odeberte komponenty
9. Deploy: `npm run build`, push na GitHub, zapněte Pages
10. Nevíte si rady? Napište mi.

### Proč model-viewer pro studenty místo R3F
- `<model-viewer>` je jeden HTML tag — copy paste a funguje
- Nepotřebuje React knowledge
- Auto-rotate, camera controls, AR z výroby
- Studenti co dělají 3D budou mít .glb exporty
- R3F necháme v prezentaci jako advanced ukázku

---

## STRUKTURA PROJEKTU

```
portfolio-lecture/
├── public/
│   ├── fonts/neue-montreal/ (woff2)
│   └── assets/
│       ├── images/ (demo before/after)
│       ├── models/ (ukázkový .glb)
│       └── videos/ (placeholder)
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── styles/
│   │   └── globals.css (font-face, reset, CSS vars)
│   ├── store/
│   │   └── admin.ts (Zustand)
│   ├── components/
│   │   ├── presentation/
│   │   │   ├── SlideLayout.tsx
│   │   │   ├── Navigation.tsx (keyboard + klik)
│   │   │   ├── Progress.tsx (2px čára nahoře)
│   │   │   └── Transition.tsx (Framer Motion)
│   │   ├── portfolio/ (reusable pro studenty)
│   │   │   ├── BeforeAfter.tsx
│   │   │   ├── ThreeDViewer.tsx
│   │   │   ├── Gallery.tsx
│   │   │   ├── VideoPlayer.tsx
│   │   │   ├── Turntable.tsx
│   │   │   ├── ProcessSteps.tsx
│   │   │   └── AssetGrid.tsx
│   │   ├── admin/
│   │   │   ├── AdminPanel.tsx
│   │   │   ├── SectionToggle.tsx
│   │   │   └── ContentEditor.tsx
│   │   └── ui/
│   │       ├── CodeBlock.tsx (monochromatický syntax highlighting)
│   │       ├── Terminal.tsx (fake terminál)
│   │       └── Typewriter.tsx
│   ├── slides/
│   │   ├── 00-Title.tsx
│   │   ├── 01-WhoAreYou.tsx
│   │   ├── 02-WhyPortfolio.tsx
│   │   ├── 03-Disciplines.tsx
│   │   ├── 04-Inspiration.tsx
│   │   ├── 05-Tools.tsx
│   │   ├── 06-VibeCoding.tsx
│   │   ├── 07-HowItWorks.tsx
│   │   ├── 08-GitHub.tsx
│   │   ├── 09-Components.tsx (tabs → sub-slides)
│   │   ├── 10-Admin.tsx
│   │   ├── 11-HowToStart.tsx
│   │   ├── 12-Download.tsx
│   │   ├── 13-YourTurn.tsx
│   │   ├── 14-StarterPrompts.tsx
│   │   ├── 15-Tips.tsx
│   │   └── 16-Contact.tsx
│   ├── data/
│   │   └── slides.ts (registr, metadata, visibility)
│   └── hooks/
│       ├── useKeyboard.ts
│       ├── useProgress.ts
│       └── useAdmin.ts
├── student-package/ (separátní export)
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.ts
```

---

## NAVIGACE

### Klávesnice
- → / Space / PageDown = další slide
- ← / PageUp = předchozí
- Home / End = první / poslední
- O = přehled všech slidů (grid)
- Ctrl+Shift+A = admin
- F = fullscreen
- Escape = zavřít overlay

### URL
- Hash routing: `#/slide/05`
- Sdílení, back/forward funguje

### Progress
- 2px čára nahoře, ukazuje postup
- Černá na bílém / bílá na černém podle kontextu slidu

---

## POŘADÍ IMPLEMENTACE PRO CLAUDE CODE

### Fáze 1: Základ
```
Inicializuj Vite + React + TypeScript projekt.
Nainstaluj: tailwindcss, framer-motion, zustand.

Tailwind config:
- borderRadius: { DEFAULT: '0', none: '0', sm: '0', md: '0', lg: '0', full: '0' }
- colors: pouze black (#000) a white (#fff)
- fontFamily: { sans: ['Neue Montreal', 'Helvetica Neue', 'Arial', 'sans-serif'], mono: ['JetBrains Mono', 'monospace'] }

Globální CSS: @font-face pro Neue Montreal (woff2 z CDN fontu).
Reset: margin 0, padding 0, box-sizing border-box.

Postav základní slide systém:
- SlideLayout (100vw × 100vh wrapper)
- Navigation (keyboard hook)
- Progress (2px bar)
- Hash routing pro slidy
- 3 placeholder slidy pro test
```

### Fáze 2: UI primitives
```
Postav:
- CodeBlock: syntax highlighting, monochromatické (černobílé),
  použij highlight.js s vlastním B&W theme
- Terminal: fake terminálový output s typewriter efektem
- Typewriter: postupné vypisování textu

Otestuj na placeholder slidech.
```

### Fáze 3: Portfolio komponenty
```
Nainstaluj: react-compare-slider, @react-three/fiber, @react-three/drei,
@google/model-viewer

Postav:
1. BeforeAfter — wrapper kolem react-compare-slider,
   custom handle (tenká černá vertikální čára),
   labely BEFORE/AFTER jako text nad obrázky

2. ThreeDViewer — R3F canvas, useGLTF pro načtení .glb,
   OrbitControls, textové přepínače SOLID/WIREFRAME/CLAY,
   wireframe = meshStandardMaterial wireframe prop,
   clay = šedý material bez textur,
   černý grid floor, directional light

3. Gallery — CSS grid, click = fullscreen overlay,
   keyboard ← → v lightboxu, Escape zavře,
   1px black border mezi obrázky

4. VideoPlayer — HTML5 <video>, custom controls (text buttony),
   play/pause, progress bar jako tenká čára

5. Turntable — google model-viewer wrapper,
   auto-rotate, camera-controls,
   textové ovládání rychlosti, B/W toggle pozadí

6. ProcessSteps — horizontální scroll-snap,
   pole obrázků s labely pod nimi

7. AssetGrid — mřížka položek, click = detail view

Všechny komponenty: 0 border-radius, B&W, bez ikon.
```

### Fáze 4: Obsah slidů
```
Postav všech 17 slidů podle specifikace výše.
Obsah v češtině.
Animace: staggered fade-in (20px translate, 300ms, ease-out).
Přechody mezi slidy: hard cut nebo jednoduchý horizontální slide.
Slide 09 má záložkovou navigaci pro sub-slidy komponent.
```

### Fáze 5: Admin
```
Zustand store s localStorage persist.
Admin panel: slide-out zprava, 350px, černý.
Ctrl+Shift+A toggle.
Jednoduché heslo (prompt při prvním vstupu).

Funkce:
- Toggle viditelnosti libovolného slidu
- Přeřazení slidů (nahoru/dolů)
- Inline editace textů (contentEditable + save)
- Export config jako JSON
- Import JSON
- Reset na výchozí

Skryté slidy se přeskakují v navigaci.
```

### Fáze 6: Studentský balíček
```
Extrahuj portfolio komponenty do čistého standalone projektu.
student-package/ s vlastním package.json a vite.config.

Komponenty zjednodušené:
- BeforeAfter (react-compare-slider)
- ModelViewer (google model-viewer — jeden HTML tag)
- Gallery (vlastní)
- VideoPlayer (vlastní)
- ProcessSteps (vlastní)
- AssetGrid (vlastní)

README.md v češtině: 10 kroků od nuly k webu.
Placeholder obsah a obrázky.
Otestuj: čistý clone → npm install → npm run dev → funguje?
```

### Fáze 7: Polish
```
Zkontroluj:
- Keyboard navigace funguje všude
- 1920×1080 (projektor) a 1366×768 (notebook)
- Three.js komponenty lazy-load (React.lazy + Suspense)
- Typografie — mezery, velikosti, tracking
- Žádný border-radius nikde (proveď audit)
- Žádné barvy mimo černou a bílou
- Deploy na GitHub Pages
```

---

## PLACEHOLDER ASSETY

Pro vývoj stačí:
1. Before/After: dva obdélníky — šedý a černý s textem
2. 3D model: stáhnout free .glb ze Sketchfab (busta, prop)
3. Galerie: placeholder obdélníky s čísly
4. Video: černá plocha s textem SHOWREEL
5. Process: 4 fáze abstraktního tvaru

Vše jasně označené, snadno vyměnitelné.

---

## ZÁSADY

1. Každá komponenta musí fungovat samostatně
2. Žádné ikony — typografie, linky, prostor
3. border-radius: 0 vynucený v Tailwind configu
4. Neue Montreal fallback nesmí rozbít layout
5. Admin přežije refresh — localStorage
6. Studentský balíček = maximální jednoduchost
7. Komentáře v kódu — studenti to budou číst
8. Lazy loading pro Three.js
9. Veškerý UI text v češtině
10. Černobílé je nepřekročitelné
