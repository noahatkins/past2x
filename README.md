<img src="assets/logo.svg" width="88" alt="">

# Past2x

Watch YouTube at any speed up to 16x. Free, open source, one slider.

![The Past2x popup set to 3x](store/screenshot-1.png)

- Drag the slider from 0.25x to 16x, or click the number and type an exact speed
- Your speed carries over to every video and is remembered after a restart
- See how long 10 minutes of video takes at your speed
- Works in light and dark mode
- No tracking, no account, no network requests

Ads play at normal speed, and a speed you pick in YouTube's own menu is respected.

## Why I made this

YouTube stops at 2x unless you pay for Premium, and even Premium stops at 4x. But Chrome can already play video at up to 16x, so all that was missing was a slider.

It was pretty easy to make, so I'm giving it away. Hopefully it helps you get through more of what you want to watch, faster.

Noah

If it saves you some time, you can [buy me a coffee](https://ko-fi.com/noahatkins).

## Install from source

1. Download this repository and unzip it.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the `extension` folder.
4. Refresh any YouTube tabs you have open.

Needs Chrome 123 or later.

## How it works

`content.js` sets the standard `playbackRate` property on the page's video and puts it back if YouTube resets it. `popup.js` saves your chosen speed to local extension storage. There is no build step and there are no dependencies.

## Test

```
pip install playwright && playwright install chromium
python tests/test_extension.py
```

The tests use a stand-in page, so try changes on YouTube itself too.

## Release

Update `version` in `extension/manifest.json`, then push a matching tag such as `v1.0.1`. GitHub Actions attaches `past2x.zip`, ready for the Chrome Web Store, to a new release.

## Contributing

Issues and pull requests are welcome. Please keep it small: no trackers, no new permissions without a good reason.

## License and credits

Code is [MIT](LICENSE). The bundled [Overpass](https://github.com/RedHatOfficial/Overpass) font is under the [SIL Open Font License](extension/fonts/OFL.txt). See the [privacy policy](PRIVACY.md).

Past2x is not affiliated with or endorsed by YouTube or Google. YouTube is a trademark of Google LLC.
