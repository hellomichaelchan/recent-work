# Michael Chan · Portfolio

A plain static website: no build step, no frameworks. Open `index.html` in a browser to preview it on your computer.

## What's in this folder

| File | What it does |
| --- | --- |
| `content.js` | Every word on the site: your name, bio, email, LinkedIn, project titles, credits, descriptions, and which images each page shows. **This is the file you edit.** |
| `index.html` | Layout, styling and behaviour. You shouldn't need to touch it. |
| `images/` | One folder per project (`images/project-one/`, ...), plus `images/about/portrait.jpg` for the More Info page. Each file is named for the slot it fills: `cover.jpg`, `hero.jpg`, `image-1.jpg`, `slide-1.jpg` and so on. |

## Put it on GitHub

1. On github.com, create a new repository (for example `portfolio`).
2. On the empty repository page, click **uploading an existing file**.
3. Unzip the download, open the `michael-chan-portfolio` folder, select everything inside it (`index.html`, `content.js`, `README.md` and the `images` folder) and drag it onto the upload area.
4. Click **Commit changes**.

GitHub's web upload takes files up to 25 MB and 100 files at a time. The largest file here is 18.8 MB (the AMP hero video) and there are 55 files, so one upload does it.

## Put it on Vercel

1. On vercel.com, choose **Add New... → Project** and import the GitHub repository.
2. Set **Framework Preset** to **Other**. Leave Build Command and Output Directory empty.
3. Click **Deploy**.

From then on, every change you commit on GitHub goes live on its own in about a minute.

## Editing words

Open `content.js` on GitHub, click the pencil icon, change the text, and click **Commit changes**.

- Text sits between backticks: `` `like this` ``. Apostrophes and quotes are fine inside, so type naturally.
- Don't type a backtick inside text.
- Keep the commas between items.
- In a description, a blank line starts a new paragraph.
- The order of projects in `P` is the order on the homepage.

## Changing images

Upload a new file into the project's folder with the **same file name** as the one it replaces (on GitHub: open the folder, **Add file → Upload files**).

- Pictures are `.jpg`.
- Any picture slot can also loop a video: add an `.mp4` with the same name next to the `.jpg` (for example `cover.jpg` + `cover.mp4`). The `.jpg` shows while the video loads, and for visitors who turn motion off.
- Where no file exists yet, the site shows generated placeholder art labelled with the file name and shape to make.
