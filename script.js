// コピーライトの年号を自動更新
document.getElementById("year").textContent = new Date().getFullYear();

// アクセントカラー（--accent / --accent-soft）の切り替え
const accentBtn = document.getElementById("accent-btn");
const accentStatus = document.getElementById("accent-status");
const palettes = [
  { label: "ブルー", accent: "#2563eb", soft: "#eff6ff" },
  { label: "ティール", accent: "#00a0a0", soft: "#e6f7f7" }
];
let idx = 0;

accentBtn.addEventListener("click", () => {
  idx = (idx + 1) % palettes.length;
  document.documentElement.style.setProperty("--accent", palettes[idx].accent);
  document.documentElement.style.setProperty("--accent-soft", palettes[idx].soft);
  accentStatus.textContent = "現在：" + palettes[idx].label;
});
