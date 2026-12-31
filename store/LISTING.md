# Chrome Web Store listing

Copy each value into the matching field at https://chrome.google.com/webstore/devconsole

## Package
Upload `past2x.zip`. The name and summary come from the manifest:
- Name: Past2x: Custom Speed for YouTube
- Summary: YouTube charges for speeds past 2x. Past2x is free: set any speed up to 16x with one simple slider.

## Store listing

**Description**

YouTube stops at 2x unless you pay for Premium, and even Premium stops at 4x. Past2x lets you set any speed up to 16x, for free, with one simple slider.

Drag to any speed from 0.25x to 16x, click a button, or type an exact speed. Past2x remembers your choice and uses it on every video until you change it.

What you get:
• A slider up to 16x, with 1x, 2x and 3x buttons
• Exact speeds, such as 2.35x, typed straight in
• A quick look at how long 10 minutes of video takes at your speed
• One click back to normal
• Light and dark mode

Good to know:
• Ads play at normal speed.
• If a very fast video stutters, lower its quality.
• After installing, refresh any YouTube tabs you already have open.

Private by design: no tracking, no account, no network requests. Past2x is open source, so you can read every line at https://github.com/noahatkins/past2x

Past2x is not affiliated with or endorsed by YouTube or Google. YouTube is a trademark of Google LLC.

**Category:** Tools
**Language:** English

**Images**
- Store icon: `extension/icons/128.png`
- Screenshots: `store/screenshot-1.png`, `screenshot-2.png`, `screenshot-3.png`
- Small promo tile: `store/promo-small.png`
- Marquee promo tile: `store/promo-marquee.png`

**Homepage URL:** https://github.com/noahatkins/past2x
**Support URL:** https://github.com/noahatkins/past2x/issues

## Privacy practices

**Single purpose**
Past2x lets the user set the playback speed of YouTube videos.

**Why `storage`**
Saves the one speed the user chose, so it applies to the next video and after a restart.

**Why host access (youtube.com, youtube-nocookie.com)**
The content script must run on YouTube pages and embedded YouTube players to set the speed of the video element. It reads no personal content and sends nothing anywhere.

**Remote code:** No, I am not using remote code.
**Data usage:** Leave every data type unticked, then tick the certifications after reading them.
**Privacy policy URL:** https://github.com/noahatkins/past2x/blob/main/PRIVACY.md

## Distribution
Free, public, all regions.
