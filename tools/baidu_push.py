#!/usr/bin/env python3
"""百度普通收录 API 推送脚本

用法：
    BAIDU_TOKEN=你的token python3 tools/baidu_push.py
    BAIDU_TOKEN=你的token python3 tools/baidu_push.py https://example.com/a.html

不带参数时自动读取线上 sitemap.xml 并推送其中全部 URL。
token 在百度搜索资源平台 → 站点管理 → 普通收录 → 提交接口获取。
"""
import json
import os
import re
import sys
import urllib.parse
import urllib.request

SITE = os.environ.get("SITE_URL", "https://q20pkrq8xzn7v.space.mcode.cn").rstrip("/")
TOKEN = os.environ.get("BAIDU_TOKEN", "").strip()

if not TOKEN:
    sys.exit("缺少环境变量 BAIDU_TOKEN（百度搜索资源平台的提交 token）")


def fetch_sitemap(site):
    with urllib.request.urlopen(site + "/sitemap.xml", timeout=30) as r:
        return re.findall(r"<loc>(.*?)</loc>", r.read().decode("utf-8"))


def push(urls):
    endpoint = "http://data.zz.baidu.com/urls?site=%s&token=%s" % (urllib.parse.quote(SITE), TOKEN)
    req = urllib.request.Request(
        endpoint,
        data=json.dumps({"urls": urls}).encode("utf-8"),
        headers={"Content-Type": "text/plain"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8")


if __name__ == "__main__":
    urls = sys.argv[1:] or fetch_sitemap(SITE)
    if not urls:
        sys.exit("没有可提交的 URL")
    print("site:", SITE)
    print("推送 %d 条:" % len(urls))
    for u in urls:
        print("  -", u)
    print("结果:", push(urls))