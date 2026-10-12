# Classroom Group Maker

A single-file web app for randomly grouping students, with a "Who's Next?" picker and projector view. No build step and no external dependencies: everything (HTML, CSS, and JavaScript) lives in `index.html`.

## Where your rosters are saved

- **Signed out:** rosters, photos and colours are stored in this browser (`localStorage` and `indexedDB`), so each computer has its own copy.
- **Signed in** (the **Sign in** button at the top): the same username and password as Surge Showdown. Every change is also saved to that account, so every computer you sign in on shows the same rosters, photos and colours. Changes made on another computer show up within a minute, or as soon as you come back to the page.
  - The account lives on the Surge Showdown game server (`surge-showdown.placerita.workers.dev`, the `Library` Durable Object in that repository). If that Worker is ever deleted, sign-in here stops working, but everything already on a computer stays there.
  - The first computer you sign in on sends its rosters up. If a computer has different rosters from the account when you sign in, the page asks which ones to keep.
  - There is no password reset, so write the password down.

**Backup ↓** still works either way: it downloads a copy of this page with your rosters and photos built in.

## Editing

Open `index.html` in any text editor and save. There's nothing to build or compile. To preview changes locally, just open the file in a browser, or run a tiny local server from this folder:

```
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## Deployment

This site is deployed on [Cloudflare Pages](https://pages.cloudflare.com/), connected to this GitHub repository. Every push to the `main` branch automatically redeploys the live site. No build command or output directory configuration is needed (it's a single static HTML file).

Previously hosted on Netlify.
