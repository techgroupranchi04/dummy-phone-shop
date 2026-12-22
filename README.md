# Dummy Phone Shop

A responsive static storefront for browsing a small collection of phones. The site uses plain HTML, CSS, and JavaScript, so it has no build step or package dependencies.

## Run locally

Open `index.html` in a browser, or serve the repository root with any static file server.

## GitHub Pages

The GitHub Actions workflow in `.github/workflows/pages.yml` deploys the repository root to GitHub Pages whenever changes are pushed to `main`, and can also be started manually.

After merging the site into `main`, open **Settings → Pages** in the repository and choose **GitHub Actions** as the build and deployment source. The workflow publishes the site; a separate `gh-pages` branch is not required.
