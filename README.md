# burkett.blog

Source for my blog (Hugo, terminal theme) on GitHub Pages. This file is only the repo's
front page. It is not published on the site, so edit it freely.

## Folders
| Folder | What goes in it |
|---|---|
| `content/posts/` | Blog posts: one `.md` file per post |
| `content/pic/` | Pictures. Published at `https://burkett.blog/pic/<filename>` |
| `templates/` | `new-post.md`, the starting template. NOT published on the website |
| `static/` | robots.txt, security.txt, flag.txt, favicon |

## Publish a post (no tools needed)
1. On github.com open the repo, then `content/posts/`, then **Add file > Upload files**.
2. Drop in your `.md` file and click **Commit changes**.
3. If it uses pictures, do the same in `content/pic/`.
4. About a minute later it is live: on the home page (newest first), in search, and under its tags.

Start each post from `templates/new-post.md` (copy it, rename it, fill it in).
Reference a picture like this: `![what it shows](/pic/my-image.png)`
Use hyphens in file names, no spaces. Names are case-sensitive: `Shield.png` is not `shield.png`.

## How posts are dated and ordered
Newest first, by date and time. A post's date is, in order: `date:` in its front matter,
a date at the start of the file name (`2026-12-18-my-post.md`), or else the moment you
FIRST uploaded it (editing it later does not move it).

## Preview locally
    hugo server -D
