// Downloads: Der Knopf holt sich immer die neueste APK aus den GitHub Releases.
//
// Neues Release: im Repo nur ein Release mit angehängter .apk (und SHA256SUMS) anlegen.
// Vorabversionen zählen mit. An der Website ist nichts zu ändern.
//
// Beim Laden wird https://api.github.com/repos/Lumen-Ink/<repo>/releases abgefragt (nicht
// /releases/latest, das übergeht Vorabversionen). Klappt das nicht (offline, Limit von 60 Abfragen
// je Stunde, noch keine APK), bleibt der Link aus der Seite stehen: .../<repo>/releases.
//
// Neue App: unten eintragen und auf den Seiten einen Platzhalter data-download="<name>" mit dem
// Link zur Release-Seite anlegen.
(() => {
  const repos = { launcher: "launcher", telefon: "phone", tastatur: "keyboard" };
  const text = document.documentElement.lang === "en"
    ? { download: name => `Download ${name}`, version: "Version", prerelease: "Pre-release", file: "File", sums: "Checksum (SHA256SUMS)" }
    : { download: name => `${name} herunterladen`, version: "Version", prerelease: "Vorabversion", file: "Datei", sums: "Prüfsumme (SHA256SUMS)" };

  // Nur Dateien aus den Releases des passenden Repos werden verlinkt.
  const assetUrl = (repo, asset) => {
    const url = String((asset || {}).browser_download_url || "");
    const prefix = `https://github.com/Lumen-Ink/${repo}/releases/download/`;
    return url.startsWith(prefix) && /^[\w.+-]+\/[\w.+-]+$/.test(url.slice(prefix.length)) && new URL(url).href === url ? url : null;
  };

  const newest = (repo, releases) => releases
    .filter(release => !release.draft)
    .sort((a, b) => String(b.published_at).localeCompare(String(a.published_at)))
    .map(release => {
      const assets = release.assets || [];
      const apk = assets.find(a => /\.apk$/i.test(a.name) && assetUrl(repo, a));
      return apk && {
        url: assetUrl(repo, apk), file: apk.name, tag: String(release.tag_name), prerelease: release.prerelease === true,
        sums: assetUrl(repo, assets.find(a => a.name === "SHA256SUMS")),
      };
    })
    .find(Boolean);

  const add = (parent, tag, content, className) =>
    parent.appendChild(Object.assign(document.createElement(tag), { textContent: content, className }));

  const show = (slot, release) => {
    slot.replaceChildren();
    // Kein target: Der Browser lädt die Datei direkt, die Seite bleibt offen.
    add(slot, "a", text.download(slot.dataset.name), "btn filled").href = release.url;
    add(slot, "span", `${text.version} ${release.tag.replace(/^v/, "")}${release.prerelease ? ` · ${text.prerelease}` : ""}`, "meta");
    add(slot, "span", `${text.file}: ${release.file}`, "meta");
    if (release.sums) add(add(slot, "span", "", "meta"), "a", text.sums, "").href = release.sums;
  };

  const requests = {};
  document.querySelectorAll("[data-download]").forEach(slot => {
    const repo = repos[slot.dataset.download];
    if (!repo) return;
    requests[repo] = requests[repo] || fetch(`https://api.github.com/repos/Lumen-Ink/${repo}/releases?per_page=20`,
      { headers: { Accept: "application/vnd.github+json" } })
      .then(response => response.ok ? response.json() : Promise.reject(new Error(String(response.status))))
      .then(releases => newest(repo, releases));
    // Bei jedem Fehler bleibt der Link zur Release-Seite stehen.
    requests[repo].then(release => { if (release) show(slot, release); }).catch(() => {});
  });
})();
