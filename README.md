# Morgan Sovanmuny Im | Portfolio

A personal portfolio for showcasing projects, the work behind them, and how to get in touch.

## Preview locally

From the repository root, run `python -m http.server 8000` and open http://localhost:8000. The browser loads React and React DOM from esm.sh, so the preview needs internet access. There is no build step.

## Add your work

Edit `content.js` to update the profile, résumé URL, projects, and process steps. Give each project a unique ID, a title, category tags, and a short summary of your contribution and its outcome. For a cover, supply its repository-relative URL, intrinsic dimensions, and descriptive alt text. Pair an optional destination `url` with a `linkLabel` such as “View project” or “View case study”. Category filters appear when the published projects have at least two distinct tags.

## Publish to GitHub Pages

After committing and pushing to `main`, open the repository's **Settings → Pages**. Select **Deploy from a branch**, then choose `main` and `/(root)`. GitHub displays the site URL after deployment. For this repository, the default project URL is https://morgansovanmunyim.github.io/morgansovanmunyim/.
