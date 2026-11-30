import re, sys, pathlib, subprocess
root = pathlib.Path(sys.argv[1])
fixes = [
    (re.compile(r"\?\s+\?\s*="), "??="),
    (re.compile(r"\?\s+\?"), "??"),
    (re.compile(r"\?\s+\.(?=[A-Za-z_$(\[])"), "?."),
    (re.compile(r"#\s+(?=[A-Za-z_$])"), "#"),
]
def ok(p):
    return subprocess.run(["node", "--check", str(p)], capture_output=True).returncode == 0
broken = [p for p in root.rglob("*.js") if not ok(p)]
still = []
for p in broken:
    src = p.read_text(encoding="utf-8")
    for rx, rep in fixes:
        src = rx.sub(rep, src)
    p.write_text(src, encoding="utf-8")
    if not ok(p):
        still.append(p)
print(f"broken {len(broken)}, repaired {len(broken) - len(still)}, still broken {len(still)}")
for p in still:
    err = subprocess.run(["node", "--check", str(p)], capture_output=True, text=True).stderr
    print("==", p.name); print("\n".join(err.splitlines()[:5]))
