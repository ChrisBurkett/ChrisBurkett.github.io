# My blog (Hugo, terminal theme)

## Preview locally
    hugo server -D

## New post
    hugo new content posts/my-post.md
Edit it, set `draft: false`, commit, push.

## Publish on GitHub Pages
1. Create a GitHub repo (e.g. `myblog`) and push this folder to `main`.
2. Repo Settings -> Pages -> Source: **GitHub Actions**.
3. Every push to `main` rebuilds and deploys (see `.github/workflows/hugo.yml`).

## Custom domain (optional)
Add a file `static/CNAME` containing your domain, set the DNS A records to
185.199.108.153 / .109.153 / .110.153 / .111.153 and a `www` CNAME to
`<user>.github.io`, then enter the domain in Settings -> Pages.
Update `baseURL` in `hugo.toml`.

## Customize
- Header handle and site name: `hugo.toml`
- Colors/fonts: `assets/css/style.css` (variables at the top)
- Thumbnails: add `image: "/img/foo.jpg"` to a post's front matter (file in `static/img/`)
