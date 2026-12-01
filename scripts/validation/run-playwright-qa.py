import http.server
import json
import os
import socketserver
import threading
import time
from urllib.parse import urljoin, urlparse
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DIST = os.path.join(ROOT, "dist")
OUT = os.path.join(ROOT, "qa-screenshots")
os.makedirs(OUT, exist_ok=True)

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIST, **kwargs)
    def log_message(self, format, *args):
        pass

httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), QuietHandler)
port = httpd.server_address[1]
BASE = f"http://127.0.0.1:{port}"
server_thread = threading.Thread(target=httpd.serve_forever, daemon=True)
server_thread.start()

PAGES = [
    "/",
    "/airport/",
    "/airport/ranking/",
    "/airport/compare/",
    "/airport/reviews/weituyun/",
    "/technology/nvidia-vera-rubin-blackwell-ai-datacenter-2026/",
    "/search/",
    "/404.html",
]

VIEWPORTS = {
    "desktop": (1920, 1080),
    "tablet": (768, 1024),
    "mobile": (375, 667),
}

results = []
interaction_checks = {}

try:
    with sync_playwright() as p:
        browser = p.chromium.launch()

        # 1. Multi-viewport captures + DOM & performance telemetry
        all_internal_links = set()
        for path in PAGES:
            for vp_name, (w, h) in VIEWPORTS.items():
                page = browser.new_page(viewport={"width": w, "height": h})
                errors, failed = [], []
                page.on("console", lambda m: m.type == "error" and errors.append(m.text))
                page.on("pageerror", lambda e: errors.append(str(e)))
                page.on("requestfailed", lambda r: failed.append(r.url))
                page.on("response", lambda r: r.status >= 400 and not r.url.endswith("404.html") and failed.append(f"{r.status} {r.url}"))

                t0 = time.time()
                resp = page.goto(urljoin(BASE, path), wait_until="networkidle")
                load_s = round(time.time() - t0, 3)

                slug = (path.strip("/").replace("/", "_") or "home").replace(".html", "")
                shot_name = f"{slug}-{vp_name}.png"
                shot_path = os.path.join(OUT, shot_name)
                page.screenshot(path=shot_path, full_page=True)

                info = page.evaluate("""() => ({
                    title: document.title,
                    description: document.querySelector('meta[name=description]')?.content || null,
                    canonical: document.querySelector('link[rel=canonical]')?.href || null,
                    lang: document.documentElement.lang || null,
                    h1: [...document.querySelectorAll('h1')].map(e => e.innerText.trim()),
                    imgs_missing_alt: [...document.querySelectorAll('img')].filter(i => !i.hasAttribute('alt')).map(i => i.src),
                    imgs_broken: [...document.querySelectorAll('img')].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src),
                    horizontal_scroll: document.documentElement.scrollWidth > window.innerWidth + 1,
                    scroll_width: document.documentElement.scrollWidth,
                    inner_width: window.innerWidth,
                    links: [...document.querySelectorAll('a[href]')].map(a => a.href)
                })""")

                for lnk in info["links"]:
                    parsed = urlparse(lnk)
                    if parsed.netloc == urlparse(BASE).netloc and not parsed.path.startswith("/go/"):
                        all_internal_links.add(f"{BASE}{parsed.path}")

                results.append({
                    "page": path,
                    "viewport": vp_name,
                    "status": resp.status if resp else None,
                    "load_seconds": load_s,
                    "screenshot": shot_name,
                    "console_errors": errors,
                    "failed_requests": sorted(set(failed)),
                    **{k: v for k, v in info.items() if k != "links"},
                })
                page.close()

        # 2. Check ALL discovered internal links return HTTP 200
        broken_links = []
        ctx = browser.new_context()
        for lnk in sorted(all_internal_links):
            r = ctx.request.get(lnk)
            if r.status >= 400:
                broken_links.append(f"{r.status} {lnk}")

        # 3. Verify all 20 /go/<slug>/ pages exist & contain exact -03 target
        manifest = json.load(open(os.path.join(ROOT, "src", "data", "airports", "manifest.json"), encoding="utf-8"))
        go_checks = []
        for a in manifest["airports"]:
            r = ctx.request.get(f"{BASE}{a['shortLink']}")
            body = r.text()
            ok = (r.status == 200) and (a["affHost"] in body) and ("noindex, nofollow" in body)
            go_checks.append({"slug": a["slug"], "status": r.status, "host_present": a["affHost"] in body, "ok": ok})

        # 4. Real interactive UI tests
        # 4a. Dark mode toggle + screenshot
        p_dark = browser.new_page(viewport={"width": 1440, "height": 900})
        p_dark.goto(f"{BASE}/", wait_until="networkidle")
        before_dark = p_dark.evaluate("() => document.documentElement.classList.contains('dark')")
        p_dark.click("#theme-toggle")
        p_dark.wait_for_timeout(300)
        after_dark = p_dark.evaluate("() => document.documentElement.classList.contains('dark')")
        p_dark.screenshot(path=os.path.join(OUT, "home-dark-mode.png"), full_page=False)
        interaction_checks["theme_toggle"] = (before_dark != after_dark)
        p_dark.close()

        # 4b. Mobile nav drawer
        p_mob = browser.new_page(viewport={"width": 375, "height": 667})
        p_mob.goto(f"{BASE}/", wait_until="networkidle")
        before_open = p_mob.evaluate("() => !document.getElementById('mobile-nav-drawer').classList.contains('hidden')")
        p_mob.click("#mobile-menu-btn")
        after_open = p_mob.evaluate("() => !document.getElementById('mobile-nav-drawer').classList.contains('hidden')")
        interaction_checks["mobile_drawer"] = (not before_open) and after_open
        p_mob.close()

        # 4c. Airport ranking filter + sort
        p_rank = browser.new_page(viewport={"width": 1440, "height": 900})
        p_rank.goto(f"{BASE}/airport/ranking/", wait_until="networkidle")
        p_rank.click('button[data-filter="budget"]')
        budget_text = p_rank.inner_text("#rank-count")
        interaction_checks["ranking_filter_budget"] = budget_text
        p_rank.close()

        # 4d. Airport compare interactive selection
        p_cmp = browser.new_page(viewport={"width": 1440, "height": 900})
        p_cmp.goto(f"{BASE}/airport/compare/", wait_until="networkidle")
        p_cmp.click('button[data-slug="yinxingren"]')
        cmp_text = p_cmp.inner_text("#compare-selected-count")
        interaction_checks["compare_select_4th"] = cmp_text
        p_cmp.close()

        # 4e. Instant Search typing
        p_srch = browser.new_page(viewport={"width": 1440, "height": 900})
        p_srch.goto(f"{BASE}/search/", wait_until="networkidle")
        p_srch.fill("#site-search-input", "Vera Rubin")
        p_srch.wait_for_timeout(200)
        srch_status = p_srch.inner_text("#search-status")
        interaction_checks["search_query_vera_rubin"] = srch_status
        p_srch.close()

        # 4f. FAQ accordion toggle on review page
        p_rev = browser.new_page(viewport={"width": 1440, "height": 900})
        p_rev.goto(f"{BASE}/airport/reviews/weituyun/", wait_until="networkidle")
        summaries = p_rev.locator("details summary")
        if summaries.count() >= 2:
            summaries.nth(1).click()
            is_open = p_rev.locator("details").nth(1).evaluate("el => el.open")
            interaction_checks["faq_accordion_open"] = is_open
        p_rev.close()

        browser.close()

    report = {
        "captures": len(results),
        "internal_links_tested": len(all_internal_links),
        "broken_internal_links": broken_links,
        "go_shortlinks_passed": sum(1 for g in go_checks if g["ok"]),
        "go_shortlinks_total": len(go_checks),
        "interaction_checks": interaction_checks,
        "pages": results,
    }
    out_json = os.path.join(OUT, "qa-report.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)

    # Concise summary
    console_err_cnt = sum(len(r["console_errors"]) for r in results)
    failed_req_cnt = sum(len(r["failed_requests"]) for r in results)
    hscroll_pages = [f"{r['page']} ({r['viewport']})" for r in results if r["horizontal_scroll"]]
    broken_imgs = [f"{r['page']}: {r['imgs_broken']}" for r in results if r["imgs_broken"]]

    print(f"Captures: {len(results)} | Internal links checked: {len(all_internal_links)} | Broken links: {len(broken_links)}")
    print(f"/go/ shortlinks OK: {report['go_shortlinks_passed']}/{report['go_shortlinks_total']}")
    print(f"Console errors: {console_err_cnt} | Failed requests: {failed_req_cnt}")
    print(f"Horizontal scroll issues: {hscroll_pages}")
    print(f"Broken images: {broken_imgs}")
    print(f"Interaction checks: {json.dumps(interaction_checks, ensure_ascii=False)}")
    if broken_links:
        print("Broken links list:", broken_links[:20])
finally:
    httpd.shutdown()
