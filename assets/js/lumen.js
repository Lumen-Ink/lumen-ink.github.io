// Uhr-Zeichnung und Theme-Wahl. Ohne JavaScript bleibt alles lesbar.
(() => {
  document.documentElement.classList.add("js");
  const lang = document.documentElement.lang || "de";
  const two = n => String(n).padStart(2, "0");
  const text = lang === "en"
    ? { time: "The drawn clock shows the time:", date: "The drawn clock shows the date:", toTime: "Show time", toDate: "Show date" }
    : { time: "Die gezeichnete Uhr zeigt die Uhrzeit:", date: "Die gezeichnete Uhr zeigt das Datum:", toTime: "Uhrzeit zeigen", toDate: "Datum zeigen" };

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

  // Theme-Wahl: färbt nur die Zeichnung.
  const buttons = document.querySelectorAll("[data-theme-colors]");
  buttons.forEach(button => button.addEventListener("click", () => {
    const phone = document.getElementById("phone");
    button.dataset.themeColors.split(" ").forEach((c, i) => phone.style.setProperty(`--t${i + 1}`, `var(--${c})`));
    buttons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
  }));
})();
