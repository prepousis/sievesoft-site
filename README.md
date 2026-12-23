# Sievesoft website

A static, single-page site: plain HTML, CSS and JavaScript with no build step.
It follows the same structure as the Sievestone site and shares its font, colors and sieve mark.

```
index.html        all page content
css/main.css      all styles (color and font tokens at the top; breakpoints at 1100, 900 and 640 px)
js/main.js        phone menu, footer year, the Sieve of Eratosthenes in the hero
google*.html      proves ownership to Google Search Console; keep it, or access is lost
assets/img/       favicon (the sieve mark), logo for search engines, link-sharing image
assets/fonts/     Outfit font (SIL Open Font License), self-hosted
```

The site sets no cookies and loads nothing from other servers.

## Preview locally

Run this from inside this folder. `--bind 127.0.0.1` keeps the preview on this computer only.

```
python -m http.server 8770 --bind 127.0.0.1
```

Then open http://127.0.0.1:8770.

## Publish on GitHub Pages

1. Create a repository on GitHub and push these files to the `main` branch.
2. In the repository: Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at `https://<account>.github.io/<repository>/` after a minute or two.

All paths are relative, so the site works both at that address and on a custom domain.

### Custom domain (for example www.sievesoft.com)

1. Settings > Pages > Custom domain: enter the domain. GitHub adds a `CNAME` file to the repository.
2. At the DNS provider, add a `CNAME` record for `www` pointing to `<account>.github.io`.
   For the bare domain, add `A` records to GitHub's Pages addresses (listed in GitHub's Pages documentation).
3. Tick "Enforce HTTPS" once the certificate has been issued.

## Editing content

All text lives in `index.html`. The contact email, addresses and phone numbers are in the
`<footer>` block at the bottom.
