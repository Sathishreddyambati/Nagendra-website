import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=["--use-gl=angle", "--enable-webgl", "--ignore-gpu-blocklist"])
        page = await browser.new_page(viewport={"width": 1920, "height": 800})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)[:300]))
        page.on("console", lambda m: errors.append(f"{m.type}: {m.text[:200]}") if m.type == "error" else None)
        await page.goto("http://localhost:3000/poc", wait_until="domcontentloaded", timeout=60000)
        await page.wait_for_timeout(5000)

        async def canvas_brightness():
            return await page.evaluate("""() => {
                const c = document.querySelector('canvas');
                if (!c) return 'no canvas';
                const t = document.createElement('canvas');
                t.width = 200; t.height = 100;
                const ctx = t.getContext('2d');
                ctx.drawImage(c, 0, 0, 200, 100);
                const d = ctx.getImageData(0, 0, 200, 100).data;
                let sum = 0;
                for (let i = 0; i < d.length; i += 4) sum += d[i] + d[i+1] + d[i+2];
                return (sum / (d.length / 4 * 3)).toFixed(2);
            }""")

        b0 = await canvas_brightness()
        info = await page.evaluate("() => ({y: window.scrollY, h: document.documentElement.scrollHeight, ih: window.innerHeight})")
        print("TOP: brightness", b0, info)

        await page.evaluate("window.scrollTo(0, (document.documentElement.scrollHeight - window.innerHeight) * 0.5)")
        await page.wait_for_timeout(3500)
        b1 = await canvas_brightness()
        info1 = await page.evaluate("() => ({y: window.scrollY})")
        cam = await page.evaluate("() => window.__POC_DEBUG || 'none'")
        print("MID: brightness", b1, info1, "debug:", cam)
        await page.screenshot(path="/tmp/poc_mid.jpeg", quality=30, type="jpeg")

        await page.evaluate("window.scrollTo(0, document.documentElement.scrollHeight)")
        await page.wait_for_timeout(3500)
        b2 = await canvas_brightness()
        info2 = await page.evaluate("() => ({y: window.scrollY})")
        cam2 = await page.evaluate("() => window.__POC_DEBUG || 'none'")
        print("END: brightness", b2, info2, "debug:", cam2)
        await page.screenshot(path="/tmp/poc_end.jpeg", quality=30, type="jpeg")

        print("ERRORS:", errors[:10])
        await browser.close()

asyncio.run(main())
