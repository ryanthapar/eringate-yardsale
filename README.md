# Eringate Annual Community Yard Sale

Website for the Eringate (Etobicoke) community yard sale, presented by the Monica Thapar Team.

- **When:** Saturday, May 29, 8:00 AM – 2:00 PM
- **Where:** Eringate, Etobicoke (Eglinton Ave W, Renforth Dr, Rathburn Rd, The East Mall)
- **Register by:** March 25, 2027
- **Coordinator:** Michelle Goddard, (647) 699-7423, michelle@thaparteam.ca

The site will explain the event, let homeowners register, and carry event updates as they are released.

## Maintaining the site

Plain static site (no build step), served by GitHub Pages from `main`.

- **Post an update:** add an entry to the top of `updates.json` (`date` as `YYYY-MM-DD`, `title`, `body`) and commit to `main`.
- **Registration form (free to register):** set `FORM_URL` at the top of `script.js` to the Google Form link. It is embedded automatically, with an "open in new tab" fallback. Until set, visitors see a call/email message. The form hides itself after the March 25, 2027 deadline.
- **Route map:** add the image (e.g. `route-map.png`) to the repo and set `ROUTE_MAP_FILE` in `script.js`. It shows from May 22, 2027.
- **Local preview:** `python3 -m http.server` then open http://localhost:8000.

**Note:** when you change `style.css` or `script.js`, bump the `?v=` value on their links in `index.html` so browsers don't serve a cached copy.
