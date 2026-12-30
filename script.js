const lines = [
  "[00:01] Mounting virtual DOM hooks...",
  "[00:02] Reading localStorage keys (0 protected)",
  "[00:03] Checking WebGL shader pipeline... mismatch",
  "[00:04] Locking layout compositor thread...",
  "[00:05] Warning: anomalous frame delta detected"
];

const bar = document.getElementById("bar");
const log = document.getElementById("log");
const banner = document.getElementById("banner");
const title = document.getElementById("title");
const btn = document.getElementById("retryBtn");

let pct = 0;
let idx = 0;

const timer = setInterval(() => {
  pct = Math.min(100, pct + 11);
  bar.style.width = pct + "%";

  if (idx < lines.length && pct >= (idx + 1) * 18) {
    log.textContent += (log.textContent ? "\n" : "") + lines[idx++];
  }

  if (pct === 100) {
    clearInterval(timer);
    title.textContent = "Diagnostic failed";
    banner.style.display = "block";
    document.body.style.filter = "contrast(1.15) hue-rotate(25deg)";
  }
}, 450);

btn.addEventListener("click", () => {
  const dx = Math.random() * 90 - 45;
  const dy = Math.random() * 50 - 25;
  btn.style.transform = `translate(${dx}px, ${dy}px)`;
});