// Rewrites GitHub issue and pull request tab titles to "repo#123: Title".
//
// GitHub's own titles look like:
//   "Fix the thing · Issue #123 · owner/repo"
//   "Fix the thing by someone · Pull Request #123 · owner/repo"
// The "Issue #123" and "owner/repo" parts are dropped because the prefix
// already carries them.

const PATH_RE = /^\/([^/]+)\/([^/]+)\/(?:issues|pull)\/(\d+)(?:\/|$)/;

function rewriteTitle(title, pathname) {
  const match = PATH_RE.exec(pathname);
  if (!match) return null;

  const [, owner, repo, number] = match;
  const prefix = `${repo}#${number}:`;
  if (title.startsWith(prefix)) return null;

  const parts = title
    .split(" · ")
    .filter(
      (part) =>
        !/^(Issue|Pull Request) #\d+$/.test(part) && part !== `${owner}/${repo}`,
    );
  return parts.length > 0 ? `${prefix} ${parts.join(" · ")}` : prefix;
}

function apply() {
  const next = rewriteTitle(document.title, location.pathname);
  if (next !== null && next !== document.title) document.title = next;
}

// GitHub navigates without full page loads and sets the title afterwards, so
// watch the <head> for title changes. Our own write doesn't loop, because
// rewriteTitle returns null once the prefix is present.
if (typeof document !== "undefined") {
  new MutationObserver(apply).observe(document.head, {
    childList: true,
    subtree: true,
    characterData: true,
  });
  apply();
}

if (typeof module !== "undefined") module.exports = { rewriteTitle };
