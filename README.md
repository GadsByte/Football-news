# Extra Time

An independent Football Manager magazine covering two separate careers. All results and player profiles belong to the saves. The artwork is AI-generated editorial illustration.

## Cloudflare Pages

Connect this repository, select main, framework None, build command `node build.mjs`, output directory `dist`. Use Node 22 or newer. No dependencies, secrets or database needed.

## Editing

Edit stories.mjs and put matching WebP files in images/. The first story leads the home page, the next three form the headlines and the rest appear below. Keep slugs unique and stable for bookmarks. Use plain text separated by blank lines for paragraphs. Run `node build.mjs` and serve with `python3 -m http.server 8000 -d dist`. Open http://localhost:8000. Only dist is public on Pages.

Search runs locally. Saved stories use the reader’s browser storage.
