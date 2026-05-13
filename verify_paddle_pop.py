import asyncio
from playwright.async_api import async_playwright
import os

async def verify_game():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        # Mobile viewport
        context = await browser.new_context(
            viewport={'width': 480, 'height': 800},
            user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 14_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0.3 Mobile/15E148 Safari/604.1'
        )
        page = await context.new_page()

        # Start local server or just open files
        path = os.getcwd()

        # 1. Home Screen
        await page.goto(f'file://{path}/index.html')
        await page.wait_for_selector('.title-main')
        await page.screenshot(path='screenshot_home.png')
        print("Home Screen verified")

        # 2. Profile Page
        await page.goto(f'file://{path}/profile.html')
        await page.wait_for_selector('.player-name')
        await page.screenshot(path='screenshot_profile.png')
        print("Profile Page verified")

        # 3. World Map
        await page.goto(f'file://{path}/map.html')
        await page.wait_for_selector('.island-container')
        await page.screenshot(path='screenshot_map.png')
        print("World Map verified")

        # 4. Video Page
        await page.goto(f'file://{path}/video.html')
        await page.wait_for_selector('.phone-mockup')
        await page.screenshot(path='screenshot_video.png')
        print("Video Page verified")

        # 5. Gameplay
        await page.goto(f'file://{path}/game.html')
        await page.wait_for_selector('.question-cloud')
        await page.screenshot(path='screenshot_game.png')
        print("Gameplay verified")

        await browser.close()

if __name__ == "__main__":
    asyncio.run(verify_game())
