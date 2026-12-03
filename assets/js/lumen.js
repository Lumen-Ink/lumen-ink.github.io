// Uhr-Zeichnung, Download-Links und Theme-Wahl. Ohne JavaScript bleibt alles lesbar.
(() => {
  document.documentElement.classList.add("js");
  const lang = document.documentElement.lang || "de";
  const two = n => String(n).padStart(2, "0");
  const text = lang === "en"
    ? { time: "The drawn clock shows the time:", date: "The drawn clock shows the date:", toTime: "Show time", toDate: "Show date", download: name => `Download ${name}`, prerelease: "Pre-release", file: "File" }
    : { time: "Die gezeichnete Uhr zeigt die Uhrzeit:", date: "Die gezeichnete Uhr zeigt das Datum:", toTime: "Uhrzeit zeigen", toDate: "Datum zeigen", download: name => `${name} herunterladen`, prerelease: "Vorabversion", file: "Datei" };

  // Gezeichnete Uhr: zeigt die Uhrzeit dieses Browsers; Knopf oder Tippen auf die Zeichnung wechselt zum Datum.
  document.querySelectorAll("[data-clock]").forEach(figure => {
    const [top, bottom, date, say, status, toggle] = ["top", "bottom", "date", "say", "status", "toggle"]
      .map(k => figure.querySelector(`[data-${k}]`));
    let showDate = false;
    const draw = () => {
      const now = new Date();
      const day = now.toLocaleDateString(lang, { weekday: "short", day: "numeric", month: "long" });
      top.textContent = two(showDate ? now.getDate() : now.getHours());
      bottom.textContent = two(showDate ? now.getMonth() + 1 : now.getMinutes());
      date.textContent = day;
      // Die großen Ziffern sind für Screenreader ausgeblendet; dieser Satz liest sie verständlich vor.
      say.textContent = showDate ? `${text.date} ${day}` : `${text.time} ${top.textContent}:${bottom.textContent}`;
      toggle.textContent = showDate ? text.toTime : text.toDate;
    };
    const flip = () => { showDate = !showDate; draw(); status.textContent = say.textContent; };
    toggle.addEventListener("click", flip);
    figure.querySelector(".screen").addEventListener("click", flip);
    draw();
    setInterval(() => { if (!document.hidden) draw(); }, 10000);
  });

  // Downloads: Angaben stehen nur in downloads.js. Ohne gültige APK-Adresse bleibt „bald verfügbar“ stehen.
  const apkUrl = /^https:\/\/github\.com\/Lumen-Ink\/[\w.-]+\/releases\/download\/[\w.+-]+\/([\w.+-]+\.apk)$/;
  const parse = value => {
    const match = typeof value === "string" && apkUrl.exec(value);
    // new URL() löst „..“ auf; weicht das Ergebnis ab, zeigt die Adresse woandershin.
    return match && new URL(value).href === value ? { href: value, file: match[1] } : null;
  };
  const add = (parent, tag, content, className = "") =>
    parent.appendChild(Object.assign(document.createElement(tag), { textContent: content, className }));
  document.querySelectorAll("[data-download]").forEach(slot => {
    const entry = (window.LUMEN_DOWNLOADS || {})[slot.dataset.download] || {};
    const target = parse(entry.url);
    if (!target) return;
    slot.replaceChildren();
    // Kein target: Der Browser lädt die Datei direkt, die Seite bleibt offen.
    add(slot, "a", text.download(slot.dataset.name), "btn filled").href = target.href;
    if (entry.prerelease === true) add(slot, "span", text.prerelease, "meta");
    if (entry.file === target.file) add(slot, "span", `${text.file}: ${entry.file}`, "meta");
    if (/^[0-9a-f]{64}$/i.test(entry.sha256)) add(slot, "span", `SHA-256: ${entry.sha256}`, "meta");
  });

  // Theme-Wahl: färbt nur die Zeichnung.
  const buttons = document.querySelectorAll("[data-theme-colors]");
  buttons.forEach(button => button.addEventListener("click", () => {
    const phone = document.getElementById("phone");
    button.dataset.themeColors.split(" ").forEach((c, i) => phone.style.setProperty(`--t${i + 1}`, `var(--${c})`));
    buttons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
  }));
})();
