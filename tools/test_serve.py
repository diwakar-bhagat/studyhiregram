import os
import tempfile
import threading
import unittest
import urllib.error
import urllib.request

from serve import make_server


class ServeTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        root = self.tmp.name
        with open(os.path.join(root, "index.html"), "w") as f:
            f.write("<h1>home</h1>")
        # The saver stored Next.js router prefetches under page-like names.
        with open(os.path.join(root, "pricing.html"), "w") as f:
            f.write('0:{"b":"x"}')
        os.makedirs(os.path.join(root, "_next"))
        with open(os.path.join(root, "_next", "image-21d18db35d72.html"), "wb") as f:
            f.write(b"RIFF-microsoft")
        self.server = make_server(root, 0)
        self.base = f"http://127.0.0.1:{self.server.server_address[1]}"
        threading.Thread(target=self.server.serve_forever, daemon=True).start()

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        self.tmp.cleanup()

    def get(self, path, method="GET"):
        req = urllib.request.Request(self.base + path, method=method)
        try:
            with urllib.request.urlopen(req) as r:
                return r.status, r.read().decode()
        except urllib.error.HTTPError as e:
            return e.code, e.read().decode()

    def test_homepage_is_served(self):
        self.assertEqual(self.get("/"), (200, "<h1>home</h1>"))

    def test_unsaved_page_404_says_only_homepage_was_saved(self):
        status, body = self.get("/pricing")
        self.assertEqual(status, 404)
        self.assertIn("Only the homepage was saved", body)

    def test_optimised_logo_is_served_from_its_saved_file(self):
        url = "/_next/image?url=%2Fbrand%2Fmicrosoft-for-startups.png&w=1200&q=75"
        req = urllib.request.urlopen(self.base + url)
        self.assertEqual(req.headers["Content-Type"], "image/webp")
        self.assertEqual(req.read(), b"RIFF-microsoft")

    def test_analytics_post_is_dropped_with_204(self):
        status, body = self.get("/hgm/e/", method="POST")
        self.assertEqual((status, body), (204, ""))


if __name__ == "__main__":
    unittest.main()
