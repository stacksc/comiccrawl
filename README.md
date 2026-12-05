# ComicCrawl

Find comic book shows, toy and collectible shows, anime and pop-culture conventions near you. Search by ZIP, radius, state and date, on a map.

Read-only: every listing is checked against the organizer's own page (many are marked "Unconfirmed date" where the date comes from a convention calendar instead). No scraping, no accounts, no marketplace.
Data lives in `data/source/seed_shows.yaml`; add a batch with `python data/merge_seed.py batch.yaml --write`, then `python data/build_db.py`.

Deploy: `fly deploy -a comiccrawl --ha=false`.
