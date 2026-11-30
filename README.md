# studyhiregram

A saved copy of the public hiregram.ai homepage (27 Nov 2026), kept privately as a design reference for HireOX. It is not HireOX code and must not be deployed, published or reused in HireOX.

Saved ad-tracking requests (Facebook / Google pixels) were removed because they record the saving browser's identifiers.

## Run it locally

The tool that saved the site reformatted its JavaScript and broke 10 files (`?.` → `? .`, `??` → `? ?`, split `#private` fields). Repair a copy, then serve it:

```bash
cp -R hiregram.ai /tmp/hiregram-study
python3 tools/repair_js.py /tmp/hiregram-study
python3 tools/serve.py /tmp/hiregram-study 4101
```

Open http://localhost:4101. Use `tools/serve.py`, not `python3 -m http.server`. It serves the three partner logos the saver stored under the wrong names, shows a clear "Not in this copy" page for links to pages that weren't saved, and drops the page's analytics posts locally.

Tests for the server: `cd tools && python3 -m unittest test_serve`.

## What works and what doesn't

Only the homepage was saved. `pricing.html`, `interviews/dsa.html` and the other small `.html` files are Next.js router prefetch payloads, not pages, so every link off the homepage lands on "Not in this copy".

Checked on 30 Nov 2026 at 1280px and 375px: layout, all 30 images, the 3D hero and its animation, no horizontal scroll.

Console errors you will still see, and why they're left alone:

- **React #418 (hydration mismatch).** The saved HTML doesn't exactly match what the client renders. React throws it away and renders the page on the client. Nothing visible breaks, so the copy keeps the original code.
- **Clerk 400 from clerk.hiregram.ai.** The page loads hiregram's sign-in script from their live servers, which only accept requests from hiregram.ai. Sign-in can't work here. This is the one request that still leaves your machine.

## The 3D hero without WebGL

The hero scene (`SaraScene`, chunk `94510`) already falls back on its own. If WebGL can't start, or the context is lost, it draws a soft radial glow instead and the headline and buttons stay in place. This was verified by disabling WebGL before the page's scripts ran. No change was needed.
