"""Loads the extension in Chromium against a stand-in YouTube page.

pip install playwright && playwright install chromium
python tests/test_extension.py
"""
import base64, os, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
EXT = ROOT / "extension"
CLIP = base64.b64encode((ROOT / "tests/clip.webm").read_bytes()).decode()
PAGE = f"""<div id=player class=html5-video-player>
<video muted autoplay loop src="data:video/webm;base64,{CLIP}"></video>
<div class=ytp-settings-menu><button id=menu
 onclick="document.querySelector('video').playbackRate=1.5">1.5</button></div></div>"""


def launch(p, **kw):
    exe = os.environ.get("CHROMIUM")
    kw.update({"executable_path": exe} if exe else {"channel": "chromium"})
    c = p.chromium.launch_persistent_context(
        "", headless=True,
        args=[f"--disable-extensions-except={EXT}", f"--load-extension={EXT}"], **kw)
    c.route("https://www.youtube.com/**", lambda r: r.fulfill(body=PAGE, content_type="text/html"))
    q = c.new_page()
    q.goto("chrome://extensions")
    ext_id = q.evaluate("""new Promise(r => chrome.developerPrivate.getExtensionsInfo({}, r))
        .then(a => a.find(x => x.name.startsWith('Past2x')).id)""")
    q.goto(f"chrome-extension://{ext_id}/popup.html")
    return c, q


def main():
    with sync_playwright() as p:
        c, popup = launch(p)
        errors = []
        popup.on("pageerror", lambda e: errors.append(str(e)))
        yt = c.new_page()
        yt.goto("https://www.youtube.com/watch")

        def check(name, want):
            yt.wait_for_timeout(500)
            got = yt.evaluate("document.querySelector('video').playbackRate")
            assert got == want, f"{name}: got {got}, want {want}"
            print("ok", name)

        def type_speed(s):
            popup.fill("#speed", s)
            popup.press("#speed", "Enter")

        check("starts at normal speed", 1)
        popup.click("text='3x'"); check("button sets 3x", 3)
        popup.press("#slider", "ArrowRight"); check("slider steps by 0.05", 3.05)
        popup.press("#slider", "End"); check("slider ends at 16x", 16)
        popup.press("#slider", "Home"); check("slider starts at 0.25x", 0.25)
        popup.click("text='2x'"); check("button sets 2x", 2)
        type_speed("6.5"); check("typed speed", 6.5)
        type_speed("99"); check("typed speed is limited to 16", 16)
        type_speed("abc"); check("bad input is ignored", 16)
        assert popup.input_value("#speed") == "16"
        type_speed("3")
        yt.evaluate("document.querySelector('video').playbackRate = 1"); check("reset by site is undone", 3)
        yt.reload(); check("speed is remembered", 3)
        yt.evaluate("player.classList.add('ad-showing')"); check("ads play at normal speed", 1)
        yt.evaluate("player.classList.remove('ad-showing')"); check("speed returns after ad", 3)
        yt.click("#menu"); check("YouTube's own menu wins", 1.5)
        yt.keyboard.press("]"); check("no extra shortcuts", 1.5)
        popup.click("#reset"); check("reset", 1)
        popup.click("#info-toggle"); assert popup.is_visible("#info"); print("ok info opens")
        for link in ("#support", "#support-note a"):
            assert popup.is_visible(link)
            assert popup.get_attribute(link, "href") == "https://ko-fi.com/noahatkins"
        print("ok support links")
        ext_id = popup.evaluate("chrome.runtime.id")
        assert popup.get_attribute("#review", "href") == f"https://chromewebstore.google.com/detail/{ext_id}/reviews"
        print("ok review link")
        assert not errors, errors
        c.close()


if __name__ == "__main__":
    main()
