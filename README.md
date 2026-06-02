# EXIF QuickView

<img src="images/icon-128.png" align="right" width="96" alt="EXIF QuickView icon">

A Chrome extension that shows EXIF metadata as an overlay when you hover over any image on the web. No clicking, no new tabs — the information appears directly on the image.

This is a community-maintained fork of the [original extension by Kayasit Rugtepa](mailto:kayasit.rugtepa@gmail.com), updated to **Manifest V3** to keep it working in modern Chrome after the original was removed from the Chrome Web Store.

---

## Features

- **Hover to inspect** — EXIF overlay appears automatically when mousing over an image
- **Camera info** — manufacturer, model name
- **Exposure settings** — focal length, shutter speed, aperture (f-number), ISO
- **Shooting mode** — Manual, Aperture priority, Shutter priority, etc.
- **Date & time** — original capture time
- **GPS location** — reverse-geocoded address via Google Maps, with a link to the map
- **Two display modes** — Normal (stacked) or Compact (single row)
- **Configurable position** — overlay at the top or bottom of the image
- **Minimum image size filter** — ignore thumbnails below a configurable width/height
- **URL exclusion list** — skip specific domains (defaults: facebook.com, twitter.com)
- **Toggle on/off** — click the toolbar icon to enable or disable globally

## Installation

The extension is not on the Chrome Web Store. Load it manually in developer mode:

1. Clone or download this repository
   ```bash
   git clone https://github.com/einverne/exif-viewer.git
   ```
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in the top-right corner)
4. Click **Load unpacked** and select the repository folder

The extension icon will appear in your toolbar. Click it at any time to toggle the extension on or off.

## Usage

Once installed, hover over any image on a webpage. If the image:

- is larger than the minimum size threshold (default: 300 × 300 px), and
- is hosted on a page not in your exclusion list

…an overlay will appear at the bottom (or top) of the image showing available EXIF fields.

**No EXIF data?** Images served as pure pixels (recompressed by social networks, CDN-stripped, or screenshots) contain no EXIF. The overlay can be configured to hide silently or show a "No EXIF data" notice.

## Options

Right-click the toolbar icon → **Options** to open the settings page.

| Option | Default | Description |
|--------|---------|-------------|
| Hide when no EXIF data | On | Suppress the overlay for images with no metadata |
| Compact mode | On | Single-row layout instead of stacked |
| Display at top of image | Off | Move overlay to top edge |
| Manufacturer | On | Show camera make |
| Model | On | Show camera model |
| Focal length | On | Show focal length in mm |
| Shutter speed | On | Show exposure time (e.g. 1/250s) |
| Aperture | On | Show f-number (e.g. f/2.8) |
| ISO | On | Show ISO speed |
| Mode | Off | Show shooting mode icon |
| Date/Time | On | Show capture timestamp |
| GPS Location | On | Show reverse-geocoded address |
| Minimum width | 300 px | Ignore images narrower than this |
| Minimum height | 300 px | Ignore images shorter than this |
| Exclude URLs | facebook.com, twitter.com | Comma-separated domains to skip |

## Development

No build step is required to load or modify the extension. The SCSS source files (`content.scss`, `options.scss`) are included for reference; the compiled CSS files (`content.css`, `options.css`) are what Chrome loads.

To rebuild CSS after editing SCSS:

```bash
# Requires sass
sass content.scss content.css --style compressed --source-map
sass options.scss options.css --style compressed --source-map
```

**Project structure:**

```
exif-viewer/
├── manifest.json        # Extension manifest (v3)
├── background.js        # Service worker: toggle state, icon switching
├── content.js           # Injected into every page: EXIF overlay logic
├── content.scss/css     # Overlay styles
├── options.html/js/css  # Settings page
├── external/
│   └── exif.js          # EXIF parsing library (exif-js)
├── fonts/               # Open Sans (Light, Regular, Bold)
└── images/              # Extension icons and SVG mode icons
```

## Changelog

### v2.1.1-mv3 (this fork)

- Migrated to **Manifest V3** (service worker, `chrome.action`, updated CSP and `web_accessible_resources`)
- Replaced deprecated `chrome.extension.getURL` → `chrome.runtime.getURL`
- Removed Google Analytics tracking
- Fixed `declarativeContent` rule: extension icon now shows on all HTTP/HTTPS pages (was limited to `developer.chrome.com`)
- Removed leftover template files (`popup.html`, `popup.js`)

### v2.1.1 (original)

Original release by Kayasit Rugtepa.

## Credits

Original extension created by **Kayasit Rugtepa** (kayasit.rugtepa@gmail.com).  
EXIF parsing by [exif-js](https://github.com/exif-js/exif-js).

## License

The original extension was distributed without an explicit open-source license. This fork is shared for personal and educational use. If you are the original author and have concerns, please open an issue.
