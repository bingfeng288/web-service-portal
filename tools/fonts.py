import re, os, urllib.request, pathlib

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
SPECS = [
    ("Outfit", "Outfit:wght@100..900", "outfit-latin.woff2"),
    ("DM+Serif+Display", "DM+Serif+Display", "dmserif-latin.woff2"),
    ("JetBrains+Mono", "JetBrains+Mono:wght@100..800", "jbmono-latin.woff2"),
]
OUT = pathlib.Path("/workspace/site/src/fonts")
OUT.mkdir(parents=True, exist_ok=True)

def fetch(url, ua=True):
    req = urllib.request.Request(url, headers={"User-Agent": UA if ua else "Mozilla/5.0"})
    return urllib.request.urlopen(req, timeout=40).read()

faces = []
for fam, spec, fname in SPECS:
    css = fetch("https://fonts.googleapis.com/css2?family=" + spec + "&display=swap").decode("utf-8")
    blocks = re.findall(r"/\*\s*([a-z0-9\-]+)\s*\*/\s*(@font-face\s*\{.*?\})", css, re.S)
    picked = None
    for subset, blk in blocks:
        if subset == "latin":
            picked = blk
    if picked is None:
        raise SystemExit("no latin subset for " + fam)
    url = re.search(r"url\((https://[^)]+)\)", picked).group(1)
    weight = re.search(r"font-weight:\s*([^;]+);", picked).group(1).strip()
    data = fetch(url)
    (OUT / fname).write_bytes(data)
    faces.append((fam.replace("+", " "), weight, fname, len(data)))
    print(fam, weight, fname, len(data), "bytes")

css_out = ["/* 自托管字体（拉丁子集），避免第三方 CDN 依赖 */"]
for fam, weight, fname, _ in faces:
    css_out.append(
        "@font-face{font-family:'%s';font-style:normal;font-weight:%s;font-display:swap;"
        "src:url('fonts/%s') format('woff2');}" % (fam, weight, fname)
    )
pathlib.Path("/workspace/site/src/fonts.css").write_text("\n".join(css_out) + "\n", encoding="utf-8")
print("fonts.css written")
