# Managing posters

All posters live in `posters.js` (same folder). The site shows every poster except those with `enabled: false`.

- **Add**: copy an entry, paste it before the final `];`, change the fields (give it a unique `id`, put a comma after the previous entry).
- **Disable**: set `enabled: false`. **Re-enable**: `enabled: true`. The count, filters and search update automatically.
- **Presenter**: the first author is shown by default. To change it, set `presenter: "Full Name"`.
- **Optional fields**: `award` ("Highlight", "Spotlight"), `link` (paper URL, `""` for none), `note`.

Helper: `powershell -File tools/add_poster.ps1` asks for the fields and appends an entry.

## On GitHub Pages
Edit `docs/data/posters.js` directly on github.com (pencil icon), commit, and the site updates in ~1 minute.

- **Status**: status: "confirmed" or "pending" (badge on the card).

- **Featured**: posters with an ward appear under "Featured papers" on the home page; add eatured: true to feature any other poster.
