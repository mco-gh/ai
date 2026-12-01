# Build an App with AI: course site

The student site for the course, served at <https://mco.dev/ai/>.

Plain HTML, CSS, and JavaScript with no build step. Edit a page and reload.

| Path | Page |
| --- | --- |
| `index.html` | Course home |
| `setup/` | Before the first class |
| `week-1/` … `week-5/` | One page per lesson |
| `help/` | Troubleshooting, prompt starters, glossary, links |
| `style.css` | All styles (colours per week: blue, teal, violet, pink, green) |
| `site.js` | Theme switch, copy buttons on `.prompt` blocks, saved checklists |

Every page repeats the same header and footer, so a nav change means editing all eight pages.

Checklist ticks and the theme choice are saved in the visitor's browser only (`localStorage` keys starting `ai:`).

This repo is mounted as a git submodule at `static/ai` in the mco.dev Hugo site.
