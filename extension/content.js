// speed === null means "hands off": YouTube controls the speed as normal.
let speed = null;
let menuUsedAt = 0; // last time YouTube's own speed controls were used

const isAd = (v) => !!v.closest(".ad-showing");

function apply(v) {
  if (speed === null || !(v instanceof HTMLVideoElement)) return;
  const want = isAd(v) ? 1 : speed; // ads play at normal speed
  if (v.playbackRate !== want) v.playbackRate = want;
}

function setSpeed(rate) {
  speed = rate === 1 ? null : rate;
  document.querySelectorAll("video").forEach((v) => {
    if (speed === null) v.playbackRate = 1;
    else apply(v);
  });
}

// Media events don't bubble, but they can be captured at the document. This
// covers videos YouTube loads later without a page refresh.
for (const type of ["loadedmetadata", "playing", "timeupdate"]) {
  document.addEventListener(type, (e) => apply(e.target), true);
}

document.addEventListener("ratechange", (e) => {
  const v = e.target;
  if (speed === null || !(v instanceof HTMLVideoElement)) return;
  // A speed picked with YouTube's own controls wins. Any other change is
  // YouTube resetting the speed by itself, so put ours back.
  if (!isAd(v) && v.playbackRate !== speed && Date.now() - menuUsedAt < 1000) {
    setSpeed(v.playbackRate);
    chrome.storage.local.set({ speed: v.playbackRate });
  } else {
    apply(v);
  }
}, true);

for (const type of ["pointerdown", "pointerup", "click", "input"]) {
  document.addEventListener(type, (e) => {
    if (e.target.closest?.(".ytp-settings-menu")) menuUsedAt = Date.now();
  }, true);
}
// YouTube's built-in < and > shortcuts.
document.addEventListener("keydown", (e) => {
  if (e.key === "<" || e.key === ">") menuUsedAt = Date.now();
}, true);

chrome.storage.local.get("speed").then((s) => {
  if (s.speed && s.speed !== 1) setSpeed(s.speed);
});
chrome.storage.onChanged.addListener((c) => {
  const next = c.speed?.newValue ?? 1;
  if (c.speed && next !== (speed ?? 1)) setSpeed(next);
});
