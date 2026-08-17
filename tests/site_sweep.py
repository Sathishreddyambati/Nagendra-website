import asyncio
from playwright.async_api import async_playwright

STOPS = [("hero_mid", 1200), ("hero_end", 2700), ("showreel", 3300), ("fly_mid", 5600), ("fly_late", 6800), ("work", 8200), ("services", 9600), ("equipment", 10600), ("about", 11400), ("booking", 12100)]

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 1920, "height": 800})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)[:200]))
        page.on("console", lambda m: errors.append(f"{m.type}: {m.text[:160]}") if m.type == "error" else None)
        await page.goto("http://localhost:3000", wait_until="domcontentloaded", timeout=60000)
        await page.wait_for_timeout(7000)
        h = await page.evaluate("() => document.documentElement.scrollHeight")
        print("docH:", h)
        for name, y in STOPS:
            await page.evaluate(f"window.scrollTo(0, {y})")
            await page.wait_for_timeout(2200)
            await page.screenshot(path=f"/tmp/sweep_{name}.jpeg", quality=25, type="jpeg")
            print(f"{name} @ {y} done")
        # footer
        await page.evaluate("window.scrollTo(0, document.documentElement.scrollHeight)")
        await page.wait_for_timeout(1500)
        await page.screenshot(path="/tmp/sweep_footer.jpeg", quality=25, type="jpeg")
        print("footer done")
        errs = [e for e in errors if "localhost:443" not in e]
        print("ERRORS:", errs[:10])
        await browser.close()

asyncio.run(main())
