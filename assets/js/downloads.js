// Einzige Stelle für die Downloads. Leere url = die Seiten zeigen „bald verfügbar“.
//   url        https://github.com/Lumen-Ink/<repo>/releases/download/<tag>/<datei>.apk
//   prerelease true zeigt „Vorabversion“
//   file       Dateiname, genau wie am Ende der url
//   sha256     Prüfsumme der Datei (64 Hex-Zeichen)
// Leere oder unpassende Angaben werden nicht angezeigt.
window.LUMEN_DOWNLOADS = {
  launcher: { url: "https://github.com/Lumen-Ink/launcher/releases/download/v0.1.0/Lumen-Launcher-0.1.0.apk", prerelease: true, file: "Lumen-Launcher-0.1.0.apk", sha256: "6b57c7824a5bd48e1f98a4350716841ffb0733358a4c656dcfcfe9f69380614d" },
  telefon: { url: "https://github.com/Lumen-Ink/phone/releases/download/v0.1.0/Lumen-Telefon-0.1.0.apk", prerelease: true, file: "Lumen-Telefon-0.1.0.apk", sha256: "a68eaacb3e9b45b6c89fa03ea98eaa37989fccc398a22e3ef0f5f25c53dfb8ff" }
};
