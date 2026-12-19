# SQUAD 99 [SQ99]

Official website of **SQUAD 99**, a Dark War: Survival alliance on Server 619.

> We don't start wars. We finish them. Stronger together.

## Pages

| Page | File | What it has |
| --- | --- | --- |
| Home | `index.html` | Banner, Join Discord button, links to every page |
| Discord | `discord.html` | Discord invite for new members |
| About | `about.html` | Who we are, what we value, how we play |
| Tools | `tools.html` | List of free tools for members |
| Hero Leveling Food | `food-calculator.html` | Food needed to level a hero from 1 to 200 |
| Skill Book Calculator | `skill-books.html` | Skill Books needed to level a skill from 1 to 30 |
| Hero Star Up Calculator | `hero-star-up.html` | Fragments needed to star up a hero, with a clickable star picker |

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
├── style.css          # shared styles for every page
├── calc.js            # Food calculator + cost data
├── skill-calc.js      # Skill Book calculator + cost data
├── star-calc.js       # Hero Star Up calculator + cost data
└── assets/            # logo, banner and tool icons
```

It is a plain static site: HTML, CSS and JavaScript. There is nothing to install and no build step.

## Run it locally

Open `index.html` in any browser. No server is needed.

## Host it on GitHub Pages

1. Upload all of these files to a **public** GitHub repository, keeping the folder structure.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and the `/ (root)` folder, then save.
4. After a minute or two, the site is live at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

A custom domain can be added under **Settings → Pages**.

## How to update the site

Edit a file on GitHub (pencil icon), then commit. The site updates within a minute or two.

- **Discord link:** change the invite URL in `index.html` and `discord.html`.
- **About text:** edit `about.html`.
- **Calculator numbers:** the costs are listed at the top of `calc.js` (Food), `skill-calc.js` (Skill Books) and `star-calc.js` (Hero Star Up). If the game changes a cost, change the number there.
- **Colors and fonts:** `style.css`. The main colors are defined at the top as `--blood`, `--steel` and `--ink`.
- **Images:** replace the files in `assets/` and keep the same file names.

## Adding a new tool

1. Copy `skill-books.html` to a new file, for example `my-tool.html`, and change the tool's content.
2. Add a card for it in `tools.html`.
3. Put the tool's code in its own `.js` file and link it at the bottom of the new page.

## Disclaimer

SQUAD 99 is a player alliance. This site is not affiliated with, endorsed by, or connected to the makers of Dark War: Survival. Game names and images belong to their owners.
