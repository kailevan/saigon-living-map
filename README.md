# Saigon Living Map

Interactive map for choosing where to live in Ho Chi Minh City during an RMIT Saigon South exchange semester (Feb–May 2027): areas with pros and cons, commute to campus, the RMIT shuttle, rush hour, favourite shops, gym, pools, and a snapshot of apartments (Jhouse + Airbnb) within budget.

- Plain HTML/CSS/JS, no build step. Open `index.html` or serve the folder.
- `data/places.js`: areas, places, rush-hour table (hand-edited).
- `data/listings.js`: generated apartment snapshot (`tools/build_listings.py`). Listings change daily, so refresh before relying on it.
- Map tiles © OpenStreetMap contributors, © CARTO. Not affiliated with RMIT, Jhouse or Airbnb.
