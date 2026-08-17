import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 1920, "height": 800})
        reqs = []
        page.on("response", lambda r: reqs.append((r.status, r.url[:110])) if "unsplash" in r.url else None)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)[:200]))
        await page.goto("http://localhost:3000", wait_until="domcontentloaded", timeout=60000)
        await page.wait_for_timeout(5000)
        await page.evaluate("window.scrollTo(0, 5600)")
        await page.wait_for_timeout(8000)
        await page.screenshot(path="/tmp/fly_debug.jpeg", quality=30, type="jpeg")
        print("UNSPLASH RESPONSES:")
        for s, u in reqs[:30]:
            print(s, u)
        # test CORS image load in page
        cors = await page.evaluate("""() => new Promise(res => {
            const i = new Image();
            i.crossOrigin = 'anonymous';
            i.onload = () => res('cors-ok ' + i.width + 'x' + i.height);
            i.onerror = (e) => res('cors-fail');
            i.src = 'https://images.unsplash.com/photo-1519741497674-611481863552?w=200&q=50';
        })""")
        print("CORS test:", cors)
        print("ERRORS:", [e for e in errors if '443' not in e][:5])
        await browser.close()

asyncio.run(main())
