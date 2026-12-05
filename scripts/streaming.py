#!/usr/bin/env python3
"""
伊藤沙莉 非公式ファンページ — 配信情報の取得

Hulu の「伊藤沙莉 出演作品」ページから配信中の作品名を取得し、
Netflix / Amazon Prime Video / U-NEXT は検索ページへのリンクを用意します。
（この3社は作品一覧の公開APIがなく、自動取得はできません）

外部ライブラリは使いません（Python 3.9+ 標準ライブラリのみ）。
"""

from __future__ import annotations

import json
import re
import sys
import urllib.request
import urllib.error
from datetime import datetime, timezone, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "streaming.json"
JST = timezone(timedelta(hours=9))
UA = "Mozilla/5.0 (compatible; ito-sairi-fan-page/1.0)"

QUERY = "伊藤沙莉"
HULU_URL = "https://www.hulu.jp/features/sairi-ito"

SERVICES = [
    {
        "id": "hulu",
        "name": "Hulu",
        "list_url": HULU_URL,
        "kind": "list",
        "note": "出演作品ページから自動取得",
    },
    {
        "id": "unext",
        "name": "U-NEXT",
        "list_url": "https://video.unext.jp/freeword?query=%E4%BC%8A%E8%97%A4%E6%B2%99%E8%8E%89",
        "kind": "search",
        "note": "検索結果へのリンク（一覧の自動取得は不可）",
    },
    {
        "id": "netflix",
        "name": "Netflix",
        "list_url": "https://www.netflix.com/search?q=%E4%BC%8A%E8%97%A4%E6%B2%99%E8%8E%89",
        "kind": "search",
        "note": "検索結果へのリンク（一覧の自動取得は不可）",
    },
    {
        "id": "prime",
        "name": "Amazon Prime Video",
        "list_url": "https://www.amazon.co.jp/s?k=%E4%BC%8A%E8%97%A4%E6%B2%99%E8%8E%89&i=instant-video",
        "kind": "search",
        "note": "検索結果へのリンク（一覧の自動取得は不可）",
    },
]


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/html"})
    with urllib.request.urlopen(req, timeout=25) as res:
        return res.read().decode("utf-8", errors="replace")


def hulu_titles(html: str) -> list[dict]:
    text = html.replace('\\"', '"')
    pattern = re.compile(
        r'"title":"((?:[^"\\]|\\.)*)","description":"(?:[^"\\]|\\.)*","slug":"((?:[^"\\]|\\.)*)"'
    )
    items, seen = [], set()
    for title, slug in pattern.findall(text):
        title = title.strip()
        if not title or slug in seen:
            continue
        seen.add(slug)
        items.append({"title": title, "url": f"https://www.hulu.jp/{slug}"})
    return items


def main() -> int:
    services = [dict(s) for s in SERVICES]
    for svc in services:
        if svc["id"] == "hulu":
            try:
                svc["items"] = hulu_titles(fetch(HULU_URL))
            except (urllib.error.URLError, ValueError) as exc:
                print(f"[warn] Huluページの取得に失敗: {exc}", file=sys.stderr)
                svc["items"] = []
        else:
            svc["items"] = []

    hulu = next((s for s in services if s["id"] == "hulu"), None)
    if hulu is not None and not hulu["items"]:
        # 取得できなかった場合は既存データを残す
        try:
            old = json.loads(OUT.read_text(encoding="utf-8"))
            old_hulu = next((s for s in old.get("services", []) if s.get("id") == "hulu"), None)
            if old_hulu and old_hulu.get("items"):
                print("[warn] 既存のHuluデータを維持します", file=sys.stderr)
                return 0
        except (OSError, json.JSONDecodeError):
            pass

    payload = {
        "generated_at": datetime.now(JST).isoformat(timespec="seconds"),
        "query": QUERY,
        "services": services,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    counts = ", ".join(f"{s['name']}:{len(s['items'])}" for s in services)
    print(f"配信情報を保存（{counts}）")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
