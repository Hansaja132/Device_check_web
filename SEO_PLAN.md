# SEO Plan: DeviceCheck

Prod URL: https://devicecheck.yzz.me/ | Market/language: Global, English | Stack: Plain static HTML | Rendering: Static HTML (crawlable without JavaScript)

## 1. Findings

- The site already has 8 working tool pages, one homepage and a privacy page. Titles, descriptions, canonicals, Open Graph tags, `robots.txt` and `sitemap.xml` already exist, so this is an optimization pass rather than a rebuild.
- Content is fully server-rendered static HTML, so Google can read titles, descriptions, H1s and tool instructions without running JavaScript. No prerendering work is needed.
- Every page has a unique title and description today, but most descriptions are only ~100 characters and several titles miss the stronger keyword variant (for example "Keyboard Test Online Free" instead of "Keyboard Tester Online").
- Two keyword groups have no page at all: **Gamepad/controller testing** and **Touchscreen testing**. Creating real, working tool pages is the only legitimate way to target those clusters.
- The `WebApplication` JSON-LD on the tool pages contains an invalid offer object (`"offers":{"": "Offer",...}`). The empty key is not valid Schema.org and should be corrected to `"@type":"Offer"`.
- The homepage only has `WebSite` schema. Adding `Organization` and a visible `ItemList` of tools strengthens entity understanding.
- The Open Graph image is a 1254x1254 favicon. A proper 1200x630 social card will improve link previews.
- All public pages are indexable and allowed in `robots.txt`. New tool pages must be added to the sitemap and linked from the homepage.

## 2. Keyword clusters

| # | Primary keyword | Secondary keywords | Intent | Target page | Action | Priority |
|---|---|---|---|---|---|---|
| 1 | online device test | free online device test, device testing online, hardware test online, test devices online, online hardware tester, free device testing tools, device checker online, computer hardware test, online device checker, browser device testing, free hardware testing tools, PC device tester, laptop hardware test online | Transactional / tool | `/` | Optimize | 1 |
| 2 | microphone test online | mic test online, test microphone online free, online microphone tester, microphone checker, mic testing tool, test my microphone, microphone sound test, microphone input test, online mic checker, test laptop microphone, test headset microphone, microphone testing website | Transactional / tool | `/microphone.html` | Optimize | 2 |
| 3 | webcam test online | camera test online, test webcam online free, online webcam tester, webcam checker, camera testing tool, test my camera, webcam functionality test, laptop camera test, camera checker online, webcam preview online, test laptop camera, webcam resolution test, camera not working test, online camera checker | Transactional / tool | `/camera.html` | Optimize | 3 |
| 4 | speaker test online | online speaker tester, test speakers online, audio test online, left right speaker test, stereo sound test, speaker checker, laptop speaker test, audio channel test, test computer speakers, sound testing tool, speaker functionality test, online audio tester | Transactional / tool | `/speakers.html` | Optimize | 4 |
| 5 | headphone test online | headphone sound test, audio test online, left right headphone test, stereo sound test, headphone checker, online audio tester | Transactional / tool | `/headphones.html` | Optimize | 5 |
| 6 | keyboard tester online | keyboard test online, test keyboard online, online keyboard checker, keyboard key tester, keyboard testing tool, keyboard key test, laptop keyboard test, mechanical keyboard tester, keyboard button tester, check keyboard keys, keyboard functionality test, detect keyboard key problems, keyboard ghosting test, free online keyboard test | Transactional / tool | `/keyboard.html` | Optimize | 6 |
| 7 | mouse test online | online mouse tester, mouse button test, mouse checker online, mouse click test, mouse scroll test, mouse double click test, mouse functionality test, test computer mouse, free online mouse test | Transactional / tool | `/mouse.html` | Optimize | 7 |
| 8 | dead pixel test online | screen test online, monitor test online, display test online, monitor dead pixel checker, screen color test, laptop screen test, monitor color test, display checker online, screen defect test | Transactional / tool | `/screen.html` | Optimize | 8 |
| 9 | gamepad tester online | controller test online, game controller tester, joystick test online, gamepad button tester, controller button test, Xbox controller test online, PlayStation controller test, gamepad drift test, controller checker | Transactional / tool | `/gamepad.html` | **Create** | 9 |
| 10 | touchscreen test online | touch screen tester, touchscreen checker, touch screen test, mobile touchscreen test, touchscreen functionality test, phone touch test online, touch screen calibration test, detect dead touch zones, touchscreen responsiveness test | Transactional / tool | `/touchscreen.html` | **Create** | 10 |
| 11 | internet speed test | download speed test, connection latency test | Transactional / tool | `/internet.html` | Keep, light touch | 11 |
| 12 | long-tail troubleshooting | how to test microphone online, how to check if webcam is working, how to test laptop camera, how to check if keyboard keys work, how to test computer speakers, how to test headphones left and right, how to check dead pixels on monitor, how to test laptop hardware online, how to test a computer mouse, test webcam without downloading software, test devices directly in browser, free browser based hardware testing, online hardware diagnostic tools | Informational | Existing tool-page editorial sections | Add as H2/H3 and natural copy | 12 |

Intent notes: each cluster maps to one tool page, so there is no cannibalization. Speaker and headphone testing are kept as separate pages because the searches and on-page answers differ (stereo speakers vs headphone channel/balance). No search-volume data was supplied, so priority is judged by business value and how directly the keyword matches an existing tool.

## 3. Page specs

### `/` (homepage)
- Title: `Online Device Test: Free Hardware Testing Tools` (47 chars)
- Meta description: `Test your microphone, camera, speakers, keyboard, mouse and screen online for free. Browser-based hardware tests with no download or sign-up.` (141 chars)
- H1: `Free Online Device Testing Tools`
- H2 outline:
  - `Test your computer hardware online`
  - `Choose a device to test` (existing tool grid)
  - `Browser-based device testing with no installation`
  - `How to test devices online` (short 3-step list)
  - `Free online device testing FAQ` (visible Q&A: cost, download, privacy)
- Schema: `WebSite` + `Organization` + `ItemList` of the 10 tools. Add `FAQPage` only for the visible FAQ block.
- Internal links to add: homepage card and nav links to `gamepad.html` and `touchscreen.html`; descriptive anchors such as "Microphone test online", "Webcam test online", "Dead pixel test online".
- Content notes: keep the honest limitation copy. Add "online device test", "free device testing tools", "hardware test online", "browser-based" naturally in the intro and the new sections. No keyword lists or stuffing.

### `/microphone.html`
- Title: `Microphone Test Online - Free Mic Tester | DeviceCheck` (54)
- Meta description: `Test your microphone online for free. Check mic input levels, record a sample and hear playback in your browser. No download or sign-up required.` (145)
- H1: `Microphone Test Online`
- H2 outline: `How to test your microphone online`; `Microphone input level and recording test`; `Why is my microphone not working?`; `Test a headset or laptop microphone`; `Privacy and browser support`
- Schema: `WebApplication` (fixed offers) + `BreadcrumbList`.
- Internal links: link to camera, speakers and headphones with descriptive anchors; add gamepad/touchscreen to related tools.
- Content notes: use "mic test online", "test microphone online free", "online microphone tester", "microphone checker", "test my microphone" in headings and body where natural. Keep the existing silence troubleshooting. Add a short "test microphone without installing software" sentence.

### `/camera.html`
- Title: `Webcam Test Online - Free Camera Test | DeviceCheck` (51)
- Meta description: `Test your webcam online for free. Preview your camera, check resolution and take a snapshot in your browser without downloading software or signing up.` (148)
- H1: `Webcam Test Online`
- H2 outline: `How to test your webcam online`; `Webcam preview and resolution check`; `Test your laptop camera`; `Why is my camera not working?`; `Test a webcam without downloading software`
- Schema: `WebApplication` + `BreadcrumbList`.
- Internal links: microphone and screen; add new tools to related list.
- Content notes: use "camera test online", "online webcam tester", "webcam checker", "test my camera", "laptop camera test" naturally. Keep the black-camera troubleshooting.

### `/speakers.html`
- Title: `Speaker Test Online - Free Stereo Audio Test | DeviceCheck` (58)
- Meta description: `Test your speakers online for free. Play left and right channel tones to check stereo audio and speaker output in your browser. No install needed.` (146)
- H1: `Speaker Test Online`
- H2 outline: `Left and right speaker test`; `Stereo sound and audio channel test`; `How to test computer speakers`; `Test laptop speakers`; `What if I hear no sound?`
- Schema: `WebApplication` + `BreadcrumbList`.
- Internal links: headphones (channel/balance), microphone, camera.
- Content notes: use "online speaker tester", "test speakers online", "audio test online", "speaker checker", "audio channel test", "online audio tester". Keep the volume warning.

### `/headphones.html`
- Title: `Headphone Test Online - Free Stereo Check | DeviceCheck` (55)
- Meta description: `Test headphones online for free. Check left and right stereo channels, balance and audio output in your browser. No download or sign-up required.` (145)
- H1: `Headphone Test Online`
- H2 outline: `Left and right headphone test`; `Headphone sound test and balance`; `How to test headphones left and right`; `Test a headset microphone`; `Can this detect broken headphones?`
- Schema: `WebApplication` + `BreadcrumbList`.
- Internal links: speakers, microphone, camera.
- Content notes: use "headphone test online", "headphone sound test", "stereo sound test", "online audio tester". Keep the honest "browser cannot measure physical output" statement.

### `/keyboard.html`
- Title: `Keyboard Tester Online - Free Key Test | DeviceCheck` (52)
- Meta description: `Test your keyboard online for free. Press keys to check every button on a laptop or mechanical keyboard and spot unresponsive keys. No install needed.` (150)
- H1: `Keyboard Tester Online`
- H2 outline: `Online keyboard key test`; `Test all keyboard keys online`; `Laptop and mechanical keyboard test`; `Keyboard ghosting and key problems`; `How to check if keyboard keys work`
- Schema: `WebApplication` + `BreadcrumbList`.
- Internal links: mouse and gamepad (input devices), plus full related list.
- Content notes: use "keyboard test online", "online keyboard checker", "keyboard key tester", "keyboard testing tool", "mechanical keyboard tester", "keyboard ghosting test", "free online keyboard test". Keep the Fn/OS-key limitation note.

### `/mouse.html`
- Title: `Mouse Test Online - Free Mouse Button Check | DeviceCheck` (57)
- Meta description: `Test your mouse online for free. Check left, right and middle clicks, double-click, scrolling and movement in your browser. No download required.` (145)
- H1: `Mouse Test Online`
- H2 outline: `Mouse button and click test`; `Mouse scroll and double-click test`; `How to test a computer mouse`; `Mouse functionality test`
- Schema: `WebApplication` + `BreadcrumbList`.
- Internal links: keyboard and gamepad; full related list.
- Content notes: use "online mouse tester", "mouse button test", "mouse checker online", "mouse click test", "mouse scroll test", "mouse double click test", "free online mouse test". Keep the "cannot measure sensor accuracy" caveat.

### `/screen.html`
- Title: `Dead Pixel Test Online - Free Monitor Test | DeviceCheck` (56)
- Meta description: `Test your screen online for free. Check for dead pixels, stuck pixels and colour issues with fullscreen monitor test patterns. No download needed.` (146)
- H1: `Dead Pixel Test Online`
- H2 outline: `Screen and monitor test online`; `How to check dead pixels on a monitor`; `Screen colour test`; `Laptop screen test`; `Display checker online`
- Schema: `WebApplication` + `BreadcrumbList`.
- Internal links: camera and speakers (visual/audio checks), full related list.
- Content notes: use "screen test online", "monitor test online", "display test online", "monitor dead pixel checker", "screen color test", "laptop screen test", "display checker online", "screen defect test". Keep the "visual inspection only" caveat.

### `/gamepad.html` (new)
- Title: `Gamepad Tester Online - Free Controller Test | DeviceCheck` (58)
- Meta description: `Test your gamepad online for free. Check controller buttons, joystick axes and drift for Xbox, PlayStation and USB controllers in your browser.` (143)
- H1: `Gamepad Tester Online`
- H2 outline: `Live controller input test`; `Controller button test`; `Joystick and gamepad drift test`; `How to test an Xbox or PlayStation controller online`; `Why is my controller not detected?`
- Tool to build: real Gamepad API tester (connect, press buttons, show button states and axis values). Browser support caveat, no fake compatibility claims.
- Schema: `WebApplication` + `BreadcrumbList`.
- Internal links: keyboard, mouse, homepage and all related tools.
- Content notes: use "controller test online", "game controller tester", "joystick test online", "gamepad button tester", "controller button test", "Xbox controller test online", "PlayStation controller test", "gamepad drift test", "controller checker".

### `/touchscreen.html` (new)
- Title: `Touchscreen Test Online - Free Touch Tester | DeviceCheck` (57)
- Meta description: `Test your touchscreen online for free. Draw with multiple fingers, check touch points and spot unresponsive or dead touch zones in your browser.` (144)
- H1: `Touchscreen Test Online`
- H2 outline: `Touch screen test and multi-touch check`; `How to detect dead touch zones`; `Phone and tablet touchscreen test`; `Touch screen calibration test`; `Why is my touchscreen not responding?`
- Tool to build: real pointer/touch tester (multi-touch dots and trails on a canvas, active touch count, reset). Works on phones, tablets and touch laptops.
- Schema: `WebApplication` + `BreadcrumbList`.
- Internal links: screen and mouse, homepage and all related tools.
- Content notes: use "touch screen tester", "touchscreen checker", "mobile touchscreen test", "touchscreen functionality test", "phone touch test online", "touch screen calibration test", "detect dead touch zones", "touchscreen responsiveness test".

## 4. Site-wide changes

- [x] Keep the existing title/description/OG pattern; make every title and description unique and keyword-led.
- [x] Fix `WebApplication` offer schema on all tool pages (`"@type":"Offer"`).
- [x] Add `Organization` + `ItemList` to the homepage; add `BreadcrumbList` to every inner page.
- [x] Create `assets/devicecheck-og.png` at 1200x630 and point all `og:image`/`twitter:image` tags at it (alt text: "DeviceCheck free online device testing tools").
- [x] Update homepage title/H1/meta and add the long-tail sections.
- [x] Add `gamepad.html` and `touchscreen.html` to navigation, homepage tool grid, related-tool lists and `sitemap.xml`.
- [x] Update `sitemap.xml` `lastmod` to `2026-12-12` for changed pages and add both new URLs.
- [x] Keep `robots.txt` permissive for CSS/JS. It already allows all crawlers and declares the sitemap.
- [x] Add descriptive internal links between related tools; every page reachable within one click of the homepage.
- [x] Keep images minimal. If real tool screenshots are added later, use the supplied filenames and alt text recommendations. Do not invent screenshots.

## 5. Files that will change

- `index.html`: title, description, H1, new H2 sections, FAQ, tool cards for gamepad/touchscreen, schema.
- `camera.html`, `microphone.html`, `speakers.html`, `headphones.html`, `keyboard.html`, `mouse.html`, `screen.html`, `internet.html`: titles, descriptions, H2 copy, schema fix, breadcrumb schema, related links.
- `gamepad.html` (new): keyword-targeted gamepad tester page.
- `touchscreen.html` (new): keyword-targeted touchscreen tester page.
- `js/gamepad.js` (new), `js/touchscreen.js` (new): working tool logic.
- `css/style.css`: small additions for gamepad button states, axis bars and the touch canvas.
- `sitemap.xml`: new URLs + updated lastmod.
- `assets/devicecheck-og.png` (new): 1200x630 social image.
- `SEO_PLAN.md`: this plan.

## 6. Out of scope / user actions

- Submit `https://devicecheck.yzz.me/sitemap.xml` in Google Search Console and request indexing for the new pages.
- Set up Bing Webmaster Tools (it can import from Search Console).
- Confirm HTTPS and one canonical host (`devicecheck.yzz.me`) at the hosting level.
- Backlinks and content updates take weeks to months; rankings cannot be guaranteed.
- Ads are kept as they are. Ad scripts add third-party requests and can affect page experience, but they do not block indexing.

## 7. Open questions

- Approve creating the two new tool pages (`/gamepad.html`, `/touchscreen.html`) with working in-browser tests?
- Any objection to a 1200x630 Open Graph image generated from the existing DeviceCheck logo?
- Is the production URL still `https://devicecheck.yzz.me/`?
