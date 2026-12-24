# SQUAD 99 [SQ99]

Official website of **SQUAD 99**, a Dark War: Survival alliance on Server 619.

> We don't start wars. We finish them. Stronger together.

**Live site:** https://mrperfect2020.github.io/squad99/

**Repository:** https://github.com/mrperfect2020/squad99

## Pages

| Page | File | What it has |
| --- | --- | --- |
| Home | `index.html` | Alliance hub with Server 619 identity, Discord and alliance links, and featured game tools |
| Discord | `discord.html` | Discord invite for new members |
| About | `about.html` | Who we are, what we value, how we play |
| Tools | `tools.html` | List of free tools for members |
| Hero Leveling Food | `food-calculator.html` | Food needed to level a hero from 1 to 200 |
| Skill Book Calculator | `skill-books.html` | Skill Books needed to level a skill from 1 to 30 |
| Hero Star Up Calculator | `hero-star-up.html` | Fragments needed to star up a hero, with a clickable star picker |
| APC Modding Workshop | `apc-workshop.html` | Titanium Alloy and Design Blueprints needed to upgrade the six APC parts |
| Building calculator | `buildings.html`, `building.html` | List of every building; each opens a page with upgrade resources and time per level |
| Armory Planner | `armory-planner.html` | Choose which alliance holds each armory around the Capital, then download the plan as an image |
| Pixel Art for Bio | `pixel-bio.html` | Build in-game bio art with 16 scenes, 56 motifs including Cat and Dog, 13 palettes with a SQUAD 99 black-and-red default, name glow, and star sparkle, then copy the code |
| Text Generator | `text-generator.html` | Create animated pixel banners for game chat and mail with customizable palettes, letter effects, patterns, and borders |
| Server Time | `server-time.html` | Live Dark War Server Time (UTC-02:00), local and worldwide conversions, DST-aware city clocks, presets, 15-minute stepping, and an interactive daylight map |

The Server Time map uses Natural Earth 1:110m land data (public domain), with city pins placed from their latitude and longitude.

## Project structure

```
.
├── index.html
├── discord.html
├── about.html
├── tools.html
├── food-calculator.html
├── skill-books.html
├── hero-star-up.html
├── apc-workshop.html
├── buildings.html
├── building.html
├── armory-planner.html
├── pixel-bio.html
├── text-generator.html
├── server-time.html
├── style.css          # shared styles for every page
├── i18n.js            # language switcher + all translations
├── calc.js            # Food and Skill Book calculators + cost data
├── star-calc.js       # Hero Star Up calculator + cost data
├── apc-calc.js        # APC Modding Workshop calculator + cost data
├── buildings.js       # building list + building cost data
├── armory-planner.js  # Armory Planner (alliance list, colours, image download)
├── pixel-bio.js       # Pixel Art for Bio (sprites, backgrounds, palettes, code generator)
├── text-generator.js  # Animated pixel banner generator
├── server-time.js     # Live UTC clock and worldwide time converter
└── assets/            # logo, banner and tool icons
```

It is a plain static site: HTML, CSS and JavaScript. There is nothing to install and no build step.

## Languages

The site opens in the visitor's browser language when it is supported, and falls back to English. Visitors can switch language with the menu in the top bar, and the choice is remembered on their device.

Supported: English, Español, Português, Русский, Türkçe, العربية (right-to-left), 日本語, 한국어, Français, Deutsch, Bahasa Indonesia, Tiếng Việt, ไทย, Italiano and 中文（简体）. Traditional Chinese browsers fall back to the Simplified Chinese text.

All translations live in `i18n.js`. To fix a translation, edit the text for that language. To add a language, add a new block with the same English keys, then add its name to the language list in the same file.

## Run it locally

Open `index.html` in any browser. No server is needed.

## Host it on GitHub Pages

1. Upload all of these files to a **public** GitHub repository, keeping the folder structure.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and the `/ (root)` folder, then save.
4. After a minute or two, the site is live. Ours is at https://mrperfect2020.github.io/squad99/.

A custom domain can be added under **Settings → Pages**.

## How to update the site

Edit a file on GitHub (pencil icon), then commit. The site updates within a minute or two.

- **Discord link:** change the invite URL in `index.html` and `discord.html`.
- **About text:** edit `about.html`, and the matching translations in `i18n.js`. The English sentence in the page is the key, so if you change it, change the same sentence in `i18n.js` too.
- **Calculator numbers:** the costs are listed at the top of `calc.js` (Food and Skill Books) and `star-calc.js` (Hero Star Up). If the game changes a cost, change the number there.
- **Colors and fonts:** `style.css`. The main colors are defined at the top as `--blood`, `--steel` and `--ink`.
- **Images:** replace the files in `assets/` and keep the same file names.

## Adding building costs

Open `buildings.js` and find the line `var DATA={};`. Add one line per building, using the building id from the list above it:

```js
DATA.watchtower={stages:['1','2','3'],res:['Wood','Iron','Electricity'],steps:[[3,200,0,0],[20,720,0,0]]};
```

`stages` are the levels in order. `steps[i]` is `[seconds, resource 1, resource 2, resource 3]` to go from `stages[i]` to `stages[i+1]`, so there is always one fewer step than stages. Buildings without data show "Coming soon" on the list.

## Adding a new tool

1. Copy `skill-books.html` to a new file, for example `my-tool.html`, and change the tool's content.
2. Add a card for it in `tools.html`.
3. Put the tool's code in its own `.js` file and link it at the bottom of the new page.

## Disclaimer

SQUAD 99 is a player alliance. This site is not affiliated with, endorsed by, or connected to the makers of Dark War: Survival. Game names and images belong to their owners.
