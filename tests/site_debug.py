import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 1920, "height": 800})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)[:300]))
        page.on("console", lambda m: errors.append(f"{m.type}: {m.text[:200]}") if m.type == "error" else None)
        await page.goto("http://localhost:3000", wait_until="domcontentloaded", timeout=60000)
        await page.wait_for_timeout(6000)

        info = await page.evaluate("""() => ({
            scrollY: window.scrollY,
            docH: document.documentElement.scrollHeight,
            heroH: document.getElementById('home')?.offsetHeight,
            bodyOverflow: document.body.style.overflow,
            htmlOverflow: getComputedStyle(document.documentElement).overflow,
            bodyOverflowC: getComputedStyle(document.body).overflow,
        })""")
        print("INIT:", info)

        await page.evaluate("window.scrollTo(0, 1600)")
        await page.wait_for_timeout(2500)
        info2 = await page.evaluate("""() => ({
            scrollY: window.scrollY,
            copy1Opacity: (() => { const el = document.querySelector('[data-testid=hero-headline]')?.parentElement; return el ? getComputedStyle(el).opacity : 'na'; })(),
        })""")
        print("AFTER 1600:", info2)

        await page.evaluate("window.scrollTo(0, 4000)")
        await page.wait_for_timeout(2500)
        info3 = await page.evaluate("() => ({scrollY: window.scrollY})")
        print("AFTER 4000:", info3)
        await page.screenshot(path="/tmp/site_4000.jpeg", quality=30, type="jpeg")

        print("ERRORS:", errors[:8])
        await browser.close()

asyncio.run(main())
