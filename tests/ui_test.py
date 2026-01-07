from playwright.sync_api import sync_playwright
import os

def test_counter_increment_on_qa():
    base_url = os.environ.get("BASE_URL", "http://example.com")

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.goto(base_url)
        page.click("#inc")
        value = page.inner_text("#count")
        assert value == "1"
        browser.close()