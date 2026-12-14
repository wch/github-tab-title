# GitHub Tab Title

A Chrome extension that puts the repo name and issue or pull request number at
the start of GitHub tab titles, so you can tell tabs apart at a glance.

| GitHub's title                                         | With this extension              |
| ------------------------------------------------------ | -------------------------------- |
| `Fix the thing · Issue #4123 · rstudio/shiny`          | `shiny#4123: Fix the thing`      |
| `Add foo by winston · Pull Request #4123 · rstudio/shiny` | `shiny#4123: Add foo by winston` |

Other GitHub pages keep their normal titles. The extension asks for no
permissions beyond running on `github.com`, and collects no data.

## Install

1. Download [github-tab-title.zip](https://github.com/wch/github-tab-title/releases/latest/download/github-tab-title.zip)
   from the latest release.
2. Unzip it somewhere you'll keep it, such as your home directory. Chrome loads
   the extension from that folder, so if you delete the folder the extension
   stops working.
3. Open `chrome://extensions`.
4. Turn on **Developer mode** (top right).
5. Click **Load unpacked** and choose the unzipped `github-tab-title` folder.

This works in other Chromium browsers too (Edge, Brave, Arc, Vivaldi), through
their own extensions page.

## Update

1. Download the latest zip and unzip it over the old folder, replacing its files.
2. Open `chrome://extensions` and click the reload icon on the
   **GitHub Tab Title** card.

## Releasing a new version

1. Bump `version` in `manifest.json` and commit.
2. Tag and push: `git tag v1.2.3 && git push origin v1.2.3`.

The release workflow checks that the tag matches the manifest version, builds
`github-tab-title.zip`, and publishes a GitHub release with it attached.
