#!/usr/bin/env python3
"""
伊藤沙莉 非公式ファンページ — ラジオ・ポッドキャスト情報

- 「お互いさまっす」: 公開RSS（Megaphone）から最新エピソードを取得
- 「伊藤沙莉のsaireek channel」: 2026年6月に終了したため、アーカイブへのリンクのみ

外部ライブラリは使いません（Python 3.9+ 標準ライブラリのみ）。
"""

from __future__ import annotations

import json
import re
import sys
import urllib.request
import urllib.error
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "podcasts.json"
JST = timezone(timedelta(hours=9))
UA = "ito-sairi-fan-page/1.0 (personal fan site updater)"

OTAGAISAMA_FEED = "https://feeds.megaphone.fm/HDYMP5472899783"
MAX_EPISODES = 5

SHOWS = [
    {
        "id": "otagaisama",
        "title": "松岡茉優＆伊藤沙莉「お互いさまっす」",
        "short": "お互いさまっす",
        "status": "配信中",
        "description": "リスナーの感情や気持ちをお焚き上げしていくトーク番組。",
        "links": [
            {"label": "Apple Podcasts", "url": "https://podcasts.apple.com/jp/podcast/id1712263313"},
            {"label": "Amazon Music", "url": "https://music.amazon.co.jp/podcasts/49bedbed-189a-4e90-b655-5692ab9802db"},
            {"label": "X", "url": "https://x.com/otagaisamassu"},
            {"label": "Instagram", "url": "https://www.instagram.com/otagaisamassu/"},
        ],
        "feed": OTAGAISAMA_FEED,
        "episodes": [],
    },
    {
        "id": "saireek",
        "title": "伊藤沙莉のsaireek channel",
        "short": "saireek channel",
        "status": "2026年6月終了（アーカイブ配信中）",
        "description": "2018年9月から2026年6月までJFN Podsで配信された、伊藤沙莉のラジオ番組。",
        "links": [
            {"label": "JFN Pods", "url": "https://jfn-pods.com/program/40889/"},
            {"label": "JFN 番組ページ", "url": "https://jfn.co.jp/program/981/"},
        ],
        "feed": None,
        "episodes": [],
    },
]


def fetch(url: str, accept: str = "application/rss+xml, application/xml, */*") -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": accept})
    with urllib.request.urlopen(req, timeout=25) as res:
        return res.read()


def text_of(el) -> str:
    return re.sub(r"\s+", " ", "".join(el.itertext())).strip() if el is not None else ""


def parse_episodes(raw: bytes, limit: int) -> list[dict]:
    root = ET.fromstring(raw)
    out = []
    for item in root.iter():
        if item.tag.split("}")[-1] != "item":
            continue
        title = link = date = ""
        for child in item:
            name = child.tag.split("}")[-1].lower()
            if name == "title":
                title = text_of(child)
            elif name == "link":
                link = (child.get("href") or text_of(child) or "").strip()
            elif name in ("pubdate", "published", "updated"):
                date = text_of(child)
        if not title:
            continue
        iso = ""
        try:
            dt = parsedate_to_datetime(date)
            iso = dt.astimezone(JST).date().isoformat()
        except (TypeError, ValueError):
            pass
        out.append({"title": title, "url": link, "date": iso})
        if len(out) >= limit:
            break
    return out


def main() -> int:
    shows = [dict(s) for s in SHOWS]
    failed = False
    for show in shows:
        if not show.get("feed"):
            continue
        try:
            show["episodes"] = parse_episodes(fetch(show["feed"]), MAX_EPISODES)
        except (urllib.error.URLError, ET.ParseError, ValueError) as exc:
            print(f"[warn] {show['short']} の取得に失敗: {exc}", file=sys.stderr)
            failed = True
            show["episodes"] = []

    if failed and OUT.exists():
        try:
            old = json.loads(OUT.read_text(encoding="utf-8"))
            old_eps = {s["id"]: s.get("episodes", []) for s in old.get("shows", [])}
            for show in shows:
                if not show["episodes"] and old_eps.get(show["id"]):
                    show["episodes"] = old_eps[show["id"]]
        except (OSError, json.JSONDecodeError):
            pass

    payload = {
        "generated_at": datetime.now(JST).isoformat(timespec="seconds"),
        "shows": shows,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("ポッドキャスト情報を保存（" + ", ".join(f"{s['short']}:{len(s['episodes'])}" for s in shows) + "）")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
