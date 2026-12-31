// Donation page. The support button stays hidden while this is empty.
const SUPPORT_URL = "https://ko-fi.com/noahatkins";

const MIN = 0.25, MAX = 16;
const $ = (id) => document.getElementById(id);
const slider = $("slider"), readout = $("speed"), presets = $("presets");
let speed = 1;

// The slider moves through this list one step at a time. Steps are fine up to
// 4x and coarser above it, so the everyday speeds get most of the track.
const SPEEDS = [];
for (const [from, to, step] of [[0.25, 4, 0.05], [4.25, 8, 0.25], [8.5, 16, 0.5]]) {
  for (let i = 0; i <= Math.round((to - from) / step); i++) {
    SPEEDS.push(Math.round((from + i * step) * 100) / 100);
  }
}
slider.max = SPEEDS.length - 1;

const nearest = (s) => SPEEDS.reduce(
  (best, x, i) => (Math.abs(x - s) < Math.abs(SPEEDS[best] - s) ? i : best), 0);

// Where a speed sits on the track, allowing for the width of the thumb.
const position = (s) => {
  const p = nearest(s) / (SPEEDS.length - 1);
  return `calc(var(--thumb) / 2 + ${p} * (100% - var(--thumb)))`;
};

function timeAt(s) {
  const total = Math.round(600 / s);
  const min = Math.floor(total / 60), sec = total % 60;
  return [min && `${min} min`, sec && `${sec} sec`].filter(Boolean).join(" ");
}

function show(s) {
  speed = s;
  readout.value = s;
  slider.value = nearest(s);
  slider.setAttribute("aria-valuetext", `${s}x`);
  slider.style.setProperty("--fill", position(s));
  for (const b of presets.children) b.setAttribute("aria-pressed", Number(b.dataset.speed) === s);
  $("time").textContent = `10 min plays in ${timeAt(s)}`;
  $("reset").disabled = s === 1;
}

function set(s) {
  s = Math.round(Math.min(MAX, Math.max(MIN, s)) * 100) / 100;
  show(s);
  chrome.storage.local.set({ speed: s });
}

for (const s of [1, 2, 3]) {
  const b = document.createElement("button");
  b.textContent = `${s}x`;
  b.dataset.speed = s;
  b.onclick = () => set(s);
  presets.append(b);
}

slider.oninput = () => set(SPEEDS[slider.valueAsNumber]);
$("reset").onclick = () => set(1);

readout.onfocus = () => readout.select();
readout.onchange = () => {
  const typed = parseFloat(readout.value.replace(",", "."));
  if (Number.isFinite(typed)) set(typed);
  else show(speed);
};
readout.onkeydown = (e) => { if (e.key === "Enter") readout.blur(); };

$("info-toggle").onclick = (e) => {
  const open = $("info").hidden;
  $("info").hidden = !open;
  e.currentTarget.setAttribute("aria-expanded", open);
};

if (SUPPORT_URL) {
  $("support").href = $("support-note").querySelector("a").href = SUPPORT_URL;
  $("support").hidden = $("support-note").hidden = false;
}

// The ID is the store ID once installed from the Chrome Web Store.
$("review").href = `https://chromewebstore.google.com/detail/${chrome.runtime.id}/reviews`;

$("version").textContent = chrome.runtime.getManifest().version;
chrome.storage.local.get("speed").then((s) => show(s.speed || 1));
