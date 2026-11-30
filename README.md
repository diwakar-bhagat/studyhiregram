# studyhiregram

A saved copy of the public hiregram.ai homepage (27 Nov 2026), kept privately as a design reference for HireOX. It is not HireOX code and must not be deployed, published or reused in HireOX.

Saved ad-tracking requests (Facebook / Google pixels) were removed because they record the saving browser's identifiers.

## Run it locally

The tool that saved the site reformatted its JavaScript and broke 10 files (`?.` → `? .`, `??` → `? ?`, split `#private` fields). Repair a copy, then serve the inner folder:

```bash
cp -R hiregram.ai /tmp/hiregram-study
python3 tools/repair_js.py /tmp/hiregram-study
python3 -m http.server 4101 --bind 127.0.0.1 --directory /tmp/hiregram-study
```

Open http://localhost:4101. Sign-in, interviews and anything that calls hiregram's servers won't work in a static copy.
